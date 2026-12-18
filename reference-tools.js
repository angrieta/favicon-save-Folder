/* Discovery controls shared by the brand and GDWEB catalogs. */
const RECENT_REFERENCES_KEY = "brand-library-recent-v1";
let recentReferences = [];
try { const saved = JSON.parse(localStorage.getItem(RECENT_REFERENCES_KEY) || "[]"); if (Array.isArray(saved)) recentReferences = saved.slice(0,24); } catch {}

function rememberReference(row, item) {
  const record = {slug: row.slug, key: item?.key || "", at: Date.now()};
  if (recentReferences[0]?.slug === record.slug && recentReferences[0]?.key === record.key) return;
  recentReferences = [record, ...recentReferences.filter(previous => previous.slug !== record.slug || previous.key !== record.key)].slice(0,24);
  try { localStorage.setItem(RECENT_REFERENCES_KEY, JSON.stringify(recentReferences)); } catch {}
}

async function openRecentReferences() {
  if(recentReferences.some(record=>!state.rowBySlug.has(record.slug))){
    const collections=new Set(recentReferences.filter(record=>!state.rowBySlug.has(record.slug)).map(record=>record.slug.startsWith('gdweb-')?'gdweb':'brands'));
    await Promise.allSettled(catalogRuntime.manifest.groups.filter(g=>collections.has(g.collection)&&!catalogRuntime.loaded.has(g.id)).map(async g=>hydrateCatalog(g,await cachedCatalogFile(g.browse.path))));
  }
  const content = $("#recent-content");
  const entries = recentReferences.filter(record => state.rowBySlug.has(record.slug));
  content.replaceChildren();
  if (!entries.length) content.append(make("p", "recent-empty", "살펴본 사이트와 이미지가 여기에 모입니다. 마음에 드는 자료를 열어보세요."));
  entries.forEach(record => {
    const row = state.rowBySlug.get(record.slug);
    const item = resolveSaved(record.key,{origin:record.slug});
    const cover = item || row.items.find(i => i.kind === "showcase") || row.items.find(i => i.kind === "layout") || row.items[0];
    const entry = button("recent-entry", "", () => {
      $("#recent-dialog").close();
      if (item) openViewer([item], 0); else openBrand(row);
    });
    if (cover) { const image = make("img"); image.src = tileSrc(cover); image.alt = ""; image.loading = "lazy"; prepareReferenceImage(image,cover); entry.append(image); }
    const label = make("span");
    label.append(make("strong", "", row.company), make("small", "", item ? itemCaption(item) : "사이트 자료"));
    entry.append(label, icon("arrow-up-right"));
    content.append(entry);
  });
  $("#recent-dialog").showModal();
}

let filterDraft=null,composing=false,typingSearch=false,selecting=false;
let wideFilters;
function studio(title){
  const d=$('#studio-dialog'),box=$('#studio-content');box.replaceChildren();$('#studio-title').textContent=title;
  if(!d.open)d.showModal();box.scrollTop=0;return box;
}
function closeStudio(){$('#studio-dialog').close()}
function rememberFocus(){
  const el=document.activeElement,scope=el?.closest('#filter-panel,#kind-tabs,#sub-chips,#board-tabs,#active-filters,#quick-presets,#quick-categories,#feed-tools');
  if(!scope)return ()=>{};
  const key=e=>e.id||e.title||e.getAttribute('aria-label')||e.textContent.trim().replace(/[0-9,]+$/,'').trim();
  const id=key(el),pos=scope.scrollTop;
  const opened=[...scope.querySelectorAll('details[open]')].map(d=>d.querySelector('summary')?.textContent);
  return ()=>{
    if(el.isConnected)return;
    scope.querySelectorAll('details').forEach(d=>{if(opened.includes(d.querySelector('summary')?.textContent))d.open=true});
    scope.scrollTop=pos;
    [...scope.querySelectorAll('button,select,input,summary')].find(e=>key(e)===id)?.focus({preventScroll:true});
  };
}
function renderReferenceTools(){
  $('#gdweb-nav-count').textContent=numberFormat(catalogRuntime.manifest.totals.gdweb.rows);
  const gd=state.collection==='gdweb',saved=state.view==='saved';
  $('#collection-nav').hidden=saved||state.collection==='feed';
  $('#summary-materials').hidden=state.collection==='feed';
  document.querySelectorAll('[data-collection]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.collection===state.collection)));
  $('#archive-filters').hidden=!gd||saved;
  if(gd){
    $('#collection-groups').replaceChildren(...['all','국내 웹','해외 웹','일본 웹','모바일'].map(group=>button('archive-group',group==='all'?'모든 지역':group,()=>setFilter({featuredGroup:group}),{'aria-pressed':String(state.featuredGroup===group)})));
    const select=$('#collection-year');if(select.options.length<2){
      const years=catalogRuntime.manifest.groups.filter(g=>g.year).map(g=>g.year).sort().reverse();
      select.replaceChildren(new Option('모든 연도','all'),...years.map(y=>new Option(y+'년',y)));
    }
    select.value=state.featuredYear;$('#collection-region').value=state.featuredGroup;
  }
  const options=$('#panel-options');options.replaceChildren();
  const toggle=(label,key,on,fn)=>options.append(button('option',label,fn||(()=>setFilter({[key]:!on})),{'aria-pressed':String(!!on)}));
  if(!saved)toggle('관심 브랜드','following',state.following);
  if(state.view==='brands')toggle('자료 없는 회사 포함','includeEmpty',state.includeEmpty);
  if(state.view!=='colors')toggle('해상도 미확인 포함','unknown',state.unknown);
  toggle('데이터 절약','lite',studioPrefs.lite,()=>{
    studioPrefs.lite=!studioPrefs.lite;
    if(filterDraft)return previewFilters({});
    saveStudio();render({keepScroll:true});
  });
  options.append(make('p','','데이터 절약 시 외부 미리보기와 다음 이미지 미리 읽기를 중단합니다.'));
  if(state.view!=='colors'&&state.collection!=='feed'){
    options.append(make('h3','','사용 목적'),make('p','','버튼과 요소의 문구로 분류합니다.'));
    for(const k in PURPOSES)toggle(k,k,state.purpose===k,()=>setFilter({purpose:state.purpose===k?'':k}));
  }
  $('#search-clear').hidden=!state.q;
}
function switchView(view){
  if(state.collection==='feed'&&view!=='saved')return setFilter({...structuredClone(DEFAULT_FILTERS),view});
  if(state.view===view&&!state.study&&view==='wall')return resetFilters();
  if(view==='saved'||state.view==='saved')return setFilter({...structuredClone(DEFAULT_FILTERS),view,board:view==='saved'?ALL_BOARD:HEART_BOARD});
  const patch={view,study:false,coverage:'all',includeEmpty:false};
  if(view==='colors')Object.assign(patch,kindPatch('all'),{devices:[],ratios:[],minWidth:0,tones:[],formats:[],purpose:'',unknown:false});
  setFilter(patch);
}
function showWholeBrand(row){
  elements.brandDialog.close();state.visual=null;setFilter({...structuredClone(DEFAULT_FILTERS),brand:row.slug});
}
function syncFilterLayout(){
  const desktop=wideFilters.matches;
  const pinned=desktop&&!studioPrefs.filtersCollapsed&&!state.study;
  const panel=elements.filterPanel;
  document.body.classList.toggle('filters-pinned',pinned);
  if(desktop){
    panel.removeAttribute('role');
    panel.removeAttribute('aria-modal');
  }else{
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-modal','true');
  }
  panel.inert=!pinned&&!filterDraft;
  elements.filterOpen.setAttribute('aria-expanded',String(!panel.inert));
  const closeLabel=desktop?'필터 접기':'필터 닫기';
  elements.filterClose.setAttribute('aria-label',closeLabel);
  elements.filterClose.title=closeLabel;
  $('#filter-clear').hidden=!pinned||$('#reset-visible').hidden;
}
function setSidebarCollapsed(collapsed){
  studioPrefs.filtersCollapsed=collapsed;
  saveStudio();
  syncFilterLayout();
  fitResults();
  (collapsed?elements.filterOpen:elements.filterClose).focus({preventScroll:true});
}
function openFilters(){
  if(wideFilters.matches)return setSidebarCollapsed(false);
  if(filterDraft)return;
  filterDraft={filters:Object.fromEntries(Object.keys(DEFAULT_FILTERS).map(k=>[k,structuredClone(state[k])])),visual:state.visual,lite:studioPrefs.lite};
  document.body.classList.add('filters-open');$('#filter-scrim').hidden=false;
  for(const el of [$('#library'),$('.deck'),elements.selectionBar])el.inert=true;
  elements.filterOpen.setAttribute('aria-expanded','true');
  elements.filterPanel.inert=false;elements.filterPanel.scrollTop=0;
  elements.filterClose.focus();previewFilters({});
}
let draftSeq=0;
async function previewFilters(patch){
  if(!filterDraft)return;
  const seq=++draftSeq,apply=$('#panel-apply'),restore=rememberFocus();
  Object.assign(state,patch);apply.disabled=true;apply.textContent='계산 중…';
  try{
    await ensureCatalogScope();
    if(seq!==draftSeq||!filterDraft)return;
    computeList();renderReferenceTools();renderSummary();renderCategoryChips();renderFacets();
    const n=state.view==='brands'?state.brandList.length:state.view==='colors'?state.colorRows.length:state.list.length;
    apply.textContent='결과 '+numberFormat(n)+'개 보기';apply.disabled=false;restore();
  }catch(e){console.error(e);apply.textContent='다시 시도';apply.disabled=false;}
}
function closeFilters(apply){
  if(!filterDraft)return;
  if(apply&&$('#panel-apply').textContent==='다시 시도')return previewFilters({});
  if(!apply){ Object.assign(state,filterDraft.filters,{visual:filterDraft.visual});studioPrefs.lite=filterDraft.lite}
  else saveStudio();
  filterDraft=null;draftSeq++;document.body.classList.remove('filters-open');$('#filter-scrim').hidden=true;
  elements.filterOpen.setAttribute('aria-expanded','false');
  elements.filterPanel.inert=true;
  for(const el of [$('#library'),$('.deck'),elements.selectionBar])el.inert=false;
  if(apply)refreshCatalogView({push:true});else {computeList();renderChrome();requestAnimationFrame(fillViewport)}
  elements.filterOpen.focus({preventScroll:true});
}
function renderDesk(){
  const study=state.study,saved=state.view==='saved',colors=state.view==='colors';
  $('#results').hidden=study;$('#discover').hidden=!study;
  feedDesk();
  if(study){elements.viewButtons.forEach(b=>b.setAttribute('aria-pressed','false'));renderDiscover()}
  scopesForSearch();boardStudio();
  $('#view-wall').setAttribute('aria-pressed',String(state.view==='wall'));
  const daily=state.collection==='feed';
  $('.browse-tabs').hidden=saved||colors||daily;$('.tab-row').hidden=colors||daily;
  $('#quick-notes').hidden=saved||colors||daily;$('#multi').hidden=colors||state.view==='brands';
  $('#bookmark').hidden=saved;$('#share-view span').textContent=saved?'보드 공유':'공유';
  const title=$('#section-heading');title.hidden=!(colors||saved);
  title.textContent=colors?'브랜드 컬러':'보관함';
  const note=$('#scope-note');note.hidden=daily||!(saved||colors||state.collection==='gdweb'||state.q||state.visual);
  note.textContent=saved?'개인 메모와 저장한 검색은 이 브라우저에 보관합니다.':colors?'대표색을 확인한 회사만 표시합니다.':state.visual?'이 기기에서만 분석했습니다. 색과 밝기 배치가 가까운 순서입니다.':state.collection==='gdweb'?'선정 기록은 원본 연결 상태에 따라 미리보기만 제공될 수 있습니다.':'회사명 · 요소 문구 · 태그 · 화면 글자 '+Object.keys(catalogRuntime.manifest.ocr||{}).length+'장';
  $('#reset-visible').hidden=!(state.q||state.brand||activeFilterCount()||state.kind!=='all'||(daily?state.feedSource||state.feedDays||state.freshOnly:state.collection!=='all')||state.visual||state.unseen||state.sort!==(daily?'recent':'recommended'));
  syncFilterLayout();
  const quick=$('#quick-presets');quick.replaceChildren();quick.hidden=saved||colors||daily||(!state.q&&state.kind==='all');
  if(!quick.hidden)for(const [label,patch] of [['첫 화면',{...kindPatch('layout'),parts:['hero']}],['입력 폼',{...kindPatch('layout'),parts:['form']}],['버튼',kindPatch('button')],['모바일',{devices:['mobile']}],['PC',{devices:['desktop']}]]){
    const active=(patch.devices&&currentIntent().tokens.some(([k,v])=>k==='variant'&&v===patch.devices[0]))||Object.entries(patch).every(([k,v])=>JSON.stringify(state[k])===JSON.stringify(v));
    quick.append(button('bare',label,()=>setFilter(active?(patch.devices?{devices:[]}:kindPatch('all')):patch),{'aria-pressed':String(active)}));
  }
  elements.filterBadge.textContent=activeFilterCount();elements.filterBadge.hidden=!activeFilterCount();
}
function finishDesk(){
  const row=elements.kindTabs,more=$('#all-types');
  more.hidden=row.scrollWidth<=row.clientWidth+1&&!row.classList.contains('expanded');
  const active=row.querySelector('[aria-pressed=true]');
  if(active&&!row.classList.contains('expanded'))row.scrollLeft=Math.max(0,active.offsetLeft+(active.offsetWidth-row.clientWidth)/2);
}
function setupDesk(){
  let timer;
  const run=()=>{
    clearTimeout(timer);if(composing)return;typingSearch=false;
    const text=elements.search.value.trim();
    if(/^#?[a-f0-9]{6}$/i.test(text)&&/[0-9#]/.test(text)){
      elements.search.value='';setFilter({color:'#'+text.replace('#','').toLowerCase(),q:''});
    }else if(text!==state.q||state.study)setFilter({q:text});
  };
  elements.search.addEventListener('compositionstart',()=>{clearTimeout(timer);composing=true});
  elements.search.addEventListener('compositionend',()=>{composing=false;clearTimeout(timer);timer=setTimeout(run,150)});
  elements.search.addEventListener('input',()=>{clearTimeout(timer);typingSearch=true;if(!composing)timer=setTimeout(run,180)});
  elements.search.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)run()});
  $('#discover-tab').onclick=openFeed;$('#quick-notes').onclick=()=>showNotes('search');
  $('#view-wall').onclick=()=>switchView('wall');
  $('#all-types').onclick=e=>{e.currentTarget.setAttribute('aria-expanded',String(elements.kindTabs.classList.toggle('expanded')));finishDesk()};
  $('#bookmark').onclick=snapshotQuery;
  $('#studio-close').onclick=closeStudio;closeOnBackdrop($('#studio-dialog'));
  $('#multi').onclick=()=>{if(selecting||state.selection.size)clearSelection();else{selecting=true;updateSelectionBar()}};
  $('#visual-open').onclick=()=>{
    const c=studio('이미지로 찾기');
    c.append(make('p','','색상과 명암 구성을 이 기기에서 비교합니다. 사진은 업로드하거나 저장하지 않습니다.'),button('primary-button','이미지 선택',()=>$('#image-file').click()));
  };
  $('#image-file').onchange=async ev=>{
    const file=ev.target.files[0];ev.target.value='';if(!file)return;
    try{const visual=await visualSample(file);closeStudio();setFilter({...structuredClone(DEFAULT_FILTERS),visual})}
    catch{toast('20MB 이하의 PNG, JPG, WebP, GIF를 선택해 주세요.','error')}
  };
}
function setupReferenceTools(){
  wideFilters=window.matchMedia('(min-width: 981px)');
  wideFilters.addEventListener('change',()=>{
    const inPanel=elements.filterPanel.contains(document.activeElement);
    if(filterDraft)closeFilters(false);
    syncFilterLayout();
    if(inPanel)(elements.filterPanel.inert?elements.filterOpen:elements.filterClose).focus({preventScroll:true});
  });
  $('#filter-clear').onclick=resetFilters;
  $('#filter-scrim').onclick=()=>closeFilters(false);
  $('#panel-apply').onclick=()=>closeFilters(true);
  $('#panel-reset').onclick=()=>previewFilters({...structuredClone(DEFAULT_FILTERS),view:state.view,board:state.board,visual:null,...(state.collection==='feed'?{collection:'feed',sort:'recent'}:{})});
  document.addEventListener('keydown',event=>{
    if(!filterDraft)return;
    if(event.key==='Escape'){event.preventDefault();closeFilters(false);return}
    if(event.key!=='Tab')return;
    const controls=[...elements.filterPanel.querySelectorAll('button,input,select,summary,a[href]')].filter(el=>!el.disabled&&el.getClientRects().length);
    const first=controls[0],last=controls.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}
    if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
  });
  $('#collection-nav').onclick=e=>{
    const b=e.target.closest('[data-collection]');if(!b)return;
    const collection=b.dataset.collection;
    setFilter({collection,brand:'',featuredGroup:'all',featuredYear:'all',materialOnly:false,...(collection==='brands'&&state.kind==='showcase'?kindPatch('all'):{})});
  };
  $('#collection-year').onchange=e=>setFilter({featuredYear:e.target.value});
  $('#collection-region').onchange=e=>setFilter({featuredGroup:e.target.value});
  $('#recent-open').onclick=openRecentReferences;$('#recent-close').onclick=()=>$('#recent-dialog').close();closeOnBackdrop($('#recent-dialog'));
  $('#share-view').onclick=()=>{
    if(state.view==='saved')return state.list.length?boardExport():toast('먼저 보드에 자료를 추가해 주세요.');
    if(state.visual||state.unseen||state.following||state.freshOnly)return toast('이 기기에만 있는 조건은 공유할 수 없습니다. 해당 조건을 해제해 주세요.');
    writeUrl();copyText(location.href,'검색어와 필터가 포함된 링크를 복사했습니다.');
  };
  $('#reset-visible').onclick=resetFilters;$('#search-clear').onclick=()=>{typingSearch=false;elements.search.value='';setFilter({q:''});elements.search.focus()};
  $('#retry-library').onclick=()=>location.reload();
}
