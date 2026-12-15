"""Offline tests for incremental RSS updates, validation and preservation."""
import io
import tempfile
import unittest
from pathlib import Path
from datetime import datetime, timezone

from PIL import Image, ImageDraw
from update_feed import SOURCES, refresh, parse_rss

NOW = datetime(2026, 12, 15, tzinfo=timezone.utc)
SAMPLE = b"""<rss><channel><item>
<title>Design &amp; Type</title><link>https://minimal.gallery/ref-1/#tracking</link>
<pubDate>Mon, 14 Dec 2026 12:00:00 GMT</pubDate>
<category>Identity</category>
<description><![CDATA[<img src="https://minimal.gallery/example.jpg">]]></description>
</item></channel></rss>"""


def picture():
    output = io.BytesIO()
    canvas = Image.new('RGB', (640, 480), 'white')
    ImageDraw.Draw(canvas).ellipse((50, 20, 380, 460), fill='navy')
    canvas.save(output, 'JPEG')
    return output.getvalue()


class FeedTests(unittest.TestCase):
    def test_no_loss_or_duplicates(self):
        with tempfile.TemporaryDirectory() as name:
            folder = Path(name)
            image_requests = []

            def get(url, _):
                if url == SOURCES['minimal'][0]:
                    return SAMPLE
                if url.endswith('.jpg'):
                    image_requests.append(url)
                    return picture()
                raise ValueError('offline')

            first = refresh(folder, 5, get, NOW)
            item = first['entries'][0]
            self.assertEqual(item['title'], 'Design & Type')
            self.assertEqual(item['url'], 'https://minimal.gallery/ref-1/')
            self.assertEqual(item['tags'], ['Identity'])
            self.assertEqual(refresh(folder, 5, get, NOW)['entries'], first['entries'])
            self.assertEqual(len(image_requests), 1)
            new = SAMPLE.replace(b'ref-1', b'ref-2').replace(b'Design', b'Other')
            second = refresh(folder, 5, lambda u, n: new if u.endswith('/feed/') else get(u, n), NOW)
            self.assertEqual(second['entries'], first['entries'])
            before = (folder/'index.json').read_bytes()
            with self.assertRaises(RuntimeError):
                refresh(folder, 5, lambda *_: b'<rss/>', NOW)
            self.assertEqual((folder/'index.json').read_bytes(), before)

    def test_untrusted_links_and_future_items(self):
        for invalid in (SAMPLE.replace(b'minimal.gallery/example', b'example.org/example'),
                        SAMPLE.replace(b'2026', b'2027'),
                        SAMPLE.replace(b'https://minimal.gallery/ref', b'http://example.org/ref')):
            with self.assertRaises(ValueError):
                parse_rss('minimal', invalid, NOW.date())

    def test_media_rss(self):
        doc = SAMPLE.replace(b'minimal.gallery', b'www.siteinspire.com').replace(
            b'</item>', b'<media:content xmlns:media="http://search.yahoo.com/mrss/" url="https://r2.siteinspire.com/card.jpg"/></item>')
        self.assertEqual(parse_rss('siteinspire', doc, NOW.date())[0]['image'], 'https://r2.siteinspire.com/card.jpg')


if __name__ == '__main__':
    unittest.main()
