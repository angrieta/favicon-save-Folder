// The helpers expand into independent, editable HTML, CSS and JavaScript.
const piece = category => (key, title, tags, tip, html, css, js = '') => ({
  id: 'fx-' + key, title, category, tags: tags.split(' '), tip, html, js,
  css: css + `
button:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
}`
});
const effect = piece('모션');
const feedback = piece('피드백');
const data = piece('데이터');

export const motion = [
  effect('iris', '원형 마스크로 사진 펼치기', '이미지 clip-path 원형 마스킹',
    '버튼을 눌러 원형 사진을 전체 화면으로 펼쳐 보세요. 원의 중심을 그대로 둔 채 반지름만 바꿉니다.',
    `<button aria-pressed="false" aria-label="해안 사진 펼치기">
  <img src="media/coast.webp" alt="해안 풍경">
  <span>Pacific</span>
  <small>사진 펼치기 ＋</small>
</button>`,
    `body { background: #f0e9d9; }
button {
  width: 100%; min-height: max(290px, 100dvh);
  background: none; border: 0; position: relative; isolation: isolate;
}
img {
  position: absolute; inset: 0; z-index: -1;
  width: 100%; height: 100%; object-fit: cover;
  clip-path: circle(41vmin); transition: clip-path .8s cubic-bezier(.65,0,.2,1);
}
[aria-pressed=true] img { clip-path: circle(100vmax); }
span {
  font: italic clamp(72px, 18vw, 172px)/1 Georgia, serif;
  color: white; mix-blend-mode: difference; letter-spacing: -.06em;
}
small {
  position: absolute; left: 50%; bottom: 7%; transform: translateX(-50%);
  color: #1b2924; background: white; border-radius: 30px;
  padding: 10px 18px; font-weight: 650; white-space: nowrap;
}`,
    `const button = document.querySelector('button');
button.onclick = () => {
  const expand = button.getAttribute('aria-pressed') === 'false';
  button.setAttribute('aria-pressed', String(expand));
  button.querySelector('small').textContent = expand ? '사진 접기 －' : '사진 펼치기 ＋';
};`),

  effect('chapter', '스크롤에 맞춰 차례로 등장', 'IntersectionObserver 스크롤 등장효과',
    '목록을 아래로 스크롤해 보세요. 처음 화면의 글은 그대로 두고 다음 글이 보일 때만 한 번씩 애니메이션을 실행합니다.',
    `<main aria-label="산책 일지" tabindex="0">
  <header>WALKING NOTES <span>스크롤 ↓</span></header>
  <article><b>01</b>늦은 오후의 서촌</article>
  <article><b>02</b>마포의 오래된 책방</article>
  <article><b>03</b>성북동 돌담길</article>
  <article><b>04</b>여름밤의 한강</article>
  <article><b>05</b>비 내리는 연희동</article>
  <article><b>06</b>첫눈 온 북촌</article>
</main>`,
    `body { background: #202e25; color: #bee998; }
main { overflow: auto; height: 100dvh; width: min(100%, 800px); padding: 0 6% 12vh; }
header {
  font: 14px monospace; display: flex; justify-content: space-between;
  padding: 28px 0;
}
article {
  display: flex; align-items: center; min-height: 120px;
  border-top: 1px solid #bee99870; gap: 5%;
  font-size: clamp(21px, 5vw, 38px); letter-spacing: -.05em;
}
b { font: italic 1.4em Georgia, serif; }
.enter { animation: rise .7s ease-out; }
@keyframes rise {
  from { opacity: .35; transform: translateY(36px); }
}`,
    `const main = document.querySelector('main');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('enter');
    observer.unobserve(entry.target);
  }
}, { root: main, threshold: .25 });
main.querySelectorAll('article').forEach(el => {
  if (el.getBoundingClientRect().top >= main.clientHeight) observer.observe(el);
});`),

  effect('tilt', '포인터를 따라 기울어지는 패스', '3D tilt perspective 티켓 마우스',
    '포인터 위치를 표면 크기로 나눠 회전 각도를 계산합니다. 초대장을 누르면 기울기 방향이 돌아가고 포인터가 나가면 원래 위치로 복귀합니다.',
    `<div class="stage">
  <button aria-label="초대장 기울이기">
    <small>VISITOR PASS　 /　 08</small>
    <strong>Orbit</strong>
    <span>서울 디자인 위크　↗</span>
  </button>
</div>`,
    `body { background: #221e2a; }
.stage { width: min(76%, 365px); perspective: 700px; }
button {
  transform: rotateX(var(--x, 7deg)) rotateY(var(--y, -12deg));
  width: 100%; aspect-ratio: 1.65; position: relative;
  display: grid; align-content: space-between; text-align: left;
  border: 0; padding: 7%; border-radius: 16px; color: #272238;
  background: linear-gradient(115deg,#ffbfa6,#edf5bd 29%,#bfccfa 64%,#dcabfe);
  transition: transform .2s ease-out; box-shadow: 10px 26px 48px #0006;
}
button::after {
  content: ""; position: absolute; top: 10%; right: 8%;
  width: 17%; height: 34%; border: 2px solid; border-radius: 50%;
  transform: rotate(41deg); box-shadow: 5px 2px, 11px 4px;
}
small { font: 12px monospace; }
strong { font: 800 clamp(52px,12vw,86px)/1 Arial; letter-spacing: -.09em; }
span { font-size: 14px; font-weight: 680; }
@media (prefers-reduced-motion: reduce) {
  button { transform: none; }
}`,
    `const stage = document.querySelector('.stage');
const ticket = stage.querySelector('button');
function tilt(x, y) {
  ticket.style.setProperty('--x', x + 'deg');
  ticket.style.setProperty('--y', y + 'deg');
}
stage.onpointermove = e => {
  const box = stage.getBoundingClientRect();
  tilt(28 * (.5 - (e.clientY - box.top) / box.height),
       34 * ((e.clientX - box.left) / box.width - .5));
};
let side = 1;
ticket.onclick = () => tilt(9, 16 * (side *= -1));
stage.onpointerleave = () => tilt(0, 0);`),

  effect('underline', '메뉴 밑줄의 세 가지 방향', '밑줄 transform-origin hover 링크',
    '메뉴를 선택하거나 키보드로 이동해 보세요. transform-origin에 따라 같은 밑줄이 서로 다른 방향에서 시작합니다.',
    `<nav aria-label="호수별 목차">
  <a id="type" href="#type">Typography</a>
  <a id="paper" href="#paper">Paper</a>
  <a id="object" href="#object">Objects</a>
</nav>`,
    `body { background: #ffeec7; color: #542b1a; }
nav { display: grid; justify-items: center; gap: 18px; }
a {
  color: inherit; position: relative; text-decoration: none;
  font: 500 clamp(42px, 9vw, 68px)/1.1 Georgia, serif; letter-spacing: -.06em;
}
a::after {
  content: ""; position: absolute; inset: auto 0 0; height: .07em;
  background: #d45229; transform: scaleX(0); transition: transform .32s;
  transform-origin: left;
}
a:nth-child(2)::after { transform-origin: center; }
a:nth-child(3)::after { transform-origin: right; }
a:is(:hover, :focus-visible, :target)::after,
nav:not(:has(:target,:hover,:focus-visible)) a:first-child::after {
  transform: scaleX(1);
}`),

  effect('path', '한 줄로 그리는 SVG 포스터', 'SVG stroke-dashoffset 드로잉 path',
    '그림을 누르면 선을 다시 그립니다. pathLength를 1로 맞추면 실제 경로 길이를 재지 않아도 같은 애니메이션을 적용할 수 있습니다.',
    `<button aria-label="한 줄 드로잉 다시 그리기">
  <svg viewBox="0 0 420 200" aria-hidden="true">
    <circle cx="276" cy="102" r="76" fill="#ffd576"/>
    <path pathLength="1" d="M10 151 Q30 170 65 121
      C140 6 132 15 106 120 S40 178 117 114
      S189 59 160 119 S178 155 242 66
      C274 22 304 27 272 78 S195 164 224 169
      Q257 173 339 96 T403 139"/>
  </svg>
  <span>Ligne <small>다시 그리기 ↻</small></span>
</button>`,
    `body { background: #223ea9; color: #fff; }
button { width: min(86%, 510px); background: none; border: 0; padding: 0; }
svg { display: block; width: 100%; }
path {
  fill: none; stroke: #fff; stroke-width: 7; stroke-linecap: round;
  stroke-dasharray: 1; stroke-dashoffset: 0;
}
.draw path { animation: sketch 1.6s ease-out; }
@keyframes sketch { from { stroke-dashoffset: 1; } }
span { display: flex; justify-content: space-between; align-items: baseline;
  font: italic 36px Georgia, serif; border-top: 1px solid #fff7; padding-top: 10px; }
small { font: 14px sans-serif; }`,
    `const button = document.querySelector('button');
button.onclick = () => {
  button.classList.remove('draw');
  void button.offsetWidth;
  button.classList.add('draw');
};`),

  effect('count', '숫자가 올라가는 실적 카운터', '숫자 카운트 requestAnimationFrame 이징',
    '애니메이션 진행률을 경과 시간으로 계산합니다. 버튼을 연속으로 눌러도 이전 프레임 예약이 남지 않도록 취소합니다.',
    `<section>
  <span>이번 달 누적 방문자</span>
  <strong aria-label="128,640명">128,640</strong>
  <button>처음부터 재생 ↻</button>
</section>`,
    `body { color: #192217; background: #ceeb5a; }
section { width: min(84%, 580px); }
span { font-weight: 650; font-size: 18px; }
strong {
  display: block; margin: 17px 0 22px; border-top: 2px solid;
  font: 750 clamp(54px, 17vw, 128px)/1.3 Arial;
  font-variant-numeric: tabular-nums; letter-spacing: -.085em;
}
button {
  border: 1px solid; padding: 10px 16px; border-radius: 24px;
  background: transparent; font-size: 14px;
}`,
    `const number = document.querySelector('strong');
const formatter = new Intl.NumberFormat('ko-KR');
let frame;
document.querySelector('button').onclick = () => {
  cancelAnimationFrame(frame);
  const start = performance.now();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw() {
    const t = reduce ? 1 : Math.min((performance.now() - start) / 1300, 1);
    number.textContent = formatter.format(Math.round(128640 * (1 - (1 - t) ** 3)));
    if (t < 1) frame = requestAnimationFrame(draw);
  }
  draw();
};`),

  effect('letters', '낱글자가 순서대로 오르는 타이틀', '타이포그래피 텍스트 stagger animation-delay',
    '제목을 누르면 글자별 지연 시간이 적용됩니다. 낱글자로 분리한 시각 요소는 숨기고 버튼에 전체 제목을 읽을 수 있게 표시합니다.',
    `<button aria-label="물결의 모양 애니메이션 다시 재생">
  <span aria-hidden="true">물결의 모양</span>
  <small>한 글자씩 재생  ↻</small>
</button>`,
    `body { background: #f7bed1; color: #561940; }
button { border: 0; background: none; }
span { display: block; font-size: clamp(38px, 13vw, 110px); font-weight: 850; letter-spacing: -.065em; }
i { display: inline-block; white-space: pre; font-style: normal; }
i:nth-child(2), i:nth-child(6) { color: #bc1d4b; }
.play i { animation: leap .62s ease-in-out; animation-delay: calc(var(--i) * 80ms); }
small { display: inline-block; margin-top: 28px; font-weight: 600; font-size: 15px; }
@keyframes leap {
  40% { transform: translateY(-.42em) rotate(-8deg); }
  74% { transform: translateY(.08em); }
}`,
    `const button = document.querySelector('button');
const title = button.querySelector('span');
const letters = Array.from(title.textContent, (letter, i) => {
  const el = document.createElement('i');
  el.textContent = letter;
  el.style.setProperty('--i', i);
  return el;
});
title.replaceChildren(...letters);
button.onclick = () => {
  title.classList.remove('play');
  void title.offsetWidth;
  title.classList.add('play');
};`),

  effect('flip', '앞면과 뒷면이 있는 플립 카드', '명함 flip backface-visibility 3D',
    '사진 카드를 눌러 촬영 메모를 확인하세요. 컨테이너가 회전할 때 각 면의 뒤집힌 글자는 보이지 않게 합니다.',
    `<button aria-expanded="false" aria-controls="memo">
  <span class="card">
    <span class="front">Alpine <small>사진 메모 보기 ↗</small></span>
    <span class="back" id="memo" aria-hidden="true">
      겨울 산의 아침 <small>희미한 빛을 따라 능선을 걷다.</small>
      <small>← 사진으로 돌아가기</small>
    </span>
  </span>
</button>`,
    `body { background: #d4e1e9; }
button {
  border: none; background: none; padding: 0;
  perspective: 900px; width: min(82%, 394px);
}
.card { display: grid; transform-style: preserve-3d; transition: transform .68s; }
[aria-expanded=true] .card { transform: rotateY(180deg); }
.front,.back {
  grid-area: 1/1; border-radius: 16px; min-height: 234px;
  backface-visibility: hidden; display: grid; place-content: center;
  gap: 14px; padding: 22px;
}
.front {
  background: linear-gradient(#14203944,#10213388), url(media/alps.webp) center/cover #465974;
  color: white; font: italic 68px Georgia, serif;
}
.back { background: #233b4d; color: white; transform: rotateY(180deg); font-size: 25px; }
small { font: 14px sans-serif; }`,
    `const button = document.querySelector('button');
button.onclick = () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('.front').setAttribute('aria-hidden', String(open));
  button.querySelector('.back').setAttribute('aria-hidden', String(!open));
};`),

  effect('spot', '포인터로 움직이는 조명', 'spotlight radial-gradient 마우스 좌표',
    '사진 위에서 마우스나 손가락을 움직이거나 버튼을 눌러 보세요. 배경 그라디언트의 중심을 포인터에 맞춥니다.',
    `<button aria-label="조명 위치 바꾸기">
  <span>Light<br>Study</span>
  <small>조명을 움직여 보세요</small>
</button>`,
    `button {
  --x: 65%; --y: 50%;
  background: url(media/lamp.webp) center / cover #9e7956;
  width: 100%; min-height: max(275px,100dvh);
  position: relative; isolation: isolate;
  padding: 7%; text-align: left; color: white; border: 0;
}
button::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: radial-gradient(circle at var(--x) var(--y),
    transparent 12vmin, #12100bc9 40vmin);
}
span { display: block; font: 600 clamp(56px,12vw,90px)/.88 Arial; letter-spacing: -.08em; }
small { display: block; margin-top: 24px; text-shadow: 0 1px 4px #000; }`,
    `const lamp = document.querySelector('button');
function set(x, y) {
  lamp.style.setProperty('--x', x + '%');
  lamp.style.setProperty('--y', y + '%');
}
lamp.onpointermove = e => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = lamp.getBoundingClientRect();
  set((e.clientX - box.left) / box.width * 100, (e.clientY - box.top) / box.height * 100);
};
let step = 0;
lamp.onclick = () => set([30, 50, 72][step++ % 3], 52);`),

  effect('orbit', '회전하는 궤도 포스터', 'CSS아트 orbit 회전 animation-play-state',
    '가운데 원을 누르면 위성이 공전합니다. 회전 중심을 공유하는 세 궤도에 서로 다른 주기와 방향을 설정합니다.',
    `<button aria-pressed="false" aria-label="공전 재생">
  <i></i><i></i><i></i><span>재생</span>
</button>`,
    `body { background: #130f22; }
button {
  position: relative; border: 0; background: none; border-radius: 50%;
  width: min(78vw, 82vh, 450px); aspect-ratio: 1; color: #ffd3bd;
}
i {
  border: 1px solid #ba9fde80; position: absolute; inset: 0; border-radius: 50%;
  animation: spin 14s linear infinite paused;
}
i::before {
  content: ""; position: absolute; left: 50%; top: 0;
  width: 11%; aspect-ratio: 1; border-radius: 50%;
  transform: translate(-50%,-50%); background: #be93ff;
}
i:nth-child(2) { inset: 11%; animation: spin 8s linear infinite reverse paused; }
i:nth-child(2)::before { background: #fb9a66; top: 50%; left: 100%; width: 19%; }
i:nth-child(3) { inset: 21%; animation-duration: 5s; }
i:nth-child(3)::before { background: #dbe89f; left: 0; top: 50%; }
[aria-pressed=true] i { animation-play-state: running; }
span { font-weight: 700; }
@keyframes spin { to { transform: rotate(1turn); } }`,
    `const button = document.querySelector('button');
button.onclick = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    button.querySelector('span').textContent = '모션 감소';
    return;
  }
  const run = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(run));
  button.querySelector('span').textContent = run ? '정지' : '재생';
};`),

  effect('pan', '사진 속 한 지점 확대하기', '돋보기 zoom transform-origin 확대',
    '보고 싶은 위치를 누르면 그 지점이 고정된 채 사진이 커집니다. 키보드로 선택하면 중앙을 확대합니다.',
    `<button aria-label="공간 사진 확대" aria-pressed="false">
  <img src="media/studio.webp" alt="스튜디오 내부">
  <span>＋　확대하기</span>
</button>`,
    `button {
  display: grid; overflow: hidden; position: relative; width: 100%; height: 100dvh;
  padding: 0; border: 0; background: #cfc6ba; cursor: zoom-in;
}
img { width: 100%; height: 100%; object-fit: cover; min-height: 0; transition: transform .45s; }
span {
  position: absolute; right: 6%; bottom: 9%; padding: 12px 18px;
  background: #fffcf6; border-radius: 24px; font-weight: 620;
}
[aria-pressed=true] img { transform: scale(2.4); }
button[aria-pressed=true] { cursor: zoom-out; }`,
    `const button = document.querySelector('button');
button.onclick = e => {
  const zoom = button.getAttribute('aria-pressed') === 'false';
  if (zoom) {
    const box = button.getBoundingClientRect();
    button.querySelector('img').style.transformOrigin = e.detail
      ? (e.clientX - box.left) + 'px ' + (e.clientY - box.top) + 'px' : 'center';
  }
  button.setAttribute('aria-pressed', String(zoom));
  button.querySelector('span').textContent = zoom ? '－　축소하기' : '＋　확대하기';
};`),
  feedback('skeleton', '콘텐츠로 전환되는 스켈레톤', '로딩 skeleton shimmer aria-busy',
    '불러오기를 눌러 카드가 채워지는 모습을 확인하세요. 이미지 영역과 문구 높이를 유지해 불러오는 동안의 화면 밀림을 줄였습니다.',
    `<section>
  <header>WEEKEND <button>불러오기 ↻</button></header>
  <article aria-busy="false">
    <div class="placeholder" aria-hidden="true">
      <i></i><i></i><i></i>
    </div>
    <div class="post" hidden>
      <img src="media/coast.webp" alt="햇빛이 비추는 해안">
      <h2>둘이 걷는 바닷길</h2>
      <p>여행 에세이　·　4분 분량</p>
    </div>
  </article>
  <small role="status"></small>
</section>`,
    `body { background: #e6eaf4; color: #23355f; }
section { width: min(88%, 370px); background: white; padding: 22px; border-radius: 15px; }
header {
  display: flex; justify-content: space-between; align-items: center;
  font: bold 18px Georgia, serif; margin-bottom: 18px;
}
button { background: none; border: 0; padding: 8px 0; font: 600 14px sans-serif; }
button:disabled { color: #71788c; }
i { display: block; border-radius: 6px; background: #e0e5ef; }
img, i:first-child { width: 100%; height: 128px; object-fit: cover; border-radius: 8px; display: block; }
i:nth-child(2), h2 { width: 82%; height: 24px; font-size: 21px; margin: 16px 0 9px; }
i:last-child, p { width: 60%; min-height: 17px; font-size: 14px; margin: 0; }
[aria-busy=true] i {
  background: linear-gradient(95deg,#e0e5ef 35%,#f6f8fb 50%,#e0e5ef 65%) 0 0/300% 100%;
  animation: shimmer 1s linear infinite;
}
small:not(:empty) { display: block; margin-top: 14px; }
@keyframes shimmer { to { background-position: -150% 0; } }`,
    `const button = document.querySelector('button');
const item = document.querySelector('article');
const statusLine = document.querySelector('[role=status]');
button.onclick = () => {
  button.disabled = true;
  item.setAttribute('aria-busy', 'true');
  item.querySelector('.placeholder').hidden = false;
  item.querySelector('.post').hidden = true;
  statusLine.textContent = '글을 불러오는 중입니다.';
  // 실제 서비스에서는 데이터 요청이 완료되는 시점에 내용을 표시합니다.
  setTimeout(() => {
    item.querySelector('.placeholder').hidden = true;
    item.querySelector('.post').hidden = false;
    item.setAttribute('aria-busy', 'false');
    statusLine.textContent = '글을 불러왔습니다.';
    button.textContent = '다시 불러오기 ↻';
    button.disabled = false;
  }, 1800);
};`),

  feedback('transfer', '일시정지 가능한 진행률 표시', 'progress 퍼센트 전송률 로딩 일시정지',
    '계속하기를 누르면 예시 진행률이 올라갑니다. 값과 버튼 문구를 같은 함수에서 갱신해 정지와 재시작을 처리합니다.',
    `<section>
  <header>작업 파일 전송 <small>예시</small></header>
  <strong>36%</strong>
  <progress value="36" max="100" aria-label="전송률"></progress>
  <footer>
    <span role="status">일시정지됨</span>
    <button>계속하기</button>
  </footer>
</section>`,
    `body { background: #191e20; color: #c6f5b7; }
section { width: min(82%, 440px); }
header, footer { display: flex; justify-content: space-between; align-items: center; }
header { font-size: 19px; font-weight: 600; }
small { font-size: 13px; color: #b6bbb8; }
strong {
  display: block; margin: 16px 0; font: 500 clamp(80px,17vw,110px)/1 Arial;
  letter-spacing: -.07em;
}
progress {
  width: 100%; height: 15px; accent-color: #bef5aa; display: block;
  border: none; border-radius: 20px; overflow: hidden; margin-bottom: 22px;
}
progress::-webkit-progress-bar { background: #363e40; }
progress::-webkit-progress-value { background: #bef5aa; }
button { background: #c6f5b7; color: #191e20; padding: 11px 20px; border: 0; border-radius: 24px; }
footer { font-size: 15px; }`,
    `const bar = document.querySelector('progress');
const label = document.querySelector('strong');
const message = document.querySelector('[role=status]');
const button = document.querySelector('button');
let timer;
function render() {
  label.textContent = bar.value + '%';
  const done = bar.value === bar.max;
  message.textContent = done ? '전송 완료' : timer ? '전송 중' : '일시정지됨';
  button.textContent = done ? '처음부터' : timer ? '일시정지' : '계속하기';
}
function stop() {
  clearInterval(timer);
  timer = null;
}
button.onclick = () => {
  if (timer) stop();
  else {
    if (bar.value === bar.max) bar.value = 0;
    timer = setInterval(() => {
      bar.value += 1;
      if (bar.value === bar.max) stop();
      render();
    }, 70);
  }
  render();
};`),

  feedback('tooltip', '키보드와 터치를 지원하는 도움말', 'tooltip 툴팁 focus Escape aria-describedby',
    '물음표에 포인터를 올리거나 탭 키로 접근해 보세요. 툴팁 안으로 마우스를 이동해도 열려 있고 Escape 키로 닫을 수 있습니다.',
    `<section>
  <span>정기 배송</span>
  <div>
    <b>무료</b>
    <span class="help">
      <button aria-label="배송 조건" aria-describedby="detail">?</button>
      <span id="detail" role="tooltip" hidden>월 2회부터 배송비가 무료입니다.</span>
    </span>
  </div>
  <p>격주 화요일에 도착해요.</p>
</section>`,
    `body { background: #ffecbd; color: #382814; }
section { width: min(84%, 332px); border: 1.5px solid; padding: 30px; border-radius: 16px; }
section > span { font-size: 18px; font-weight: 600; }
div { margin: 10px 0 20px; display: flex; gap: 10px; align-items: center; }
b { font-size: 48px; letter-spacing: -.05em; }
p { margin: 0; padding-top: 20px; border-top: 1px solid #38281444; font-size: 15px; }
.help { position: relative; display: inline-flex; }
button {
  width: 32px; height: 32px; border-radius: 50%;
  border: none; background: #382814; color: #fff2cf; font-weight: bold;
}
[role=tooltip] {
  position: absolute; bottom: calc(100% + 9px); left: 50%; transform: translateX(-50%);
  width: min(232px, 68vw); text-align: center; border-radius: 8px;
  padding: 12px; background: #211b13; color: white; font-size: 14px;
}
[role=tooltip]::after {
  content: ""; position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
  border: 9px solid transparent; border-top-color: #211b13;
}
[role=tooltip]::before { content: ""; position: absolute; top: 100%; left: 0; right: 0; height: 10px; }`,
    `const help = document.querySelector('.help');
const button = help.querySelector('button');
const tip = help.querySelector('[role=tooltip]');
function open() {
  button.setAttribute('aria-expanded', 'true');
  tip.hidden = false;
}
function close() {
  button.setAttribute('aria-expanded', 'false');
  tip.hidden = true;
}
help.onpointerenter = e => { if (e.pointerType === 'mouse') open(); };
help.onpointerleave = e => {
  if (e.pointerType === 'mouse' && !button.matches(':focus-visible')) close();
};
button.onfocus = () => { if (button.matches(':focus-visible')) open(); };
button.onblur = close;
button.onclick = open;
document.addEventListener('pointerdown', e => { if (!help.contains(e.target)) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });`),

  feedback('popover', '빠른 편집 팝오버', 'popover popovertarget 선택 태그 필터',
    '분류 이름을 누르면 사진의 라벨을 바꿀 수 있습니다. 네이티브 팝오버는 바깥 클릭과 Escape 키로 닫힙니다.',
    `<article>
  <img src="media/studio.webp" alt="실내 공간">
  <footer>
    <span>하루의 공간</span>
    <button popovertarget="choices"><b>건축</b>　⌄</button>
  </footer>
</article>
<div id="choices" popover>
  <strong>사진 분류</strong>
  <button>건축</button>
  <button>인테리어</button>
  <button>기타</button>
</div>`,
    `body { background: #dbd3c2; color: #353024; }
article { width: min(84%, 348px); background: #fffdf7; padding: 12px; }
img { display: block; width: 100%; height: 185px; object-fit: cover; }
footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 14px 3px 4px; }
footer span { font-size: 20px; font-weight: 690; letter-spacing: -.05em; }
button { background: #efeee5; border: 0; border-radius: 5px; padding: 10px 12px; font-size: 14px; }
[popover] {
  width: min(235px, 88%); border: 1px solid #eeeae2; border-radius: 12px;
  box-shadow: 0 16px 36px #392f1e24; padding: 12px; color: inherit; background: #fff;
}
[popover] strong { display: block; padding: 8px 12px 12px; }
[popover] button { background: transparent; width: 100%; text-align: left; }
[popover] button:hover, [popover] button:focus-visible { background: #eeeae1; }`,
    `const choices = document.querySelector('[popover]');
choices.addEventListener('toggle', event => {
  document.querySelector('[popovertarget]').setAttribute('aria-expanded',
    String(event.newState === 'open'));
});
choices.querySelectorAll('button').forEach(button => {
  button.onclick = () => {
    document.querySelector('footer b').textContent = button.textContent;
    choices.hidePopover();
    document.querySelector('[popovertarget]').focus();
  };
});`),

  feedback('sheet', '옵션을 고르는 바텀시트', 'bottom-sheet dialog 하단메뉴 라디오',
    '배송 시간 버튼으로 시트를 열어 시간을 바꿔 보세요. 적용할 때만 값을 반영하고 취소하면 이전 선택을 유지합니다.',
    `<section>
  <small>새벽 시장</small>
  <h2>내일 아침에 만나요.</h2>
  <button id="open">배송 시간 <b>오전 7시</b>　⌄</button>
</section>
<dialog aria-labelledby="title">
  <h3 id="title">배송 시간 선택</h3>
  <label><input type="radio" name="time" value="오전 6시"> 오전 6시</label>
  <label><input type="radio" name="time" value="오전 7시"> 오전 7시</label>
  <label><input type="radio" name="time" value="오전 8시"> 오전 8시</label>
  <footer><button id="cancel">취소</button><button id="apply">적용하기</button></footer>
</dialog>`,
    `body {
  color: #233d36;
  background: radial-gradient(circle at 92% 0,#ffaf75 0 20%,transparent 20.2%),#d5e8cd;
}
section { width: min(82%, 400px); }
small { font-weight: 700; font-size: 16px; }
h2 { font-size: clamp(27px, 6vw, 40px); letter-spacing: -.05em; margin: 12px 0 26px; }
button { border: 0; border-radius: 8px; padding: 15px; background: white; color: inherit; }
#open { display: flex; width: 100%; }
b { margin-left: auto; }
dialog {
  width: min(100%, 520px); color: inherit; border: none;
  margin: auto auto 0; max-width: 100%; padding: 24px;
  border-radius: 20px 20px 0 0;
}
dialog[open] { animation: up .3s ease-out; }
dialog::backdrop { background: #101f1a77; }
h3 { margin: 0 0 12px; }
label { display: block; padding: 12px 0; }
input { accent-color: #233d36; }
footer { margin-top: 16px; display: flex; gap: 12px; }
#apply { background: #233d36; color: white; flex: 1; }
@keyframes up { from { transform: translateY(100%); } }`,
    `const sheet = document.querySelector('dialog');
const label = document.querySelector('#open b');
document.querySelector('#open').onclick = () => {
  sheet.querySelectorAll('input').forEach(radio => {
    radio.checked = radio.value === label.textContent;
  });
  sheet.showModal();
};
document.querySelector('#apply').onclick = () => {
  label.textContent = sheet.querySelector('input:checked').value;
  sheet.close();
};
document.querySelector('#cancel').onclick = () => sheet.close();`),

  feedback('retry', '연결 오류와 재시도 화면', '오류 복구 새로고침 다시시도 aria-live',
    '오류, 요청 중, 성공 상태를 차례로 재현합니다. 실제 서비스에서는 요청의 성공과 실패에 맞춰 상태 함수를 호출하세요.',
    `<section>
  <div role="status">
    <span aria-hidden="true">!</span>
    <h2>목록을 가져오지 못했어요</h2>
    <p>인터넷 연결을 확인한 뒤 다시 시도해 주세요.</p>
  </div>
  <button>다시 시도</button>
</section>`,
    `body { background: #fff3ed; color: #3c211b; }
section { text-align: center; width: min(90%, 400px); word-break: keep-all; }
span {
  display: inline-grid; place-items: center; width: 72px; height: 72px; border-radius: 50%;
  font: bold 44px Georgia; background: #ffd5c2; color: #9b3310;
}
.done span { background: #d0e9d2; color: #285934; }
h2 { margin: 20px 0 9px; font-size: clamp(21px, 4.7vw, 28px); letter-spacing: -.04em; }
p { margin: 0 0 22px; line-height: 1.5; font-size: 15px; }
button { background: #39241b; color: white; padding: 13px 26px; border: 0; border-radius: 8px; }
button:disabled { opacity: .68; }`,
    `const button = document.querySelector('button');
const states = {
  error: ['!', '목록을 가져오지 못했어요', '인터넷 연결을 확인한 뒤 다시 시도해 주세요.', '다시 시도'],
  busy: ['…', '다시 연결하고 있어요', '최신 목록을 불러오고 있습니다.', '연결 중'],
  done: ['✓', '연결이 복구됐어요', '저장한 목록 12건을 불러왔습니다.', '오류 예시 다시 보기']
};
function render(state) {
  const [mark, title, detail, action] = states[state];
  document.querySelector('section').className = state;
  document.querySelector('span').textContent = mark;
  document.querySelector('h2').textContent = title;
  document.querySelector('p').textContent = detail;
  button.textContent = action;
  button.disabled = state === 'busy';
}
button.onclick = () => {
  if (document.querySelector('.done')) return render('error');
  render('busy');
  setTimeout(() => render('done'), 1100);
};`),

  feedback('heart', '좋아요 버스트 효과', '하트 좋아요 터치 애니메이션 aria-pressed',
    '버튼을 누르면 하트 크기와 개수가 바뀝니다. aria-pressed로 선택 상태를 표현하고 장식 효과는 가상 요소에 분리합니다.',
    `<button aria-pressed="false" aria-label="작품 좋아요">
  <span aria-hidden="true">♥</span>
  <b>247</b>
</button>`,
    `body { background: #f9ddea; }
button {
  display: flex; align-items: center; gap: 20px; padding: 20px 42px;
  background: #fffcfd; border: 0; border-radius: 90px;
  box-shadow: 0 14px 32px #85134113; color: #64283c;
}
span { font: 52px/1 Arial; color: #b8a7af; position: relative; }
b { font-size: 38px; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
[aria-pressed=true] span { color: #de2859; animation: bounce .45s; }
span::after {
  content: ""; position: absolute; inset: 44%; border-radius: 50%;
  box-shadow: 0 -36px, 26px -26px, 36px 0, 26px 26px, 0 36px,
              -26px 26px, -36px 0, -26px -26px;
  opacity: 0;
}
[aria-pressed=true] span::after { animation: burst .5s ease-out; }
@keyframes bounce { 40% { transform: scale(1.3); } }
@keyframes burst {
  from { opacity: 1; transform: scale(.4); }
  to { opacity: 0; transform: scale(1.4); }
}`,
    `const button = document.querySelector('button');
const count = button.querySelector('b');
const initial = Number(count.textContent);
button.onclick = () => {
  const liked = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(liked));
  count.textContent = initial + Number(liked);
  button.setAttribute('aria-label', '작품 좋아요 ' + count.textContent + '개');
};`),

  feedback('nps', '추천 의향 설문과 응답 확인', '설문 NPS 라디오 점수 피드백',
    '0점부터 10점까지 추천 의향을 고르면 점수에 따라 후속 질문이 바뀝니다. 개별 답변을 확인하는 예제이며 결과는 전송하지 않습니다.',
    `<section>
  <label for="rating">친구에게 추천하고 싶나요?</label>
  <output for="rating">8점</output>
  <input id="rating" type="range" min="0" max="10" value="8">
  <footer><span>전혀 아니요</span><span>꼭 추천해요</span></footer>
  <p aria-live="polite"></p>
  <button>응답 확인</button>
</section>`,
    `body { background: #f4dfc4; color: #463623; }
section {
  width: min(88%, 408px); padding: 25px; background: #fffdf3;
  border-top: 6px solid #b55333; box-shadow: 5px 6px #392e171f;
}
label { font-size: 21px; font-weight: 680; letter-spacing: -.04em; }
output { display: block; margin: 11px 0; font-size: 46px; font-weight: 720; color: #9f4220; }
input { width: 100%; accent-color: #a14525; }
footer { display: flex; justify-content: space-between; font-size: 13px; }
p { margin: 20px 0; min-height: 24px; font-size: 15px; }
button { background: #463623; color: #fff; border: 0; padding: 12px; border-radius: 6px; width: 100%; }`,
    `const slider = document.querySelector('input');
const button = document.querySelector('button');
const message = document.querySelector('p');
function update() {
  const n = slider.valueAsNumber;
  document.querySelector('output').textContent = n + '점';
  message.textContent = n >= 9 ? '무엇이 가장 마음에 들었나요?'
    : n >= 7 ? '어떤 부분을 더 개선하면 좋을까요?' : '사용하면서 무엇이 불편했나요?';
  button.textContent = '응답 확인';
}
slider.oninput = update;
button.onclick = () => {
  if (button.textContent === '다시 고르기') return update();
  message.textContent = '추천 의향 ' + slider.value + '점을 선택했습니다.';
  button.textContent = '다시 고르기';
};
update();`),

  feedback('caps', 'Caps Lock 상태와 입력 안내', '대문자 CapsLock getModifierState 키보드',
    '영문 키보드로 글자를 입력해 보세요. Caps Lock 키 상태를 조회하고, 장치에서 상태를 알 수 없어도 이미 입력된 대문자를 확인합니다.',
    `<section>
  <span>Aa</span>
  <label for="slug">페이지 주소</label>
  <div> / <input id="slug" autocomplete="off" autocapitalize="off"
    placeholder="seoul-notes" aria-describedby="hint"></div>
  <p id="hint" role="status">소문자, 숫자, 붙임표를 사용할 수 있어요.</p>
  <button>소문자로 바꾸기</button>
</section>`,
    `body { background: #dce8fb; color: #173462; }
section { width: min(88%, 392px); }
span {
  display: grid; place-items: center; width: 66px; height: 58px;
  background: white; border-radius: 10px; box-shadow: 0 6px #acc4e6;
  font: 700 28px Arial;
}
label { display: block; margin: 26px 0 10px; font-size: 20px; font-weight: 720; }
div { background: white; padding: 14px; display: flex; gap: 9px; border-radius: 8px; font: 17px monospace; }
input { width: 100%; min-width: 0; border: 0; }
p { min-height: 25px; font-size: 14px; margin: 14px 0; }
.warning { color: #8a2b0e; font-weight: 650; }
button { padding: 11px 16px; background: #173462; color: white; border: 0; border-radius: 7px; font-size: 15px; }`,
    `const field = document.querySelector('input');
const hint = document.querySelector('#hint');
const initial = hint.textContent;
let caps = false;
function update() {
  const invalid = /[^a-z0-9-]/.test(field.value);
  hint.textContent = caps ? 'Caps Lock이 켜져 있습니다.'
    : /[A-Z]/.test(field.value) ? '대문자가 포함되어 있습니다.'
    : invalid ? '소문자, 숫자, 붙임표만 입력해 주세요.'
    : field.value ? '올바른 주소 형식입니다.' : initial;
  hint.classList.toggle('warning', caps || invalid);
  field.setAttribute('aria-invalid', String(invalid));
}
field.onkeydown = field.onkeyup = e => {
  caps = e.getModifierState('CapsLock');
  update();
};
field.oninput = update;
field.onblur = () => { caps = false; update(); };
document.querySelector('button').onclick = () => {
  field.value = field.value.toLowerCase();
  update();
  field.focus();
};`),
  data('donut', '범례로 선택하는 도넛 차트', '도넛 원형차트 conic-gradient 범례',
    '유입 경로 이름을 누르면 가운데 수치가 바뀝니다. 색뿐만 아니라 경로별 비중도 함께 표시합니다.',
    `<section>
  <h2>방문자가 들어온 경로</h2>
  <div class="report">
    <output><strong>52%</strong><span>검색</span></output>
    <div class="legend">
      <button aria-pressed="true"><span>검색</span><b>52%</b></button>
      <button aria-pressed="false"><span>직접 방문</span><b>31%</b></button>
      <button aria-pressed="false"><span>추천 링크</span><b>17%</b></button>
    </div>
  </div>
</section>`,
    `body {
  --one: #244847; --two: #fa7642; --three: #dcbb75;
  background: #fcf3df; color: #233c39;
}
section { width: min(86%, 470px); }
h2 { margin: 0 0 30px; font-size: 25px; letter-spacing: -.04em; }
.report { display: flex; align-items: center; gap: 8%; }
output {
  width: 48%; aspect-ratio: 1; flex: none;
  border-radius: 50%; display: grid; place-content: center; text-align: center;
  background: radial-gradient(closest-side, #fcf3df 65%,transparent 66%),
    conic-gradient(var(--one) 52%, var(--two) 52% 83%, var(--three) 83%);
}
strong { font-size: clamp(25px, 7vw, 46px); letter-spacing: -.06em; }
output span { font-size: 14px; }
.legend { flex: 1; }
button {
  background: transparent; border: 0; border-bottom: 1px solid #233c3933;
  display: flex; gap: 10px; align-items: center;
  padding: 15px 3px; width: 100%; font-size: 15px;
}
button::before { content: ""; width: 12px; height: 12px; border-radius: 50%; background: var(--one); }
button:nth-child(2)::before { background: var(--two); }
button:nth-child(3)::before { background: var(--three); }
button[aria-pressed=true] { font-weight: 750; border-bottom-color: currentColor; }
b { margin-left: auto; }
@media (max-width: 410px) {
  .report { flex-direction: column; gap: 16px; }
  .legend { width: 100%; }
  output { width: 148px; }
  h2 { text-align: center; margin-bottom: 18px; }
  button { padding-block: 10px; }
}`,
    `const keys = document.querySelectorAll('button');
keys.forEach(key => {
  key.onclick = () => {
    keys.forEach(item => item.setAttribute('aria-pressed', String(item === key)));
    document.querySelector('output strong').textContent = key.querySelector('b').textContent;
    document.querySelector('output span').textContent = key.querySelector('span').textContent;
  };
});`),

  data('bars', '주차별 활동 막대 차트', 'bar-chart 그래프 통계 막대 CSS변수',
    '이번 주와 지난주를 바꿔가며 막대 높이를 확인하세요. 같은 눈금으로 비교하도록 두 기간에서 공통 최댓값을 찾습니다.',
    `<section>
  <header>
    <h2>하루 걸음 수</h2>
    <select aria-label="주차">
      <option value="now">이번 주</option>
      <option value="last">지난주</option>
    </select>
  </header>
  <output></output>
  <div id="bars"></div>
</section>`,
    `body { background: #d6dbfa; color: #27274c; }
section { width: min(91%, 500px); background: #fff; padding: 25px; border-radius: 22px; }
header { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
h2 { font-size: 20px; margin: 0; }
select { background: white; padding: 8px; border-radius: 8px; border: 1px solid #d9d9e4; font-size: 14px; }
output { display: block; margin: 16px 0; font-size: clamp(22px, 5vw, 30px); letter-spacing: -.045em; font-weight: 720; }
#bars {
  display: grid; grid-template-columns: repeat(7,minmax(0,1fr)); gap: 3%;
  background: repeating-linear-gradient(#eeeef3 0 1px,transparent 1px 45px);
}
button {
  border: none; padding: 0; height: 165px; background: none; display: flex;
  flex-direction: column; justify-content: end; align-items: center; gap: 8px; font-size: 14px;
}
button::before {
  content: ""; height: var(--amount); width: 80%; max-width: 42px;
  background: #d6dbfa; border-radius: 7px; transition: height .32s;
}
button[aria-pressed=true]::before { background: #524bc5; }`,
    `const series = {
  now: [3400, 5680, 8120, 4600, 7280, 10520, 6020],
  last: [6400, 7340, 5700, 9000, 7980, 10100, 3300]
};
const max = Math.max(...series.now, ...series.last);
const period = document.querySelector('select');
let selected = 5;
const days = Array.from('월화수목금토일', (day, i) => {
  const button = document.createElement('button');
  button.textContent = day;
  button.onclick = () => { selected = i; render(); };
  return button;
});
document.querySelector('#bars').append(...days);
function render() {
  days.forEach((button, i) => {
    const steps = series[period.value][i];
    const description = button.textContent + '요일　' + steps.toLocaleString('ko-KR') + '걸음';
    button.style.setProperty('--amount', (steps / max * 80) + '%');
    button.setAttribute('aria-label', description);
    button.setAttribute('aria-pressed', String(i === selected));
    if (i === selected) document.querySelector('output').textContent = description;
  });
}
period.onchange = render;
render();`),

  data('spark', '슬라이더로 읽는 꺾은선 그래프', 'SVG polyline sparkline range 차트',
    '슬라이더를 움직이면 선택한 시각의 관람객 수와 그래프의 점이 함께 바뀝니다. 선과 점에 같은 좌표 계산 함수를 사용합니다.',
    `<section>
  <header>시간대별 관람객 <output></output></header>
  <svg viewBox="0 0 480 160" aria-hidden="true">
    <polyline fill="none" stroke="#ccfc86" stroke-width="4" stroke-linejoin="round"/>
    <line y1="0" y2="160" stroke="#ffffff88" stroke-dasharray="5 5"/>
    <circle r="8" fill="#ccfc86" stroke="#282632" stroke-width="3"/>
  </svg>
  <input type="range" min="0" max="12" value="8" aria-label="시간대">
  <footer><span>09시</span><span>15시</span><span>21시</span></footer>
</section>`,
    `body { background: #252238; color: #f6f2ff; }
section { width: min(84%, 510px); }
header,footer { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap; }
header { font-size: 17px; }
output { font-size: clamp(24px, 5vw, 34px); font-weight: 690; letter-spacing: -.05em; }
svg {
  display: block; overflow: visible; width: 100%; margin: 28px 0 18px;
  background: repeating-linear-gradient(#fff2 0 1px, transparent 1px 25%);
}
input { width: 100%; margin: 0; accent-color: #ccfc86; }
footer { margin-top: 10px; color: #d9d5e3; font-size: 14px; }`,
    `const counts = [8,18,14,32,23,37,47,42,66,53,38,41,20];
const slider = document.querySelector('input');
const dot = document.querySelector('circle');
const guide = document.querySelector('line');
function position(n, i) {
  return [i * 480 / (counts.length - 1), 153 - n * 2];
}
document.querySelector('polyline').setAttribute('points', counts.map(position).join(' '));
function update() {
  const i = slider.valueAsNumber;
  const [x, y] = position(counts[i], i);
  dot.setAttribute('cx', x);
  dot.setAttribute('cy', y);
  guide.setAttribute('x1', x);
  guide.setAttribute('x2', x);
  const text = (i + 9) + '시　' + counts[i] + '명';
  document.querySelector('output').textContent = text;
  slider.setAttribute('aria-valuetext', text);
}
slider.oninput = update;
update();`),

  data('timeline', '방문 일정 타임라인', 'timeline 일정 상세보기 시간표 지도',
    '동그란 지점이 표시된 일정을 누르면 방문 메모가 펼쳐집니다. 목록 순서와 시간 정보를 유지한 채 상세 내용만 접을 수 있습니다.',
    `<main>
  <header><small>BUSAN　/　DAY 01</small><h2>바다를 걷는 하루</h2></header>
  <ol>
    <li>
      <details name="trip">
        <summary><time>08:00</time>해변 산책</summary>
        <p>해수욕장 입구에서 시작해 방파제까지 걸어요.</p>
      </details>
    </li>
    <li>
      <details name="trip" open>
        <summary><time>11:30</time>골목의 작은 식당</summary>
        <p>점심 전 골목 시장을 먼저 한 바퀴 둘러봅니다.</p>
      </details>
    </li>
    <li>
      <details name="trip">
        <summary><time>15:00</time>독립 서점</summary>
        <p>부산의 풍경을 담은 사진집을 구경해요.</p>
      </details>
    </li>
    <li>
      <details name="trip">
        <summary><time>18:00</time>저녁 노을</summary>
        <p>언덕 전망대에서 해가 지는 모습을 봅니다.</p>
      </details>
    </li>
  </ol>
</main>`,
    `body { background: #d9ebe9; color: #18393d; }
main { width: min(86%, 412px); padding: 18px 0; }
small { font: 13px monospace; letter-spacing: .09em; }
h2 { margin: 5px 0 18px; font-size: 29px; letter-spacing: -.055em; }
ol { list-style: none; padding: 0; margin: 0; }
li { position: relative; padding-left: 28px; }
li:not(:last-child)::before {
  content: ""; position: absolute; top: 22px; left: 6px; height: 100%;
  width: 1px; background: #83aca8;
}
summary { cursor: pointer; display: flex; align-items: center; gap: 16px; min-height: 46px; font-weight: 630; }
summary::before {
  content: ""; position: absolute; top: 16px; left: 0;
  width: 9px; height: 9px; border: 2px solid; border-radius: 50%; background: #d9ebe9;
}
[open] summary::before { background: #18393d; }
summary::after { content: "＋"; margin-left: auto; }
[open] summary::after { content: "－"; }
time { font: 14px monospace; }
p { font-size: 14px; line-height: 1.5; margin: 0 0 0 58px; padding-bottom: 10px; word-break: keep-all; }`),

  data('report', '유형별 집계와 비율 계산', '필터 통계 reduce 집계 카테고리',
    '콘텐츠 유형을 바꾸면 조회 수의 합계와 항목별 비율이 함께 갱신됩니다. 모수가 0일 때는 비율도 0으로 처리합니다.',
    `<section>
  <header>
    <h2>콘텐츠 조회</h2>
    <select aria-label="콘텐츠 유형">
      <option>전체</option><option>에세이</option><option>인터뷰</option>
    </select>
  </header>
  <output></output>
  <ol></ol>
</section>`,
    `body { background: #fcf6f1; color: #2b2725; }
section { width: min(86%, 468px); }
header,li { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
h2 { margin: 0; font-size: 20px; letter-spacing: -.035em; }
select { border: 1px solid #d6c9bf; border-radius: 6px; background: none; padding: 9px; font-size: 14px; }
output { display: block; margin: 10px 0 18px; font-size: 40px; font-weight: 720; letter-spacing: -.05em; }
ol { padding: 0; margin: 0; min-height: 178px; border-top: 2px solid; }
li { padding: 13px 0; border-bottom: 1px solid #d6c9bf; font-size: 15px; }
span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
b { font-variant-numeric: tabular-nums; }
small { width: 52px; text-align: right; color: #963517; font-size: 14px; }`,
    `const entries = [
  ['에세이', '바람을 기록하는 법', 5600],
  ['인터뷰', '오래된 극장을 지키는 사람', 3200],
  ['인터뷰', '한 장의 사진이 남기까지', 2900],
  ['에세이', '산의 뒷면에서', 1800]
];
const filter = document.querySelector('select');
const list = document.querySelector('ol');
function render() {
  const rows = entries.filter(([type]) => filter.value === '전체' || filter.value === type);
  const total = rows.reduce((sum, row) => sum + row[2], 0);
  document.querySelector('output').textContent = total.toLocaleString('ko-KR') + '회';
  list.replaceChildren();
  for (const [, title, count] of rows) {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const number = document.createElement('b');
    const share = document.createElement('small');
    name.textContent = title;
    number.textContent = count.toLocaleString('ko-KR');
    share.textContent = (total ? 100 * count / total : 0).toFixed(1) + '%';
    row.append(name, number, share);
    list.append(row);
  }
}
filter.onchange = render;
render();`),

  data('heat', '요일과 시간대별 히트맵', 'heatmap 히트맵 키보드 tabindex 데이터시각화',
    '칸을 누르거나 방향키로 이동해 대여 건수를 확인하세요. 모든 칸에 개별 설명을 붙이고 한 번의 Tab 키로 표를 빠져나갈 수 있게 했습니다.',
    `<section>
  <h2>자전거 대여 기록</h2>
  <div class="days" aria-hidden="true">
    <span>월</span><span>화</span><span>수</span><span>목</span>
    <span>금</span><span>토</span><span>일</span>
  </div>
  <div id="heat" role="group" aria-label="요일별 대여 건수"></div>
  <output></output>
</section>`,
    `body { background: #173835; color: #f4f9db; }
section { width: min(84%, 450px); }
h2 { font-size: 22px; letter-spacing: -.04em; margin: 0 0 18px; }
.days, #heat { display: grid; grid-template-columns: repeat(7,1fr); gap: 6px; }
.days { text-align: center; font-size: 14px; margin-bottom: 9px; }
button {
  border: none; border-radius: 5px; height: 31px;
  background: color-mix(in srgb, #deff7e var(--intensity), #275149);
}
button[aria-pressed=true] { outline: 2px solid white; outline-offset: 1px; }
output { display: block; margin-top: 18px; font-size: 18px; font-weight: 580; }`,
    `const counts = [
  [14, 8, 10, 13, 10, 5, 2],
  [2, 5, 2, 3, 7, 13, 14],
  [4, 3, 5, 1, 5, 19, 16],
  [3, 5, 8, 6, 12, 25, 22],
  [9, 15, 20, 16, 19, 11, 10],
  [12, 3, 6, 3, 8, 6, 2]
].flat();
const peak = Math.max(1, ...counts);
const cells = counts.map((n, i) => {
  const button = document.createElement('button');
  const hour = 8 + Math.floor(i / 7) * 2;
  const label = '월화수목금토일'[i % 7] + '요일 ' + hour + '시　' + n + '건';
  button.style.setProperty('--intensity', n / peak * 100 + '%');
  button.setAttribute('aria-label', label);
  button.onclick = () => select(i);
  button.onkeydown = e => {
    const moves = { ArrowUp: -7, ArrowDown: 7, ArrowLeft: -1, ArrowRight: 1 };
    const dest = i + moves[e.key];
    if (!cells[dest]) return;
    e.preventDefault();
    select(dest);
    cells[dest].focus();
  };
  return button;
});
function select(index) {
  cells.forEach((cell, i) => {
    cell.tabIndex = i === index ? 0 : -1;
    cell.setAttribute('aria-pressed', String(i === index));
  });
  document.querySelector('output').textContent = cells[index].getAttribute('aria-label');
}
document.querySelector('#heat').append(...cells);
select(counts.indexOf(peak));`),

  data('poll', '투표 결과를 보여주는 가로 막대', '설문 poll 투표 가로차트 백분율',
    '다른 항목을 누르면 이전 표가 옮겨가고 같은 항목을 다시 누르면 취소됩니다. 초기 투표 수는 그대로 유지한 채 내 선택만 합산합니다.',
    `<section>
  <h2>다음 독서 모임의 주제는?</h2>
  <button aria-pressed="false">동네 산책 <b></b></button>
  <button aria-pressed="false">영화와 음악 <b></b></button>
  <button aria-pressed="false">맛있는 기억 <b></b></button>
  <output></output>
</section>`,
    `body { background: #fff0c6; color: #362715; }
section { width: min(86%, 405px); }
h2 { margin: 0 0 21px; font-size: clamp(21px,4.2vw,28px); letter-spacing: -.045em; }
button {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px; border: 1px solid #5f411e; background: #fffaf0;
  width: 100%; border-radius: 9px; margin: 10px 0; font-weight: 630;
  overflow: hidden; isolation: isolate; position: relative;
}
button::before {
  content: ""; position: absolute; inset: 0 auto 0 0; background: #ffd683;
  width: var(--share); z-index: -1; transition: width .3s ease;
}
[aria-pressed=true] { outline: 2px solid; }
[aria-pressed=true]::before { background: #ffac74; }
output { display: block; margin-top: 17px; font-size: 15px; }`,
    `const scores = [6, 9, 4];
const choices = document.querySelectorAll('button');
let selected = -1;
function render() {
  const votes = scores.map((score, i) => score + Number(selected === i));
  const total = votes.reduce((sum, n) => sum + n, 0);
  choices.forEach((choice, i) => {
    const ratio = total ? 100 * votes[i] / total : 0;
    choice.style.setProperty('--share', ratio + '%');
    choice.setAttribute('aria-pressed', String(i === selected));
    choice.querySelector('b').textContent = Math.round(ratio) + '%';
  });
  const status = selected < 0 ? '항목을 눌러 투표하세요' : '다시 누르면 취소됩니다';
  document.querySelector('output').textContent = total + '표　·　' + status;
}
choices.forEach((choice, i) => {
  choice.onclick = () => {
    selected = selected === i ? -1 : i;
    render();
  };
});
render();`),

  data('radar', '슬라이더로 그리는 방사형 차트', 'radar SVG polygon 레이더차트 range',
    '네 가지 수치를 조절해 보세요. 각 축의 기준점을 중앙에서 같은 거리로 두고 값에 해당하는 비율만큼 꼭짓점을 옮깁니다.',
    `<section>
  <h2>나의 작업 방식</h2>
  <div class="plot">
    <svg viewBox="0 0 260 260" role="img" aria-label="작업 방식 분포">
      <g fill="none" stroke="#705d9f" stroke-width="1">
        <path d="M130 30 V230 M30 130 H230"/>
        <path d="M130 30 L230 130 L130 230 L30 130 Z"/>
        <path d="M130 60 L200 130 L130 200 L60 130 Z"/>
        <path d="M130 90 L170 130 L130 170 L90 130 Z"/>
      </g>
      <polygon fill="#7954da77" stroke="#472293" stroke-width="3"/>
      <text x="130" y="18">조사</text><text x="244" y="135">설계</text>
      <text x="130" y="253">작성</text><text x="16" y="135">검토</text>
    </svg>
    <div class="controls">
      <label>조사<input type="range" value="65"></label>
      <label>설계<input type="range" value="90"></label>
      <label>작성<input type="range" value="84"></label>
      <label>검토<input type="range" value="42"></label>
    </div>
  </div>
</section>`,
    `body { background: #e8e0fa; color: #301d54; }
section { width: min(90%, 535px); padding: 24px 0; }
h2 { margin: 0 0 18px; font-size: 24px; letter-spacing: -.04em; }
.plot { display: flex; gap: 7%; align-items: center; }
svg { width: 50%; }
text { font-size: 13px; text-anchor: middle; fill: #301d54; }
.controls { display: grid; gap: 22px; flex: 1; }
label { display: grid; grid-template-columns: auto minmax(0,1fr); gap: 14px; font-weight: 600; }
input { min-width: 0; width: 100%; accent-color: #5828b1; }
@media (max-width: 460px) {
  .plot { flex-direction: column; gap: 22px; }
  svg { width: min(84%, 230px); }
  .controls { width: 92%; gap: 14px; }
  h2 { text-align: center; }
}`,
    `const inputs = document.querySelectorAll('input');
const polygon = document.querySelector('polygon');
function update() {
  const [top, right, bottom, left] = Array.from(inputs, el => el.valueAsNumber);
  polygon.setAttribute('points', [
    [130, 130 - top], [130 + right, 130], [130, 130 + bottom], [130 - left, 130]
  ].join(' '));
  const summary = '조사 ' + top + ', 설계 ' + right + ', 작성 ' + bottom + ', 검토 ' + left;
  document.querySelector('svg').setAttribute('aria-label', summary);
}
inputs.forEach(el => { el.oninput = update; });
update();`)
];
