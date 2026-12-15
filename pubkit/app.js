import { featured } from './featured.js';
import { examples } from './examples.js';
import { handbook } from './handbook.js';
import { mountTools } from './tools.js';
import { source, documentFor, attachEditor } from './editor.js';

const $ = selector => document.querySelector(selector);
const element = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
};
const icon = name => `<i class="ph ph-${name}" aria-hidden="true"></i>`;
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem('pubkit.' + key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('pubkit.' + key, JSON.stringify(value)); }
    catch { toast('이 브라우저에서는 변경 사항을 저장할 수 없습니다.'); }
  }
};
const demos = [...featured.slice(0,6), ...examples.slice(0,2), featured[7],
  ...examples.slice(2,6), featured[6], ...examples.slice(6)];
const entries = [...demos, ...handbook];
const saved = new Set(store.get('saved', []));
let recent = store.get('recent', []), layout = store.get('layout','grid');
const pages = {gallery:'컴포넌트',tools:'CSS 도구',guide:'실무 사전',saved:'보관함'};
const search = $('#search'), content = $('#results');
let page, activeCategory, previousFocus, timer;
const status = $('#toast');
function toast(message) {
  clearTimeout(timer);
  ($('#lab').open ? $('#lab') : document.body).append(status);
  status.textContent = message;
  status.classList.add('show');
  timer = setTimeout(() => status.classList.remove('show'), 2400);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast('클립보드에 복사했습니다.');
  } catch {
    const area = element('textarea','copy-temp');
    area.value = text;
    ($('#lab').open ? $('#lab') : document.body).append(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    area.remove();
    toast(ok ? '클립보드에 복사했습니다.' : '복사가 차단됐습니다. 코드를 직접 선택해 주세요.');
  }
}
function updateTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const t = $('#theme');
  t.title = dark ? '라이트 모드로 전환' : '다크 모드로 전환';
  t.setAttribute('aria-label',t.title);
  t.innerHTML = icon(dark ? 'sun' : 'moon');
}
$('#theme').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('pubkit.theme',root.dataset.theme); } catch {}
  updateTheme();
};
updateTheme();
function updateSaved() {
  $('#save-total').textContent = saved.size || '';
  for (const button of document.querySelectorAll('[data-save]')) {
    const active = saved.has(button.dataset.save);
    button.setAttribute('aria-pressed',active);
    button.title = active ? '보관함에서 빼기' : '보관함에 추가';
    button.setAttribute('aria-label',button.dataset.name + ' ' + button.title);
    button.innerHTML = icon(active ? 'bookmarks-simple' : 'bookmark-simple');
  }
}
function bookmark(item) {
  const button = element('button','icon bookmark');
  button.dataset.save = item.id;
  button.dataset.name = item.title;
  button.onclick = () => {
    if (saved.delete(item.id)) toast('보관함에서 뺐습니다.');
    else { saved.add(item.id); toast('이 브라우저의 보관함에 추가했습니다.'); }
    store.set('saved',[...saved]);
    if (page === 'saved') render();
    updateSaved();
  };
  return button;
}
function visit(id) {
  recent = [id,...recent.filter(other => other !== id)].slice(0,100);
  store.set('recent',recent);
}
const fits = new ResizeObserver(changes => {
  for (const {target,contentRect} of changes)
    target.style.setProperty('--scale',contentRect.width / 640);
});
const previews = new IntersectionObserver(changes => {
  for (const {target,isIntersecting} of changes) {
    if (!isIntersecting) continue;
    previews.unobserve(target);
    const frame = element('iframe');
    frame.title = '예제 썸네일';
    frame.setAttribute('sandbox','allow-scripts');
    frame.setAttribute('tabindex','-1');
    frame.inert = true;
    frame.srcdoc = target.data;
    target.append(frame);
    fits.observe(target);
  }
},{rootMargin:'280px'});
function tile(item) {
  const card = element('article','tile');
  const link = element('a','opener');
  link.href = '#' + page + '/' + item.id;
  link.setAttribute('aria-label',item.title + ' 편집기 열기');
  const cover = element('div','cover');
  cover.setAttribute('aria-hidden','true');
  cover.data = documentFor(item,source(item),{cover:true});
  const overlay = element('span','open-label','코드 보기');
  overlay.insertAdjacentHTML('beforeend',icon('arrow-up-right'));
  cover.append(overlay);
  previews.observe(cover);
  const title = element('h2','tile-title',item.title);
  const meta = element('div','meta',item.category);
  meta.append(element('span','dot'),element('span','lang',item.js?'HTML · CSS · JS':'HTML · CSS'));
  link.append(cover,title,meta);
  link.onclick = () => previousFocus = link;
  card.append(link,bookmark(item));
  return card;
}
function article(item) {
  const section = element('article','issue');
  const more = element('details'), title = element('summary');
  title.append(element('span','kind',item.category),element('strong','',item.title),element('span','lang',item.lang));
  title.insertAdjacentHTML('beforeend',icon('plus'));
  const explanation = element('div','explain');
  explanation.append(element('h3','','원인'),element('p','',item.cause),element('h3','','해결 방법'),element('p','',item.fix));
  const block = element('div','snippet');
  const btn = element('button','copy-btn','복사');
  btn.insertAdjacentHTML('afterbegin',icon('copy'));
  btn.onclick = () => copy(item.code);
  block.append(btn,element('pre','',item.code));
  explanation.append(block);
  more.append(title,explanation);
  more.ontoggle = () => { if (more.open) visit(item.id); };
  section.append(more,bookmark(item));
  return section;
}
const fold = value => value.toLowerCase().replace(/[\s\-_·.]+/g,'');
function render() {
  if (page === 'tools') return;
  previews.disconnect(); fits.disconnect();
  const all = page === 'gallery' ? demos : page === 'guide' ? handbook :
    [...saved].reverse().map(id => entries.find(item => item.id === id)).filter(Boolean);
  const query = search.value.trim().toLowerCase().split(/\s+/).map(fold).filter(Boolean);
  const result = all.filter(item => {
    if (page==='saved') {
      if (activeCategory==='컴포넌트' && item.lang || activeCategory==='실무 사전' && !item.lang) return false;
    } else if (activeCategory !== '전체' && activeCategory !== item.category) return false;
    const index = fold([item.title,item.category,...item.tags,item.cause,item.fix,item.tip,item.lang || (item.js?'HTML CSS JavaScript JS':'HTML CSS')].join(' '));
    return query.every(term => index.includes(term));
  });
  const sort = $('#order').value;
  const rank = id => recent.includes(id) ? recent.indexOf(id) : 1000;
  if (sort === 'name') result.sort((a,b) => a.title.localeCompare(b.title,'ko'));
  if (sort === 'recent') result.sort((a,b) => rank(a.id)-rank(b.id));
  $('#total').textContent = result.length;
  content.replaceChildren();
  const cards = result.filter(item => !item.lang);
  const answers = result.filter(item => item.lang);
  if (cards.length) {
    const grid = element('div','tiles');
    grid.append(...cards.map(tile));
    content.append(grid);
  }
  if (answers.length) {
    if (cards.length) content.append(element('h2','subhead','실무 사전'));
    const list = element('div','issues');
    list.append(...answers.map(article));
    content.append(list);
  }
  if (!result.length) {
    const empty = element('div','empty');
    const noSaves = page === 'saved' && !all.length;
    empty.append(element('h2','',noSaves?'아직 보관한 자료가 없어요.':'조건에 맞는 자료가 없어요.'),
      element('p','',noSaves?'컴포넌트와 실무 사전의 북마크를 누르면 이 브라우저에 저장돼요.':'다른 키워드를 입력하거나 카테고리를 바꿔 보세요.'));
    const clear = element('button','primary',noSaves?'컴포넌트 둘러보기':'검색 초기화');
    clear.onclick = () => {
      if (noSaves) location.hash = 'gallery';
      else { search.value=''; $('.categories button').click(); search.focus(); }
    };
    empty.append(clear); content.append(empty);
  }
  $('.layouts').hidden = !cards.length;
  updateSaved();
}
function showLayout(next) {
  layout = next;
  content.dataset.layout = next;
  for(const button of document.querySelectorAll('button[data-layout]'))
    button.setAttribute('aria-pressed',button.dataset.layout===next);
}
for(const button of document.querySelectorAll('button[data-layout]'))
  button.onclick = () => {showLayout(button.dataset.layout);store.set('layout',layout);};
showLayout(layout);
search.oninput = render;
$('#order').onchange = render;
$('#top').onclick = () => window.scrollTo(0,0);
function showPage(next) {
  page = next;
  const tools = page==='tools';
  document.title = pages[page] + ' — Pubkit';
  $('h1').textContent = pages[page];
  document.querySelectorAll('.mast nav a').forEach(link => {
    if (link.hash === '#' + page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  $('.search').hidden = $('#browser').hidden = $('#total').hidden = tools;
  $('#tools').hidden = !tools;
  window.scrollTo(0,0);
  if (tools) {
    if (!$('#tools').childElementCount) mountTools($('#tools'), {copy,toast});
    return;
  }
  search.value = '';
  search.placeholder = page==='guide'?'증상으로 검색해 보세요. 예) 말줄임':'이름, 기능, 키워드로 검색';
  search.setAttribute('aria-label',pages[page] + ' 검색');
  $('#order').value='featured';
  $('#order option').textContent=page==='saved'?'저장순':'추천순';
  const categories = page==='guide' ? [...new Set(handbook.map(i=>i.category))] :
    page==='saved'?['컴포넌트','실무 사전']:['내비게이션','레이아웃','콘텐츠','입력·폼','피드백','모션'];
  activeCategory = '전체';
  const filter = $('.categories');
  filter.replaceChildren();
  for (const name of ['전체',...categories]) {
    const button = element('button','category',name);
    button.setAttribute('aria-pressed',name===activeCategory);
    button.onclick = () => {
      activeCategory=name;
      for(const b of filter.children) b.setAttribute('aria-pressed',b===button);
      render();
    };
    filter.append(button);
  }
  filter.scrollLeft=0;
  render();
}
const editor = attachEditor($('#lab'), {toast,copy,store,bookmark,updateSaved,icon,close(){
  history.replaceState(null,'','#'+page);
  previousFocus?.focus({preventScroll:true});
  document.title = pages[page] + ' — Pubkit';
}});
function route() {
  const [section,id] = location.hash.slice(1).split('/');
  const next = Object.hasOwn(pages,section)?section:'gallery';
  if (page !== next) showPage(next);
  const item = demos.find(d => d.id===id);
  if (item && ['gallery','saved'].includes(page)) {
    visit(id);
    editor.open(item);
    document.title = item.title + ' — Pubkit';
  } else if ($('#lab').open) editor.hide();
}
window.addEventListener('hashchange',route);
document.addEventListener('click',e => {
  if (e.target.closest('a[href="#gallery"]') && page==='gallery' && !$('#lab').open)
    showPage('gallery');
});
document.addEventListener('keydown',event=>{
  if ($('#lab').open || page==='tools' || event.target.matches('input,select,textarea,[contenteditable]')) return;
  if (event.key==='/' && !event.ctrlKey && !event.metaKey) { event.preventDefault(); search.focus(); }
});
updateSaved();
route();
