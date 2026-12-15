export const featured = [
  {
    id: 'slides', title: '페이드 이미지 슬라이더', category: '모션',
    tags: ['캐러셀','스와이프','키보드','slider','carousel','갤러리','메인 비주얼'],
    tip: '양옆 화살표를 누르거나 사진을 좌우로 밀어 보세요. 초점이 슬라이더 안에 있을 때는 키보드 방향키도 작동합니다.',
    html: `<section class="slider" aria-label="여행지" tabindex="0">
  <article>
    <img src="media/alps.webp" alt="노을에 물든 산과 호수">
    <h2>Dolomites</h2>
  </article>
  <article hidden>
    <img src="media/coast.webp" alt="검은 해안에 부서지는 파도">
    <h2>Reynisfjara</h2>
  </article>
  <article hidden>
    <img src="media/studio.webp" alt="맑은 하늘과 흰 석조 건물">
    <h2>Valencia</h2>
  </article>
  <footer>
    <span aria-live="polite"></span>
    <button aria-label="이전 사진">←</button>
    <button aria-label="다음 사진">→</button>
  </footer>
</section>`,
    css: `.slider {
  width: 100%;
  min-height: max(100dvh, 260px);
  position: relative;
  color: #fff;
  background: #222;
  touch-action: pan-y;
  overflow-wrap: anywhere;
}
article, article img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
img {
  object-fit: cover;
  user-select: none;
  pointer-events: none;
}
article::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 24%, #070d1455 60%, #03070ac9);
}
h2 {
  margin: 0;
  font: normal clamp(45px, 11.5vw, 120px)/1 Georgia, serif;
  letter-spacing: -.055em;
  position: absolute;
  z-index: 1;
  left: 7%;
  bottom: 24%;
}
footer {
  display: flex;
  gap: 10px;
  position: absolute;
  z-index: 2;
  inset: auto 7% 7%;
  align-items: center;
}
span {
  font: 500 15px monospace;
  letter-spacing: .08em;
  margin-right: auto;
}
button {
  border-radius: 50%;
  border: 1px solid #ffffffa3;
  width: 45px;
  height: 45px;
  font: 23px Arial;
  color: white;
  background: transparent;
  cursor: pointer;
}
button:hover { color: #111; background: white; }
@media (prefers-reduced-motion: no-preference) {
  article { animation: enter .45s ease; }
}
@keyframes enter {
  from { opacity: .45; }
}`,
    js: `const root = document.querySelector('.slider');
const slides = [...root.querySelectorAll('article')];
const [prev, next] = root.querySelectorAll('button');
let index = 0;
function move(step) {
  index = (index + step + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.hidden = i !== index);
  const count = n => String(n).padStart(2, '0');
  root.querySelector('span').textContent =
    count(index + 1) + ' ─── ' + count(slides.length);
}
move(0);
prev.onclick = () => move(-1);
next.onclick = () => move(1);
root.onkeydown = e => {
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
};
let start = null;
root.onpointerdown = e => {
  if (!e.target.closest('button')) {
    start = e.clientX;
    root.setPointerCapture(e.pointerId);
  }
};
root.onpointercancel = () => start = null;
root.onpointerup = e => {
  if (start !== null && Math.abs(e.clientX - start) > 45)
    move(e.clientX < start ? 1 : -1);
  start = null;
};`
  },
  {
    id: 'faq', title: '자주 묻는 질문 아코디언', category: '콘텐츠',
    tags: ['FAQ','details','접기','펼치기','토글','accordion','질문'],
    tip: '같은 name을 가진 details 중 하나만 열립니다. name을 지우면 여러 답변을 동시에 열 수 있어요.',
    html: `<section aria-label="자주 묻는 질문">
  <details name="faq" open>
    <summary>배송은 얼마나 걸리나요?</summary>
    <p>주문 후 영업일 기준 2~3일 안에 도착해요.</p>
  </details>
  <details name="faq">
    <summary>주문 내역은 어디서 확인하나요?</summary>
    <p>내 계정의 주문 내역에서 확인할 수 있어요.</p>
  </details>
  <details name="faq">
    <summary>선물 포장이 가능한가요?</summary>
    <p>결제하기 전 선물 포장 옵션을 선택해 주세요.</p>
  </details>
</section>`,
    css: `body {
  background: #e7e9f2;
  color: #1c1c29;
}
section {
  width: min(86%, 465px);
  margin: 30px auto;
}
details {
  padding: 0 24px;
  background: #fff;
  border-radius: 13px;
  box-shadow: 0 2px 3px #29364808;
}
details + details { margin-top: 10px; }
summary {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px 0;
  font-weight: 700;
  letter-spacing: -.035em;
  font-size: clamp(16px, 3vw, 20px);
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker { display: none; }
summary::after {
  content: "+";
  margin-left: auto;
  font: 26px/1 Arial;
}
[open] summary::after { content: "−"; }
p {
  margin: -6px 0 0;
  padding: 0 0 21px;
  color: #606274;
  font-size: clamp(14px, 2.55vw, 17px);
  line-height: 1.6;
  word-break: keep-all;
}`,
    js: ''
  },
  {
    id: 'stack', title: '카드 스택 넘기기', category: '모션',
    tags: ['클릭 전환','transform','rotate','애니메이션','티켓','카드','card'],
    tip: '티켓을 누르면 맨 앞의 티켓이 뒤로 이동합니다. 순환 후에도 같은 버튼에 초점이 남고 제목이 갱신됩니다.',
    html: `<button class="deck" aria-label="다음 전시 보기">
  <span style="--paper: #2546e9; --ink: white">
    <small>GRAPHIC DESIGN WEEK</small>
    <strong>Offset</strong>
    <b>SEOUL</b><em>01 / 03</em>
  </span>
  <span style="--paper: #ff6b37; --ink: #171714">
    <small>TYPOGRAPHY WORKSHOP</small>
    <strong>Outline</strong>
    <b>BUSAN</b><em>02 / 03</em>
  </span>
  <span style="--paper: #daf070; --ink: #171714">
    <small>INDEPENDENT ART FAIR</small>
    <strong>Overlap</strong>
    <b>JEJU</b><em>03 / 03</em>
  </span>
</button>`,
    css: `body {
  background: #f0ede6;
  overflow-x: clip;
}
.deck {
  position: relative;
  width: min(56vw, 450px);
  margin: 16vw 0;
  aspect-ratio: 1.68;
  background: none;
  border: none;
  cursor: pointer;
  container-type: inline-size;
  font-family: Arial, sans-serif;
}
span {
  position: absolute;
  inset: 0;
  padding: 6%;
  border-radius: 4cqw;
  background: var(--paper);
  color: var(--ink);
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: space-between;
  text-align: left;
  box-shadow: 0 6px 10px #2424341a;
}
span:first-child { z-index: 3; transform: rotate(-6deg); }
span:nth-child(2) { z-index: 2; transform: rotate(8deg); }
span:last-child { transform: rotate(20deg); }
strong {
  grid-column: 1 / -1;
  font-size: 19cqw;
  line-height: 1;
  letter-spacing: -.09em;
}
small, b, em { font: 600 3cqw monospace; }
em { text-align: right; }
span::after {
  content: "✳";
  position: absolute;
  top: 6%;
  right: 6%;
  font-size: 14cqw;
  line-height: 1;
}
@media (prefers-reduced-motion: no-preference) {
  span { transition: transform .36s ease; }
  .deck:hover span:first-child { transform: rotate(-10deg) translateY(-4%); }
}`,
    js: `const deck = document.querySelector('.deck');
function updateLabel() {
  const title = deck.querySelector('strong').textContent;
  deck.setAttribute('aria-label', title + ' · 다음 전시 보기');
}
deck.onclick = () => {
  deck.append(deck.firstElementChild);
  updateLabel();
};
updateLabel();`
  },
  {
    id: 'lamp', title: '상품 카드와 옵션 선택', category: '입력·폼',
    tags: ['쇼핑몰','라디오 버튼','색상','가격','옵션','상품','ecommerce'],
    tip: '마감 색상을 선택해 보세요. 라디오 버튼 하나로 사진의 색조와 선택 내용을 함께 바꿉니다.',
    html: `<article>
  <div class="picture">
    <img src="media/lamp.webp" alt="버섯 모양 테이블 램프">
  </div>
  <section>
    <div>
      <h2>Mori Lamp</h2>
      <output aria-live="polite">탠저린 · 89,000원</output>
    </div>
    <fieldset>
      <legend>색상</legend>
      <input type="radio" name="tone" aria-label="탠저린" value="0" checked>
      <input type="radio" name="tone" aria-label="그린" value="123">
      <input type="radio" name="tone" aria-label="블루" value="210">
    </fieldset>
  </section>
</article>`,
    css: `body { background: #dfdcd5; }
article {
  position: relative;
  width: 100%;
  min-height: max(100dvh, 310px);
  color: #201f1c;
}
.picture { position: absolute; inset: 0; overflow: hidden; }
img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: hue-rotate(var(--hue, 0deg));
}
section {
  padding: 14px 18px;
  position: absolute;
  inset: auto 5% 6%;
  background: #ffffffed;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
h2 { font: 600 22px/1.3 Arial; margin: 0 0 4px; letter-spacing: -.04em; }
output { font-size: 15px; }
fieldset { display: flex; gap: 9px; padding: 0; margin: 0; border: 0; }
legend { position: absolute; clip-path: inset(50%); }
input {
  appearance: none;
  border-radius: 50%;
  background: #f0470b;
  width: 25px;
  height: 25px;
  margin: 0;
  cursor: pointer;
}
input:nth-of-type(2) { background: #219850; }
input:nth-of-type(3) { background: #3162d1; }
input:checked { outline: 1px solid black; outline-offset: 3px; }
input:focus-visible { box-shadow: 0 0 0 6px #90c4ff; }
@media (max-width: 390px) {
  section { padding: 13px; gap: 8px; }
  h2 { font-size: 18px; }
  output { font-size: 13px; }
  input { width: 22px; height: 22px; }
}`,
    js: `const picture = document.querySelector('.picture');
document.querySelector('fieldset').onchange = e => {
  const tone = e.target;
  picture.style.setProperty('--hue', tone.value + 'deg');
  document.querySelector('output').value =
    tone.getAttribute('aria-label') + ' · 89,000원';
};`
  },
  {
    id: 'buttons', title: '마우스 오버 버튼 3종', category: '모션',
    tags: ['CSS','hover','버튼','전환','마이크로 인터랙션','focus'],
    tip: '마우스를 올리거나 Tab 키로 이동해 보세요. 가상 요소와 transform으로 채우기, 밑줄, 화살표 이동을 만듭니다.',
    html: `<div class="actions">
  <button class="fill">Get in touch<span>↗</span></button>
  <button class="outline">View work<span>→</span></button>
  <button class="link">Explore more<span>↗</span></button>
  <output aria-live="polite"></output>
</div>`,
    css: `body { background: #222322; color: #f8f9ee; }
.actions {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 23px;
  width: min(92%, 490px);
  padding: 30px 0;
  position: relative;
}
button {
  display: flex;
  padding: 17px 26px;
  border: 1px solid transparent;
  border-radius: 50px;
  gap: 30px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: transparent;
  color: inherit;
  font: 500 21px/1.15 Arial;
  letter-spacing: -.035em;
  cursor: pointer;
}
button:focus-visible { outline: 2px solid white; outline-offset: 4px; }
.fill { background: #d6ff64; color: #141412; }
.outline { border-color: #eee; }
.link { padding: 10px 0; border-radius: 0; gap: 12px; }
.link span { color: #d6ff64; }
button::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #fff;
  transform: translateY(101%);
  z-index: -1;
}
.link::before { top: auto; height: 2px; transform: translateX(-101%); }
button:is(:hover,:focus-visible)::before { transform: translate(0); }
.outline:is(:hover,:focus-visible) { color: #111; }
button:is(:hover,:focus-visible) span { transform: translateX(4px); }
output { position: absolute; top: 95%; font-size: 13px; }
@media (prefers-reduced-motion: no-preference) {
  button, span, button::before { transition: .26s ease; }
}`,
    js: `// 데모에서 클릭한 버튼을 확인하는 용도입니다.
for (const button of document.querySelectorAll('button')) {
  button.onclick = () => {
    document.querySelector('output').value =
      button.firstChild.textContent + ' 선택됨';
  };
}`
  },
  {
    id: 'navigation', title: '반응형 헤더와 모바일 메뉴', category: '내비게이션',
    tags: ['GNB','햄버거 메뉴','미디어 쿼리','드롭다운','header','nav'],
    tip: '화면 너비를 540px 이하로 줄이면 메뉴 버튼이 생깁니다. Esc 키로 닫으면 초점이 버튼으로 돌아갑니다.',
    html: `<div class="page">
  <header>
    <strong>Forma®</strong>
    <button aria-expanded="false" aria-controls="menu">Menu ＋</button>
    <nav id="menu" aria-label="주요 메뉴">
      <a href="#work" aria-current="page">Work</a>
      <a href="#studio">Studio</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main><h1>Casa Alba</h1></main>
</div>`,
    css: `.page {
  width: 100%;
  min-height: 100dvh;
  background: url('media/studio.webp') center/cover;
  color: #1e1d19;
  font-family: Arial, sans-serif;
}
header {
  margin: 4%;
  padding: 18px 22px;
  background: #fffef9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}
strong { font-size: 26px; letter-spacing: -.08em; }
nav { display: flex; gap: 27px; }
a { color: inherit; text-decoration: none; }
a:hover, a[aria-current] { text-decoration: underline; text-underline-offset: 5px; }
button { display: none; background: none; border: none; cursor: pointer; }
main { margin: 31dvh 7% 0; }
h1 {
  font-size: clamp(30px, 9vw, 122px);
  color: white;
  letter-spacing: -.075em;
  text-shadow: 0 1px 19px #0004;
}
@media (max-width: 540px) {
  button { display: block; }
  nav {
    display: none;
    position: absolute;
    inset: 100% 0 auto;
    padding: 20px 22px 30px;
    background: #fffef9;
    flex-direction: column;
  }
  [aria-expanded=true] + nav { display: flex; }
}`,
    js: `const button = document.querySelector('button');
const menu = document.querySelector('nav');
function toggle(open) {
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close ×' : 'Menu ＋';
}
button.onclick = () => toggle(button.getAttribute('aria-expanded') !== 'true');
document.onkeydown = e => {
  if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    toggle(false);
    button.focus();
  }
};
menu.onclick = e => {
  if (!e.target.matches('a')) return;
  e.preventDefault();
  menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
  e.target.setAttribute('aria-current', 'page');
  const titles = { '#work': 'Casa Alba', '#studio': 'Forma Studio', '#contact': 'Get in touch' };
  document.querySelector('h1').textContent = titles[e.target.hash];
  toggle(false);
  if (button.offsetWidth) button.focus();
};
matchMedia('(max-width: 540px)').onchange = () => toggle(false);`
  },
  {
    id: 'dialog', title: '제출 확인 모달', category: '피드백',
    tags: ['팝업','dialog','모달','Esc','포커스'],
    tip: '확인 또는 취소를 선택해 보세요. 기본 dialog의 showModal()로 배경 클릭을 막고 Esc 키와 초점 복귀를 지원합니다.',
    html: `<main>
  <span>SUBMISSION</span>
  <h2>작품 등록</h2>
  <p>출품할 작품 1개를 선택했어요.</p>
  <button type="button">제출하기 →</button>
  <output aria-live="polite"></output>
</main>
<dialog aria-labelledby="question">
  <form method="dialog">
    <h2 id="question">작품을 제출할까요?</h2>
    <p>제출 전에 작품 정보를 확인해 주세요.</p>
    <button value="cancel" autofocus>취소</button>
    <button value="submit">제출</button>
  </form>
</dialog>`,
    css: `body { background: #e3ead9; color: #223116; }
main, dialog {
  width: min(84%, 390px);
  padding: 35px;
  border: none;
  border-radius: 18px;
  background: #fefff9;
  color: inherit;
  word-break: keep-all;
}
dialog::backdrop { background: #12151099; }
h2 { font-size: 28px; margin: 12px 0; }
span { font: 13px monospace; letter-spacing: .06em; }
p { font-size: 17px; line-height: 1.6; margin: 8px 0 24px; }
button {
  background: #2c441f;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 15px 22px;
  cursor: pointer;
}
button[value=cancel] { color: #223116; background: #e3ead9; }
main button { width: 100%; }
output:not(:empty) { display: block; margin-top: 16px; }`,
    js: `const dialog = document.querySelector('dialog');
document.querySelector('main button').onclick = () => {
  dialog.returnValue = '';
  dialog.showModal();
};
dialog.onclose = () => {
  document.querySelector('output').value =
    dialog.returnValue === 'submit' ? '제출을 확인했어요.' : '취소했어요.';
};`
  },
  {
    id: 'split', title: '반응형 분할 레이아웃', category: '레이아웃',
    tags: ['grid','아티클','에디토리얼','이미지 비율','object-fit'],
    tip: '화면 너비가 520px보다 작아지면 사진과 본문이 한 열에 쌓입니다. 긴 제목과 이미지 없음 조건을 함께 시험해 보세요.',
    html: `<article>
  <img alt="검은 바위 위에 흰 파도가 치는 해안" src="media/coast.webp">
  <section>
    <small>FIELD NOTES / 04</small>
    <h2>Along the Coast</h2>
    <p>겨울 바다를 따라 걷는 시간</p>
  </section>
</article>`,
    css: `article {
  display: grid;
  width: 100%;
  min-height: 100dvh;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: #f1f0e7;
  color: #123c3d;
}
img {
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: cover;
}
section { display: grid; align-content: center; padding: 12%; }
small { font: 13px monospace; letter-spacing: .08em; }
h2 {
  margin: 22px 0;
  font: normal clamp(40px, 9vw, 100px)/.98 Georgia, serif;
  letter-spacing: -.055em;
  overflow-wrap: anywhere;
}
p { margin: 0; font-size: 16px; }
@media (max-width: 519px) {
  article { grid-template-columns: 1fr; }
  img { height: 45dvh; }
  section { padding: 8%; }
}`,
    js: ''
  }
];
