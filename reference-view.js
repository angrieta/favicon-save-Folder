let viewerTicket=0;
async function prepareItem(i){
  if(i.feedId)return;
  await ensureAllRows();
  await Promise.all([ensureCatalogDetails([i._catalogGroup]),ensureCatalogColors(),loadSignatures()]);
}
function previewSource(img,item,host){
  const src=tileSrc(item);
  if(studioPrefs.lite&&!item.feedId&&/^https?:/.test(src)){img.hidden=true;host.append(make('span','preview-fallback','외부 이미지 · 열어서 확인'));return}
  img.src=src;
}
function showBroken(host,i){
  host.replaceChildren(make('span','preview-fallback',i.row.company+' · 출처에서 확인'));
}
function appendMatch(text,item){
  const label=searchReason(item),reason=make('span','match-reason',label),term=currentIntent().terms[0];
  if(label==='버튼 문구'||label==='요소 이름')reason.append(' · '+item.label);
  text.append(reason);
  const target=label==='회사명'?text.querySelector('strong'):reason;
  const raw=target.textContent,at=raw.toLowerCase().indexOf(term);
  if(at>=0)target.replaceChildren(raw.slice(0,at),make('mark','',raw.slice(at,at+term.length)),raw.slice(at+term.length));
}
function renderTimeline(row){
  const links=catalogRuntime.manifest.links||{},slug=links[row.slug]?.slug||row.slug;
  const family=state.rows.filter(r=>r.slug===slug||links[r.slug]?.slug===slug||(r.official_url&&r.official_url===row.official_url));
  const items=family.flatMap(r=>r.items.filter(i=>i.date&&(i.kind==='showcase'||i.part==='page'&&i.variant==='desktop'))).sort((a,b)=>a.date.localeCompare(b.date));
  if(items.length<2)return;
  elements.brandActions.append(button('quiet-button','변천사 '+items.length,()=>{
    const c=studio(row.company+' · 수집 연표');
    items.forEach((i,n)=>c.append(button('quiet-button',i.date+' · '+i.row.company,()=>{closeStudio();openViewer(items,n)})));
    c.append(button('primary-button','시기별 비교',()=>{closeStudio();openCompare(items)}));
  }));
}
function frameMark(el,x,y,w,h,fullWidth,fullHeight){
  const mark=make('div','frame-mark');Object.assign(mark.style,{left:x/fullWidth*100+'%',top:y/fullHeight*100+'%',width:w/fullWidth*100+'%',height:h/fullHeight*100+'%'});el.append(mark);return mark;
}
function renderContext(i,media){
  const box=$('#context-tools');box.replaceChildren();
  if(i.region){
    const r=i.region;
    box.append(button('quiet-button','원래 위치',()=>{
      const c=studio('페이지 안에서 보기'),wrap=make('div','context-page'),img=make('img');img.alt=i.row.company;img.src=r.src;wrap.append(img);c.append(wrap);
      const parts=i.row.items.filter(j=>j.region?.src===r.src&&['header','hero','section','footer'].includes(j.part)).sort((a,b)=>a.region.y-b.region.y);
      const bar=make('div','map-controls');c.prepend(bar);
      function show(j){
        wrap.querySelector('.frame-mark')?.remove();
        const b=j.region,mark=frameMark(wrap,b.x,b.y,b.w,b.h,b.fullWidth,b.fullHeight);
        const focus=()=>mark.scrollIntoView({block:'center'});
        if(img.complete)focus();else img.onload=focus;
      }
      const above=parts.filter(j=>j.region.y<r.y).at(-1),below=parts.find(j=>j.region.y>r.y);
      if(above)bar.append(button('bare','바로 위',()=>show(above)));
      bar.append(button('bare','이 영역',()=>show(i)));
      if(below)bar.append(button('bare','바로 아래',()=>show(below)));show(i);
    }));
    if(i.words&&currentIntent().terms.length){
      for(const term of currentIntent().terms){
        const start=i.ocrText.indexOf(term);if(start<0)continue;
        let pos=0;for(const [word,x,y,w,h] of i.words){
          const end=pos+fold(word).length;
          if(pos<start+term.length&&end>start)frameMark(media,x,y,w,h,r.w,r.h);
          pos=end;
        }
        box.append(make('p','','화면 속 글자 · '+term+' (자동 인식)'));
      }
    }
  }
  const other=i.row.items.find(j=>!j.archived&&i.kind===j.kind&&i.part===j.part&&i.variant!==j.variant&&![i.variant,j.variant].includes('shared')&&i.kind==='layout');
  if(other)box.append(button('quiet-button','PC와 모바일 비교',()=>openCompare([i,other])));
  if(i.kind==='button')box.append(make('p','',i.capturedStyles?'수집한 CSS 값 · 모양은 반경과 높이로 분류':'수집한 스타일 · 크기는 캡처 기준'));
  if(['logo','icon','appicon','favicon'].includes(i.kind)){
    box.append(button('quiet-button','실제 크기 보기',()=>{
      const c=studio('크기별 미리보기');
      for(const bg of ['#fff','#171717']){
        const line=make('div','sample-sizes');line.style.background=bg;line.style.color=readableOn(bg);
        for(const n of [16,24,32,48,96]){
          const sample=make('span'),img=make('img');img.src=i.path;img.width=n;img.height=n;img.alt=i.row.company;sample.append(img,make('small','',n+'px'));line.append(sample);
        }c.append(line);
      }
    }));
  }
  if(i.intent?.length)box.append(make('p','','문구에 따른 목적 · '+i.intent.join(' / ')));
  const same=state.items.filter(j=>j.key===i.key&&j.row!==i.row);
  if(same.length)box.append(button('bare','같은 원본을 쓴 곳 '+same.length,()=>{
    const c=studio('다른 출처');same.forEach(j=>c.append(button('quiet-button',j.row.company,()=>{closeStudio();openViewer([j],0)})));
  }));
}
function similarityPanel(item){
  const el=make('section','similarity'),bar=make('div','similar-nav'),content=make('div');
  const candidates=state.items.filter(i=>i.kind===item.kind&&i.row!==item.row&&i.key!==item.key&&!i.archived);
  const sample=digestFor(item),color=paletteFor(item)[0]?.[0],target=color&&rgbToLab(hexToRgb(color));
  function show(mode){
    bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===mode)));
    const scores=[];
    for(const i of candidates){
      const other=(i.row.linkedCategory||i.row.category)!==(item.row.linkedCategory||item.row.category);
      const same=i.part===item.part&&i.variant===item.variant;
      if(mode==='다른 업종'&&(!other||i.part!==item.part))continue;
      if(mode==='목적'&&!item.intent.some(k=>i.intent.includes(k)))continue;
      let score=mode==='색감'?colorDistance(i,target):mode==='형태'?hamming(sample,digestFor(i)):0;
      if(!Number.isFinite(score)||score===99)continue;
      scores.push([score+(same?0:mode==='구성'?30:5)+(i.style?.shape===item.style?.shape?0:2)+(i.thumb?0:1),i]);
    }
    scores.sort(([a,i],[b,j])=>a-b||i.key.localeCompare(j.key)||i.row.slug.localeCompare(j.row.slug));
    const rows=new Set(),matches=[];
    for(const [,i]of scores){if(rows.has(i.row))continue;rows.add(i.row);matches.push(i);if(matches.length===7)break}
    const last=scores.slice().reverse().find(([,i])=>!rows.has(i.row)&&i.part===item.part&&i.thumb&&i.variant===item.variant)?.[1];
    content.replaceChildren(relatedStrip('가까운 사례',matches,mode)||make('p','','비교 가능한 사례가 없습니다.'));
    if(last)content.append(relatedStrip('다른 접근',[last],last.row.company));
  }
  const modes=['구성',...(color?['색감']:[]),...(sample?['형태']:[]),...(item.intent.length?['목적']:[]),'다른 업종'];
  modes.forEach(mode=>bar.append(button('bare',mode,()=>show(mode))));
  el.append(make('h3','','비슷한 자료'),bar,content);show('구성');return el;
}
function chooseComparison(items){
  const c=studio('비교할 자료 고르기'),picked=[],order=make('div','actions-line'),list=make('div','pick-list');
  const go=button('primary-button','비교하기',()=>{closeStudio();openCompare(picked.slice())});
  function paint(){
    go.textContent=picked.length+' / 6 비교하기';go.disabled=picked.length<2;
    order.replaceChildren(...picked.map((i,n)=>button('bare',(n+1)+' '+i.row.company+' ↑',()=>{if(n>0){picked.splice(n,1);picked.splice(n-1,0,i);paint()}})));
  }
  c.append(make('p','','2~6개를 고른 뒤 위쪽 이름을 누르면 한 칸 앞으로 이동합니다.'),go,order,list);paint();
  let offset=0;
  function next(){
    list.querySelector('.load-next')?.remove();
    items.slice(offset,offset+40).forEach(i=>{
      const b=button('pick','',()=>{
        const n=picked.indexOf(i);if(n===-1&&picked.length===6)return toast('최대 6개까지 비교할 수 있습니다.');
        if(n===-1)picked.push(i);else picked.splice(n,1);
        b.setAttribute('aria-pressed',String(picked.includes(i)));paint();
      });
      const img=make('img');img.src=tileSrc(i);img.alt='';img.loading='lazy';b.append(img,i.row.company+' · '+itemCaption(i));list.append(b);
    });
    offset+=40;if(offset<items.length)list.append(button('quiet-button load-next','더 보기',next));
  }next();
}
function decorateComparison(i,head,palette){
  if(i.date||i.truncated)head.append(make('small','',[i.date,i.truncated?'일부 캡처':''].filter(Boolean).join(' · ')));
  if(i.style){
    const s=i.style;
    const specs=make('dl','compare-specs');
    for(const [label,value] of [['문구',i.label],['높이',s.height&&s.height+'px'],['글자',s.font_size&&s.font_size+'px'],['굵기',s.font_weight],['모서리',s.radius!=null?s.radius+'px':''],['여백',i.capturedStyles?.padding]]){
      const v=make('dd','',String(value||'미수집'));v.title=v.textContent;specs.append(make('dt','',label),v);
    }
    head.append(specs);
  }
  for(const dot of [...palette.children]){
    const b=button('bare','',()=>{elements.compareDialog.close();elements.viewer.close();elements.brandDialog.close();setFilter({...structuredClone(DEFAULT_FILTERS),color:dot.title})},{'aria-label':dot.title+' 검색',title:dot.title});
    b.style.background=dot.title;dot.replaceWith(b);
  }
}
function configureComparison(items,columns){
  const tools=$('#compare-tools'),content=elements.compareContent;
  tools.hidden=false;tools.replaceChildren();
  const compact=items.every(i=>CONTAINED_KINDS.has(i.kind));content.classList.toggle('stacked',compact);
  const tabs=make('div','actions-line');
  const set=k=>{columns.forEach((col,n)=>col.hidden=k!==-1&&n!==k);[...tabs.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(k===n-1)))};
  tabs.append(button('bare','모두',()=>set(-1)));
  columns.forEach((col,n)=>tabs.append(button('bare','ABCDEF'[n],()=>set(n))));tools.append(tabs);
  set(window.innerWidth<660&&!compact?0:-1);
  if(!compact)for(const [label,ratio]of [['상단',0],['중간',.5],['하단',1]]){
    tools.append(button('bare',label,()=>columns.forEach(col=>{
      const s=col.querySelector('.compare-media');s.scrollTop=(s.scrollHeight-s.clientHeight)*ratio;
    })));
  }
  if(items.every(i=>i.part==='page')){
    const jumpTo=part=>{
      let missing=0;
      columns.forEach((col,n)=>{
        const i=items[n],segment=i.row.items.filter(j=>j.part===part&&j.region?.src===i.path).sort((a,b)=>a.region.y-b.region.y)[0];
        if(!segment){missing++;return}
        const panel=col.querySelector('.compare-media');
        panel.dataset.syncing='1';panel.scrollTop=panel.scrollHeight*segment.region.y/segment.region.fullHeight;
        requestAnimationFrame(()=>delete panel.dataset.syncing);
      });
      if(missing)toast(missing+'개 화면은 위치 정보가 없어 그대로 두었습니다.');
    };
    for(const [key,label] of [['form','첫 입력 폼'],['footer','푸터']])tools.append(button('bare',label,()=>jumpTo(key)));
    const saved=[];
    tools.append(button('bare','현재 위치 기억',()=>{columns.forEach((col,n)=>saved[n]=col.querySelector('.compare-media').scrollTop);toast('각 화면의 위치를 기억했습니다.')}),button('bare','기억한 위치',()=>{
      columns.forEach((col,n)=>{
        const panel=col.querySelector('.compare-media');panel.dataset.syncing='1';panel.scrollTop=saved[n]||0;
        requestAnimationFrame(()=>delete panel.dataset.syncing);
      });
    }));
  }
  if(compact)for(const size of [16,32,64,0])tools.append(button('bare',size?size+'px':'기본',()=>content.querySelectorAll('img').forEach(img=>{img.style.width=size?size+'px':'';img.style.height=size?size+'px':''})));
}
async function visualSample(file){
  if(file.size>20971520||!/^image\/(png|jpeg|gif|webp)$/.test(file.type))throw Error();
  const index=fetchJson('preview-index.json?v=25',true);
  const digest=globalThis.crypto?.subtle?await crypto.subtle.digest('SHA-256',await file.arrayBuffer()):null;
  const sha=digest?Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join(''):'';
  const img=await createImageBitmap(file),canvas=document.createElement('canvas');canvas.width=9;canvas.height=8;
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,9,8);ctx.drawImage(img,0,0,9,8);img.close();
  const data=ctx.getImageData(0,0,9,8).data;
  let bits='',rgb=[0,0,0];const lum=k=>data[k]*.299+data[k+1]*.587+data[k+2]*.114;
  for(let i=0;i<72;i++){
    if(i%9<8)bits+=lum(i*4)>lum(i*4+4)?'1':'0';
    rgb=rgb.map((v,k)=>v+data[i*4+k]/72);
  }
  const pixels=data.filter((_,n)=>n%4!==3);
  return {pixels,sha,previews:await index,hash:BigInt('0b'+bits).toString(16).padStart(16,'0'),color:rgbToLab(rgb)};
}
function rankVisualResults(items){
  const ranked=[],ref=state.visual;
  for(const i of items){
    const preview=ref.previews?.[i.thumb];
    if(ref.sha&&(i.sha===ref.sha||preview?.[0]===ref.sha)){ranked.push([-100,i]);continue}
    if(preview){
      const cells=atob(preview[1]);
      let delta=0;
      for(let n=0;n<cells.length;n++)delta+=Math.abs(ref.pixels[n]-cells.charCodeAt(n));
      ranked.push([delta/cells.length*.78,i]);continue;
    }
    const d=hamming(state.visual.hash,digestFor(i)),c=colorDistance(i,state.visual.color);
    if(d===99&&!Number.isFinite(c))continue;
    ranked.push([Math.min(d,44)+Math.min(c,80)*.5,i]);
  }
  return ranked.sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
}
