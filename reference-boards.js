// Private annotations, saved searches and follows stay on the current device.
const STUDIO_KEY='reference-workspace-1';
const studioPrefs={follow:[],queries:[],notes:{},sections:{},lite:false};
try{Object.assign(studioPrefs, JSON.parse(localStorage.getItem(STUDIO_KEY)||'{}'));}catch{}
function saveStudio(){
  try{localStorage.setItem(STUDIO_KEY, JSON.stringify(studioPrefs));}
  catch{toast('기기 저장 공간을 확인해 주세요. 마지막 변경을 저장하지 못했습니다.','error')}
}
function builtInBoard(id){return [ALL_BOARD,HEART_BOARD,UNFILED].includes(id)}
function customBoard(){return !builtInBoard(state.board)&&!!state.boards[state.board]&&!state.boards[state.board].deleted}
function isOnBoard(r,id){
  if(!r)return false;
  const boards=r.boards||[];
  if(id===HEART_BOARD)return r.selected;
  if(id===ALL_BOARD)return !!r.selected||boards.some(b=>!state.boards[b]?.deleted);
  if(id===UNFILED)return r.selected&&!boards.some(b=>!state.boards[b]?.deleted);
  return boards.includes(id);
}
function resolveSaved(key,r){
  return state.rowBySlug.get(r?.origin)?.items.find(i=>i.key===key)||state.itemByKey.get(key)||state.itemByKey.get(r?.asset?.path);
}
function findOrigin(key){return resolveSaved(key,{origin:new URLSearchParams(location.search).get('origin')})}
function followButton(row,long=false){
  const b=button('follow', '',ev=>{
    ev.stopPropagation();
    const list=studioPrefs.follow,index=list.indexOf(row.slug);
    if(index<0)list.push(row.slug);else list.splice(index,1);
    saveStudio();paint();
    toast(index<0?'보관함의 관심 브랜드에 담았습니다.':'관심 브랜드에서 제외했습니다.');
    if(state.following)render({keepScroll:true});
  });
  function paint(){
    const on=studioPrefs.follow.includes(row.slug);
    b.replaceChildren(icon(on?'bookmark-simple-fill':'bookmark-simple'),long?(on?'관심 브랜드 해제':'관심 브랜드에 추가'):'');
    b.setAttribute('aria-pressed',String(on));b.title=row.company+' 관심 브랜드 '+(on?'해제':'추가');b.setAttribute('aria-label',b.title);
  }
  paint();return b;
}
function orderBoard(items){
  const order=new Map((state.boards[state.board].order||[]).map((key,n)=>[key,n]));
  return items.sort((a,b)=>(order.get(a.key)??Infinity)-(order.get(b.key)??Infinity));
}
function changeBoard(items){
  Object.assign(state.boards[state.board],{order:items.map(i=>i.key),updatedAt:new Date().toISOString()});
  state.sort='recommended';savedChanged();
}
function attachBoardAction(tile,item,index){
  const row=make('div','board-note'),notes=studioPrefs.notes[state.board]||{};
  const parts=studioPrefs.sections[state.board]||{};
  if(parts[item.key])row.append(make('strong','flow-part',parts[item.key]));
  const edit=button('bare note-edit',notes[item.key]||'구역 · 메모 추가',()=>{
    const c=studio('저장한 이유 · '+item.row.company);
    const input=make('textarea');input.maxLength=500;input.placeholder='참고할 점이나 다음 작업을 적어 두세요.';input.value=notes[item.key]||'';
    const part=make('input','flow-field');part.maxLength=40;part.placeholder='구역 이름을 입력하거나 선택하세요';part.value=parts[item.key]||'';part.setAttribute('list','flow-suggestions');part.setAttribute('aria-label','페이지 구역');
    const dl=make('datalist');dl.id='flow-suggestions';
    for(const name of new Set(['첫 화면','신뢰 근거','혜택','신청',...Object.values(parts)]))if(name)dl.append(new Option(name,name));
    c.append(part,dl,input,make('p','','구역과 개인 메모는 이 브라우저와 백업 파일에만 저장됩니다.'),button('primary-button','저장',()=>{
      parts[item.key]=part.value.trim();studioPrefs.sections[state.board]=parts;
      notes[item.key]=input.value.trim();studioPrefs.notes[state.board]=notes;saveStudio();closeStudio();render({keepScroll:true});
    }));input.focus();
  });row.append(edit);
  for(let d of [-1,1]){
    const move=button('bare','',()=>{
      const list=orderBoard(boardItems()),a=list.indexOf(item),b=list.indexOf(state.list[index+d]);
      if(a<0||b<0)return;[list[a],list[b]]=[list[b],list[a]];changeBoard(list);
    },{'aria-label':item.row.company+(d===1?' 뒤로':' 앞으로')});
    move.disabled=!state.list[index+d];move.append(icon(d===1?'arrow-down':'arrow-up'));row.append(move);
  }
  tile.append(row);
}
const flow=['header','hero','nav','section','card','form','button','footer'];
function boardStudio(){
  const box=$('#board-studio');box.hidden=state.view!=='saved';box.replaceChildren();if(box.hidden)return;
  const n=boardMemberCount(state.board)-boardItems().length;
  if(n>0)box.append(make('span','',n+'개 연결 안 됨'));
  box.append(button('bare','관심 브랜드 '+studioPrefs.follow.length,()=>setFilter({...structuredClone(DEFAULT_FILTERS),view:'brands',following:true})),
    button('bare','저장한 검색 '+studioPrefs.queries.length,openQueries));
  if(restorePoint)box.append(button('bare','가져오기 취소',undoBackup));
  if(!state.list.length)return;
  box.append(button('quiet-button','공유 · 내보내기',boardExport));
  if(!customBoard())return;
  const list=boardItems(),rank=i=>flow.includes(i.part||i.kind)?flow.indexOf(i.part||i.kind):99;
  box.append(button('bare','페이지 순서로 정렬',()=>changeBoard(orderBoard(list).sort((a,b)=>rank(a)-rank(b)))));
  const sections=studioPrefs.sections[state.board]||{};
  if(list.some(i=>sections[i.key]))box.append(button('bare','구역별로 정렬',()=>{
    const ordered=orderBoard(list),names=[...new Set(['첫 화면','신뢰 근거','혜택','신청',...ordered.map(i=>sections[i.key]).filter(Boolean)])];
    const group=i=>sections[i.key]?names.indexOf(sections[i.key]):Infinity;
    changeBoard(ordered.sort((a,b)=>group(a)-group(b)));
  }));
  box.append(button('bare','빠진 요소 찾기',()=>{
    const c=studio('보드 체크리스트');
    const plans={'상담 랜딩':['hero','section','button','form','footer'],'브랜드 소개':['logo','hero','nav','section','footer'],'상품 탐색':['nav','card','button','form','floating']};
    const menu=make('div','actions-line'),items=make('div','check-list');
    function draw(project){
      for(const b of menu.children)b.setAttribute('aria-pressed',String(b.textContent===project));
      items.replaceChildren();
      for(const k of plans[project]){
        const present=list.some(i=>(i.part||i.kind)===k);
        const row=make('div','check-row'),label=PART_LABELS[k]||KIND_LABELS[k];
        row.append(make('span','',label));
        if(present)row.append(make('span','','보드에 있음'));
        else row.append(button('quiet-button',label+' 찾기',()=>{
          closeStudio();setFilter({...structuredClone(DEFAULT_FILTERS),...(['button','logo'].includes(k)?kindPatch(k):{...kindPatch('layout'),parts:[k]})});
        }));
        items.append(row);
      }
    }
    for(const name of Object.keys(plans))menu.append(button('bare',name,()=>draw(name)));
    c.append(menu,items);draw('상담 랜딩');
  }));
}
function referenceURL(i){
  const url=new URL(location.pathname,location.origin);url.searchParams.set('item',i.key);url.searchParams.set('origin',i.row.slug);return url.href;
}
function boardExport(){
  const name=boardName(state.board),items=state.list.slice();
  const c=studio('공유 · '+name);
  const brief=make('div','brief');
  const prompts=['고민한 문제','후보와 차이점','선택한 이유','다음 실험'];
  const fields=prompts.map(label=>{const area=make('textarea');area.placeholder=label;area.maxLength=210;area.setAttribute('aria-label',label);brief.append(area);return area});
  c.append(make('p','', '현재 결과 '+items.length+'개를 표시 순서대로 내보냅니다. 개인 메모와 동기화 코드는 제외됩니다.'),brief);
  c.append(button('quiet-button','필터 링크만 복사',()=>{
    const url=new URL(location.href);for(const key of ['board','view','following','item','origin'])url.searchParams.delete(key);
    copyText(url.href,'자료와 메모를 제외하고 검색 조건만 복사했습니다.');
  }));
  const collect=async format=>{
    const points=fields.map((area,n)=>[prompts[n],area.value.trim()]).filter(([,value])=>value);
    const summary=points.map(([name,value])=>name+'\n'+value).join('\n\n');
    await loadSignatures();
    const rows=items.map(i=>({company:i.row.company,type:itemCaption(i),date:i.date||'',url:referenceURL(i),source:i.row.official_url||i.row.gdweb_url||'',colors:paletteFor(i).map(p=>p[0])}));
    let data;
    if(format==='html'){
      const body=make('main'),cover=make('header');cover.append(make('h1','',name));
      for(const [label,value] of points)cover.append(make('h3','',label),make('p','',value));
      if(points.length){cover.className='brief';cover.append(make('small','',rows.length+'개 자료 · '+new Date().toISOString().slice(0,10)))}
      body.append(cover);
      rows.forEach((r,n)=>{
        const card=make('section'),i=items[n],img=make('img');img.src=new URL(i.thumb||i.path,location.href).href;img.loading='lazy';img.alt=r.company;
        card.append(make('h2','',(n+1)+'. '+r.company+' · '+r.type),img,make('p','',[r.date,...r.colors].join('  ')),link('자료 보기',r.url));
        if(safeHttpUrl(r.source))card.append(' · ',link('출처',r.source));body.append(card);
      });
      data='<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>레퍼런스 보드</title><style>main{max-width:900px;margin:auto;font:16px/1.5 sans-serif;padding:3vw}section{border-top:1px solid;padding:20px 0;break-inside:avoid}img{max-width:100%;max-height:64vh;object-fit:contain}p{white-space:pre-line}a{color:inherit}p{overflow-wrap:anywhere}@media print{header.brief{break-after:page;font-size:11pt;line-height:1.45}img{max-height:180mm}}</style>'+body.outerHTML+'</html>';
    }else if(format==='json')data=JSON.stringify({name,summary,items:rows},null,2);
    else if(format==='md')data=['# '+name,summary,...rows.map(r=>'- ['+r.company+' · '+r.type+']('+r.url+') '+r.colors.join(' '))].join('\n\n');
    else if(format==='tsv')data='\ufeff'+[Object.keys(rows[0]),...rows.map(r=>Object.values(r))].map(r=>r.map(v=>String(v).replace(/[\n\t\r]/g,' ').replace(/^[=+@-]/,"'$&")).join('\t')).join('\r\n');
    else data=':root {\n'+rows.flatMap((r,n)=>r.colors.map((hex,j)=>'  --ref-'+(n+1)+'-'+(j+1)+': '+hex+';')).join('\n')+'\n}';
    saveBlob(new Blob([data],{type:'text/plain;charset=utf-8'}),name+'.'+format);
  };
  for(let [label,f] of [['읽기 전용 HTML','html'],['Markdown','md'],['스프레드시트 TSV','tsv'],['JSON','json'],['CSS 색상','css']])c.append(button('quiet-button',label,()=>collect(f).catch(()=>toast('자료를 준비할 수 없습니다. 다시 시도해 주세요.','error'))));
  c.append(make('p','','HTML 파일은 인터넷에 연결해 열고 브라우저에서 인쇄하거나 PDF로 저장할 수 있습니다.'));
}
function chooseSelectionScope(){
  const c=studio('선택 범위');
  for(const [label,n]of  [['화면에 불러온 자료',state.rendered],['검색 결과 전체',state.list.length]]){
    const unique=new Set(state.list.slice(0,n).map(i=>i.key)).size;
    c.append(button('quiet-button',label+' '+numberFormat(unique)+'개',()=>{
      if(n>500&&!confirm(numberFormat(n)+'개를 선택할까요?'))return;
      state.list.slice(0,n).forEach(i=>{if(state.selection.has(i.key))return;state.selection.add(i.key);state.selectedOrigins.set(i.key,i)});closeStudio();syncSelectionMarks();updateSelectionBar();
    }));
  }
  c.append(make('p','','같은 원본은 한 번만 선택합니다.'));
}
function selectionMenu(){
  const c=studio('선택 도구');
  for(const id of ['all','heart','board','compare','zip','sources','clear']){
    const b=$('#sel-'+id);c.append(button('quiet-button',b.textContent,()=>{closeStudio();b.click()}));
  }
}
let restorePoint=null;
function undoBackup(){
  if(!restorePoint||!confirm('가져오기 직전 상태로 되돌릴까요? 이후의 보관함 변경도 취소됩니다.'))return;
  Object.assign(state,restorePoint.records);studioPrefs.notes=restorePoint.notes;studioPrefs.sections=restorePoint.sections;restorePoint=null;saveStudio();savedChanged();
}
function describeBackup(data){
  let added=0,changed=0,missing=0;
  for(const [k,r] of Object.entries(data.favorites)){
    if(!state.favorites[k]){if(r.selected||r.boards.length)added++}
    else if(String(r.updatedAt)>String(state.favorites[k].updatedAt))changed++;
    if((r.selected||r.boards.length)&&!resolveSaved(k,r))missing++;
  }
  return '추가 '+added+'개 · 업데이트 '+changed+'개 · 미연결 '+missing+'개 · 보드 '+Object.values(data.boards).filter(b=>!b.deleted).length+'개';
}
