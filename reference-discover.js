/* Curated records point to archived previews, not screenshots from today's live sites. */
const spreads=[
  [[26129,'Paris by Emily','여행','사진 속 빈 공간에 제목을 놓는 법'],[26130,'Superlocaldesign','스튜디오','한 가지 색으로 인상을 남기는 법'],[26381,'Snow Peak','아웃도어','제품의 실루엣을 살리는 여백']],
  [[26329,'맨션브릿지','공간','실내 조명의 색으로 만든 깊이'],[26422,'ASICS','스포츠','시선이 달리는 방향과 타이포그래피'],[26347,'엘리시안','여행','풍경을 넓게 보여 주는 구도']],
  [[26355,'AMPEL','브랜딩','대비가 강한 글자의 리듬'],[26289,'소개왕김혜지','서비스','아이콘 하나로 전달하는 감정'],[26336,'KT&G','기업','입체적인 재질과 가벼운 배경']]
];
const problems=['사진과 제목 중 무엇이 먼저 읽힐까?','공간의 깊이를 한 장에 담으려면?','색과 형태만으로 브랜드를 알릴 수 있을까?'];
const searches=[
 [
  "금융권 모바일 웹 첫 화면",
  "kind=layout&part=hero&cat=금융&device=mobile"
 ],
 [
  "모바일 금융 버튼",
  "kind=button&cat=금융&device=mobile"
 ],
 [
  "장기렌트·국내 렌터카 모바일 첫 화면",
  "kind=layout&cat=장기렌트_리스,렌터카_국내&part=hero&device=mobile"
 ],
 [
  "차량 대여 검색과 입력 폼",
  "kind=layout&cat=장기렌트_리스,렌터카_국내&part=form"
 ],
 [
  "모바일 햄버거 메뉴",
  "kind=layout&part=nav&device=mobile"
 ],
 [
  "모바일 플로팅 UI",
  "kind=layout&part=floating&device=mobile"
 ],
 [
  "모바일 팝업",
  "kind=layout&part=popup&device=mobile"
 ],
 [
  "라인 스타일의 알약형 버튼",
  "kind=button&bv=outline&bs=pill"
 ],
 [
  "로그인 문구가 들어간 버튼",
  "kind=button&q=로그인"
 ],
 [
  "PC에서 보는 AI 서비스의 첫 화면",
  "kind=layout&cat=AI_서비스&part=hero&device=desktop"
 ],
 [
  "글로벌 SaaS의 구성 섹션",
  "kind=layout&cat=글로벌_SaaS&part=section"
 ],
 [
  "2026년 일본 웹 선정작",
  "kind=showcase&collection=gdweb&year=2026&group=일본 웹"
 ],
 [
  "어두운 톤의 첫 화면",
  "kind=layout&part=hero&tone=dark"
 ],
 [
  "국내 사이트의 푸터",
  "kind=layout&part=footer&region=KR"
 ],
 [
  "헤더에 쓰인 아이콘",
  "kind=icon&area=header"
 ],
 [
  "브라우저 탭 파비콘",
  "kind=favicon"
 ],
 [
  "모바일 카드",
  "kind=layout&part=card&device=mobile"
 ],
 [
  "2025년 모던한 디자인 선정작",
  "kind=showcase&collection=gdweb&year=2025&q=모던한"
 ]
];
const sources=[
 [
  "Mobbin",
  "https://mobbin.com/changelog/2026-08-05-a-better-way-to-search",
  "검색어 한 번으로 화면·흐름·섹션을 찾고 화면 속 텍스트를 강조한다."
 ],
 [
  "WWIT",
  "https://wwit.design/component/input",
  "국내 서비스의 업종, 패턴, 입력 요소를 구별해 탐색한다."
 ],
 [
  "Curated",
  "https://curated.design/",
  "무엇을 만들고 있는지 물으며 사이트와 섹션 탐색을 연결한다."
 ],
 [
  "Lapa Ninja",
  "https://www.lapa.ninja/",
  "섹션 외에 헤드라인, OG 이미지, 모션, 글꼴을 각각 살펴볼 수 있다."
 ],
 [
  "Navbar Gallery",
  "https://www.navbar.gallery/",
  "내비게이션을 기기, 유형, 스타일로 나눠 볼 수 있다."
 ],
 [
  "Footer.design",
  "https://www.footer.design/",
  "푸터만 모아 그리드, 타이포그래피 크기, 일러스트 등으로 나눈다."
 ],
 [
  "Cosmos",
  "https://www.cosmos.so/",
  "색상 검색과 유사 요소 탐색, 협업 컬렉션을 한곳에 둔다."
 ],
 [
  "Milanote",
  "https://milanote.com/product/moodboarding",
  "무드보드에 메모와 다양한 자료를 넣고 템플릿, 공유, PDF 출력으로 이어간다."
 ],
 [
  "Design Spells",
  "https://designspells.com/",
  "서비스별 짧은 상호작용과 작은 디테일에 집중한다."
 ],
 [
  "Web Design Museum",
  "https://www.webdesignmuseum.org/",
  "시대별 웹사이트 갤러리와 주제별 전시를 운영한다."
 ],
 [
  "Landingfolio",
  "https://www.landingfolio.com/",
  "페이지 영감과 컴포넌트 탐색 경로가 구분된다."
 ],
 [
  "Awwwards",
  "https://www.awwwards.com/websites/",
  "분야와 표현 방식, 어워드 등 다양한 관점을 제공한다."
 ]
];
const weekIndex=Math.floor((Date.now()-Date.UTC(2026,11,14))/(7*86400000));
let weekly=((weekIndex%spreads.length)+spreads.length)%spreads.length;
let spreadIndex=0,studyTab='week';
function editionVisible(){
  return state.view==='wall'&&!state.study&&!state.q&&!state.brand&&!state.visual&&state.collection==='all'&&!activeFilterCount()&&state.kind==='all'&&state.sort==='recommended'&&!state.following&&!state.materialOnly&&!state.purpose;
}
function editorialItems(n){
  return spreads[n].map(([id])=>state.rowBySlug.get('gdweb-'+id)?.items.find(i=>i.kind==='showcase')).filter(Boolean);
}
function editorialGrid(n,notes){
  const grid=make('div','editorial-grid');
  spreads[n].forEach(([id,title,industry,caption],j)=>{
    const card=button('feature','',async()=>{
      if(!state.rowBySlug.has('gdweb-'+id))await ensureAllRows();
      const list=editorialItems(n),index=list.findIndex(i=>i.row.slug==='gdweb-'+id);
      if(index>=0)openViewer(list,index);else toast('연결을 확인하고 다시 시도해 주세요.','error');
    });
    const crop=make('span','crop'),img=make('img');
    img.src='gdweb-previews/'+id+'.webp';img.alt='';img.fetchPriority='high';crop.append(img);
    const line=make('span','byline');
    line.append(make('strong','',title),make('span','',industry),icon('arrow-up-right'));
    card.append(crop,line);if(notes)card.append(make('p','',caption));
    grid.append(card);
  });return grid;
}
function loadEdition(){
  const section=$('#edition');section.hidden=!editionVisible();if(section.hidden||section.childElementCount)return;
  const bar=make('div','edition-bar'),count=make('span','fraction'),pager=make('div','pager');
  const show=n=>{
    spreadIndex=(n+spreads.length)%spreads.length;count.textContent='0'+(spreadIndex+1)+' / 03';
    section.replaceChildren(bar,editorialGrid(spreadIndex,false));
  };
  pager.append(count);
  for(const [d,dir,title]of [[-1,'left','이전 셀렉션'],[1,'right','다음 셀렉션']]){
    const b=button('bare','',()=>show(spreadIndex+d),{'aria-label':title});b.append(icon('arrow-'+dir));pager.append(b);
  }
  bar.append(make('h1','','에디터 셀렉션'),make('span','edition-kicker',"Editor's Picks"),pager);
  show(spreadIndex);
}
async function ensureAllRows(){
  const m=catalogRuntime.manifest;if(!m)return;
  await Promise.allSettled(m.groups.filter(g=>!catalogRuntime.loaded.has(g.id)).map(async g=>hydrateCatalog(g,await cachedCatalogFile(g.browse.path))));
}
function presetPatch(search){
  const p=new URLSearchParams(search),patch=structuredClone(DEFAULT_FILTERS);
  for(const [name,key]of Object.entries({q:'q',kind:'kind',collection:'collection',group:'featuredGroup',year:'featuredYear'}))if(p.has(name))patch[key]=p.get(name);
  for(const [name,param]of Object.entries(LIST_PARAMS))if(p.has(param))patch[name]=p.get(param).split(',');
  return patch;
}
function usePreset(index){
  const patch=presetPatch(searches[index][1]);
  // Recipes are complete searches. Inline quick controls preserve the current device.
  state.visual=null;setFilter(patch);
}
function showNotes(tab){
  studyTab=tab;
  if(state.study){writeUrl(true);renderDiscover()}else setFilter({study:true});
}
let studyVersion=0;
async function renderDiscover(){
  const box=$('#discover'),version=++studyVersion;box.replaceChildren();
  const nav=make('div','study-nav');
  for(const [key,label] of [['week','이번 주 과제'],['search','검색 모음'],['services','참고 서비스'],['quality','수집 현황']]){
    nav.append(button('bare',label,()=>showNotes(key),{'aria-pressed':String(key===studyTab)}));
  }
  box.append(nav);
  await ensureAllRows();if(version!==studyVersion||!state.study)return;
  if(studyTab==='week'){
    box.append(make('h1','',problems[weekly]),editorialGrid(weekly,true));
    const row=make('div','actions-line'),items=editorialItems(weekly);
    row.append(button('primary-button','세 화면 비교하기',()=>openCompare(items)),button('quiet-button','보드에 담기',()=>openBoardDialog(items)));
    const exercises=[
      ['제목이 사진 속 인물과 겹치지 않는지 확인하세요.','같은 사진 위에서 제목을 양쪽으로 옮긴 뒤 작은 화면에서 읽히는 단어를 세어 보세요.'],
      ['가장 밝은 곳으로 시선이 쏠리면 안내 문구를 놓치기 쉽습니다.','대표 사진을 흑백으로 바꾼 뒤 가장 먼저 보이는 요소를 기록해 보세요.'],
      ['색상을 걷어 냈을 때도 형태로 구분되는지 확인하세요.','세 화면을 각각 160px로 줄인 뒤 기억에 남는 형태를 그려 보세요.']
    ];
    box.append(make('p','',exercises[weekly].join(' ')),row,make('h2','','다른 주제'));
    problems.forEach((p,n)=>{if(n!==weekly)box.append(button('quiet-button',p,()=>{weekly=n;renderDiscover()}))});
    box.append(make('h2','','다른 업종에서 찾기'));
    for(const [i,txt] of [[0,'금융 서비스의 첫 화면'],[9,'AI 서비스의 첫 화면'],[2,'렌터카의 첫 화면']])box.append(button('quiet-button',txt,()=>usePreset(i)));
  }else if(studyTab==='search'){
    box.append(make('h1','','무엇을 디자인하고 있나요?'));
    const index=make('div','reference-index');
    searches.forEach(([label],n)=>{
      const row=button('reference-row','',()=>usePreset(n));row.append(make('small','',String(n+1).padStart(2,'0')),make('strong','',label),icon('arrow-up-right'));index.append(row);
    });box.append(index);
  }else if(studyTab==='services'){
    box.append(make('h1','','레퍼런스를 찾는 열두 곳'));
    const index=make('div','reference-index'),ties=[8,3,0,10,4,13,12,16,5,17,9,11];
    sources.forEach(([name,url,desc],n)=>{
      const row=make('article','source-row'),a=link(name,url);a.append(icon('arrow-up-right'));
      row.append(a,make('p','',desc),button('text-button',searches[ties[n]][0]+' 보기',()=>usePreset(ties[n])));index.append(row);
    });box.append(index);
  }else renderQuality(box);
}
function renderQuality(box){
  const m=catalogRuntime.manifest;
  box.append(make('h1','','수집 현황'),make('p','', '마지막 색인 '+m.generatedAt.slice(0,10)+' · 한글 글자 인식 '+Object.keys(m.ocr||{}).length+'장 · 도메인으로 연결한 선정 기록 '+Object.keys(m.links||{}).length+'건'));
  const unique=new Set(state.items.map(i=>i.key)),unknown=state.items.filter(i=>!i.width).length,remote=state.items.filter(isExternalPath);
  box.append(make('p','', '원본 키 중복 '+numberFormat(state.items.length-unique.size)+'건 · 해상도 미확인 '+numberFormat(unknown)+'개 · 외부 원본 '+numberFormat(remote.length)+'개 중 로컬 미리보기 '+numberFormat(remote.filter(i=>i.thumb).length)+'개'));
  const table=make('table','quality');const row=values=>{const tr=make('tr');values.forEach(v=>tr.append(make('td','',String(v))));table.append(tr)};
  row(['업종 / 선정 연도','기록','화면 보유','자료 없음','일부 캡처']);
  const cuts=m.groups.map(g=>{
    const list=catalogRuntime.items.get(g.id)||[],count=new Set(list.map(i=>i.row)).size;
    return [g.year?'GDWEB '+g.year:categoryLabel(g.category),g.rows,g.captures,g.rows-count,list.filter(i=>i.truncated).length];
  });
  cuts.sort((a,b)=>b[3]-a[3]).forEach(row);box.append(table);
  box.append(button('quiet-button','검수 목록 내려받기',()=>saveBlob(new Blob([JSON.stringify(state.items.filter(i=>i.truncated||!i.width||isExternalPath(i)&&!i.thumb).map(i=>({brand:i.row.slug,path:i.path,cut:!!i.truncated,unknown:!i.width,remote:isExternalPath(i)})))],{type:'application/json'}),'검수.json')));
}
function snapshotQuery(){
  if(state.view==='saved'||state.visual)return openQueries();
  const title=prompt('저장할 검색 이름',state.q||elements.resultCount.textContent);if(!title)return;
  const filters=Object.fromEntries(Object.keys(DEFAULT_FILTERS).map(k=>[k,structuredClone(state[k])]));
  const data=state.view==='colors'?state.colorRows.map(r=>r.slug):state.list.map(i=>i.key);
  const seen=Array.from(new Set(data.map(k=>hashString(String(k)))));
  studioPrefs.queries.unshift({title:title.slice(0,50),filters,seen,version:catalogRuntime.manifest.generatedAt});saveStudio();toast('보관함에 검색을 저장했습니다.');
}
function openQueries(){
  const c=studio('저장한 검색');
  if(!studioPrefs.queries.length)c.append(make('p','','검색 후 북마크를 누르면 다음에 추가된 자료만 모아 볼 수 있습니다.'));
  studioPrefs.queries.forEach((entry,n)=>{
    const row=make('div','actions-line');
    const run=only=>{closeStudio();state.visual=null;setFilter({...structuredClone(entry.filters),unseen:only?new Set(entry.seen):null})};
    row.append(button('quiet-button',entry.title,()=>run(false)),button('bare','새 자료만',()=>run(true)),button('bare','삭제',()=>{studioPrefs.queries.splice(n,1);saveStudio();openQueries()}));c.append(row);
  });
}
