// The editable source of each pattern is self-contained and uses no JavaScript.
export const cssOnly = [];
function pattern(category) {
  return (slug, title, tags, tip, html, css) => {
    cssOnly.push({
      id: 'pure-' + slug, category, title, tags: ['CSS', ...tags.split(' ')],
      tip, html, js: '', css: css + `
:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}`
    });
  };
}
const field = pattern('입력·폼');
const nav = pattern('내비게이션');
const layout = pattern('레이아웃');
const story = pattern('콘텐츠');
const motion = pattern('모션');
const feedback = pattern('피드백');
const data = pattern('데이터');

field('switch', '낮과 밤 테마 스위치', '스위치 다크모드 체크박스 has switch',
  '스위치의 checked 상태에 따라 body의 색상 변수를 바꿉니다. 체크박스를 남겨 두어 키보드 Space로도 전환할 수 있습니다.',
  `<label>
  <input type="checkbox" role="switch">
  <span aria-hidden="true"></span>
  야간 모드
</label>`,
  `body {
  --sky: #c4e5ff;
  --track: #3a82b4;
  --orb: #ffde65;
  background: var(--sky);
  color: #123b55;
  transition: background .3s;
}
body:has(:checked) { --sky: #141b3c; --track: #3e4c89; --orb: #fcf5d7; color: #eceefd; }
label { display: grid; justify-items: center; gap: 22px; font-size: 22px; font-weight: 700; cursor: pointer; position: relative; }
input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
span { background: var(--track); border-radius: 80px; padding: 10px; width: 172px; pointer-events: none; }
span::before {
  content: "";
  display: block;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--orb);
  transition: transform .35s, box-shadow .35s;
}
input:checked + span::before { transform: translateX(80px); box-shadow: inset 20px -7px var(--track); }
input:focus-visible + span { outline: 3px solid; outline-offset: 5px; }`);

field('tasks', '체크한 일만 세는 목록', '할일 체크리스트 counter checked',
  '체크된 입력만 카운터를 올립니다. 완료 개수는 화면 보조 정보로 사용하고 각 항목의 실제 체크 상태를 그대로 노출합니다.',
  `<fieldset>
  <legend>발행 전 확인</legend>
  <label><input type="checkbox" checked> 모바일 화면 크기 확인</label>
  <label><input type="checkbox" checked> 키보드 포커스 순서</label>
  <label><input type="checkbox"> 공유용 이미지 설정</label>
  <label><input type="checkbox"> 링크와 대체 텍스트 검토</label>
  <p aria-hidden="true">완료한 일</p>
</fieldset>`,
  `body { background: #e1eedc; padding: 20px; color: #163c27; }
fieldset { counter-reset: done; width: min(100%,420px); min-width: 0; border: 0; padding: 0; }
legend { font-size: 28px; font-weight: 800; letter-spacing: -.04em; margin-bottom: 16px; }
label { display: flex; align-items: center; gap: 10px; min-height: 54px; border-bottom: 1px solid #9cbb9d; cursor: pointer; font-size: 17px; }
input { accent-color: #225734; width: 20px; height: 20px; }
label:has(:checked) { counter-increment: done; text-decoration: line-through; color: #4c6850; }
p { margin: 18px 0 0; font-weight: 700; }
p::after { content: counter(done) "개"; float: right; }
fieldset:not(:has(:not(:checked)[type=checkbox])) p::after { content: "모두 완료"; }`);

field('floating', '입력값을 가리지 않는 라벨', '플로팅라벨 placeholder-shown focus-within',
  '값을 입력한 뒤 포커스를 빼 보세요. placeholder에는 공백을 두고 실제 라벨을 위로 올려 필드 이름이 사라지지 않게 합니다.',
  `<div class="address">
  <h2>받는 분</h2>
  <label>
    <input autocomplete="name" placeholder=" " value="김하늘">
    <span>이름</span>
  </label>
  <label>
    <input autocomplete="address-level2" placeholder=" ">
    <span>시 · 군 · 구</span>
  </label>
</div>`,
  `body { color: #21304b; background: #e9eefa; padding: 20px; }
.address { width: min(100%,410px); background: white; padding: clamp(20px,5vw,36px); border-radius: 12px; }
h2 { margin: 0 0 12px; letter-spacing: -.04em; font-size: 26px; }
label { position: relative; display: block; margin-top: 20px; }
input { border: 1px solid #8998b1; width: 100%; min-height: 58px; border-radius: 6px; padding: 14px; background: transparent; }
span { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); background: white; padding: 0 4px; color: #53617b; transition: top .16s, font-size .16s; }
input:focus + span, input:not(:placeholder-shown) + span { top: 0; font-size: 14px; color: #134cc2; }
label input:focus-visible { outline: 2px solid #134cc2; outline-offset: -1px; }`);

field('select', '기본 선택창 화살표 교체', '네이티브 셀렉트 select appearance required',
  '기본 select의 동작과 레이블을 유지합니다. 커스텀 화살표가 터치를 막지 않도록 pointer-events를 끄고 강제 색상 모드에서는 기본 화살표를 씁니다.',
  `<label>
  상담 분야
  <select required>
    <option value="">분야를 선택하세요</option>
    <option>사이트 구축</option>
    <option>모바일 개선</option>
    <option>접근성 검토</option>
    <option>유지보수</option>
  </select>
</label>`,
  `body { background: #f7cd76; color: #33260f; padding: 18px; }
label { position: relative; width: min(100%,435px); font-size: 22px; font-weight: 750; }
select {
  display: block;
  appearance: none;
  width: 100%;
  margin-top: 16px;
  height: 64px;
  padding: 0 54px 0 18px;
  border: 2px solid;
  border-radius: 0;
  background: #fff9e6;
  box-shadow: 5px 5px #33260f;
  font-size: 18px;
  cursor: pointer;
  text-overflow: ellipsis;
}
select:valid { background: #33260f; color: #fff9e6; border-color: #33260f; }
label::after {
  content: "";
  position: absolute;
  right: 23px;
  bottom: 29px;
  width: 10px;
  height: 10px;
  border: solid;
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
  pointer-events: none;
}
label:has(:valid)::after { color: #fff9e6; }
select:focus-visible { outline-color: #33260f; outline-offset: 7px; }
@media (forced-colors: active) {
  select { appearance: auto; }
  label::after { display: none; }
}`);

field('ratio', '이미지 크롭 비율 라디오', '라디오 비율선택 aspect-ratio object-fit',
  '라디오 그룹으로 사진의 출력 비율을 바꿉니다. 세로 크기만 고정하고 aspect-ratio로 가로 크기를 계산해 같은 초점 위치를 비교합니다.',
  `<fieldset>
  <legend>사진 비율</legend>
  <img src="media/coast.webp" alt="바다가 보이는 해안">
  <label><input type="radio" name="ratio" value="1"> 1 × 1</label>
  <label><input type="radio" name="ratio" value="4" checked> 4 × 3</label>
  <label><input type="radio" name="ratio" value="16"> 16 × 9</label>
</fieldset>`,
  `body { padding: 14px; background: #232524; color: white; }
fieldset { position: relative; border: 0; text-align: center; padding: 0; width: 100%; min-width: 0; margin: 0; }
legend { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden; }
img {
  display: block;
  height: min(65dvh, 50vw, 390px);
  aspect-ratio: 4/3;
  object-fit: cover;
  object-position: center;
  margin: 0 auto 18px;
}
fieldset:has([value="1"]:checked) img { aspect-ratio: 1; }
fieldset:has([value="16"]:checked) img { aspect-ratio: 16/9; }
label { display: inline-flex; align-items: center; min-height: 44px; gap: 4px; padding: 4px clamp(6px,2vw,18px); cursor: pointer; color: #bbbdbd; font-weight: 600; }
input { accent-color: #ffd992; }
label:has(:checked) { color: #ffd992; }`);

nav('skip', '키보드 본문 바로 가기', '접근성 스킵링크 Tab focus-visible',
  'Tab 키로 첫 링크에 접근해 Enter를 누르세요. 링크의 목적지에 tabindex="-1"을 두면 본문이 다음 탐색의 시작점이 됩니다.',
  `<a class="skip" href="#article">본문으로 바로 가기 ↓</a>
<div class="page">
  <nav aria-label="지면 바로 가기"><a href="#article">소식</a><a href="#contact">문의</a></nav>
  <main id="article" tabindex="-1">
    <small>KEYBOARD</small>
    <h2>먼저 Tab을<br>눌러 보세요.</h2>
  </main>
  <footer id="contact" tabindex="-1">방문 문의는 안내 데스크에서 받습니다.</footer>
</div>`,
  `body { background: #183d98; color: #fff; padding: 24px; }
.page { width: min(100%,500px); }
.skip { position: fixed; left: 10px; top: 12px; padding: 15px; background: #efec6a; color: #112c6d; transform: translateY(-180%); }
.skip:focus { transform: translateY(0); }
nav { display: flex; gap: 20px; justify-content: end; }
nav a { color: inherit; padding-block: 12px; text-underline-offset: 5px; }
main { margin: 10px 0 24px; border-top: 1px solid; padding: 18px 0; }
small { font: 700 14px monospace; color: #efec6a; }
h2 { margin: 12px 0 0; font-size: clamp(38px,8vw,60px); letter-spacing: -.065em; line-height: 1.1; }
footer { font-size: 14px; }`);

nav('footnotes', '본문 안에서 여는 각주', '주석 popover 각주 popovertarget',
  '버튼의 popovertarget을 주석의 id와 연결합니다. 열린 각주는 바깥을 누르거나 Escape로 닫을 수 있습니다.',
  `<article>
  <p>한글의 낱자는 네모틀 안에서 종성과 중성의 모양에 따라 너비와 위치가 달라진다.<button popovertarget="note" aria-label="각주 1">1</button></p>
  <footer>한글 글꼴의 구조</footer>
  <aside id="note" popover>
    <b>각주 1</b>
    <p>중성은 모음, 종성은 받침에 해당한다. ‘봄’에서는 ㅗ가 중성이고 ㅁ이 종성이다.</p>
    <button popovertarget="note" popovertargetaction="hide">닫기</button>
  </aside>
</article>`,
  `body { background: #f8eddd; color: #382720; padding: 24px; }
article { width: min(100%,480px); }
article > p { font: 600 clamp(21px,4.5vw,32px)/1.6 "Batang", serif; word-break: keep-all; margin: 0 0 18px; }
button { border: 0; background: #923519; color: white; border-radius: 4px; padding: 10px 18px; }
p button { vertical-align: super; font: 650 15px Arial,sans-serif; padding: 0; width: 32px; height: 32px; border-radius: 50%; margin-left: 5px; }
footer { border-top: 1px solid; padding-top: 14px; }
aside { max-width: min(360px,86vw); padding: 24px; color: inherit; background: #fffaf4; border: 1px solid; line-height: 1.6; }
aside::backdrop { background: #38272066; }
button:focus-visible { outline-color: #923519; }`);

layout('shadows', '스크롤 방향을 알리는 그림자', '스크롤 그림자 overflow background-attachment',
  '배경을 여러 겹으로 포개고 안쪽 두 레이어에만 local을 적용합니다. 영역 끝에 닿으면 덮개가 그림자를 가려 더 스크롤할 수 없음을 알려 줍니다.',
  `<section>
  <h2>소장품 목록</h2>
  <ol tabindex="0" aria-label="소장품 목록 스크롤">
    <li>희미한 오후</li><li>붉은 정원</li><li>완벽한 원</li>
    <li>조용한 한낮</li><li>흘러가는 돌</li><li>정면의 집</li>
    <li>금요일의 소리</li><li>세 개의 장면</li><li>여전히 이곳에</li>
  </ol>
</section>`,
  `body { color: #272338; background: #e5ddff; padding: 22px; }
section { width: min(100%,420px); }
h2 { font-size: 26px; letter-spacing: -.045em; margin: 0 0 16px; }
ol {
  margin: 0;
  padding: 0 24px 0 62px;
  max-height: 238px;
  overflow: auto;
  overscroll-behavior: contain;
  border-radius: 10px;
  background:
    linear-gradient(white 30%, transparent) top / 100% 52px no-repeat local,
    linear-gradient(transparent, white 70%) bottom / 100% 52px no-repeat local,
    radial-gradient(ellipse at top, #56478350, transparent 72%) top / 100% 20px no-repeat scroll,
    radial-gradient(ellipse at bottom, #56478350, transparent 72%) bottom / 100% 20px no-repeat scroll,
    white;
}
li { list-style: decimal-leading-zero; padding: 15px 10px; border-bottom: 1px solid #dfdfeb; font-size: 17px; font-weight: 600; }
li::marker { font: 15px monospace; color: #635293; }`);

layout('subgrid', '라벨 폭을 맞추는 서브그리드', 'subgrid 정의목록 행정렬 dl 속성표',
  '각 줄이 부모의 열을 공유해 가장 긴 라벨에 맞춰 정렬됩니다. subgrid를 지원하지 않는 환경에서는 줄별 그리드로 대체합니다.',
  `<article>
  <h2>출판 정보</h2>
  <dl>
    <div><dt>제목</dt><dd>작은 숲의 일 년</dd></div>
    <div><dt>글과 그림</dt><dd>나윤서</dd></div>
    <div><dt>책의 크기</dt><dd>145 × 210 mm</dd></div>
    <div><dt>제본과 인쇄 방식</dt><dd>양장 · 별색 2도 인쇄</dd></div>
  </dl>
</article>`,
  `body { padding: 16px; background: #234938; color: #243c2e; }
article { width: min(100%,490px); padding: clamp(16px,5vw,36px); background: #f8f5e7; }
h2 { font: bold 28px "Batang",serif; margin: 0 0 20px; }
dl { display: grid; grid-template-columns: fit-content(45%) minmax(0,1fr); column-gap: 24px; margin: 0; border-top: 2px solid; }
dl div {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: 42% minmax(0,1fr);
  grid-template-columns: subgrid;
  padding: 14px 0;
  border-bottom: 1px solid #c6cabb;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
dt { color: #576856; }
dd { margin: 0; font-weight: 700; }`);

layout('shape', '사진 윤곽을 따라 흐르는 본문', 'shape-outside float 원형 에디토리얼',
  'float에는 shape-outside를, 실제 보이는 모양에는 clip-path를 적용합니다. 이미지를 감싸는 부모는 flow-root로 높이를 확보합니다.',
  `<article>
  <h2>산으로 가는 길</h2>
  <img src="media/alps.webp" alt="산맥 풍경">
  <p>오래된 마을의 담장을 따라 좁은 길을 걸었다. 숲이 끝나는 곳에서 갑자기 하늘이 넓어졌다. 산등성이를 스치는 바람은 조금 서늘했다. 한참을 서서 빛의 방향이 달라지는 모습을 바라보았다. 지도에 없는 작은 길도 그제야 눈에 들어왔다.</p>
</article>`,
  `body { color: #1e3545; background: #f4f2eb; padding: 24px; }
article { display: flow-root; width: min(100%,580px); }
h2 { margin: 0 0 16px; font-size: clamp(26px,6vw,42px); letter-spacing: -.07em; }
img {
  float: left;
  width: 39%;
  aspect-ratio: 1;
  object-fit: cover;
  clip-path: circle(49%);
  shape-outside: circle(49%);
  shape-margin: 14px;
}
p { font: 500 clamp(16px,3vw,20px)/1.75 "Batang",serif; margin: 0; word-break: keep-all; letter-spacing: -.02em; }`);

story('avatars', '겹친 참여자 아바타', '아바타 스택 얼굴 초성 상세 명단',
  '참여자 아바타를 겹쳐 배치하고 전체 명단은 details로 엽니다. 화면 낭독기가 이름을 두 번 읽지 않도록 축약 표시를 숨깁니다.',
  `<details>
  <summary>
    <span class="people" aria-hidden="true"><i>한</i><i>박</i><i>송</i><i>+2</i></span>
    참여자 5명
  </summary>
  <p>한우진 · 박수인 · 송해솔 · 윤하연 · 강영민</p>
</details>`,
  `body { background: #1f232b; color: white; padding: 16px; }
details { width: min(100%,410px); text-align: center; }
summary { cursor: pointer; list-style: none; font-weight: 650; font-size: 19px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: " +"; }
[open] summary::after { content: " −"; }
.people { display: flex; justify-content: center; margin-bottom: 22px; }
i {
  display: grid;
  width: clamp(62px,14vw,92px);
  aspect-ratio: 1;
  place-items: center;
  border: 4px solid #1f232b;
  border-radius: 50%;
  background: #e9b9fa;
  color: #201d26;
  font-size: clamp(21px,5vw,34px);
  font-style: normal;
}
i + i { margin-left: -18px; }
i:nth-child(2) { background: #ccf57b; }
i:nth-child(3) { background: #a2c5ff; }
i:last-child { background: #f7f5f1; }
p { color: #d7dbe1; line-height: 1.8; word-break: keep-all; }`);

story('ribbon', '사진 모서리의 대각선 리본', '리본 뱃지 모서리 rotate 배너',
  '리본의 기준점을 사진의 오른쪽 위 모서리로 잡고 컨테이너 밖을 자릅니다. 라벨 너비가 바뀌어도 가운데 정렬이 유지됩니다.',
  `<figure>
  <img src="media/studio.webp" alt="작업실 전경">
  <strong>신규 개방</strong>
  <figcaption>Open Studio</figcaption>
</figure>`,
  `body { background: #ddd8d2; color: white; padding: 18px; }
figure { position: relative; width: min(100%,540px); height: clamp(230px,80dvh,460px); margin: 0; overflow: hidden; background: #393533; }
img { width: 100%; height: 100%; object-fit: cover; }
strong {
  position: absolute;
  top: 42px;
  right: 42px;
  transform: translate(50%, -50%) rotate(45deg);
  width: 220px;
  padding: 9px;
  text-align: center;
  color: #fff;
  background: #b3351c;
  font-size: 15px;
}
figcaption { position: absolute; inset: auto 0 0; padding: 64px 24px 24px; background: linear-gradient(transparent,#17120bd9); font: italic 600 clamp(30px,7vw,48px) Georgia,serif; letter-spacing: -.05em; }`);

story('fold', '접힌 모서리의 공지 메모', '종이 메모 접힌모서리 clip-path 안내문',
  '한 변의 너비를 변수로 지정해 잘라 내는 위치와 접힌 삼각형의 치수를 함께 조절합니다. 제목은 접힌 공간을 피해 흐릅니다.',
  `<aside>
  <small>NOTICE</small>
  <h2>열람실 휴관 안내</h2>
  <p>매월 첫째 월요일은 자료 정리와 서가 점검을 위해 하루 쉽니다.</p>
  <b>무인 반납함은 이용할 수 있습니다.</b>
</aside>`,
  `body { background: #7e6756; color: #382635; padding: 20px; }
aside {
  --fold: 48px;
  position: relative;
  width: min(100%,420px);
  padding: clamp(20px,6vw,40px);
  background: #ffef9b;
  clip-path: polygon(0 0,calc(100% - var(--fold)) 0,100% var(--fold),100% 100%,0 100%);
  transform: rotate(-2deg);
  word-break: keep-all;
}
aside::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: var(--fold);
  height: var(--fold);
  background: #d5923a;
  box-shadow: -3px 3px 9px #60371335;
}
small { font: bold 15px monospace; letter-spacing: .15em; }
h2 { margin-top: 26px; font-size: clamp(24px,5vw,32px); letter-spacing: -.06em; }
p { line-height: 1.7; }
b { display: block; padding-top: 12px; border-top: 1px dashed; font-size: 15px; }`);

story('counter', '두 자리 순번과 절차 목록', '자동번호 counter-increment 절차 순서목록',
  '목록이 길어지면 두 번째 줄도 첫 글자에 맞춰 정렬합니다. 항목을 하나 추가한 뒤 두 자리 순번이 자동으로 매겨지는지 확인하세요.',
  `<ol>
  <li>참여 신청 <small>온라인 신청서 작성</small></li>
  <li>포트폴리오 검토 <small>활동 이력과 제안서 확인</small></li>
  <li>개별 인터뷰 <small>협업 일정과 공간 협의</small></li>
</ol>`,
  `body { background: #f4f3ef; color: #262625; padding: 20px; }
ol { list-style: none; counter-reset: step; padding: 0; margin: 0; width: min(100%,500px); border-top: 3px solid; }
li {
  counter-increment: step;
  display: grid;
  grid-template-columns: clamp(65px,16vw,110px) 1fr;
  gap: 5px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid;
  font-size: clamp(20px,4.5vw,27px);
  letter-spacing: -.045em;
  font-weight: 750;
}
li::before {
  content: counter(step, decimal-leading-zero);
  grid-row: 1 / 3;
  color: #b63313;
  font: italic 500 clamp(40px,8vw,56px)/1 Georgia,serif;
  letter-spacing: -.06em;
}
small { grid-column: 2; color: #60615f; font-weight: 500; font-size: 15px; letter-spacing: -.02em; }`);

data('leaders', '점선이 이어지는 가격표', '가격표 점선 메뉴판 정렬 dl dotted',
  '제목과 가격 사이에만 점선을 그립니다. 가격은 줄바꿈 없이 오른쪽에 두고 긴 상품명은 왼쪽에서 줄을 바꿉니다.',
  `<section>
  <h2>Afternoon Tea</h2>
  <dl>
    <div><dt>제주 첫물 녹차</dt><dd>6,500원</dd></div>
    <div><dt>유자와 로즈메리</dt><dd>7,000원</dd></div>
    <div><dt>대추 호두 밀크티</dt><dd>7,500원</dd></div>
    <div><dt>오늘의 스콘</dt><dd>4,500원</dd></div>
  </dl>
</section>`,
  `body { background: #531929; color: #ffe5c1; padding: 22px; }
section { width: min(100%,460px); }
h2 { margin: 0 0 26px; font: italic 500 clamp(34px,8vw,54px) Georgia,serif; letter-spacing: -.065em; }
dl { margin: 0; font-size: clamp(16px,3vw,20px); }
dl div { display: flex; align-items: baseline; gap: 12px; margin: 21px 0; }
dl div::after {
  content: "";
  flex: 1 0 18px;
  order: 1;
  border-bottom: 2px dotted #f9d8af85;
}
dt { word-break: keep-all; overflow-wrap: anywhere; }
dd { order: 2; flex: none; margin: 0; font-variant-numeric: tabular-nums; }`);

feedback('inbox', '읽지 않은 알림 숫자 배지', '알림 배지 badge details 상태',
  '내용의 크기와 무관하게 배지를 우측 상단에 둡니다. 명단을 펼치면 배지 대신 전체 알림을 보여 주고 닫으면 다시 요약합니다.',
  `<details>
  <summary>받은 알림 <b>3</b></summary>
  <ul>
    <li>새 검토 의견이 도착했습니다.</li>
    <li>초대 링크가 발급되었습니다.</li>
    <li>저장 공간이 늘어났습니다.</li>
  </ul>
</details>`,
  `body { background: #dfe6f9; color: #243558; padding: 18px; }
details { width: min(100%,390px); }
summary {
  position: relative;
  list-style: none;
  margin: auto;
  width: fit-content;
  padding: 18px 32px;
  font-size: 22px;
  font-weight: 750;
  background: white;
  border-radius: 18px;
  cursor: pointer;
}
summary::-webkit-details-marker { display: none; }
b { position: absolute; top: 0; right: 4px; transform: translate(50%,-40%); background: #bd2b36; color: white; padding: 0 8px; min-width: 32px; text-align: center; font: 700 17px/32px system-ui; border-radius: 25px; }
[open] b { display: none; }
[open] summary::after { content: " ×"; }
ul { background: white; border-radius: 15px; padding: 10px 22px; list-style: none; }
li { padding: 14px 0; }
li + li { border-top: 1px solid #dfe6f9; }`);

feedback('validation', '입력한 뒤에만 보이는 오류', 'user-invalid user-valid 폼 오류메시지 검증',
  '필수값이 비어 있는 첫 화면에는 경고를 숨기고, 입력한 뒤 다른 항목으로 이동하면 :user-invalid로 안내합니다. 실제 서비스에서는 서버에서도 검사해야 합니다.',
  `<section>
  <h2>작품 출품 규격</h2>
  <label>가로 길이 (cm)
    <input type="number" min="10" max="90" required aria-describedby="width-note">
    <small id="width-note">10~90cm 사이 정수</small>
  </label>
  <label>세로 길이 (cm)
    <input type="number" min="10" max="120" required aria-describedby="height-note">
    <small id="height-note">10~120cm 사이 정수</small>
  </label>
</section>`,
  `body { background: #fff4ed; color: #372824; padding: 18px; }
section { width: min(100%,410px); }
h2 { margin: 0 0 20px; font-size: 29px; letter-spacing: -.045em; }
label { display: block; margin-top: 14px; font-weight: 700; }
input { display: block; margin: 6px 0; width: 100%; padding: 12px; background: white; border-radius: 4px; border: 2px solid #bbafa7; }
small { display: block; font-size: 14px; font-weight: 500; }
input:user-invalid { border-color: #b71c2a; }
input:user-invalid + small { color: #a50e22; }
input:user-invalid + small::before { content: "규격 확인 · "; font-weight: 750; }
input:user-valid { border-color: #156941; }
input:user-valid + small::before { content: "✓ 충족 · "; color: #156941; font-weight: 750; }`);

motion('menu', '햄버거에서 닫기 아이콘으로', '햄버거 메뉴 아이콘 transform details',
  'summary가 기본 키보드 조작과 펼침 상태를 제공합니다. 위아래 선을 가운데로 이동한 다음 회전해 닫기 표시를 만듭니다.',
  `<details>
  <summary><i aria-hidden="true"></i>운영 시간</summary>
  <p>화요일부터 일요일까지<br>오전 10시부터 오후 6시까지 엽니다.</p>
</details>`,
  `body { background: #e6fa63; color: #23220d; padding: 20px; }
summary { list-style: none; display: grid; justify-items: center; gap: 16px; font-size: 20px; font-weight: 750; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
i {
  width: 106px;
  height: 106px;
  border-radius: 50%;
  background: #202216;
  display: grid;
  place-items: center;
}
i::before, i::after {
  content: "";
  grid-area: 1 / 1;
  width: 48px;
  height: 4px;
  background: #e6fa63;
  transform: translateY(-8px);
  transition: transform .24s ease-out;
}
i::after { transform: translateY(8px); }
[open] i::before { transform: rotate(45deg); }
[open] i::after { transform: rotate(-45deg); }
p { text-align: center; line-height: 1.65; word-break: keep-all; }`);

motion('cutout', '사진이 흐르는 글자 마스크', '타이포그래피 배경사진 background-clip text',
  '배경을 문자 모양으로 자릅니다. 마우스를 글자 위에 올리거나 키보드로 제목에 접근하면 배경의 위치가 달라집니다. 강제 색상 환경에서는 단색 문자를 사용합니다.',
  `<h2 tabindex="0">ALPINE</h2>`,
  `body { background: #f8f4ed; color: #2c4944; }
h2 {
  margin: 0;
  padding-right: .07em;
  font: 1000 clamp(36px,22vw,230px)/1 Arial,sans-serif;
  letter-spacing: -.09em;
  overflow-wrap: anywhere;
  text-align: center;
}
@supports (background-clip: text) {
  h2 {
    background: #2c4944 url("media/alps.webp") center 70% / 120% auto;
    background-clip: text;
    color: transparent;
    transition: background-position .8s ease;
  }
  h2:hover, h2:focus-visible { background-position: center 40%; }
  h2:focus-visible { outline-color: #2c4944; }
}
@media (forced-colors: active) { h2 { background: none; color: CanvasText; } }`);

data('scale', '기준 구간이 있는 용량 눈금', 'meter 용량 임계값 구간 데이터',
  'meter에 최소, 최대, 적정 범위와 권장값을 지정합니다. value를 바꿀 때 화면에 적은 수치도 함께 수정하세요.',
  `<section>
  <h2>저장 공간</h2>
  <label>공유 폴더 <b>42%</b>
    <meter min="0" max="100" low="60" high="85" optimum="20" value="42"></meter>
  </label>
  <label>프로젝트 <b>73%</b>
    <meter min="0" max="100" low="60" high="85" optimum="20" value="73"></meter>
  </label>
  <label>백업 <b>92%</b>
    <meter min="0" max="100" low="60" high="85" optimum="20" value="92"></meter>
  </label>
  <small>85% 초과 시 보관 파일을 점검해 주세요.</small>
</section>`,
  `body { background: #171c24; color: #edf2fb; padding: 22px; }
section { width: min(100%,450px); }
h2 { font-size: 28px; margin: 0 0 22px; }
label { display: block; margin: 15px 0; }
b { float: right; font-variant-numeric: tabular-nums; }
meter { width: 100%; display: block; height: 22px; margin-top: 5px; }
meter::-webkit-meter-bar { background: #394451; border: none; }
meter::-webkit-meter-optimum-value { background: #a3e69b; }
meter::-webkit-meter-suboptimum-value { background: #fcd580; }
meter::-webkit-meter-even-less-good-value { background: #ff9378; }
small { font-size: 14px; color: #adb9cb; }`);
