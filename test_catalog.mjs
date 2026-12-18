// Regression checks for catalog splitting, saved-key continuity and real filters.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const notice={hidden:true,querySelector:()=>({textContent:''})};
const context=vm.createContext({console,URL,URLSearchParams,structuredClone,setTimeout,clearTimeout,Blob,TextEncoder,
  document:{querySelector:()=>notice,querySelectorAll:()=>[],documentElement:{}},window:{},localStorage:{getItem:()=>null}});
vm.runInContext(fs.readFileSync('reference-search.js','utf8'),context);
vm.runInContext(fs.readFileSync('reference-feed.js','utf8'),context);
vm.runInContext(fs.readFileSync('reference-discover.js','utf8'),context);
vm.runInContext(fs.readFileSync('reference-view.js','utf8'),context);
vm.runInContext(fs.readFileSync('reference-boards.js','utf8'),context);
vm.runInContext(fs.readFileSync('reference-upgrades.js','utf8'),context);
vm.runInContext(fs.readFileSync('app.js','utf8').split('\nloadSavedState();')[0],context);
const run=code=>vm.runInContext(code,context);
context.input={site:read('site.json'),gdweb:read('gdweb-static.json'),history:read('history.json'),icons:read('icons.json'),analysis:{...read('analysis.json'),...read('gdweb-analysis.json')}};
const fashionBeauty=read('fashion-beauty.json');
const knownSlugs=new Set(context.input.site.rows.map(row=>row.slug));
for(const row of fashionBeauty.rows){
  assert(!knownSlugs.has(row.slug),row.slug);
  knownSlugs.add(row.slug);
}
for (const supplement of [read('studio-supplement.json'),fashionBeauty]) {
  for(const page of supplement.officialPages||[]){
    const row=context.input.site.rows.find(r=>r.slug===page.slug);
    assert(row&&supplement.layouts.some(l=>l.slug===page.slug&&l.page_url===page.page_url));
    row.page_url=page.page_url;
    row.page_title=page.page_title;
  }
  context.input.site.rows.push(...(supplement.rows || []));
  context.input.site.layouts.push(...supplement.layouts);
  context.input.site.entries.push(...supplement.entries);
  Object.assign(context.input.analysis,supplement.analysis);
}
const expandedLayouts=new Map(fashionBeauty.layouts.map(l=>[l.path,l]));
assert.equal(expandedLayouts.size,fashionBeauty.layouts.length);
const seenBrands=new Set();
for(const l of fashionBeauty.layouts){
  assert(knownSlugs.has(l.slug));
  seenBrands.add(l.slug);
  assert(['패션_의류','뷰티_코스메틱'].includes(l.category));
  assert(fs.existsSync(l.path)&&fs.existsSync('thumbs/'+l.path),l.path);
  assert(fashionBeauty.analysis[l.sha256],l.path);
}
for(const row of fashionBeauty.rows)assert(seenBrands.has(row.slug),row.slug);
for(const entry of fashionBeauty.entries){
  const l=expandedLayouts.get(entry.layout);
  assert(l&&l.slug===entry.slug&&l.device===entry.device,entry.layout);
  for(const r of entry.regions){
    const [x,y,w,h]=r.box;
    assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=l.width&&y+h<=l.height,r.thumb);
    assert(fs.existsSync(r.thumb)&&fashionBeauty.analysis[r.sha256],r.thumb);
  }
}
run('state.analysis=input.analysis;buildItems([...input.site.rows,...input.gdweb],input.site.layouts,input.history,input.icons,input.site.entries);');
const original=run('state.items');
const keys=new Set(original.map(i=>i.key));
const styles=original.filter(i=>i.row.collection==='gdweb'&&i.kind==='button');
assert.equal(styles.length,102);
assert(styles.every(i=>i.style?.variant&&i.style?.shape));
assert(styles.some(i=>i.style.variant==='outline'));
assert(styles.some(i=>i.style.variant==='filled'));
context.manifest=read('catalog/manifest.json');
context.manifest.ocr=read(context.manifest.ocrFile.path);
run('state.rows=[];state.items=[];state.rowBySlug=new Map();state.itemByKey=new Map();catalogRuntime.manifest=manifest;');
for(const group of context.manifest.groups){context.group=group;context.pack=read(group.browse.path);run('hydrateCatalog(group,pack)');}
for(const page of fashionBeauty.officialPages||[]){
  assert.equal(run('state.rows').find(r=>r.slug===page.slug).official_url,page.page_url);
}
assert.equal(run('state.items.length'),original.length);
assert.deepEqual(new Set(run('state.items').map(i=>i.key)),keys);
for(const group of context.manifest.groups){
  const pack=read(group.browse.path),detail=read(group.detail.path);
  assert.equal(pack.items.length,detail.length);
  for(const values of pack.items)assert(values[0]>=0&&values[0]<pack.rows.length);
}
context.fetchPack=async path=>read(path);
run('fetchJson=fetchPack');
await run('loadSignatures()');
assert(run('state.items.filter(i=>i.words?.length).length')>=100);
assert(run('state.items.some(i=>i.signature?.[0]?.length&&!i.analysis)'));
assert.equal(run('catalogRuntime.details.size'),0);
for(const [label,k,expected] of [['자차 미가입','신청',false],['서비스 가입사실 확인','신청',false],['가입하기','신청',true],['CONTACT RESEARCH','탐색',false],['구매 상담','구매',false],['Search','탐색',true]]){
  context.sample={label};
  run('indexItem(sample)');
  assert.equal(context.sample.intent.includes(k),expected,label);
}
const aliases=[
 ['토스 뱅크','Toss Bank'],['카드 신청','카드신청'],['더 알아보기','더알아보기'],['장기 렌트','장기렌트'],['모바일','스마트폰'],['모바일','mobile'],['PC','데스크톱'],
 ['버튼','CTA'],['파비콘','favicon'],['알약','pill'],['히어로','첫 화면'],['폼','입력 폼'],['외곽선','라인'],['국내','한국'],['금융권','금융'],['메뉴 아이콘','icon'],['헤더','header'],['탭','tab'],['앱 아이콘','appicon'],['파랑','blue'],['어두운','dark'],['네이버','NAVER'],['전체 페이지','풀페이지'],['로고','logo'],['배너','banner'],['섹션','section'],['푸터','footer'],['햄버거','GNB'],['플로팅','고정 바'],['카카오뱅크','kakaobank']
];
const intent=q=>{context.q=q;return run('JSON.stringify([parseIntent(q).terms,parseIntent(q).tokens.map(t=>t.slice(0,2))])')};
for(const [a,b] of aliases)assert.equal(intent(a),intent(b),a);
context.previews=read('preview-index.json');
context.atob=atob;
assert(Object.keys(context.previews).length>=500);
assert(Object.values(context.previews).every(([sha,grid])=>sha.length===64&&atob(grid).length===216));
run("state.visual={sha:previews['gdweb-previews/26130.webp'][0],previews,pixels:new Uint8Array(216),color:[0,0,0],hash:'0000000000000000'}");
assert.equal(run('rankVisualResults(state.items)[0].row.slug'),'gdweb-26130');
run('state.visual=null');
const filtered=patch=>{
 context.patch=patch;
 return run('Object.assign(state,structuredClone(DEFAULT_FILTERS),patch);computeList();state.list');
};
assert.equal(filtered({q:'금융 모바일',collection:'brands'}).length,297);
assert.equal(filtered({q:'금융 모바일 버튼',collection:'brands'}).length,46);
assert.equal(run("reconcileIntent({...kindPatch('layout'),parts:['hero']}).q"),'금융 모바일');
assert.equal(run("reconcileIntent({devices:['desktop']}).q"),'금융 버튼');
assert(filtered({q:'ㅌㅅㅂㅋ'}).some(i=>i.row.company==='토스뱅크'));
assert(filtered({color:'#0033ff'}).length>0);
assert(filtered({q:'zzzznoresultszzzz'}).length===0);
const leaders=filtered({}).slice(0,12);
assert.equal(new Set(leaders.map(i=>i.row.slug)).size,12);
assert(new Set(leaders.map(i=>i.part||i.kind)).size>=5);
const found=run('searches.map(([label,url])=>{Object.assign(state,presetPatch(url));computeList();return state.list.length})');
assert.equal(found.length,18);assert(found.every(n=>n>0));assert.equal(found[0],28);
assert.equal(run('sources.length'),12);
console.log('Search presets',JSON.stringify(found));
for(const l of read('studio-supplement.json').layouts)assert(fs.existsSync(l.path)&&fs.existsSync('thumbs/'+l.path));
await run('ensureCatalogDetails(manifest.groups.map(g=>g.id))');
const after=run('state.items');
const beforeMap=new Map(original.map(i=>[`${i.row.slug}|${i.key}|${i.path}|${i.kind}|${i.part}|${i.archived}`,i]));
for(const item of after){
  const old=beforeMap.get(`${item.row.slug}|${item.key}|${item.path}|${item.kind}|${item.part}|${item.archived}`);
  assert(old,`Lost source item ${item.key}`);
  for(const field of ['path','thumb','sourceUrl','sourcePage','width','height','format','bytes','archived'])assert.equal(item[field],old[field],`${item.key}:${field}`);
  assert.equal(JSON.stringify(item.region),JSON.stringify(old.region));
}
run(`Object.assign(state,structuredClone(DEFAULT_FILTERS),{collection:'gdweb',kind:'button',bvariants:['outline']});state.activeDimensions=DIMENSIONS.filter(d=>d.active());`);
assert(run('state.items.filter(i=>matchesItem(i)&&itemPasses(i)).length')>0);
run(`Object.assign(state,{q:'button',collection:'gdweb',brand:''});`);
assert.equal(run(`matchesItem({row:{collection:'brands',slug:'test',featuredDate:'',featuredGroup:'',items:[]},label:'button'})`),false);
context.backup={application:'brand-reference',version:1,boards:{one:{name:'보드',updatedAt:'2026-10-16T00:00:00.000Z'}},favorites:{a:{selected:true,boards:['one'],updatedAt:'2026-10-16T00:00:00.000Z'}}};
assert.equal(run('validateBackup(backup).favorites.a.selected'),true);
delete context.backup.favorites.a.boards;
assert.equal(run('validateBackup(backup).favorites.a.boards.length'),0);
const legacyItem=after.find(i=>i.path==='assets/장기렌트_리스/lease-cf09d63a2c/banner-001.webp');
assert(legacyItem);
context.legacyItem=legacyItem;
run('persistSavedState=()=>{};state.favorites={[legacyItem.path]:{selected:true,updatedAt:"2026-09-02"}};restoreSavedKeys();');
assert.equal(run('state.favorites[legacyItem.key].selected'),true);
assert.equal(run('Object.keys(state.favorites).length'),1);
assert.throws(()=>run('validateBackup({application:"wrong",version:1})'));
assert.equal(run(`mergeByUpdatedAt({a:{updatedAt:'2026-10-16',selected:true}},{a:{updatedAt:'2026-10-15',selected:false}}).a.selected`),true);
// A single unavailable browse pack must leave successful collections available.
context.goodGroup=context.manifest.groups[0];
context.badGroup={id:'test-unavailable',collection:'gdweb',year:'2026',browse:{path:'unavailable.json'}};
run(`catalogRuntime.manifest={groups:[goodGroup,badGroup]};Object.assign(state,structuredClone(DEFAULT_FILTERS));`);
await run('ensureCatalogScope()');
assert.equal(notice.hidden,false);
assert(run('state.items.length')>0);
context.snapshot=read('feed/index.json');
run('catalogRuntime.manifest=manifest; state.rows=state.rows.slice();state.items=state.items.slice();');
const size=context.snapshot.entries.length;
assert.equal(run('addFeed(readSnapshot(snapshot))'),size);
assert.equal(run('addFeed(readSnapshot(snapshot))'),0);
assert.throws(()=>run("readSnapshot({...snapshot,entries:[{...snapshot.entries[0],url:'https://example.org'}]})"));
assert.equal(filtered({collection:'feed',sort:'recent'}).length,size);
assert.equal(filtered({collection:'feed',feedSource:'designplus'}).length,context.snapshot.entries.filter(r=>r.source==='designplus').length);
assert.equal(run("new Set(newSpreads()[0].map(i=>i.row.feedSource)).size"),3);
run('feed.seen.add(feed.items[0].feedId)');
assert.equal(filtered({collection:'feed',freshOnly:true}).length,size-1);
run('feed.featured=new Set(newSpreads()[0])');
const current=filtered({}).slice(0,12);
assert(current.some(i=>i.feedId));
assert(current.every(i=>!run('feed.featured').has(i)));
assert.equal(new Set(current.map(i=>i.row.slug)).size,12);
// A later publication arrives from the data branch while the packaged snapshot stays unchanged.
context.next={...context.snapshot,entries:[{...context.snapshot.entries[0],id:'0123456789abcde00001',title:'Freshly published',published:'2031-03-01'}]};
assert.equal(run('addFeed(readSnapshot(next))'),1);
assert.equal(run('newSpreads()[0][0].row.company'),'Freshly published');
assert(run('feed.items[0].thumb.startsWith(FEED_ROOT)'));
assert.equal(filtered({collection:'feed',sort:'recent'})[0].row.company,'Freshly published');
console.log(JSON.stringify({passed:true,preservedItems:after.length,preservedKeys:keys.size,gdwebButtons:styles.length,checks:['pack round trip','saved keys','source/crop fidelity','button filters','collection isolation','backup validation/merge','partial failure resilience','feed isolation, read filters and refresh']},null,2));
