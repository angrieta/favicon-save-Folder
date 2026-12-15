import {demos,handbook,projects,isNew} from './library.js';
import {mountTools,defs} from './tools.js?v=2';
import {mountQA} from './quality.js';
import {qaItems} from './qa-items.js';
import {source,documentFor,attachEditor} from './editor.js?v=2';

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
const entries = [...demos, ...handbook];
const saved = new Set(store.get('saved', []));
let recent = store.get('recent', []), layout = store.get('layout','grid');
const pages = {gallery:'컴포넌트',projects:'실전 모음',tools:'CSS 도구',guide:'실무 사전',qa:'납품 체크',saved:'보관함'};
const search = $('#search'), content = $('#results');
let page, activeCategory, previousFocus, timer, currentProject, showTool;
const projectPane = $('#projects-pane');
const sectionPath = () => '#' + page + (currentProject ? '/' + currentProject.id : '');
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
    if (!isIntersecting || !target.isConnected) {
      fits.unobserve(target);
      target.querySelector('iframe')?.remove();
      continue;
    }
    if (target.querySelector('iframe')) continue;
    const frame = element('iframe');
    frame.title = '예제 썸네일';
    frame.setAttribute('sandbox','allow-scripts');
    frame.setAttribute('tabindex','-1');
    frame.inert = true;
    frame.srcdoc = documentFor(target.demo,source(target.demo),{cover:true});
    target.append(frame);
    fits.observe(target);
  }
},{rootMargin:'280px'});
function tile(item) {
  const card = element('article','tile');
  const link = element('a','opener');
  link.href = sectionPath() + '/' + item.id;
  link.setAttribute('aria-label',item.title + ' 편집기 열기');
  const cover = element('div','cover');
  cover.setAttribute('aria-hidden','true');
  cover.demo = item;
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
const indices = new Map(entries.map(item=>[item,fold([
  item.title,item.category,...item.tags,item.cause,item.fix,item.tip,
  item.lang || (item.js?'HTML CSS JavaScript JS':'HTML CSS'),item.code
].join(' '))]));
function categoryOf(item) {
  return page==='saved' ? (item.lang?'실무 사전':'컴포넌트') : item.category;
}
function render() {
  if ($('#browser').hidden) return;
  previews.disconnect(); fits.disconnect();
  const all = page === 'gallery' ? demos : page === 'guide' ? handbook :
    [...saved].reverse().map(id => entries.find(item => item.id === id)).filter(Boolean);
  const query = search.value.trim().toLowerCase().split(/\s+/).map(fold).filter(Boolean);
  const language = $('#language').value;
  const fresh = $('#fresh').checked;
  const matches = all.filter(item => {
    if (fresh && !isNew(item)) return false;
    const kind = item.lang || (item.js?'script':'static');
    if (language && kind !== language) return false;
    return query.every(term => indices.get(item).includes(term));
  });
  const counts = new Map([['전체',matches.length]]);
  for (const item of matches) {
    const name = categoryOf(item);
    counts.set(name,(counts.get(name)||0)+1);
  }
  for (const button of $('.categories').children) {
    const name = button.dataset.category;
    button.querySelector('span').textContent = counts.get(name) || 0;
  }
  const result = matches.filter(i=>activeCategory==='전체' || categoryOf(i)===activeCategory);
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
      else { clearFilters(); $('.categories button').click(); search.focus(); }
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
search.oninput = e => { if (!e.isComposing) render(); };
search.oncompositionend = render;
$('#order').onchange = $('#language').onchange = $('#fresh').onchange = render;
$('#top').onclick = () => window.scrollTo(0,0);
function clearFilters() {
  search.value = '';
  $('#language').value = '';
  $('#fresh').checked = false;
}
function setupBrowser() {
  const all = page==='gallery'?demos:page==='guide'?handbook:entries.filter(i=>saved.has(i.id));
  const categories = [...new Set(all.map(categoryOf))];
  const options = [['','언어 전체']];
  if (page!=='guide') options.push(['static','HTML + CSS만'],['script','JS 포함']);
  if (page!=='gallery') options.push(...['CSS','HTML','JS'].map(s=>[s,page==='saved'?'사전 · '+s:s]));
  $('#language').replaceChildren(...options.map(([value,label])=>new Option(label,value)));
  clearFilters();
  search.placeholder = page==='guide'?'증상, 속성, 코드로 검색':'이름, 기능, 키워드로 검색';
  search.setAttribute('aria-label',pages[page] + ' 검색');
  $('#order').value='featured';
  $('#order option').textContent=page==='saved'?'저장순':'추천순';
  activeCategory = '전체';
  const filter = $('.categories');
  filter.replaceChildren();
  for (const name of ['전체',...categories]) {
    const button = element('button','category',name);
    button.dataset.category = name;
    button.append(element('span'));
    button.setAttribute('aria-pressed',name===activeCategory);
    button.onclick = () => {
      activeCategory=name;
      for(const b of filter.children) b.setAttribute('aria-pressed',b===button);
      if (filter.scrollWidth > filter.clientWidth)
        filter.scrollLeft += button.getBoundingClientRect().left - filter.getBoundingClientRect().left - 24;
      render();
    };
    filter.append(button);
  }
  filter.scrollLeft=0;
  render();
}
function showProjects(project) {
  const makeLink = (to,cls,label) => {
    const a = element('a',cls,label);
    a.href = '#' + to;
    return a;
  };
  if (!project) {
    const grid = element('div','tiles bundles');
    for (const p of projects) {
      const card = makeLink('projects/'+p.id,'bundle');
      const photo = element('img');
      photo.src = 'media/'+p.image+'.webp';
      photo.alt = '';
      photo.loading = 'lazy';
      const title = element('h2','',p.title);
      title.insertAdjacentHTML('beforeend',icon('arrow-up-right'));
      card.append(photo,title,element('p','',p.brief),element('span','amount',
        `예제 ${p.examples.length}  ·  사전 ${p.reading.length}  ·  도구 ${p.tools.length}`));
      grid.append(card);
    }
    projectPane.append(grid);
    return;
  }
  const back = makeLink('projects','back-link','실전 모음 전체');
  back.insertAdjacentHTML('afterbegin',icon('arrow-left'));
  $('.page-heading').before(back);
  const grid = element('div','tiles');
  grid.append(...project.examples.map(id=>tile(demos.find(d=>d.id===id))));
  const list = element('div','issues');
  list.append(...project.reading.map(id=>article(handbook.find(d=>d.id===id))));
  const actions = element('div','project-tools');
  for (const id of project.tools) {
    const {label} = defs.find(t=>t.id===id);
    const link = makeLink('tools/'+id,'',label);
    link.insertAdjacentHTML('beforeend',icon('arrow-up-right'));
    actions.append(link);
  }
  projectPane.append(element('p','brief',project.brief),actions,grid,element('h2','subhead','함께 볼 실무 사전'),list,
    makeLink('qa','check-link','납품 체크리스트 열기'));
  updateSaved();
}
function pageTitle() {
  document.title = (currentProject?.title || pages[page]) + ' — Pubkit';
}
function showPage(next,project,toolId) {
  page = next;
  currentProject = project;
  previousFocus = null;
  pageTitle();
  previews.disconnect();
  fits.disconnect();
  content.replaceChildren();
  projectPane.replaceChildren();
  $('.back-link')?.remove();
  $('h1').textContent = currentProject?.title || pages[page];
  document.querySelectorAll('.mast nav a').forEach(link => {
    if (link.hash === '#' + page) {
      link.setAttribute('aria-current','page');
      const nav = link.parentElement;
      if (nav.scrollWidth>nav.clientWidth) nav.scrollLeft += link.getBoundingClientRect().left - nav.getBoundingClientRect().left - 40;
    } else link.removeAttribute('aria-current');
  });
  const browse = ['gallery','guide','saved'].includes(page);
  $('.search').hidden = $('#browser').hidden = !browse;
  $('#total').hidden = Boolean(project);
  $('#tools-pane').hidden = page!=='tools';
  $('#quality-pane').hidden = page!=='qa';
  projectPane.hidden = page!=='projects';
  if (browse) setupBrowser();
  else if (page==='tools') {
    $('#total').textContent = defs.length;
    if (!showTool) showTool = mountTools($('#tools-pane'), {copy,toast});
    else showTool(toolId);
  } else if (page==='qa') {
    $('#total').textContent = qaItems.length;
    if (!$('#quality-pane').childElementCount) mountQA($('#quality-pane'), {copy,toast});
  } else {
    $('#total').textContent = projects.length;
    showProjects(project);
  }
  window.scrollTo(0,0);
}
let editingHash;
const editor = attachEditor($('#lab'), {toast,copy,store,bookmark,updateSaved,icon,close(){
  if (location.hash===editingHash) history.replaceState(null,'',sectionPath());
  previousFocus?.focus({preventScroll:true});
  pageTitle();
}});
function route() {
  const [section,id,child] = location.hash.slice(1).split('/');
  const next = Object.hasOwn(pages,section)?section:'gallery';
  const project = next==='projects'?projects.find(p=>p.id===id):undefined;
  if (page!==next || currentProject!==project) showPage(next,project,id);
  else if (page==='tools') showTool(id);
  const demoId = project?child:id;
  const item = demos.find(d=>d.id===demoId);
  if (item && (['gallery','saved'].includes(page) || project?.examples.includes(demoId))) {
    visit(demoId);
    editingHash = location.hash;
    editor.open(item);
    document.title = item.title + ' — Pubkit';
  } else if ($('#lab').open) editor.hide();
}
window.addEventListener('hashchange',route);
$('.skip').onclick = event => {
  event.preventDefault();
  $('#main').focus();
};
document.addEventListener('click',e => {
  if (e.target.closest('a[href="#gallery"]') && page==='gallery' && !$('#lab').open)
    showPage('gallery');
});
document.addEventListener('keydown',event=>{
  if ($('#lab').open || $('#browser').hidden || event.target.matches('input,select,textarea,[contenteditable]')) return;
  if (event.key==='/' && !event.ctrlKey && !event.metaKey) { event.preventDefault(); search.focus(); }
});
updateSaved();
route();
