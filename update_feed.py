"""Append design references from public RSS feeds. Only preview-sized images are stored."""
import argparse
import hashlib
import html
import io
import json
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit
from xml.etree import ElementTree as ET

import requests
from PIL import Image, ImageOps, ImageStat

SOURCES = {
    'siteinspire': ('https://www.siteinspire.com/websites/feed', 'r2.siteinspire.com'),
    'minimal': ('https://minimal.gallery/feed/', 'minimal.gallery'),
    'onepage': ('https://onepagelove.com/feed', 'assets.onepagelove.com'),
    'csswinner': ('https://www.csswinner.com/feed', 'cdn.csswinner.com'),
    'designplus': ('https://design.co.kr/feed/', 'design-plus.storage.googleapis.com'),
}
Image.MAX_IMAGE_PIXELS = 36_000_000
SESSION = requests.Session()
SESSION.headers['User-Agent'] = 'BrandReference-RSS/1.0 (+https://github.com/angrieta/favicon-save-Folder)'


def web_url(value, host):
    u = urlsplit(value.strip())
    if u.scheme != 'https' or u.netloc.lower() != host or not u.path.startswith('/'):
        raise ValueError('Unexpected feed URL')
    return urlunsplit(('https', host, u.path, u.query, ''))


def retrieve(url, max_bytes):
    with SESSION.get(url, timeout=(6, 18), stream=True, allow_redirects=False) as r:
        if r.status_code != 200:
            raise ValueError(f'HTTP {r.status_code}')
        data = bytearray()
        for block in r.iter_content(65536):
            data.extend(block)
            if len(data) > max_bytes:
                raise ValueError('Size limit exceeded')
    return bytes(data)


class FirstImage(HTMLParser):
    src = ''

    def handle_starttag(self, tag, attrs):
        if tag == 'img' and not self.src:
            self.src = dict(attrs).get('src') or ''


def text(value):
    return ' '.join(html.unescape(value or '').split())


def parse_rss(source, xml, today):
    if b'<!DOCTYPE' in xml.upper() or b'<!ENTITY' in xml.upper():
        raise ValueError('Unexpected DTD')
    feed_url, image_host = SOURCES[source]
    entries = []
    for node in ET.fromstring(xml).findall('./channel/item'):
        try:
            url = web_url(node.findtext('link') or '', urlsplit(feed_url).hostname)
            published = parsedate_to_datetime(node.findtext('pubDate') or '').astimezone(timezone.utc).date()
            if published > today or published.year < 2020:
                continue
            title = re.sub(r'^Website Inspiration:\s*', '', text(node.findtext('title')), flags=re.I)[:160]
            if not title:
                continue
            tags = list(dict.fromkeys(text(t.text)[:48] for t in node.findall('category')
                                      if t.text and t.text not in ('Inspiration', 'Uncategorized')))[:10]
            picture = node.find('{http://search.yahoo.com/mrss/}content')
            if picture is not None:
                src = picture.attrib.get('url', '')
            else:
                parser = FirstImage()
                parser.feed(node.findtext('{*}encoded') or node.findtext('description') or '')
                src = parser.src
            image = web_url(src, image_host)
            ident = hashlib.sha256(url.rstrip('/').encode()).hexdigest()[:20]
            entries.append(dict(id=ident, source=source, url=url, title=title, tags=tags,
                                published=published.isoformat(), image=image))
        except (TypeError, ValueError, OverflowError):
            continue
    if not entries:
        raise ValueError('Empty feed or missing previews')
    return sorted(entries, key=lambda row: row['published'], reverse=True)


def thumbnail(data):
    with Image.open(io.BytesIO(data), formats=['JPEG', 'PNG', 'WEBP', 'GIF', 'AVIF']) as raw:
        if raw.width < 300 or raw.height < 155 or raw.height * raw.width > Image.MAX_IMAGE_PIXELS:
            raise ValueError('Invalid preview size')
        raw.draft('RGB', (800, 600))
        im = ImageOps.exif_transpose(raw).convert('RGB')
    if im.height > im.width * 1.7:
        im = im.crop((0, 0, im.width, int(im.width * 1.7)))
    im.thumbnail((800, 900), Image.Resampling.LANCZOS)
    if max(ImageStat.Stat(im).stddev) < 6:
        raise ValueError('Blank preview')
    small = im.resize((9, 8)).convert('L')
    bits = ''.join('1' if small.getpixel((x, y)) > small.getpixel((x+1, y)) else '0'
                   for y in range(8) for x in range(8))
    reduced = im.resize((64, 64)).quantize(colors=6)
    palette = reduced.getpalette()
    colors = [['#%02x%02x%02x' % tuple(palette[k*3:k*3+3]), round(count/4096, 4)]
              for count, k in sorted(reduced.getcolors(), reverse=True)]
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=85, method=4)
    preview = buf.getvalue()
    return preview, dict(width=im.width, height=im.height, palette=colors, dhash=f'{int(bits, 2):016x}',
                         sha=hashlib.sha256(preview).hexdigest())


def title_key(title):
    return re.sub(r'[\W_]+', '', title.casefold())


def validate(folder, entries):
    if not entries or len(entries) != len({r['id'] for r in entries}):
        raise ValueError('Empty snapshot or duplicate identifiers')
    for r in entries:
        if not re.fullmatch('[a-f0-9]{20}', r['id']):
            raise ValueError('Invalid identifier')
        url, host = SOURCES[r['source']]
        web_url(r['url'], urlsplit(url).hostname)
        web_url(r['image'], host)
        if not (folder / 'images' / (r['id'] + '.webp')).is_file():
            raise ValueError('Missing preview for ' + r['id'])


def refresh(folder, limit, fetch=retrieve, now=None):
    now = now or datetime.now(timezone.utc)
    stamp = now.isoformat(timespec='seconds')
    index = folder / 'index.json'
    old = json.loads(index.read_text(encoding='utf-8')) if index.exists() else {}
    rows = list(old.get('entries', []))
    if old:
        validate(folder, rows)
    images = folder / 'images'
    images.mkdir(parents=True, exist_ok=True)
    ids = {r['id'] for r in rows}
    hashes = {r['sha'] for r in rows}
    names = {title_key(r['title']) for r in rows}
    status = {}
    for source, (feed_url, _) in SOURCES.items():
        summary = status[source] = dict(ok=False, added=0, failed=0)
        try:
            candidates = parse_rss(source, fetch(feed_url, 6_000_000), now.date())
        except Exception as exc:
            print(source, 'feed unavailable:', type(exc).__name__, str(exc)[:100], flush=True)
            continue
        attempted = 0
        for r in candidates:
            key = title_key(r['title'])
            if r['id'] in ids or (len(key) >= 5 and key in names):
                continue
            if attempted >= limit:
                break
            attempted += 1
            try:
                picture, details = thumbnail(fetch(r['image'], 12_000_000))
            except Exception as exc:
                summary['failed'] += 1
                print(source, r['id'], type(exc).__name__, str(exc)[:80], flush=True)
                continue
            if details['sha'] in hashes:
                continue
            (images / (r['id'] + '.webp')).write_bytes(picture)
            rows.append(dict(r, **details, added=stamp))
            ids.add(r['id'])
            hashes.add(details['sha'])
            names.add(key)
            summary['added'] += 1
        summary['ok'] = not attempted or summary['failed'] < attempted
        print(source, summary, flush=True)
    if not any(s['ok'] for s in status.values()):
        raise RuntimeError('All feeds failed. Keeping previous index.')
    validate(folder, rows)
    rows.sort(key=lambda r: (r['published'], r['added']), reverse=True)
    snapshot = dict(version=1, checked=stamp, sources=status, entries=rows)
    tmp = index.with_suffix('.tmp')
    tmp.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(',', ':'))+'\n', encoding='utf-8')
    tmp.replace(index)
    print(len(rows), 'total', dict(Counter(r['source'] for r in rows)), flush=True)
    return snapshot


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    cli = argparse.ArgumentParser()
    cli.add_argument('--output', type=Path, default=Path('feed'))
    cli.add_argument('--limit', type=int, default=12, choices=range(1, 61), metavar='1-60')
    args = cli.parse_args()
    refresh(args.output, args.limit)
