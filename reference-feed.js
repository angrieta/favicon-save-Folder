/* Daily reference feed. The data branch has no application code. */
const FEED_ROOT='https://raw.githubusercontent.com/angrieta/favicon-save-Folder/daily-feed/';
const FEED_SOURCES={
  minimal:['Minimal Gallery','minimal.gallery','minimal.gallery'],
  onepage:['One Page Love','onepagelove.com','assets.onepagelove.com'],
  designplus:['디자인플러스','design.co.kr','design-plus.storage.googleapis.com'],
  siteinspire:['Siteinspire','www.siteinspire.com','r2.siteinspire.com'],
  csswinner:['CSS Winner','www.csswinner.com','cdn.csswinner.com']
};
const FEED_SEEN='reference-seen-v1',LAST_SPREAD='reference-last-spread-v1';
const lastSpread=new Set();
try{for(const id of JSON.parse(localStorage.getItem(LAST_SPREAD)||'[]'))lastSpread.add(id)}catch{}
const feed={items:[],local:new Set(),seen:new Set(),checked:'',sources:{},offline:false,position:0,loading:null};
try{feed.seen=new Set(JSON.parse(localStorage.getItem(FEED_SEEN)||'[]'))}catch{}
function feedUrl(value,host){
  const url=new URL(value);
  if(url.origin!=='https://'+host||url.username||url.password)throw Error('Invalid feed host');
  return url.href;
}
function readSnapshot(snapshot){
  if(snapshot?.version!==1||!Number.isFinite(Date.parse(snapshot.checked))||!Array.isArray(snapshot.entries)||!snapshot.entries.length)throw Error('Invalid feed');
  const seen=new Set();
  for(const r of snapshot.entries){
    if(!Object.hasOwn(FEED_SOURCES,r.source)||!/^([a-f0-9]{20})$/.test(r.id)||seen.has(r.id)||
       typeof r.title!=='string'||!r.title.trim()||!Number.isFinite(Date.parse(r.added))||typeof r.added!=='string'||!Array.isArray(r.tags)||!r.tags.every(s=>typeof s==='string')||
       !/^\d{4}-\d\d-\d\d$/.test(r.published)||!Number.isFinite(Date.parse(r.published))||
       !(r.width>0&&r.height>0)||!Array.isArray(r.palette)||!r.palette.every(([h,w])=>/^#[0-9a-f]{6}$/.test(h)&&w>0&&w<=1))throw Error('Invalid entry');
    feedUrl(r.url,FEED_SOURCES[r.source][1]);feedUrl(r.image,FEED_SOURCES[r.source][2]);
    seen.add(r.id);
  }
  return snapshot;
}
function addFeed(snapshot){
  const start=feed.items.length;
  for(const r of snapshot.entries){
    const slug='daily-'+r.id;
    if(state.rowBySlug.has(slug))continue;
    const source=FEED_SOURCES[r.source][0],korean=r.source==='designplus';
    const row=normalizeRow({slug,collection:'feed',company:r.title,page_title:r.title,
      sub:source,page_url:r.url,category:korean?'디자인_소식':'웹_디자인',featured_date:r.published,
      region:korean?'KR':'GLOBAL',design_tags:r.tags,assets:[]});
    row.feedSource=r.source;row.added=r.added;indexRow(row);
    const thumb=(feed.local.has(r.id)?'feed/':FEED_ROOT)+'images/'+r.id+'.webp';
    const item=makeItem(row,{path:r.image,preview_path:thumb,source_url:r.image,source_pages:[r.url],
      type:'showcase',sha256:r.sha,width:r.width,height:r.height,dhash:r.dhash,format:formatOf(r.image),
      label:source,featured_date:r.published},{kind:'showcase',key:slug,dateLabel:'발행일'});
    // These colors and dimensions belong to the preview, not the full image on the publisher's site.
    const stats=r.palette.reduce((a,[hex,weight])=>{
      const [x,y,z]=hexToRgb(hex);
      a.l+=weight*(.2126*x+.7152*y+.0722*z)/255;
      a.c+=weight*(Math.max(x,y,z)-Math.min(x,y,z))/255;return a;
    },{p:r.palette,l:0,c:0,a:0,g:0});
    item.analysis=stats;item.tones=TONE_OPTIONS.filter(t=>t.test(stats)).map(t=>t.id);
    item.rank=0;item.weight=2;item.jitter=hashString(slug)%1000;item.feedId=r.id;
    indexItem(item);row.items.push(item);state.rows.push(row);state.items.push(item);
    state.rowBySlug.set(slug,row);state.itemByKey.set(slug,item);feed.items.push(item);
  }
  feed.checked=snapshot.checked;
  feed.sources=snapshot.sources||{};
  feed.items.sort((a,b)=>b.date.localeCompare(a.date)||b.row.added.localeCompare(a.row.added));
  const count=feed.items.length;
  if(catalogRuntime.manifest?.totals)catalogRuntime.manifest.totals.feed={rows:count,images:count,captures:0,materials:0,layout:0,button:0};
  return count-start;
}
async function requestSnapshot(url){
  const res=await fetch(url,{signal:AbortSignal.timeout(5000),cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer'});
  if(!res.ok)throw Error('Feed '+res.status);
  return readSnapshot(await res.json());
}
async function loadFeed(){
  if(feed.loading)return feed.loading;
  feed.loading=(async()=>{
    const online=requestSnapshot(FEED_ROOT+'index.json').catch(()=>null);
    if(!feed.items.length){
      const seed=await requestSnapshot('feed/index.json').catch(()=>null);
      if(seed){
        feed.local=new Set(seed.entries.map(r=>r.id));
        addFeed(seed);loadEdition();
      }
    }
    const latest=await online;
    feed.offline=!latest;
    if(latest&&(!feed.checked||Date.parse(latest.checked)>=Date.parse(feed.checked))){
      if(addFeed(latest)){feed.position=0;$('#edition').replaceChildren()}
    }
    loadEdition();
  })();
  try{await feed.loading}finally{feed.loading=null}
}
function rememberFeed(item){
  if(!item?.feedId||feed.seen.has(item.feedId))return;
  feed.seen.add(item.feedId);
  try{localStorage.setItem(FEED_SEEN,JSON.stringify([...feed.seen]))}catch{}
  feed.changed=true;
}
function feedPasses(row){
  if(state.collection!=='feed')return true;
  if(state.feedSource&&row.feedSource!==state.feedSource)return false;
  if(state.freshOnly&&feed.seen.has(row.items[0]?.feedId))return false;
  if(state.feedDays&&Date.parse(row.featuredDate)<Math.floor((Date.now()+9*3600000)/86400000)*86400000-(state.feedDays-1)*86400000)return false;
  return true;
}
function openFeed(){
  state.visual=null;
  setFilter({...structuredClone(DEFAULT_FILTERS),collection:'feed',sort:'recent'});
}
function feedImage(img,i){
  img.alt='';img.referrerPolicy='no-referrer';img.loading='lazy';
  img.addEventListener('error',()=>{img.src=i.path},{once:true});img.src=i.thumb;
}
function feedStatus(){
  if(!feed.checked)return '새 자료를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.';
  const d=new Date(Date.parse(feed.checked)+9*3600000).toISOString();
  const ok=Object.values(feed.sources).filter(s=>s?.ok).length;
  return (feed.offline?'저장된 목록 · ':'')+'최근 확인 '+d.slice(0,10).replaceAll('-','.')+' '+d.slice(11,16)+' KST'+(ok<5?' · '+ok+'/5곳 응답':'');
}
function feedDesk(){
  const active=state.collection==='feed',head=$('#feed-tools');
  head.hidden=!active;head.replaceChildren();
  $('#discover-tab').setAttribute('aria-pressed',String(active&&!state.study));
  $('.deck [data-view="wall"]').setAttribute('aria-pressed',String(!state.study&&!active&&['wall','brands'].includes(state.view)));
  $('#discover-tab').classList.toggle('has-fresh',feed.items.some(i=>!feed.seen.has(i.feedId)&&Date.now()-Date.parse(i.row.added)<7*86400000));
  document.body.classList.toggle('feed-mode',active);
  if(!active)return;
  const heading=make('div','feed-heading'),title=make('div');
  title.append(make('h1','','새 자료'),make('p','',feedStatus()));
  const refresh=button('bare','새로고침',async()=>{
    refresh.disabled=true;refresh.textContent='확인 중…';
    await loadFeed();render({keepScroll:true});
    toast(feed.offline?'저장된 목록을 표시합니다.':'공개된 최신 목록을 확인했습니다.');
  });refresh.prepend(icon('arrows-clockwise'));heading.append(title,refresh);
  const nav=make('div','feed-nav'),sources=make('div','feed-sources');
  for(const code of ['',...Object.keys(FEED_SOURCES)]){
    const label=code?FEED_SOURCES[code][0]:'전체';
    const b=button('bare',label,()=>setFilter({feedSource:code}),{'aria-pressed':String(state.feedSource===code)});
    b.append(make('small','',numberFormat(feed.items.filter(i=>!code||i.row.feedSource===code).length)));sources.append(b);
  }
  const options=make('div','feed-options'),days=make('select');days.setAttribute('aria-label','발행 기간');
  for(const [value,label]of [[0,'모든 기간'],[7,'최근 7일'],[30,'최근 30일']])days.append(new Option(label,String(value)));
  days.value=String(state.feedDays);days.onchange=()=>setFilter({feedDays:Number(days.value)});
  const unseen=button('bare','안 본 자료만',()=>setFilter({freshOnly:!state.freshOnly}),{'aria-pressed':String(state.freshOnly)});
  unseen.prepend(icon(state.freshOnly?'check-square':'square'));
  options.append(unseen,days);nav.append(sources,options);head.append(heading,nav);
  const selected=sources.querySelector('[aria-pressed=true]');
  if(selected&&sources.scrollWidth>sources.clientWidth){
    sources.scrollLeft=selected.getBoundingClientRect().left-sources.getBoundingClientRect().left-(sources.clientWidth-selected.offsetWidth)/2;
  }
}
function setupFeed(){
  elements.viewer.addEventListener('close',()=>{
    if(!feed.changed||catalogRuntime.restoring)return;
    feed.changed=false;
    if(!editionVisible()){$('#edition').replaceChildren();feed.position=0}
    else feed.redraw=true;
    if(state.collection==='feed'&&state.freshOnly)render({keepScroll:true});
  });
  // Refresh long-lived tabs once the daily check is due without moving a reader's cards.
  let last=Date.now();
  document.addEventListener('visibilitychange',async()=>{
    if(document.hidden||anyDialogOpen()||filterDraft||Date.now()-last<3600000)return;
    last=Date.now();
    const before=feed.items.length;await loadFeed();
    if(anyDialogOpen()||filterDraft||!catalogRuntime.manifest)return;
    if(before!==feed.items.length&&window.scrollY>200)toast('새 자료가 추가됐습니다. 새 자료 탭에서 확인하세요.');
    else if(state.collection==='feed'||editionVisible())render({keepScroll:true});
  });
}
function editionVisible(){
  return state.view==='wall'&&!state.study&&!state.q&&!state.brand&&!state.visual&&state.collection==='all'&&!activeFilterCount()&&state.kind==='all'&&state.sort==='recommended'&&!state.following&&!state.materialOnly&&!state.purpose&&!state.unseen;
}
function newSpreads(){
  // Prefer recent, unread work, with a spread of publishers rather than adjacent identical cards.
  const priority=i=>(feed.seen.has(i.feedId)?2:0)+Number(lastSpread.has(i.feedId));
  const queue=feed.items.slice().sort((a,b)=>priority(a)-priority(b)).slice(0,42);
  const groups=[];
  while(queue.length>=3&&groups.length<10){
    const group=[];
    for(let n=0;n<3;n++){
      const k=queue.slice(0,9).findIndex(i=>!group.some(j=>j.row.feedSource===i.row.feedSource));
      group.push(queue.splice(Math.max(0,k),1)[0]);
    }
    groups.push(group);
  }
  return groups;
}
function loadEdition(){
  const section=$('#edition');section.hidden=!editionVisible()||feed.items.length<3;
  if(section.hidden&&feed.redraw){section.replaceChildren();feed.position=0;feed.redraw=false}
  if(section.hidden||section.childElementCount)return;
  const groups=newSpreads(),bar=make('div','edition-bar'),count=make('span','fraction'),pager=make('div','pager');
  const show=n=>{
    feed.position=(n+groups.length)%groups.length;
    const list=groups[feed.position],grid=make('div','editorial-grid');feed.featured=new Set(list);
    count.textContent=String(feed.position+1).padStart(2,'0')+' / '+String(groups.length).padStart(2,'0');
    list.forEach((i,j)=>{
      const card=button('feature','',()=>openViewer(list,j)),crop=make('span','crop'),img=make('img');
      feedImage(img,i);img.loading='eager';img.fetchPriority='high';crop.append(img);
      const line=make('span','byline'),company=make('strong','',i.row.company);company.title=i.row.company;
      line.append(company,make('span','',i.row.sub),icon('arrow-up-right'));card.append(crop,line);grid.append(card);
    });
    section.replaceChildren(bar,grid);
    for(const i of list){lastSpread.delete(i.feedId);lastSpread.add(i.feedId)}
    while(lastSpread.size>24)lastSpread.delete(lastSpread.values().next().value);
    try{localStorage.setItem(LAST_SPREAD,JSON.stringify([...lastSpread]))}catch{}
  };
  pager.append(count);
  for(const [d,dir,label] of [[-1,'left','이전 자료'],[1,'right','다음 자료']]){
    const b=button('bare','',()=>show(feed.position+d),{'aria-label':label});b.append(icon('arrow-'+dir));pager.append(b);
  }
  const all=button('bare see-feed','전체 보기',openFeed);all.append(icon('arrow-up-right'));
  bar.append(make('h1','','새로 들어온 작업'),all,pager);show(feed.position);
}
