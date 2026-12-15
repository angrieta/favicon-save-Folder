// The preview, source viewer and single-file export use the same base rules.
const base = `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100dvh;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
  font-family: "Pretendard Variable", "Apple SD Gothic Neo", "Malgun Gothic", Arial, sans-serif;
}
button, input, textarea, select { font: inherit; color: inherit; }
button { cursor: pointer; }
[hidden] { display: none !important; }`;
export const source = item => ({html:item.html, css:item.css + '\n\n/* 미리보기 기본 스타일 */\n' + base.replace('body {',':where(body) {').replace('button, input, textarea, select {',':where(button, input, textarea, select) {').replace('button {',':where(button) {'), js:item.js});
const previewStyle = `@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css");`;
const logErrors = `<script>
addEventListener('error', e => {
  if(e.message) parent.postMessage({type:'pubkit-error', message:e.message}, '*');
});
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
  if (e.target.matches('input,textarea,select,[contenteditable]') || document.querySelector('dialog[open], [aria-expanded=true]')) return;
  if (CSS.supports('selector(:popover-open)') && document.querySelector(':popover-open')) return;
  parent.postMessage({type:'pubkit-close'}, '*');
});
document.addEventListener('click', e => {
  const anchor = e.target.closest('a[href^="#"]');
  if (!anchor || e.defaultPrevented) return;
  e.preventDefault();
  const destination = document.getElementById(anchor.getAttribute('href').slice(1));
  if (destination) {
    destination.focus({preventScroll:true});
    destination.scrollIntoView();
  }
});
</script>`;
export function documentFor(item, code, options={}) {
  const {cover, standalone, zoom, long, missing, stopped} = options;
  const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: blob: https://angrieta.github.io; style-src 'unsafe-inline' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">`;
  const css = [
    !standalone && previewStyle,
    code.css,
    cover && 'html,body { scrollbar-width:none; overflow:hidden; }',
    zoom && 'body * { font-size: max(26px, 2rem) !important; }',
    missing && 'img { visibility:hidden !important; } body * { background-image:none !important; }',
    stopped && '*, *::after, *::before { transition:none !important; animation:none !important; }'
  ].filter(Boolean).join('\n');
  const stress = long ? `<script>
document.querySelectorAll('h1,h2,h3,summary,strong,th,button,label').forEach(el => {
  const node = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
  if (node) node.textContent += ' · 내용이 길어질 때 줄바꿈과 레이아웃을 확인하는 제목입니다';
});
</script>` : '';
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
${standalone?'':policy}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${item.title}</title>
<style>
${css}
</style>
${standalone || cover ? '' : logErrors}
</head>
<body>
${code.html}
${code.js.trim() ? '<script>\n'+code.js.replace(/<\/script/gi,'<\\/script')+'\n</script>' : ''}
${stress}
</body>
</html>`;
}

export async function standaloneFile(item,code) {
  let file = documentFor(item, code, {standalone:true});
  // Only bundle the photos shipped with this kit.
  for (const name of ['alps','lamp','coast','studio','audio','citrus','flower','fuji','glass','museum','portrait','room','tennis']) {
    const url = 'media/' + name + '.webp';
    if (!file.includes(url)) continue;
    const response = await fetch(url);
    if (!response.ok) throw Error('이미지 연결 실패');
    const blob = await response.blob();
    const src = await new Promise((resolve,reject)=>{
      const reader = new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=reject;
      reader.readAsDataURL(blob);
    });
    file = file.replaceAll(url,src);
  }
  return file;
}

export function attachEditor(lab, {toast,copy,store,bookmark,updateSaved,icon,close}) {
  const $ = s => lab.querySelector(s);
  const all = s => lab.querySelectorAll(s);
  const button = (name, label, key) => `<button type="button" class="icon" data-${key} aria-label="${label}" title="${label}">${icon(name)}</button>`;
  lab.innerHTML = `
  <div class="lab-head">
    <h2 id="lab-name"></h2>
    <span id="lab-save"></span>
    <div class="lab-actions">
      <button id="reset">${icon('arrow-counter-clockwise')}<span>초기화</span></button>
      <button id="download" class="primary">${icon('download-simple')}<span>HTML 저장</span></button>
      ${button('x','편집기 닫기','close')}
    </div>
  </div>
  <div class="lab-body">
    <div class="visual">
      <div class="visual-head">
        <div class="devices" role="group" aria-label="미리보기 너비">
          ${button('corners-out','가용 폭 맞춤','width="0"')}
          ${button('desktop','데스크톱 1280px','width="1280"')}
          ${button('device-tablet','태블릿 768px','width="768"')}
          ${button('device-mobile','모바일 375px','width="375"')}
        </div>
        <label class="width-field"><input aria-label="너비 픽셀" type="number" min="280" max="1920" step="1">px</label>
        ${button('arrow-clockwise','예제 다시 실행','replay')}
      </div>
      <div class="stage"></div>
      <div class="qa">
        <b>테스트</b>
        <button data-test="long">긴 제목</button>
        <button data-test="zoom">큰 글자</button>
        <button data-test="missing">이미지 없음</button>
        <button data-test="stopped">모션 끄기</button>
      </div>
      <p class="lab-tip"></p>
    </div>
    <section class="source" aria-label="코드 편집">
      <div class="source-head">
        <div class="languages" role="group" aria-label="편집 언어">
          <button data-lang="html">HTML</button><button data-lang="css">CSS</button><button data-lang="js">JS</button>
        </div>
        <button class="copy-btn" id="copy">${icon('copy')}코드 복사</button>
      </div>
      <div class="editor"><textarea spellcheck="false" aria-label="코드 편집기"></textarea></div>
      <div class="source-foot"><span id="save-state"></span><button id="run">${icon('play')}실행</button></div>
    </section>
  </div>
  <div class="confirm" hidden>
    <div><strong>이 예제의 수정 내용을 지울까요?</strong><p>초기화하면 원래 예제로 돌아갑니다.</p>
      <button id="cancel">취소</button><button class="primary" id="confirm">초기화</button>
    </div>
  </div>`;

  const modes = {html:'htmlmixed',css:'css',js:'javascript'};
  let item, code, lang, frame, cm, loading=false, width=0, scheduled;
  const tests = {}, stage = $('.stage'), area = $('textarea');
  const state = $('#save-state');
  function dimensions(){
    if (!frame || !stage.clientWidth) return;
    const w = width || stage.clientWidth;
    const scale = Math.min(stage.clientWidth / w, 1);
    frame.style.width = w+'px';
    frame.style.height = Math.floor(stage.clientHeight/scale)+'px';
    frame.style.transform = 'translateX(-50%) scale('+scale+')';
    if (document.activeElement!==$('.width-field input')) $('.width-field input').value = w;
    for(const b of all('[data-width]')) b.setAttribute('aria-pressed',Number(b.dataset.width)===width);
  }
  new ResizeObserver(dimensions).observe(stage);
  function run(){
    clearTimeout(scheduled);
    if (!lab.open) return;
    frame = document.createElement('iframe');
    frame.setAttribute('sandbox','allow-scripts');
    frame.title = item.title+' 미리보기';
    frame.srcdoc = documentFor(item,code,tests);
    stage.replaceChildren(frame);
    dimensions();
    state.classList.remove('error');
    state.textContent = JSON.stringify(source(item))===JSON.stringify(code) ? '수정하면 이 브라우저에 저장됩니다.' : '이 브라우저에 저장됨';
  }
  window.addEventListener('message',e=>{
    if(!lab.open || !frame || e.source!==frame.contentWindow) return;
    if(e.data?.type==='pubkit-error') {
      state.textContent=String(e.data.message).slice(0,200);
      state.classList.add('error');
    }
    if(e.data?.type==='pubkit-close') lab.close();
  });
  function edit(){
    if (loading) return;
    code[lang] = cm ? cm.getValue() : area.value;
    store.set('draft.'+item.id,code);
    state.textContent = '미리보기 갱신 중…';
    clearTimeout(scheduled);
    scheduled = setTimeout(run,450);
  }
  function switchTab(next){
    lang = next;
    loading = true;
    if(cm) {
      cm.swapDoc(new CodeMirror.Doc(code[lang],modes[lang]));
      cm.setOption('screenReaderLabel',lang.toUpperCase()+' 코드 편집');
      cm.refresh();
    } else area.value = code[lang];
    loading = false;
    all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
    $('#copy').disabled = !code[lang].length;
  }
  function resetTests(){
    width=0;
    for (const b of all('[data-test]')) {
      tests[b.dataset.test] = false;
      b.setAttribute('aria-pressed','false');
    }
  }
  $('.width-field input').onchange = e=>{
    width = Math.max(280,Math.min(1920,Math.round(e.target.valueAsNumber)||stage.clientWidth));
    e.target.value = width;
    dimensions();
  };
  $('.width-field input').onkeydown=e=>{ if(e.key==='Enter')e.target.blur(); };
  for (const b of all('[data-width]')) b.onclick = () => {width=Number(b.dataset.width); dimensions();};
  for (const b of all('[data-lang]')) b.onclick = () => switchTab(b.dataset.lang);
  for (const b of all('[data-test]')) b.onclick = () => {
    const key = b.dataset.test;
    tests[key] = !tests[key];
    b.setAttribute('aria-pressed',tests[key]);
    run();
  };
  $('#copy').onclick = () => copy(code[lang]);
  $('#download').onclick = async ()=>{
    const filename = 'pubkit-'+item.id+'.html';
    try {
      const html = await standaloneFile(item,{...code});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
      a.download = filename;
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      toast('테스트 효과를 제외한 HTML 파일을 만들었습니다.');
    } catch { toast('사진을 불러올 수 없습니다. 연결을 확인해 주세요.'); }
  };
  $('[data-close]').onclick = () => lab.close();
  function askReset(ask) {
    $('.confirm').hidden=!ask;
    $('.lab-head').inert = $('.lab-body').inert = ask;
    $(ask?'#cancel':'#reset').focus();
  }
  $('#reset').onclick = () => askReset(true);
  $('#cancel').onclick = () => askReset(false);
  $('#confirm').onclick = () => {
    askReset(false);
    code = source(item);
    store.set('draft.'+item.id,null);
    resetTests();
    switchTab('html');run();
  };
  $('#run').onclick = $('[data-replay]').onclick = run;
  lab.oncancel = e=>{
    if (!$('.confirm').hidden) {e.preventDefault();askReset(false);}
  };
  lab.addEventListener('keydown',e=>{
    if ((e.metaKey || e.ctrlKey) && e.key==='Enter') {e.preventDefault();run();}
  });
  lab.onclose=()=>{
    if(lab.open)return;
    clearTimeout(scheduled);
    stage.replaceChildren();
    frame=null;
    if (!$('.confirm').hidden) askReset(false);
    close();
  };
  return {
    open(example){
      item = example;
      code = store.get('draft.'+item.id,null) || source(item);
      $('#lab-name').textContent = item.title;
      $('#lab-save').replaceChildren(bookmark(item));
      $('.lab-tip').textContent = item.tip;
      $('#reset').setAttribute('aria-label','초기화');
      $('#download').setAttribute('aria-label','HTML 저장');
      updateSaved();
      resetTests();
      if(!lab.open)lab.showModal();
      if(!cm && window.CodeMirror) {
        cm = CodeMirror.fromTextArea(area,{
          lineNumbers:true, lineWrapping:true, tabSize:2, indentUnit:2,
          extraKeys:{'Tab':false,'Shift-Tab':false},
          viewportMargin:12
        });
        cm.on('change',edit);
        cm.on('change',()=>$('#copy').disabled=!cm.getValue().length);
        new ResizeObserver(()=>{ if(lab.open)cm.refresh(); }).observe($('.editor'));
      } else area.oninput=edit;
      switchTab('html');
      run();
      $('.lab-body').scrollTop=0;
      $('[data-close]').focus({preventScroll:true});
    },
    hide(){lab.close();}
  };
}
