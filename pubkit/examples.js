// Each example runs in its own document. The strings also form the editable source.
export const examples = [
  {
    id: 'ex-compare',
    title: '드래그로 전후 비교',
    category: '콘텐츠',
    tags: ['비교 슬라이더', '드래그', 'range', 'clip-path', 'CSS 일러스트'],
    tip: '두 장면을 같은 좌표에 겹친 뒤 위쪽 장면의 노출 범위만 바꿉니다. 손잡이에 포커스를 두고 방향키로도 조절해 보세요.',
    html: `<figure class="compare">
  <div class="scene night" aria-hidden="true">
    <span>18:42</span>
  </div>
  <div class="scene day" aria-hidden="true">
    <span>06:18</span>
  </div>
  <div class="line" aria-hidden="true"></div>
  <input type="range" min="0" max="100" value="51"
         aria-label="산 풍경에서 아침이 보이는 비율">
</figure>`,
    css: `.compare {
  --split: 51%;
  width: 100%;
  min-height: max(260px, 100dvh);
  position: relative;
  isolation: isolate;
  margin: 0;
  overflow: hidden;
  color: #fff;
}
.scene {
  position: absolute;
  inset: 0;
  background: var(--sky);
}
.day {
  --sky: radial-gradient(circle at 28% 34%, #fff8d8 0 7%, transparent 7.2%),
         linear-gradient(#e99167, #ffca88 43%, #f69252);
  --far: #ea7748;
  --middle: #bb4b37;
  --near: #792e33;
  clip-path: inset(0 calc(100% - var(--split)) 0 0);
}
.night {
  --sky: radial-gradient(circle at 78% 27%, #202551 0 6%, transparent 6.2%),
         radial-gradient(circle at 76% 29%, #f7f1d7 0 6%, transparent 6.2%),
         radial-gradient(circle, #fff9 0 1px, transparent 1.4px) 0 0 / 91px 79px,
         radial-gradient(circle, #fff7 0 1px, transparent 1.4px) 0 0 / 133px 113px,
         linear-gradient(#141943, #464d92 51%, #dfa9b0);
  --far: #5860ac;
  --middle: #353973;
  --near: #181b42;
  text-align: right;
}
.scene span {
  display: block;
  padding: clamp(20px, 5vw, 48px);
  font: 600 clamp(15px, 3vw, 26px) monospace;
  letter-spacing: .04em;
}
.day span { color: #66261f; }
.scene::before, .scene::after, .scene span::after {
  content: "";
  position: absolute;
  inset: 0;
}
.scene::before {
  background: var(--far);
  clip-path: polygon(0 43%, 10% 52%, 18% 48%, 29% 56%, 44% 35%,
    49% 41%, 54% 39%, 68% 54%, 78% 45%, 89% 51%, 100% 38%, 100% 100%, 0 100%);
}
.scene span::after {
  background: var(--middle);
  clip-path: polygon(0 51%, 8% 59%, 12% 58%, 33% 74%, 46% 62%,
    53% 65%, 65% 56%, 77% 64%, 100% 47%, 100% 100%, 0 100%);
}
.scene::after {
  background: var(--near);
  clip-path: polygon(0 64%, 15% 67%, 26% 74%, 35% 73%, 55% 87%,
    71% 76%, 81% 75%, 93% 66%, 100% 65%, 100% 100%, 0 100%);
}
.line {
  position: absolute;
  inset: 0 auto 0 var(--split);
  width: 2px;
  transform: translateX(-50%);
  background: white;
}
.line::after {
  content: "‹  ›";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 54px;
  background: white;
  color: #171928;
  border-radius: 50%;
  font: 600 26px/54px Arial, sans-serif;
  white-space: pre;
  text-align: center;
  box-shadow: 0 3px 18px #15163630;
}
.compare input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  margin: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}
.compare:focus-within .line::after { outline: 4px solid #171928; }
.compare:focus-within { outline: 3px solid white; outline-offset: -5px; }`,
    js: `const range = document.querySelector('input[type="range"]');
function reveal() {
  range.closest('.compare').style.setProperty('--split', range.value + '%');
  range.setAttribute('aria-valuetext', '아침 ' + range.value + '%');
}
range.addEventListener('input', reveal);
reveal();`
  },
  {
    id: 'ex-board',
    title: '유형별 공지사항 필터',
    category: '콘텐츠',
    tags: ['게시판', '공지', '목록', '필터', '반응형', 'filter'],
    tip: '게시물마다 data-type에 분류를 기록합니다. 유형을 선택하면 hidden 속성으로 목록을 거르고, 변경된 개수는 화면 읽기 프로그램에도 전달합니다.',
    html: `<section class="news" aria-labelledby="heading">
  <header>
    <h2 id="heading">미술관 소식</h2>
    <output aria-live="polite"></output>
  </header>
  <div class="filters" role="group" aria-label="유형">
    <button aria-pressed="true">전체</button>
    <button aria-pressed="false">공지</button>
    <button aria-pressed="false">전시</button>
    <button aria-pressed="false">교육</button>
  </div>
  <ul>
    <li data-type="공지">
      <b>공지</b><span>신관 개관 기념 무료 관람 안내</span>
      <time datetime="2026-05-24">05.24</time>
    </li>
    <li data-type="전시">
      <b>전시</b><span>여름 기획전 〈사물의 표정〉</span>
      <time datetime="2026-05-19">05.19</time>
    </li>
    <li data-type="교육">
      <b>교육</b><span>어린이 건축 산책 참여자 모집</span>
      <time datetime="2026-05-12">05.12</time>
    </li>
    <li data-type="공지">
      <b>공지</b><span>5월 야간 개장 일정 변경</span>
      <time datetime="2026-05-03">05.03</time>
    </li>
  </ul>
</section>`,
    css: `body {
  background: #f5f4f1;
  color: #232420;
  padding: clamp(16px, 6vw, 48px);
  align-items: start;
}
.news { width: min(100%, 820px); }
.news header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
h2 {
  margin: 0;
  font-size: clamp(25px, 5vw, 36px);
  letter-spacing: -.055em;
}
output { font-size: 14px; font-weight: 600; }
.filters {
  display: flex;
  gap: 24px;
  margin-top: 16px;
  border-bottom: 2px solid;
}
button {
  min-height: 44px;
  font-size: 16px;
  font-weight: 650;
  background: none;
  border: 0;
  padding: 0 2px;
  color: #696963;
  cursor: pointer;
}
button:hover, button[aria-pressed="true"] { color: #bc3419; }
button[aria-pressed="true"] { box-shadow: 0 2px #bc3419; }
ul { padding: 0; margin: 0; list-style: none; }
li:not([hidden]) {
  display: grid;
  grid-template-columns: 3em minmax(0, 1fr) auto;
  align-items: center;
  min-height: 53px;
  padding-block: 10px;
  border-bottom: 1px solid #cdcdc8;
  font-size: clamp(14px, 2.7vw, 18px);
  line-height: 1.45;
  letter-spacing: -.03em;
}
li span { padding-right: 12px; overflow-wrap: anywhere; }
b, time { font-size: 14px; }
[data-type="공지"] b { color: #bc3419; }
time { color: #63635e; font-variant-numeric: tabular-nums; }
@media (max-width: 400px) {
  li:not([hidden]) { grid-template-columns: 2.4em 1fr auto; }
  b, time { font-size: 12px; }
}`,
    js: `const filters = document.querySelectorAll('.filters button');
const rows = document.querySelectorAll('li[data-type]');
const count = document.querySelector('output');

function filterBy(active) {
  const type = active.textContent.trim();
  let visible = 0;
  for (const button of filters) {
    button.setAttribute('aria-pressed', button === active);
  }
  for (const row of rows) {
    row.hidden = type !== '전체' && row.dataset.type !== type;
    if (!row.hidden) visible++;
  }
  count.textContent = '총 ' + visible + '건';
}

for (const button of filters) {
  button.addEventListener('click', () => filterBy(button));
}
filterBy(filters[0]);`
  },
  {
    id: 'ex-form',
    title: '이메일 입력과 오류 안내',
    category: '입력·폼',
    tags: ['뉴스레터', '유효성 검사', '폼', '이메일', 'validation', 'aria-invalid'],
    tip: '입력 중에는 오류 메시지를 미루고, 처음으로 포커스를 옮기거나 확인을 누른 뒤부터 알려 줍니다. 이 예제는 브라우저 안에서 형식만 검사합니다.',
    html: `<form novalidate>
  <div class="stamp" aria-hidden="true"></div>
  <h2>Paper Post</h2>
  <p>금요일마다 받는 한 편의 디자인 편지</p>
  <label for="mail">구독할 이메일</label>
  <div class="field">
    <input id="mail" type="email" autocomplete="email" required
           aria-describedby="feedback" placeholder="name@example.com">
    <button>형식 확인</button>
  </div>
  <div id="feedback" role="status"></div>
</form>`,
    css: `body { background: #dcd5f7; color: #302448; padding: 16px; }
form {
  position: relative;
  width: min(100%, 510px);
  padding: clamp(20px, 5vw, 40px);
  border-radius: 5px;
  background: #fffcf5;
  box-shadow: 0 10px 22px #45317814;
}
.stamp {
  position: absolute;
  top: 9%;
  right: 7%;
  width: 14%;
  aspect-ratio: 1.3;
  background: #ae96f4;
  transform: rotate(12deg);
}
.stamp::after {
  content: "";
  display: block;
  height: 68%;
  background: #6943c0;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}
h2 {
  font: italic 700 clamp(32px, 8vw, 56px)/1 Georgia, serif;
  letter-spacing: -.06em;
  margin: 0 19% 0 0;
}
p { font-size: 15px; margin: 10px 0 28px; word-break: keep-all; }
label { display: block; font-size: 14px; font-weight: 650; margin-bottom: 8px; }
.field { display: flex; gap: 6px; }
input, button { border-radius: 5px; padding: 12px; min-height: 46px; }
input {
  flex: 1;
  min-width: 0;
  border: 1px solid #978fa6;
  font-size: 16px;
  background: #fff;
}
input[aria-invalid="true"] { border: 2px solid #ae2531; }
button {
  background: #513195;
  border: 0;
  color: #fff;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
}
button:hover { background: #351d6e; }
:focus-visible { outline: 2px solid #392665; outline-offset: 2px; }
#feedback { min-height: 1.5em; margin-top: 8px; font-size: 14px; color: #35206c; }
input[aria-invalid="true"] { outline-offset: 3px; }
form:has([aria-invalid="true"]) #feedback { color: #ae2531; }
@media (max-width: 410px) { .field { flex-direction: column; } }`,
    js: `const form = document.querySelector('form');
const input = form.querySelector('input');
const feedback = document.getElementById('feedback');
let touched = false;

function check(showSuccess = false) {
  let error = '';
  if (input.validity.valueMissing) error = '이메일을 입력해 주세요.';
  else if (input.validity.typeMismatch) error = '이메일 형식을 확인해 주세요.';

  input.setAttribute('aria-invalid', Boolean(error));
  feedback.textContent = error || (showSuccess ? '올바른 형식입니다.' : '');
  return !error;
}

input.addEventListener('blur', () => {
  touched = true;
  check();
});
input.addEventListener('input', () => { if (touched) check(); });
form.addEventListener('submit', event => {
  event.preventDefault();
  touched = true;
  if (!check(true)) input.focus();
});`
  },
  {
    id: 'ex-tabs',
    title: '공연 시간표 슬라이딩 탭',
    category: '내비게이션',
    tags: ['탭', '세그먼트', '인디케이터', 'tabs', '키보드 접근성'],
    tip: '좌우 방향키와 Home, End로 탭을 이동해 보세요. 선택한 탭 하나만 Tab 키의 이동 경로에 남기고, 연결한 패널의 hidden 상태를 함께 바꿉니다.',
    html: `<main>
  <header>
    <h2>SIDE B</h2>
    <span>Seoul Jazz Week</span>
  </header>
  <div class="tabs" role="tablist" aria-label="공연 날짜">
    <button role="tab" id="fri" aria-controls="a" aria-selected="true">금 14</button>
    <button role="tab" id="sat" aria-controls="b" aria-selected="false" tabindex="-1">토 15</button>
    <button role="tab" id="sun" aria-controls="c" aria-selected="false" tabindex="-1">일 16</button>
  </div>
  <section role="tabpanel" id="a" aria-labelledby="fri" tabindex="0">
    <p><time>17:30</time> 모래시계 트리오</p>
    <p><time>19:00</time> 이한솔 퀸텟</p>
    <p><time>20:20</time> Midnight Dunes</p>
  </section>
  <section role="tabpanel" id="b" aria-labelledby="sat" tabindex="0" hidden>
    <p><time>16:00</time> 박하진과 친구들</p>
    <p><time>17:30</time> 강변의 고양이</p>
    <p><time>20:00</time> City Bloom</p>
  </section>
  <section role="tabpanel" id="c" aria-labelledby="sun" tabindex="0" hidden>
    <p><time>16:30</time> 정오의 연주</p>
    <p><time>18:00</time> Velvet Horns</p>
    <p><time>19:20</time> 위크엔드 오케스트라</p>
  </section>
</main>`,
    css: `body { background: #ffcf24; color: #1b1715; padding: 24px 18px; }
main { width: min(100%, 510px); }
header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 18px;
  gap: 6px 20px;
  flex-wrap: wrap;
}
h2 {
  font: 900 clamp(42px, 10vw, 68px)/1 Arial, sans-serif;
  letter-spacing: -.08em;
  margin: 0;
}
header span { font: italic 700 clamp(16px, 4vw, 26px) Georgia, serif; }
.tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 2px solid;
  border-radius: 30px;
  isolation: isolate;
}
.tabs::before {
  content: "";
  z-index: -1;
  position: absolute;
  inset: 0 auto 0 0;
  width: calc(100% / 3);
  border-radius: inherit;
  background: #1b1715;
  transform: translateX(calc(var(--index, 0) * 100%));
}
button {
  border: 0;
  border-radius: inherit;
  background: none;
  font-size: 16px;
  font-weight: 750;
  min-height: 44px;
  cursor: pointer;
}
button[aria-selected="true"] { color: #ffcf24; }
button:focus-visible { outline: 3px solid #243a99; outline-offset: 4px; }
section { margin-top: 20px; }
p {
  display: flex;
  align-items: baseline;
  margin: 0;
  padding: 13px 0;
  border-bottom: 1px solid #1b171570;
  font-size: clamp(16px, 3.5vw, 22px);
  font-weight: 700;
  letter-spacing: -.025em;
}
time { flex: 0 0 27%; font: 600 .85em monospace; }
@media (prefers-reduced-motion: no-preference) {
  .tabs::before { transition: transform .24s ease; }
  button { transition: color .24s; }
}`,
    js: `const list = document.querySelector('.tabs');
const tabs = [...list.querySelectorAll('button')];

function activate(index) {
  list.style.setProperty('--index', index);
  tabs.forEach((tab, i) => {
    tab.tabIndex = i === index ? 0 : -1;
    tab.setAttribute('aria-selected', i === index);
    document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;
  });
  tabs[index].focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => activate(i));
  tab.addEventListener('keydown', event => {
    const n = tabs.length;
    const next = {
      ArrowLeft: (i + n - 1) % n,
      ArrowRight: (i + 1) % n,
      Home: 0,
      End: n - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    activate(next);
  });
});`
  },
  {
    id: 'ex-stepper',
    title: '단계별 진행 표시',
    category: '피드백',
    tags: ['스텝', '진행 상태', '주문', 'stepper', 'aria-current'],
    tip: '색상과 숫자, 체크 모양으로 진행 상황을 함께 표시합니다. 현재 단계에만 aria-current를 지정하고, 변경을 알리는 영역은 한 곳에 둡니다.',
    html: `<main>
  <ol aria-label="배송 단계">
    <li>접수</li>
    <li aria-current="step">포장</li>
    <li>이동</li>
    <li>도착</li>
  </ol>
  <div class="box" aria-hidden="true"></div>
  <h2 aria-live="polite" aria-atomic="true"></h2>
  <nav aria-label="단계 변경">
    <button id="prev">이전 단계</button>
    <button id="next">다음 단계</button>
  </nav>
</main>`,
    css: `body { background: #e6f1ea; color: #0c483f; padding: 20px; }
main { width: min(100%, 450px); text-align: center; }
ol {
  list-style: none;
  display: flex;
  padding: 0;
  margin: 0 auto 36px;
  counter-reset: progress;
}
li {
  position: relative;
  flex: 1;
  counter-increment: progress;
  font-size: 14px;
  font-weight: 650;
}
li::before {
  content: counter(progress);
  display: block;
  width: 36px;
  margin: 0 auto 8px;
  border-radius: 50%;
  background: #c4dbce;
  font: 700 15px/36px system-ui;
}
li + li::after {
  content: "";
  position: absolute;
  right: calc(50% + 24px);
  top: 17px;
  width: calc(100% - 48px);
  height: 2px;
  background: #abc6b7;
}
li.done::before { content: "✓"; }
li.done::before, li[aria-current]::before,
li.done::after, li[aria-current]::after {
  background: #0c483f;
  color: #fff;
}
li[aria-current]::before { outline: 2px solid #0c483f; outline-offset: 3px; }
.box {
  margin: auto;
  width: 82px;
  height: 70px;
  background: linear-gradient(90deg, #ce783f 55%, #ab5626 55%);
  clip-path: polygon(0 14%, 43% 0, 100% 14%, 100% 86%, 55% 100%, 0 86%);
}
.box::before {
  content: "";
  display: block;
  height: 30%;
  background: linear-gradient(68deg, transparent 37%, #fff5cc 38% 57%, transparent 58%), #f1a663;
  clip-path: polygon(0 0, 100% 0, 100% 47%, 55% 100%, 0 47%);
}
h2 {
  font-size: clamp(20px, 5vw, 28px);
  margin: 18px 0 24px;
  letter-spacing: -.045em;
}
nav { display: flex; justify-content: center; gap: 8px; }
button {
  background: #0c483f;
  color: white;
  border: 1px solid #0c483f;
  border-radius: 6px;
  cursor: pointer;
  min-width: 106px;
  min-height: 44px;
  font-weight: 650;
}
#prev { background: transparent; color: #0c483f; }
button:disabled { opacity: .45; cursor: default; }
button:enabled:hover { box-shadow: 0 0 0 2px #79ae93; }`,
    js: `const steps = [...document.querySelectorAll('li')];
const messages = [
  '주문을 접수했습니다',
  '상품을 포장하고 있어요',
  '배송지로 이동 중입니다',
  '배송을 마쳤습니다'
];
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let current = 1;

function render() {
  steps.forEach((step, index) => {
    step.classList.toggle('done', index < current);
    if (index === current) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  });
  document.querySelector('h2').textContent = messages[current];
  const focused = document.activeElement;
  prev.disabled = current === 0;
  next.disabled = current === steps.length - 1;
  if (focused === next && next.disabled) prev.focus();
  if (focused === prev && prev.disabled) next.focus();
}

prev.addEventListener('click', () => { current--; render(); });
next.addEventListener('click', () => { current++; render(); });
render();`
  },
  {
    id: 'ex-palette',
    title: '삭제 후 실행 취소 토스트',
    category: '피드백',
    tags: ['토스트', '삭제', '복구', '팔레트', 'toast', 'undo'],
    tip: '삭제한 요소를 원래 자리에 숨겨 두면 복구할 때 순서가 유지됩니다. 마지막으로 지운 항목부터 되돌리고, 시간제한 없이 복구 버튼을 유지합니다.',
    html: `<section aria-label="저장한 색상">
  <header>
    <h2>My palette</h2>
    <span id="count"></span>
  </header>
  <ul>
    <li><i style="background:#A4B5FE"></i> #A4B5FE <button aria-label="하늘색 삭제">×</button></li>
    <li><i style="background:#FFA58D"></i> #FFA58D <button aria-label="살구색 삭제">×</button></li>
    <li><i style="background:#DCFD77"></i> #DCFD77 <button aria-label="연두색 삭제">×</button></li>
  </ul>
  <div class="notice">
    <span role="status"></span>
    <button hidden>실행 취소</button>
  </div>
</section>`,
    css: `body { background: #1b1a20; color: #f9f8f6; padding: 20px; }
section { width: min(100%, 424px); }
header, li:not([hidden]), .notice {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
h2 { font-size: 28px; margin: 0; letter-spacing: -.04em; }
header span { font-size: 15px; color: #c3bfce; }
ul { display: grid; gap: 8px; margin: 20px 0 12px; padding: 0; list-style: none; }
li {
  background: #302f38;
  border-radius: 8px;
  padding: 8px 10px 8px 8px;
  gap: 16px;
  font: 500 clamp(15px, 3vw, 18px) monospace;
}
i { width: 45%; height: 48px; border-radius: 5px; }
button {
  background: none;
  border: 0;
  font-size: 25px;
  cursor: pointer;
  min-width: 42px;
  min-height: 44px;
}
li button:hover { background: #494753; border-radius: 5px; }
.notice { min-height: 48px; gap: 10px; font-size: 14px; }
.notice:has(button:not([hidden])) {
  background: #f0eff6;
  color: #24222f;
  border-radius: 8px;
  padding: 0 12px;
}
.notice button {
  font-size: 14px;
  font-weight: 750;
  text-decoration: underline;
  text-underline-offset: 4px;
  white-space: nowrap;
}
@media (prefers-reduced-motion: no-preference) {
  .notice:has(button:not([hidden])) { animation: in .2s ease-out; }
  @keyframes in { from { transform: translateY(6px); opacity: 0; } }
}`,
    js: `const undo = document.querySelector('.notice button');
const status = document.querySelector('[role="status"]');
const rows = [...document.querySelectorAll('li')];
const removed = [];

function update() {
  const remaining = rows.length - removed.length;
  document.getElementById('count').textContent = remaining + '개';
  undo.hidden = !removed.length;
}

rows.forEach(row => {
  row.querySelector('button').addEventListener('click', () => {
    removed.push(row);
    row.hidden = true;
    update();
    const label = row.querySelector('button').getAttribute('aria-label');
    status.textContent = label + ' · ' + removed.length + '개 지움';
    undo.focus();
  });
});

undo.addEventListener('click', () => {
  const row = removed.pop();
  row.hidden = false;
  update();
  status.textContent = removed.length ? '복구 완료 · ' + removed.length + '개 지움' : '모두 복구했습니다.';
  if (undo.hidden) row.querySelector('button').focus();
});
update();`
  },
  {
    id: 'ex-counter',
    title: '인원별 관람료 계산기',
    category: '입력·폼',
    tags: ['수량', '결제', '원화', '가격', '증감', 'counter'],
    tip: '인원은 정수, 가격은 원 단위 숫자로 관리합니다. 합계에만 한국어 숫자 포맷을 적용하면 쉼표가 들어간 값을 다시 계산할 필요가 없습니다.',
    html: `<article class="ticket">
  <header>
    <h2>입장권</h2>
    <span>ADMIT</span>
  </header>
  <div class="row" data-price="15000" role="group" aria-label="일반">
    <div>일반 <small>15,000원</small></div>
    <button aria-label="일반 1명 빼기">−</button>
    <span class="qty">2</span>
    <button aria-label="일반 1명 더하기">+</button>
  </div>
  <div class="row" data-price="8000" role="group" aria-label="청소년">
    <div>청소년 <small>8,000원</small></div>
    <button aria-label="청소년 1명 빼기">−</button>
    <span class="qty">0</span>
    <button aria-label="청소년 1명 더하기">+</button>
  </div>
  <footer>
    <span>합계</span>
    <output aria-live="polite"></output>
  </footer>
</article>`,
    css: `body { background: #2239a3; color: #201e24; padding: 20px 14px; }
.ticket {
  width: min(100%, 482px);
  padding: 0 clamp(16px, 5vw, 30px);
  background: #ffbfa0;
  border-radius: 10px;
  font-variant-numeric: tabular-nums;
}
header, .row, footer { display: flex; align-items: center; }
header {
  justify-content: space-between;
  border-bottom: 2px solid;
  padding: 20px 0 16px;
  margin-bottom: 6px;
}
h2 { margin: 0; font-size: 26px; letter-spacing: -.05em; }
header span {
  font: bold 13px monospace;
  padding: 4px 8px;
  letter-spacing: .18em;
  border: 1px solid;
  border-radius: 50%;
  transform: rotate(-8deg);
}
.row { min-height: 64px; gap: 6px; font-size: 17px; font-weight: 700; }
.row div { flex: 1; }
small { font-size: 14px; font-weight: 550; margin-left: 6px; }
button {
  background: transparent;
  border: 1px solid;
  width: 42px;
  height: 42px;
  padding: 0;
  border-radius: 50%;
  font-size: 22px;
  cursor: pointer;
}
button:enabled:hover { color: #ffbfa0; background: #201e24; }
button:disabled { opacity: .4; cursor: default; }
.qty { width: 2ch; text-align: center; }
footer {
  margin-top: 6px;
  padding: 20px 0;
  font-weight: 700;
  border-top: 2px dashed;
  justify-content: space-between;
}
output { font-size: clamp(18px, 4vw, 23px); letter-spacing: -.03em; }
@media (max-width: 420px) {
  small { display: block; margin: 3px 0 0; }
}`,
    js: `const rows = [...document.querySelectorAll('.row')];
const number = new Intl.NumberFormat('ko-KR');
const max = 10;

function total() {
  let people = 0;
  let price = 0;
  for (const row of rows) {
    const count = Number(row.querySelector('.qty').textContent);
    const [minus, plus] = row.querySelectorAll('button');
    const focused = document.activeElement;
    minus.disabled = count === 0;
    plus.disabled = count >= max;
    if (focused === minus && minus.disabled) plus.focus();
    if (focused === plus && plus.disabled) minus.focus();
    people += count;
    price += Number(row.dataset.price) * count;
  }
  document.querySelector('output').textContent =
    people + '명 · ' + number.format(price) + '원';
}

for (const row of rows) {
  const qty = row.querySelector('.qty');
  const [minus, plus] = row.querySelectorAll('button');
  function change(delta) {
    qty.textContent = Math.max(0, Math.min(max, Number(qty.textContent) + delta));
    total();
  }
  minus.addEventListener('click', () => change(-1));
  plus.addEventListener('click', () => change(1));
}
total();`
  },
  {
    id: 'ex-marquee',
    title: '양방향 무한 텍스트 롤링',
    category: '모션',
    tags: ['마키', '반복', '애니메이션', '일시 정지', 'marquee', 'keyframes'],
    tip: '두 문자열의 너비와 여백을 똑같이 맞춰 전체 트랙의 절반만 이동합니다. 복제본을 스크린 리더에서 숨기고, 모션 감소 설정에서는 정지 상태로 시작합니다.',
    html: `<div class="poster">
  <div class="strip">
    <div class="track">
      <span>FRESH ✳ PRINTS ✳ FRESH ✳ PRINTS ✳ </span>
    </div>
  </div>
  <div class="strip reverse">
    <div class="track">
      <span>Seoul Design Market / Seoul Design Market / </span>
    </div>
  </div>
  <button type="button">일시 정지</button>
</div>`,
    css: `body { background: #39162d; }
.poster {
  position: relative;
  width: 100%;
  min-height: max(290px, 100dvh);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
  padding: 30px 0 70px;
}
.strip {
  flex-shrink: 0;
  width: 116%;
  margin-left: -8%;
  transform: rotate(-8deg);
  background: #f3a7cd;
  color: #39162d;
  font: 900 clamp(46px, 11vw, 126px)/1.25 Arial, sans-serif;
  letter-spacing: -.06em;
}
.reverse {
  transform: rotate(6deg);
  background: #def96a;
  font: italic 500 clamp(42px, 10vw, 114px)/1.3 Georgia, serif;
  letter-spacing: -.045em;
}
.track {
  display: flex;
  width: max-content;
  white-space: pre;
  animation: slide 22s linear infinite;
}
.reverse .track { animation-direction: reverse; animation-duration: 17s; }
.paused .track { animation-play-state: paused; }
@keyframes slide { to { transform: translateX(-50%); } }
button {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  color: #fff;
  background: #39162d;
  border: 1px solid #fff9;
  border-radius: 22px;
  padding: 0 22px;
  min-height: 44px;
  font-weight: 650;
  cursor: pointer;
}
button:hover { background: #fff; color: #39162d; }
@media (prefers-reduced-motion: reduce) {
  .poster:not(.playing) .track { animation-play-state: paused; }
}`,
    js: `for (const track of document.querySelectorAll('.track')) {
  const duplicate = track.firstElementChild.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(duplicate);
}

const poster = document.querySelector('.poster');
const button = poster.querySelector('button');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function setPaused(paused) {
  poster.classList.toggle('paused', paused);
  poster.classList.toggle('playing', !paused);
  button.textContent = paused ? '재생' : '일시 정지';
}
button.addEventListener('click', () => {
  setPaused(!poster.classList.contains('paused'));
});
motion.addEventListener('change', () => setPaused(motion.matches));
setPaused(motion.matches);`
  },
  {
    id: 'ex-calendar',
    title: '월 이동과 날짜 선택',
    category: '입력·폼',
    tags: ['달력', '예약', '일정', 'date picker', '날짜', 'calendar'],
    tip: '한 달의 마지막 날은 다음 달의 0일로 계산합니다. 방향키로 일주일 단위 또는 하루씩 이동해 보세요. Enter 또는 스페이스를 누르면 선택이 확정됩니다.',
    html: `<section class="calendar" aria-label="예약 날짜">
  <header>
    <button aria-label="이전 달">‹</button>
    <h2 aria-live="polite"></h2>
    <button aria-label="다음 달">›</button>
  </header>
  <div class="week" aria-hidden="true">
    <span>일</span><span>월</span><span>화</span><span>수</span>
    <span>목</span><span>금</span><span>토</span>
  </div>
  <div class="days" role="group" aria-label="방향키로 이동하고 Enter로 선택"></div>
  <output aria-live="polite"></output>
</section>`,
    css: `body { background: #d8e4fa; color: #172c65; padding: 12px; }
.calendar {
  width: min(100%, 366px);
  padding: 12px 16px 18px;
  border-radius: 18px;
  background: white;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
h2 { font-size: 20px; letter-spacing: -.04em; margin: 0; }
button {
  width: 100%;
  padding: 0;
  min-height: 36px;
  font-size: 15px;
  font-weight: 600;
  background: none;
  border: 0;
  border-radius: 30px;
  cursor: pointer;
}
header button { width: 44px; min-height: 44px; font-size: 28px; }
.week, .days { display: grid; grid-template-columns: repeat(7, 1fr); }
.week { color: #596783; font-size: 13px; margin-bottom: 6px; }
.week span:first-child, .sunday { color: #b13e51; }
.days { min-height: 216px; align-content: start; }
button:hover { background: #e1edff; }
button[aria-pressed="true"] { color: white; background: #1c55da; }
button:focus-visible { outline: 3px solid #0e1c40; outline-offset: -2px; }
output {
  display: block;
  border-top: 1px solid #d6ddec;
  padding-top: 12px;
  margin-top: 8px;
  font-size: 15px;
  font-weight: 650;
}`,
    js: `const days = document.querySelector('.days');
const heading = document.querySelector('h2');
const [prev, next] = document.querySelectorAll('header button');
const format = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'full' });
let selected = new Date();
let cursor = selected;

function render(moveFocus = false) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const last = new Date(year, month + 1, 0).getDate();
  heading.textContent = year + '년 ' + (month + 1) + '월';
  days.replaceChildren();

  for (let d = 1; d <= last; d++) {
    const date = new Date(year, month, d);
    const button = document.createElement('button');
    button.textContent = d;
    if (d === 1) button.style.gridColumnStart = date.getDay() + 1;
    if (date.getDay() === 0) button.className = 'sunday';
    button.tabIndex = d === cursor.getDate() ? 0 : -1;
    button.setAttribute('aria-label', format.format(date));
    button.setAttribute('aria-pressed', date.toDateString() === selected.toDateString());

    button.addEventListener('click', () => {
      cursor = selected = date;
      render(true);
    });
    button.addEventListener('keydown', event => {
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
      if (!delta) return;
      event.preventDefault();
      cursor = new Date(year, month, d + delta);
      render(true);
    });
    days.append(button);
  }
  document.querySelector('output').textContent = format.format(selected);
  if (moveFocus) days.querySelector('[tabindex="0"]').focus();
}

function changeMonth(delta) {
  cursor = new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1);
  render();
}
prev.addEventListener('click', () => changeMonth(-1));
next.addEventListener('click', () => changeMonth(1));
render();`
  },
  {
    id: 'ex-table',
    title: '첫 열과 헤더가 고정된 표',
    category: '레이아웃',
    tags: ['테이블', '헤더 고정', '가로 스크롤', 'sticky', 'table', '정렬'],
    tip: '제목 행과 첫 열이 만나는 모서리의 z-index를 가장 높게 둡니다. 모바일에서 가로로 스크롤하거나 열 제목을 눌러 정렬 순서를 바꿔 보세요.',
    html: `<main>
  <h2 id="heading">지점별 재고</h2>
  <div class="scroll" tabindex="0" role="region" aria-labelledby="heading">
    <table aria-labelledby="heading">
      <thead>
        <tr>
          <th scope="col"><button>지점</button></th>
          <th scope="col"><button>노트</button></th>
          <th scope="col"><button>연필</button></th>
          <th scope="col"><button>카드</button></th>
          <th scope="col"><button>포스터</button></th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">연희</th><td>38</td><td>212</td><td>87</td><td>16</td></tr>
        <tr><th scope="row">성수</th><td>96</td><td>105</td><td>343</td><td>72</td></tr>
        <tr><th scope="row">서촌</th><td>17</td><td>82</td><td>290</td><td>18</td></tr>
        <tr><th scope="row">망원</th><td>64</td><td>123</td><td>661</td><td>32</td></tr>
        <tr><th scope="row">해운대</th><td>25</td><td>98</td><td>175</td><td>27</td></tr>
        <tr><th scope="row">제주</th><td>77</td><td>174</td><td>277</td><td>81</td></tr>
        <tr><th scope="row">한남</th><td>42</td><td>171</td><td>131</td><td>24</td></tr>
        <tr><th scope="row">여의도</th><td>118</td><td>225</td><td>218</td><td>61</td></tr>
      </tbody>
    </table>
  </div>
</main>`,
    css: `body { background: #eeeee8; color: #283629; padding: 20px; }
main { width: min(100%, 860px); min-width: 0; }
h2 { font-size: 26px; margin: 0 0 16px; letter-spacing: -.04em; }
.scroll {
  overflow: auto;
  max-height: 258px;
  border: 1px solid #bbc7b9;
  background: #fff;
  isolation: isolate;
}
table {
  width: 100%;
  min-width: 510px;
  border-collapse: separate;
  border-spacing: 0;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
th, td {
  padding: 0 16px;
  height: 44px;
  border-bottom: 1px solid #dbe2d6;
}
th:first-child {
  position: sticky;
  left: 0;
  z-index: 1;
  background: #e4ebde;
  text-align: left;
  border-right: 1px solid #bbc7b9;
}
thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: #243d2f;
  color: #fff;
}
thead th:first-child {
  z-index: 3;
  background: #243d2f;
  border-right-color: #ffffff38;
}
tr:hover td { background: #f4f9ed; }
button {
  background: none;
  color: inherit;
  border: 0;
  padding: 0;
  text-align: inherit;
  font-size: 15px;
  font-weight: 650;
  min-height: 46px;
  width: 100%;
  white-space: nowrap;
  cursor: pointer;
}
button::after { content: " ↕"; color: #c6d8be; }
[aria-sort="ascending"] button::after { content: " ↑"; color: #fff; }
[aria-sort="descending"] button::after { content: " ↓"; color: #fff; }
button:hover, button:focus-visible { text-decoration: underline; }`,
    js: `const tbody = document.querySelector('tbody');
const columns = document.querySelectorAll('thead th');
const collator = new Intl.Collator('ko', { numeric: true });

columns.forEach((column, index) => {
  column.querySelector('button').addEventListener('click', () => {
    const ascending = column.getAttribute('aria-sort') !== 'ascending';
    columns.forEach(cell => cell.removeAttribute('aria-sort'));
    column.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');

    const rows = [...tbody.rows];
    rows.sort((a, b) => {
      const result = collator.compare(a.cells[index].textContent, b.cells[index].textContent);
      return ascending ? result : -result;
    });
    tbody.append(...rows);
    tbody.parentElement.parentElement.scrollTop = 0;
  });
});`
  }
];
