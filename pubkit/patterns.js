// Standalone patterns for real pages. The gallery and exports share these strings.
export const patterns = [];
function add(category,id,title,keywords,tip,html,css,js=''){
  patterns.push({category,id,title,tags:keywords.split('|'),tip,html,css,js});
}
const section = (...args) => add('페이지 섹션', ...args);
const layout = (...args) => add('레이아웃', ...args);

section('field','브랜드 캠페인 메인 비주얼','히어로|메인 비주얼|hero|스포츠|랜딩|CTA|스크롤',
  '한 화면을 채우는 제목과 본문으로 이동하는 링크입니다. 링크가 가리키는 섹션에 스크롤 여백을 주면 고정 헤더와 겹치지 않아요.',
`<header>
  <div>Courtside® <span>SUMMER CLUB</span></div>
  <h1>Play<br>Outside.</h1>
  <a href="#hours">이용 안내 ↓</a>
</header>
<section id="hours" tabindex="-1">
  <h2>코트 운영 시간</h2>
  <p>화요일 – 일요일　07:00 ~ 21:00</p>
  <p>매주 월요일은 코트 정비일입니다.</p>
  <a href="#">위로 ↑</a>
</section>`,
`body { background:#104c8b; color:#fff; }
header, section {
  width:100%; padding:6%; min-height:max(320px,100dvh);
  display:grid; align-content:space-between;
}
header {
  background:linear-gradient(90deg,#001e4c70,transparent),url(media/tennis.webp) center/cover;
}
div { font:700 20px Arial; letter-spacing:-.08em; }
span { float:right; font:12px monospace; letter-spacing:.05em; }
h1 {
  color:#e5ff67; font:800 clamp(64px,13vw,148px)/.85 Arial;
  letter-spacing:-.087em; margin:16px 0;
}
a { color:white; justify-self:start; text-underline-offset:5px; }
section { scroll-margin-block-start:12px; }
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}`);

section('headset','제품 스펙 전환 패널','상품 상세|오디오|사양|제품 소개|탭|제품 이미지',
  '설명과 사양을 바꿔도 사진이 움직이지 않도록 열의 높이를 맞췄습니다. aria-pressed 값과 본문이 함께 바뀝니다.',
`<main>
  <img src="media/audio.webp" alt="크림색 무선 헤드폰">
  <div>
    <small>WIRELESS AUDIO</small>
    <h1>Mono 02</h1>
    <button aria-pressed="true">소개</button>
    <button aria-pressed="false">사양</button>
    <p aria-live="polite">가벼운 알루미늄 프레임과 부드러운 오버이어 쿠션을 만나보세요.</p>
  </div>
</main>`,
`main {
  display:grid; grid-template-columns:54% 46%; width:100%;
  min-height:100dvh; background:#f5e9de; color:#44221d;
}
img { width:100%; height:100%; object-fit:cover; }
div { padding:9%; align-self:center; }
small { font:12px monospace; letter-spacing:.06em; }
h1 { font:600 clamp(40px,7vw,92px) Arial; letter-spacing:-.08em; margin:10px 0 22px; }
button { border:1px solid #512e2544; padding:7px 16px; border-radius:30px; background:none; }
[aria-pressed=true] { background:#49261c; color:white; }
p { min-height:5lh; word-break:keep-all; margin-bottom:0; line-height:1.6; }
@media(max-width:500px){
  main { grid-template-columns:1fr; }
  img {height:43dvh} div{padding:7%}
}`,
`const summaries = [
  document.querySelector('p').textContent,
  '무게 234g · 연속 재생 32시간 · USB-C 충전 · 블루투스 5.3'
];
const buttons = document.querySelectorAll('button');
buttons.forEach((b,i) => {
  b.onclick = () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelector('p').textContent = summaries[i];
  };
});`);

section('artweek','전시 포스터와 관람 일정','이벤트|문화|전시|일정|포스터|상세 정보',
  '이미지와 전시명을 같은 그리드 영역에 올렸습니다. 하단의 관람 일정은 버튼으로 열고 Esc 키로 닫을 수 있어요.',
`<article>
  <img src="media/museum.webp" alt="푸른 하늘과 붉은 곡면 외벽">
  <header><b>ART<br>WEEK</b><span>제주<br>디자인관</span></header>
  <footer>2027. 05. 01 — 05. 09
    <button>관람 안내 ＋</button>
  </footer>
  <dialog>
    <form method="dialog"><button>닫기</button></form>
    <h2>제주 아트 위크</h2>
    <p>5월 1일부터 9일까지 제주 디자인관</p>
    <p>오전 10시부터 오후 6시까지 · 월요일 휴관</p>
  </dialog>
</article>`,
`article { width:100%; min-height:100dvh; background:#ffecd0; display:grid; grid-template-rows:1fr auto; }
img, header { grid-area:1 / 1; }
img { width:100%; height:100%; min-height:0; object-fit:cover; }
header,footer { display:flex; align-items:center; justify-content:space-between; padding:4%; flex-wrap:wrap; gap:8px; }
header { align-items:start; color:#fff3d8; position:relative; font-weight:bold; }
b { font:900 clamp(56px,13vw,140px)/.81 Arial; letter-spacing:-.08em; }
footer { color:#401400; font-weight:750; padding-block:3%; }
button { background:#351504; color:white; border:0; padding:10px 15px; }
dialog { border:0; padding:30px; } dialog::backdrop { background:#1d19128c; }`,
`document.querySelector('footer button').onclick = () =>
  document.querySelector('dialog').showModal();`);

section('studio-index','스튜디오 프로젝트 인덱스','에이전시|포트폴리오|이미지 전환|hover|키보드|프로젝트 리스트',
  '마우스와 키보드 초점, 터치로 같은 사진을 볼 수 있어요. 이미지 대체 텍스트도 함께 교체합니다.',
`<main>
  <section>
    <h2>Selected<br>Work <sup>(04)</sup></h2>
    <button data-file="flower" data-alt="흰 카라 꽃" aria-pressed="true">Flora <span>01</span></button>
    <button data-file="room" data-alt="채광이 좋은 거실">Loft <span>02</span></button>
    <button data-file="portrait" data-alt="흑백 안경 화보">Frames <span>03</span></button>
    <button data-file="coast" data-alt="파도가 부서지는 해변">Drift <span>04</span></button>
  </section>
  <img alt="흰 카라 꽃" src="media/flower.webp">
</main>`,
`main {
  width:100%; min-height:100dvh; background:#eeeae0; color:#131c12;
  display:grid; grid-template-columns:42% 58%;
}
img { width:100%; height:100%; object-fit:cover; }
section { padding:12%; align-self:center; }
h2 { font:normal clamp(36px,7.8vw,90px)/.9 Georgia,serif; letter-spacing:-.06em; margin:10px 0 28px; }
sup { font:14px monospace; vertical-align:top; }
button {
  display:flex; justify-content:space-between; width:100%;
  border:none; border-top:1px solid #15181340; background:none; padding:12px 0;
}
[aria-pressed=true] { font-weight:800; }
[aria-pressed=true] span::before { content:"↗ "; }
@media(max-width:470px){main{grid-template-columns:1fr} img{height:45dvh; grid-row:1} section{padding:6%}}`,
`const image = document.querySelector('img');
const files = {flower:'media/flower.webp',room:'media/room.webp',
  portrait:'media/portrait.webp',coast:'media/coast.webp'};
const buttons = document.querySelectorAll('button');
for (const b of buttons) {
  b.onfocus = b.onpointerenter = b.onclick = () => {
    image.src = files[b.dataset.file];
    image.alt = b.dataset.alt;
    buttons.forEach(other => other.setAttribute('aria-pressed', other === b));
  };
}`);

section('pricing','월간·연간 요금제 비교','구독|가격표|토글|할인율|가격 계산',
  '연간 결제 시 월 단가와 총 청구액을 함께 표시해 가격을 빠르게 비교할 수 있습니다.',
`<main>
  <header><h2>Plans</h2><label><input type="checkbox"> 연간 결제 · 20% 할인</label></header>
  <section aria-live="polite">
    <article data-price="15000">Personal<h3></h3><p></p>프로젝트 3개</article>
    <article data-price="32000">Team<h3></h3><p></p>프로젝트 무제한</article>
  </section>
</main>`,
`body { background:#edeeeb; color:#20251e; }
main { width:min(90%,680px); margin:20px auto; }
header,section { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
h2 { font:600 40px Arial; letter-spacing:-.07em; margin:0; }
input { accent-color:#26341c; }
article { flex:1 1 190px; padding:25px; background:white; border-radius:14px; line-height:1.5; }
article + article { background:#d2ef80; }
section { margin-top:20px; }
h3 { font-size:clamp(22px,4vw,32px); margin:20px 0 0; }
p { border-bottom:1px solid #20301055; padding-bottom:20px; margin-top:5px; font-size:14px; }`,
`const yearly = document.querySelector('input');
function render() {
  const won = n => n.toLocaleString('ko-KR') + '원';
  document.querySelectorAll('article').forEach(el => {
    const cost = Number(el.dataset.price) * (yearly.checked ? .8 : 1);
    el.querySelector('h3').textContent = '월 ' + won(cost);
    el.querySelector('p').textContent = yearly.checked
      ? '연간 청구액 ' + won(cost * 12) : '매월 결제';
  });
}
yearly.onchange = render;
render();`);

section('voices','인물 인터뷰 캐러셀','고객 후기|리뷰|testimonial|인물|인용구|이전 다음',
  '인용문 길이가 달라도 사진 비율은 고정하고 세로 길이만 늘어나게 했습니다. 번호와 본문은 클릭할 때마다 바뀝니다.',
`<main>
  <img src="media/portrait.webp" alt="안경을 쓴 디자이너의 흑백 인물 사진">
  <section>
    <small>PEOPLE / 01</small>
    <blockquote aria-live="polite"></blockquote>
    <button aria-label="이전 질문">←</button>
    <button aria-label="다음 질문">→</button>
  </section>
</main>`,
`main { display:grid; grid-template-columns:44% 1fr; background:#282525; color:#fff; width:100%; min-height:100dvh; }
img { width:100%; height:100%; object-fit:cover; }
section { margin:12%; align-self:center; }
blockquote { margin:32px 0; font:600 clamp(22px,4vw,42px)/1.35 sans-serif; word-break:keep-all; letter-spacing:-.06em; }
small { font:14px monospace; }
button { width:45px; aspect-ratio:1; border:1px solid #999; background:none; font-size:22px; border-radius:50%; }
@media(max-width:480px) { main{grid-template-columns:1fr} img{height:40dvh} section{margin:7%} }`,
`const quotes = [
  '“안경을 만들 때 가장 먼저 보는 건 사람의 표정이에요.”',
  '“늘 쓰는 물건일수록 조용한 디자인을 좋아해요.”',
  '“다음 컬렉션은 제주에서 본 돌의 질감으로 시작했어요.”'
];
let index = 0;
function show(delta) {
  index = (index + delta + quotes.length) % quotes.length;
  document.querySelector('blockquote').textContent = quotes[index];
  document.querySelector('small').textContent = 'PEOPLE / 0' + (index + 1);
}
document.querySelectorAll('button').forEach((btn,i) => btn.onclick = () => show(i ? 1 : -1));
show(0);`);

section('stay','숙소 객실 소개와 견적','호텔|숙박|숙소 검색|가격|박수|예약 폼|여행',
  '객실 선택과 숙박 일수를 결합한 견적 예제입니다. 선택할 때마다 숙박료를 다시 계산하며 실제 예약은 전송하지 않아요.',
`<main>
  <h1>Stay Haus</h1>
  <form>
    <label>객실<select name="room"><option value="180000">가든 스위트</option><option value="125000">스탠다드</option></select></label>
    <label>숙박 일수<select name="nights"><option value="1">1박</option><option value="2">2박</option><option value="3">3박</option></select></label>
    <output aria-live="polite"></output>
  </form>
</main>`,
`main {
  width:100%; min-height:max(100dvh,336px); display:grid;
  align-content:space-between; padding:6%; gap:24px;
  background:linear-gradient(#25130063,transparent),url(media/room.webp) center/cover;
}
h1 { font:normal 11vw/1 Georgia; color:white; margin:0; letter-spacing:-.06em; }
form { background:#fffdf4; color:#312620; display:flex; padding:18px; gap:18px; align-items:center; flex-wrap:wrap; }
label { font-size:13px; flex:auto; }
select { display:block; border:0; width:100%; background:transparent; font-size:17px; margin-top:8px; }
output { background:#372f23; color:white; padding:14px; flex:auto; text-align:center; }`,
`const form = document.querySelector('form');
function estimate() {
  const total = form.elements.room.value * form.elements.nights.value;
  form.querySelector('output').value = '합계 ' + total.toLocaleString('ko-KR') + '원';
}
form.onchange = estimate;
estimate();`);

section('jobs','채용 공고와 직무 필터','채용|리크루팅|기업 사이트|공고 목록|아코디언',
  '직군을 바꾸면 해당 공고만 남습니다. 제목을 선택해 지원 요건을 열어보세요.',
`<main>
  <header><h1>Open roles</h1>
    <select aria-label="직군"><option>전체</option><option>디자인</option><option>개발</option></select>
  </header>
  <details data-team="디자인"><summary>BX 디자이너</summary><p>브랜드 시스템 및 패키지 디자인 · 서울</p></details>
  <details data-team="개발"><summary>웹 퍼블리셔</summary><p>시맨틱 마크업과 반응형 UI 제작 · 원격</p></details>
  <details data-team="디자인"><summary>UI 디자이너</summary><p>웹 디자인 시스템과 앱 프로토타입 · 서울</p></details>
</main>`,
`body { background:#ff7647; color:#291608; }
main { width:min(84%,700px); margin:24px auto; }
header { display:flex; align-items:center; gap:18px; flex-wrap:wrap; margin-bottom:28px; }
h1 { margin:0; font:750 clamp(32px,7vw,72px) Arial; letter-spacing:-.07em; }
select { border:1px solid; border-radius:24px; background:none; padding:8px 12px; margin-left:auto; }
details { border-top:1px solid; }
summary { display:flex; justify-content:space-between; padding:18px 0; cursor:pointer; font-weight:650; font-size:20px; }
summary::after { content:"↘"; } [open] summary::after { content:"↖"; }
p { margin-top:0; }`,
`document.querySelector('select').onchange = e => {
  const team = e.target.value;
  for (const row of document.querySelectorAll('details')) {
    row.hidden = team !== '전체' && row.dataset.team !== team;
  }
};`);

layout('collage','비대칭 포트폴리오 그리드','벤토|bento|gallery|갤러리|grid|스팬|포트폴리오',
 '폭에 따라 타일 배치를 재구성합니다. 큰 사진은 두 행을 차지하고 나머지 타일은 정사각형에 가깝게 맞춰집니다.',
`<main>
  <img src="media/portrait.webp" alt="선글라스 화보">
  <strong>Édit.<br><small>STUDIO ARCHIVE</small></strong>
  <img src="media/citrus.webp" alt="귤 두 개">
  <img src="media/glass.webp" alt="투명한 유리 조형물">
</main>`,
`body { background:#eeeae1; }
main {
  width:94%; display:grid; margin:3% 0;
  grid-template-columns:1.3fr 1fr 1fr;
  grid-template-rows:repeat(2,max(135px,42dvh));
  gap:10px;
}
img,strong { width:100%; height:100%; border-radius:10px; min-width:0; min-height:0; object-fit:cover; }
img:first-child { grid-row:span 2; }
strong { background:#daff65; color:#101d13; font:700 9vw/.8 Arial; padding:10%; letter-spacing:-.08em; }
small { font:1.4vw monospace; display:block; letter-spacing:0; margin-top:14px; }
img:last-child { grid-column:span 2; }
@media(max-width:500px) {
  main {grid-template-columns:1fr 1fr; grid-template-rows:repeat(2,25dvh) 30dvh}
  strong {font-size:15vw} small {font-size:3vw}
}`);

layout('snap','가로 스크롤 스냅 진열대','scroll snap|스와이프|카드|상품|가로 스크롤|carousel',
 '사진을 스와이프하거나 목록에 포커스를 두고 방향키를 눌러 보세요. 다음 카드가 조금씩 보여 가로로 넘길 수 있음을 알려줍니다.',
`<main>
  <h2>Color journal</h2>
  <div class="rail" tabindex="0" role="region" aria-label="계절별 화보">
    <figure><img src="media/citrus.webp" alt="햇빛 속 귤"><figcaption>01　Sunlight</figcaption></figure>
    <figure><img src="media/flower.webp" alt="흰 카라"><figcaption>02　The garden</figcaption></figure>
    <figure><img src="media/fuji.webp" alt="해 질 무렵의 산"><figcaption>03　Sundown</figcaption></figure>
    <figure><img src="media/coast.webp" alt="해변"><figcaption>04　After hours</figcaption></figure>
  </div>
</main>`,
`body { background:#faf6ed; color:#212819; }
main { width:100%; min-width:0; margin-block:24px; }
h2 { margin:0 6% 18px; font:500 clamp(36px,7vw,72px)/1 Georgia; letter-spacing:-.06em; }
.rail {
  display:flex; gap:14px; padding:0 6% 12px;
  overflow-x:auto; scroll-snap-type:x mandatory;
  scrollbar-width:thin; scroll-padding:0 6%;
}
figure { margin:0; flex:0 0 clamp(195px,43vw,400px); scroll-snap-align:start; }
img { display:block; width:100%; aspect-ratio:1.44; object-fit:cover; }
figcaption { margin-top:10px; font-size:16px; }`);

layout('sticky-aside','본문과 따라오는 목차','sticky|사이드바|문서|고정|반응형|세로 목차',
 '스크롤 길이가 충분한 본문 옆에 목차를 놓았습니다. 좁은 화면에서는 목차가 상단으로 이동하고 본문은 한 열로 읽힙니다.',
`<main>
  <nav aria-label="목차"><b>Island</b>
    <a href="#one">01　도착</a>
    <a href="#two">02　산책</a>
    <a href="#three">03　일몰</a>
  </nav>
  <article>
    <section id="one"><h2>첫 기차로 도착한 호숫가</h2><img src="media/fuji.webp" alt="물안개와 산"><p>이른 아침 호숫가에는 옅은 안개가 낀다.</p></section>
    <section id="two"><h2>낮은 담장을 따라</h2><img src="media/studio.webp" alt="햇살이 비치는 집"><p>빛을 받아 반짝이는 작은 정원을 지난다.</p></section>
    <section id="three"><h2>산 너머 저녁빛</h2><img src="media/alps.webp" alt="일몰의 설산"><p>언덕 위에서 마지막 빛을 기다린다.</p></section>
  </article>
</main>`,
`body { color:#382c34; background:#f7f3ec; }
main { display:grid; width:min(100%,1040px); grid-template-columns:28% minmax(0,1fr); }
nav { align-self:start; position:sticky; top:0; display:grid; padding:30px 16%; gap:18px; background:#f7f3ec; }
a { color:inherit; text-underline-offset:4px; }
b { font:italic 34px Georgia; }
article { padding:0 8% 0 2%; }
section { padding-top:10px; min-height:96dvh; }
section:target h2 { color:#ac3544; }
img { width:100%; aspect-ratio:1.55; object-fit:cover; }
@media(max-width:490px) {
  main { grid-template-columns:1fr; }
  nav { padding:14px; display:flex; justify-content:space-between; gap:4px; }
  b {display:none} article {padding:0 5%} section { scroll-margin-top:50px; }
}`);

layout('edge','본문 밖으로 확장하는 이미지','full bleed|컨테이너|본문 너비|전체 너비|잡지|이미지',
 '그리드 가운데 열에 텍스트를 맞추고 사진만 모든 열을 차지하게 했습니다. 100vw를 쓰지 않아 스크롤바 너비를 따로 계산할 필요가 없어요.',
`<article>
  <small>OBJECT JOURNAL　/　09</small>
  <h1>Liquid Form</h1>
  <img src="media/glass.webp" alt="푸른 빛을 품은 유리 조형물">
  <p>여러 겹의 빛이 유리의 곡면을 지날 때, 투명한 덩어리는 짙고 선명한 푸른색을 띤다.</p>
</article>`,
`body { color:#173b8c; background:#eef2fa; }
article {
  width:100%; display:grid; gap:15px; padding-block:30px;
  grid-template-columns:1fr min(84%,620px) 1fr;
}
article > * { grid-column:2; margin:0; }
h1 { font:normal clamp(42px,10vw,96px)/1 Georgia; letter-spacing:-.06em; }
small { font:13px monospace; }
img { grid-column:1 / -1; width:100%; height:46dvh; object-fit:cover; }
p { line-height:1.8; color:#152545; word-break:keep-all; }`);

layout('columns','신문처럼 흐르는 다단 본문','columns|멀티 컬럼|본문|한글|잡지|인쇄',
 '단의 최소 너비를 지정하면 폭이 좁아질 때 자연스럽게 단 수가 줄어듭니다. 별도의 텍스트 상자로 나누지 않아 문장이 이어집니다.',
`<main>
  <header>THE JOURNAL<span>가을호</span></header>
  <h2>공간의 온도를 바꾸는 빛</h2>
  <article>
    <p>같은 집도 아침과 오후에 전혀 다른 표정을 짓는다. 창을 통과한 빛은 벽과 천장에 부딪히고, 바닥에 닿을 때쯤 옅은 금빛이 된다.</p>
    <p>건축가가 가장 먼저 한 일은 집 안을 비우는 일이었다. 불필요한 가구가 사라진 자리에 빛이 자리를 잡았다.</p>
    <p>남쪽 창에는 얇은 천을 한 겹 달았다. 따뜻한 나무색과 흰 벽 사이로 부드러운 그림자가 남는다.</p>
  </article>
</main>`,
`body { background:#eeeae0; color:#2c2924; }
main { width:min(86%,1040px); padding:22px 0; }
header { display:flex; justify-content:space-between; border-block:2px solid; padding:7px 0; font:600 18px Georgia,serif; }
h2 { font:700 clamp(22px,5vw,60px) serif; letter-spacing:-.08em; margin: .6em 0; }
article { columns:3 220px; column-gap:32px; column-rule:1px solid #29262233; font:16px/1.7 serif; }
p { margin:0 0 .9em; text-align:justify; }
p:first-child::first-letter { font-weight:bold; font-size:2em; line-height:1; }`);

layout('container','부모 너비에 반응하는 카드','컨테이너 쿼리|container query|카드|슬라이더|부모',
 '슬라이더로 부모 상자의 폭만 바꿔 보세요. 뷰포트 크기가 같아도 부모가 400px 아래로 줄면 카드가 세로로 쌓입니다.',
`<main>
  <label>카드 너비 <input type="range" min="45" max="100" value="92"></label>
  <div class="frame">
    <article>
      <img alt="잔잔한 산과 구름" src="media/fuji.webp">
      <section><small>TRAVEL GUIDE</small><h2>Mount Fuji</h2><p>호숫가 최고의 산책길</p></section>
    </article>
  </div>
</main>`,
`body { background:#e1e6ee; color:#1a2741; }
main { width:min(92%,820px); margin-block:24px; }
label { display:flex; gap:12px; align-items:center; justify-content:center; }
input { accent-color:#1a2741; }
.frame { container-type:inline-size; margin:24px auto 0; width:92%; }
article { background:white; border-radius:12px; overflow:hidden; }
img { display:block; width:100%; height:180px; object-fit:cover; }
section { padding:20px; overflow-wrap:anywhere; }
h2 { font:normal 35px Georgia; letter-spacing:-.06em; margin:12px 0; }
p { margin:0; }
@container (min-width:400px) {
  article { display:grid; grid-template-columns:44% 1fr; align-items:center; }
  img { height:225px; }
}`,
`const range = document.querySelector('input');
range.oninput = () => document.querySelector('.frame').style.width = range.value + '%';`);

layout('footer-align','본문이 달라도 맞춰지는 카드 하단','카드 높이|flex|자동 여백|버튼 정렬|같은 높이',
 '소개를 한 장만 펼쳐 보세요. 같은 행에 있는 카드의 마지막 버튼은 본문 길이에 관계없이 같은 선에 놓입니다.',
`<section>
  <article>
    <img src="media/studio.webp" alt="건축물">
    <h2>Studio tour</h2>
    <p>작업실 산책</p>
    <p hidden>건축가와 함께 재료를 살펴보고 작업 과정에 관한 질문을 나눕니다.</p>
    <button aria-expanded="false">소개 펼치기</button>
  </article>
  <article>
    <img src="media/museum.webp" alt="미술관">
    <h2>Exhibition</h2>
    <p>붉은 외벽 안의 공간을 만나는 사진전</p>
    <p hidden>주말 오후 두 시에는 해설이 있습니다.</p>
    <button aria-expanded="false">소개 펼치기</button>
  </article>
</section>`,
`body { background:#efebe4; color:#29251f; }
section { display:grid; width:min(90%,800px); grid-template-columns:repeat(auto-fit,minmax(min(100%,204px),1fr)); gap:16px; margin:22px 0; }
article { display:flex; flex-direction:column; padding:16px; background:white; }
img { width:100%; height:120px; object-fit:cover; }
h2 { font:normal 26px Georgia; margin:16px 0 8px; }
p { line-height:1.45; margin:0 0 16px; word-break:keep-all; }
button { margin-top:auto; background:none; border:1px solid; padding:11px; }`,
`for (const button of document.querySelectorAll('button')) {
  button.onclick = () => {
    const more = button.previousElementSibling;
    more.hidden = !more.hidden;
    button.setAttribute('aria-expanded', !more.hidden);
    button.textContent = more.hidden ? '소개 펼치기' : '소개 접기';
  };
}`);

layout('chat','대화창의 말풍선과 고정 입력창','메신저|채팅|flex|overflow|실시간|문의',
 '메시지를 입력해 대화창의 스크롤을 확인하세요. 입력은 이 예제 안에서만 표시하고 새 줄은 빈 영역에 추가합니다.',
`<main>
  <header>주문 문의</header>
  <div role="log" aria-label="대화">
    <p>안녕하세요. 주문 번호를 알려주시겠어요?</p>
    <p class="mine">A-1208입니다.</p>
    <p>주문을 확인했어요. 무엇을 도와드릴까요?</p>
  </div>
  <form>
    <input aria-label="메시지" placeholder="메시지 보내기" maxlength="320" required>
    <button>전송</button>
  </form>
</main>`,
`body { background:#d8dfef; }
main { width:min(94%,486px); height:94dvh; display:grid; grid-template-rows:auto minmax(0,1fr) auto; background:white; border-radius:18px; color:#222940; }
header { font-weight:bold; padding:16px 22px; border-bottom:1px solid #ddd; }
[role=log] { overflow:auto; padding:8px 18px; }
p { width:fit-content; max-width:78%; overflow-wrap:anywhere; padding:10px 14px; border-radius:16px; margin:10px 0; background:#edf0f7; }
.mine, button { background:#3555c7; color:white; margin-left:auto; }
form { display:flex; gap:10px; padding:14px; }
input,button { border:0; border-radius:24px; padding:12px 18px; }
input { background:#f1f3f8; flex:1; width:0; min-width:0; }`,
`const form = document.querySelector('form');
const input = form.querySelector('input');
const log = document.querySelector('[role=log]');
form.onsubmit = event => {
  event.preventDefault();
  if (!input.value.trim()) return;
  const p = document.createElement('p');
  p.className = 'mine';
  p.textContent = input.value.trim();
  log.append(p);
  log.scrollTop = log.scrollHeight;
  form.reset();
  input.focus();
};`);
