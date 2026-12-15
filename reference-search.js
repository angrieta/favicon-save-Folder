// Plain-language queries are compiled once. Keep explicit filters independent.
const fold = value => String(value??"").normalize("NFKC").toLowerCase().replace(/[\s._·/–-]+/g,"");
const PURPOSES = {
  신청:/신청(?!자)|(?<!미)가입(?!사실)|\bregister\b|\bsign *up\b|\bjoin\b(?! the chat)/i, 예약:/예약|대여|항공권|\bbooking\b|book now|check[ -]?in\b/i,
  상담:/상담|문의|챗봇|연락|contact|support|talk to/i, 구매:/구매(?!\s*상담)|결제(?!금액)|장바구니|\b(buy|shop|checkout)\b/i,
  비교:/비교|가격|요금|견적|pricing|compare/i, 로그인:/로그인|sign *in|log *in/i,
  다운로드:/다운로드|앱 받기|download|app store/i, 탐색:/검색|찾기|검색창|\bsearch\b|\bfind\b(?! out more)/i
};
const QUERY_GROUPS = {
  kind:{
    button:"버튼 CTA button 버튼류",layout:"레이아웃 layout",logo:"로고 logo",
    banner:"배너 banner",icon:"아이콘 icon 메뉴아이콘",social:"og 소셜공유",
    favicon:"파비콘 favicon",appicon:"앱아이콘 appicon",showcase:"선정작 선정화면 디자인사례",photo:"사진 콘텐츠",graphic:"그래픽"
  },
  part:{
    hero:"히어로 hero 첫화면 메인화면",page:"전체페이지 전체화면 풀페이지",nav:"내비게이션 네비게이션 gnb 햄버거 메뉴",
    form:"입력폼 폼 form",footer:"푸터 footer",header:"헤더 header",section:"섹션 section",
    tab:"탭 tab",floating:"플로팅 고정바",popup:"팝업 모달",card:"카드형 card"
  },
  variant:{mobile:"모바일 mobile 스마트폰",desktop:"데스크톱 데스크탑 pc desktop"},
  shape:{pill:"알약형 알약 캡슐 pill",square:"각진 사각형",rounded:"라운드 둥근 둥글게"},
  style:{outline:"외곽선 라인 아웃라인 outline",filled:"채움 filled",text:"텍스트형"},
  tone:{dark:"다크 어두운 dark",light:"라이트 밝은 light",muted:"차분한 무채색 muted",vivid:"선명한 vivid"},
  region:{KR:"국내 한국",GLOBAL:"해외 글로벌"},
  collection:{gdweb:"gdweb 지디웹",brands:"브랜드자료"},
  color:{blue:"파랑 파란 파란색 블루 blue",red:"빨강 빨간 빨간색 레드 red",black:"블랙 검정 검은 검정색 black",white:"하얀 흰색 흰 화이트 white",green:"그린 초록 초록색 녹색 green",purple:"퍼플 보라 보라색",orange:"오렌지 주황 주황색",yellow:"노랑 노란 노란색",pink:"핑크 분홍 분홍색"}
};
const queryDictionary = new Map();
for (const [type,group] of Object.entries(QUERY_GROUPS))
  for(const [value,aliases] of Object.entries(group)) for(const a of aliases.split(' '))queryDictionary.set(fold(a),[type,value]);
const colorFamilies=new Map();
function familyOf(hex) {
  if(colorFamilies.has(hex))return colorFamilies.get(hex);
  if(!/^#[\da-f]{6}$/i.test(hex))return '';
  const [r,g,b]=hexToRgb(hex),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
  const h=(max===r?(g-b)/d:max===g?2+(b-r)/d:4+(r-g)/d)*60;
  const hue=(h+360)%360;
  const family=max<55?'black':d<26?min>205?'white':'gray':hue<14||hue>=347?'red':hue<42?'orange':hue<72?'yellow':hue<175?'green':hue<260?'blue':hue<300?'purple':'pink';
  colorFamilies.set(hex,family);return family;
}
function joinSearchWords(raw){return raw.replace(/첫\s*화면|메인\s*화면|전체\s*(화면|페이지)|앱\s*아이콘|메뉴\s*아이콘|소셜\s*공유|입력\s*폼|고정\s*바|장기\s*렌트|카드\s*신청|더\s*알아보기|토스\s*뱅크|toss\s+bank/gi,s=>fold(s));}
function removeQueryTokens(types){
  const q=currentIntent();
  if(q.literal||!q.tokens.some(([k])=>types.includes(k)))return state.q;
  const drop=new Set(q.tokens.filter(([k])=>types.includes(k)).map(t=>t[2]));
  return joinSearchWords(state.q).split(/\s+/).filter(w=>!drop.has(fold(w))).join(' ');
}
// A button click supersedes only conflicting query tokens.
function reconcileIntent(patch){
  if(!state.q||Object.hasOwn(patch,'q')||patch.view)return patch;
  const remove=[];
  if(patch.kind)remove.push('kind','part','shape','style');
  if(patch.devices)remove.push('variant');
  if(patch.parts)remove.push('part');
  if(patch.collection)remove.push('collection');
  if(patch.cats)remove.push('cat');
  if(patch.regions)remove.push('region');
  if(patch.tones)remove.push('tone');
  if(patch.color)remove.push('color');
  const q=removeQueryTokens(remove);
  return q===state.q?patch:{...patch,q};
}
function parseIntent(value) {
  const raw=String(value||'').trim().toLowerCase(),terms=[],tokens=[];
  if(/^".+"$/.test(raw))return {raw,terms:[fold(raw.slice(1,-1))],tokens,literal:true};
  const source=joinSearchWords(raw);
  for(let word of source.split(/\s+/).filter(Boolean)){
    if(/^[ㄱ-ㅎ]+$/.test(word)){tokens.push(['initials',word,word]);continue;}
    word=fold(word);
    if(!word)continue;
    let hit=queryDictionary.get(word);
    if(!hit){
      const cat=CATEGORY_ORDER.find(c=>fold(c)===word||c.split('_').some(a=>fold(a)===word&&a!=='서비스')||c==='금융'&&word==='금융권');
      if(cat)hit=['cat',cat];
    }
    if(hit)tokens.push([...hit,word]);else terms.push(({tossbank:'토스뱅크',naver:'네이버',kakaobank:'카카오뱅크',bccard:'bc카드'})[word]||word);
  }
  return {raw,terms,tokens};
}
function indexRow(row){
  row._name=fold(row.company);
  row._search=fold(row.search+' '+row.slug+' '+(row.fonts||[]).join(' '));
}
function indexItem(i){
  i._text=fold(i.label);
  i.intent=Object.keys(PURPOSES).filter(k=>PURPOSES[k].test(i.label||''));
}
function matchToken([type,v],row,i) {
  switch(type){
    case 'initials':return row.initials.includes(v);
    case 'cat':return row.category===v||row.linkedCategory===v;
    case 'collection':case 'region':return row[type]===v;
    case 'shape':return i?.style?.shape===v;
    case 'style':return i?.style?.variant===v;
    case 'tone':return i?.tones?.includes(v);
    case 'color':return (i?paletteFor(i):brandSwatches(row.colors).map(s=>[s.hex,1])).some(([hex,w])=>w>=.06&&familyOf(hex)===v);
    default:return i?.[type]===v;
  }
}
function matchSearch(row,item,query) {
  if(!query.raw)return true;
  for(const token of query.tokens)if(!matchToken(token,row,item))return false;
  for(const t of query.terms)if(!row._search?.includes(t)&&!item?._text?.includes(t)&&!item?.ocrText?.includes(t))return false;
  return true;
}
function currentIntent(){
  if(state.intent?.input!==state.q)state.intent={...parseIntent(state.q),input:state.q};
  return state.intent;
}
function searchReason(i){
  const term=currentIntent().terms[0];if(!term)return '';
  if(i.row._name?.includes(term))return '회사명';
  if(i._text?.includes(term))return i.kind==='button'?'버튼 문구':'요소 이름';
  if(i.ocrText?.includes(term))return '화면 속 글자';
  return (i.row.tags||[]).some(t=>fold(t).includes(term))?'태그':'사이트 정보';
}
function paletteFor(i){return i.signature?.[0]||i.analysis?.p||[]}
function digestFor(i){return i.signature?.[1]||i.dhash||''}
function useSignatures(group){
  const entries=catalogRuntime.features?.[group];
  if(!entries)return;
  (catalogRuntime.items.get(group)||[]).forEach((i,n)=>{i.signature=entries[n];delete i.labs});
}
async function loadSignatures(){
  const file=catalogRuntime.manifest?.features;
  if(!file)return ensureCatalogDetails([...catalogRuntime.loaded]);
  if(catalogRuntime.features)return;
  catalogRuntime.features=await cachedCatalogFile(file.path);
  for(const id of catalogRuntime.loaded)useSignatures(id);
}
function mixResults(items){
  // One asset per brand in the first spread. Fill empty slots from the remaining queue.
  let order=['hero','section','showcase','hero','section','button','nav','showcase','section','logo','hero','button'];
  const used=new Set(),leaders=[],seen=new Set();
  const featured=state.collection==='all'?feed.featured:null;
  if(state.collection==='all'&&feed.items.length){
    const available=new Set(items.filter(i=>i.feedId&&!featured?.has(i)));
    for(const i of feed.items){
      if(!available.has(i)||feed.seen.has(i.feedId))continue;
      used.add(i);seen.add(i.row.slug);leaders.push(i);
      if(leaders.length===2)break;
    }
  }
  for(const kind of order){
    const nominee=items.find(i=>!featured?.has(i)&&(i.part||i.kind)===kind&&!seen.has(i.row.slug)&&(!isExternalPath(i)||i.thumb)&&i.width>0);
    if(nominee){used.add(nominee);seen.add(nominee.row.slug);leaders.push(nominee)}
  }
  // Keep long runs of a single asset type out of subsequent screens as well.
  const lanes=new Map();
  for(const i of items)if(!used.has(i)&&!featured?.has(i)){
    const lane=i.part||i.kind;
    if(!lanes.has(lane))lanes.set(lane,[]);
    lanes.get(lane).push(i);
  }
  const cursor=new Map();
  for(let round=0;round<6;round++){
    for(const k of ['banner','hero','section','card','showcase','photo','header','banner','logo','nav','button','hero','social','page','icon']){
      const n=cursor.get(k)||0,entry=lanes.get(k)?.[n];
      if(!entry)continue;
      cursor.set(k,n+1);used.add(entry);leaders.push(entry);
    }
  }
  return leaders.concat(items.filter(i=>!used.has(i)));
}
function isExternalPath(i){return /^https?:\/\//i.test(i.path)}
function queryScore(i,t){
  if(!t)return 0;
  return i.row._name===t?0:i._text===t?1:i.row._name?.startsWith(t)?2:i._text?.includes(t)?3:4;
}
function relaxedSearch(){
  const box=$('#alternatives');box.replaceChildren();
  if(state.view==='saved'&&!boardItems().length)return;
  const suggestions=[];
  const attempt=(title,patch)=>{
    const prev={};for(const k in patch)prev[k]=state[k];
    Object.assign(state,patch);
    let count=0;
    try {
      const dims=DIMENSIONS.filter(d=>d.active());
      if(state.view==='colors')count=state.rows.filter(r=>matchesQuery(r)&&r.colors&&(!state.cats.length||state.cats.includes(r.category))&&(!state.regions.length||state.regions.includes(r.region))).length;
      else {const brands=new Set();for(const i of baseItems())if(visibleByHistory(i)&&matchesItem(i)&&dims.every(d=>d.pass(i))&&(state.view!=='brands'||coveragePasses(i.row))){
        if(state.view==='brands')brands.add(i.row);else count++;
      }if(state.view==='brands')count=brands.size;}
    }finally{Object.assign(state,prev)}
    if(count)suggestions.push([title,patch,count]);
  };
  const words=state.q.trim().split(/\s+/);
  if(words.length>1)words.slice(0,5).forEach((w,n)=>attempt('‘'+w+'’ 제외',{q:words.filter((_,j)=>j!==n).join(' ')}));
  for(const [key,title] of Object.entries({devices:'기기',cats:'업종',parts:'구성',tones:'톤',regions:'지역',bvariants:'형태',bshapes:'모서리',ratios:'비율',formats:'파일 형식',minWidth:'해상도',color:'색상',purpose:'목적'})){
    if(state[key]?.length||state[key]>0)attempt(title+' 해제',{[key]:DEFAULT_FILTERS[key]});
  }
  if(state.kind!=='all')attempt('모든 유형',kindPatch('all'));
  if(state.brand)attempt('모든 회사',{brand:''});
  if(state.collection!=='all')attempt('전체 자료',{collection:'all',featuredYear:'all',featuredGroup:'all'});
  if(state.q)attempt('검색어 지우기',{q:''});
  suggestions.slice(0,3).forEach(([label,patch,n])=>box.append(button('quiet-button',label+' · '+numberFormat(n)+'개',()=>setFilter(patch))));
}
function kindPatch(kind){return {kind,parts:[],bvariants:[],bshapes:[],areas:[]}}
function scopesForSearch(){
  const bar=$('#search-hints'),query=currentIntent();bar.replaceChildren();bar.hidden=!query.raw;
  if(!query.raw)return;
  query.tokens.forEach(([type, ,word])=>{
    const b=button('bare word',word,()=>setFilter({q:removeQueryTokens([type])}),{'aria-label':word+' 검색 조건 해제'});
    b.append(icon('x'));bar.append(b);
  });
  if(query.terms.length)bar.append(make('span','find-label','문구 · '+query.terms.join(' ')));
  if(!query.literal&&query.tokens.length)bar.append(button('text-button','문구 그대로 찾기',()=>setFilter({q:'"'+state.q+'"'})));
  if(query.literal)bar.append(button('text-button','조건으로 찾기',()=>setFilter({q:state.q.slice(1,-1)})));
}
