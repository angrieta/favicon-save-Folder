// The gallery expands each recipe to a standalone document before it is edited.
export const workflows = [];

function group(category) {
  return (name, title, keywords, tip, palette, heading, body, rules, script) => {
    const [paper, ink, accent, panel = 'transparent', radius = 0] = palette.split(' ');
    const css = `body {
  --accent: ` + accent + `;
  --line: color-mix(in srgb, currentColor 24%, transparent);
  background: ` + paper + `;
  color: ` + ink + `;
  padding: 14px;
  line-height: 1.45;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
}
main {
  width: min(100%, 520px);
  padding: clamp(14px, 4vw, 28px);
  overflow-wrap: anywhere;
  background: ` + panel + `;
  border-radius: ` + radius + `px;
}
h2 { font-size: clamp(22px, 4.4vw, 30px); line-height: 1.15; letter-spacing: -.05em; margin: 0 0 20px; }
p { margin: 10px 0; }
.row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
button, select, input:not([type=checkbox], [type=radio], [type=range]), textarea {
  max-width: 100%;
  min-width: 0;
  min-height: 42px;
  padding: 8px 12px;
  border: 1px solid var(--line);
  background: transparent;
  border-radius: 6px;
}
select option { color: #171717; background: white; }
input { accent-color: var(--accent); }
button:hover { border-color: currentColor; }
button:disabled { opacity: .4; cursor: default; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
output { display: block; margin-top: 18px; font-weight: 650; }
` + rules;
    const js = [
      script.includes('$$(') && 'const $$ = selector => [...document.querySelectorAll(selector)];',
      script.replaceAll('$$(', '').includes('$(') && 'const $ = selector => document.querySelector(selector);',
      script.includes('won(') && "const won = n => n.toLocaleString('ko-KR') + '원';",
      script
    ].filter(Boolean).join('\n');
    workflows.push({
      id:'flow-' + name, category, title, tags:keywords.split(' '), tip, css, js,
      html:'<main>\n  <h2>' + heading + '</h2>\n' + body.split('\n').map(s => '  ' + s).join('\n') + '\n</main>'
    });
  };
}

const shop = group('쇼핑·예약');
const form = group('입력·폼');
const board = group('게시판·표');

shop('cart', '장바구니 선택 결제', '장바구니 카트 합계 선택결제 checkbox',
  '체크한 상품의 가격만 합산하고 선택한 상품이 없으면 배송비도 0원으로 처리합니다.',
  '#e3e8dd #203426 #295740 white 15', '장바구니',
  `<label><input type="checkbox" value="24000" checked> 리넨 앞치마 <b>24,000원</b></label>
<label><input type="checkbox" value="8000"> 티 코스터 <b>8,000원</b></label>
<label><input type="checkbox" value="14000" checked> 주방 장갑 <b>14,000원</b></label>
<output></output>`,
  `label { display: flex; align-items: center; gap: 10px; padding: 13px 0; border-bottom: 1px solid var(--line); cursor: pointer; }
input { width: 19px; height: 19px; }
b { margin-left: auto; }
output { text-align: right; color: var(--accent); }`,
  `function sum() {
  const selected = $$('input:checked');
  const cost = selected.reduce((n, item) => n + Number(item.value), 0);
  const delivery = cost && cost < 30000 ? 3000 : 0;
  $('output').textContent = selected.length + '개 · 배송비 ' + won(delivery) + ' · 합계 ' + won(cost + delivery);
}
$('main').addEventListener('change', sum);
sum();`);

shop('coupon', '할인 쿠폰 적용과 상한', '쿠폰 할인율 최대할인 결제',
  '정률 할인은 원 단위로 내림한 다음 쿠폰별 한도와 주문 금액을 초과하지 않도록 제한합니다.',
  '#f4b4a3 #472213 #993812 #fff1cf 4', '한 장만 골라 쓰는 쿠폰',
  `<div class="row"><label for="bill">주문 금액</label>
  <input id="bill" type="number" min="0" max="9999999" value="76000"></div>
<select aria-label="쿠폰 선택">
  <option value="15">15% 할인 · 최대 10,000원</option>
  <option value="5">5% 할인 · 한도 없음</option>
  <option value="0">적용 안 함</option>
</select>
<output></output>`,
  `main { border: 2px dashed #993812; }
#bill { width: 55%; text-align: right; }
select { width: 100%; margin: 14px 0; }
output { color: var(--accent); font-size: 20px; border-top: 1px dashed; padding-top: 14px; }`,
  `function apply() {
  const price = $('#bill').valueAsNumber;
  const rate = Number($('select').value);
  const cap = rate === 15 ? 10000 : price;
  const sale = Math.min(Math.floor(price * rate / 100), cap, price);
  $('output').textContent = !Number.isFinite(price) || !$('#bill').validity.valid
    ? '0원에서 9,999,999원 사이로 입력해 주세요.'
    : won(sale) + ' 할인 · 결제 ' + won(price - sale);
}
$('main').oninput = apply;
apply();`);

shop('compare', '다른 사양만 비교', '상품비교 기능 사양 표 차이',
  '각 행의 사양 값을 Set으로 모으면 서로 다른 값이 몇 종류인지 알 수 있습니다.',
  '#eaf0fb #192c48 #1856b6', '요금제 비교',
  `<label><input type="checkbox"> 다른 항목만 보기</label>
<table>
  <thead><tr><th>기능</th><th>개인</th><th>팀</th></tr></thead>
  <tbody>
    <tr><th>작업자</th><td>1명</td><td>5명</td></tr>
    <tr><th>시안</th><td>무제한</td><td>무제한</td></tr>
    <tr><th>저장 공간</th><td>2GB</td><td>50GB</td></tr>
    <tr><th>내보내기</th><td>지원</td><td>지원</td></tr>
  </tbody>
</table>`,
  `table { width: 100%; border-collapse: collapse; margin-top: 12px; text-align: center; }
thead { background: var(--accent); color: white; }
th,td { padding: 10px 4px; border-bottom: 1px solid var(--line); }
td:last-child { font-weight: 800; color: var(--accent); }`,
  `$('input').onchange = event => {
  for (const row of $$('tbody tr')) {
    const values = [...row.querySelectorAll('td')].map(td => td.textContent.trim());
    row.hidden = event.target.checked && new Set(values).size === 1;
  }
};`);

shop('delivery', '무료 배송까지 남은 금액', '배송비 프로그레스바 progress 임계값',
  '남은 금액은 음수가 되지 않게 보정합니다. 진행 막대에는 현재 금액과 배송비 기준을 함께 전달합니다.',
  '#173d31 #e9f6e4 #dbfa72', '무료 배송 기준 50,000원',
  `<output></output>
<progress max="50000" aria-label="무료 배송 달성도"></progress>
<label>장바구니 금액 <input type="range" min="0" max="80000" step="1000" value="34000"></label>
<strong></strong>`,
  `h2 { font-size: 17px; font-weight: 500; }
output { font-size: clamp(27px,6vw,44px); color: var(--accent); letter-spacing: -.05em; }
progress, input { display: block; width: 100%; margin: 16px 0 22px; accent-color: var(--accent); }
progress { height: 20px; }
strong { display: block; text-align: right; }`,
  `const amount = $('input');
function update() {
  const price = amount.valueAsNumber;
  const bar = $('progress');
  bar.value = Math.min(price, bar.max);
  const left = Math.max(0, bar.max - price);
  $('output').textContent = left ? won(left) + ' 남았어요' : '무료 배송을 적용했어요';
  $('strong').textContent = won(price);
  amount.setAttribute('aria-valuetext', won(price));
}
amount.oninput = update;
update();`);

shop('slots', '날짜별 예약 시간 선택', '시간표 예약 마감 라디오',
  '날짜가 바뀌면 선택한 시각을 해제합니다. 마감 시간은 disabled로 선택을 차단하고 문구로도 설명합니다.',
  '#dcd6f9 #2f2151 #5f399a white 20', '도자기 공방 예약',
  `<select aria-label="예약 요일"><option>토요일</option><option>일요일</option></select>
<div class="slots" role="group" aria-label="체험 시작 시각"></div>
<output></output>`,
  `select { width: 100%; }
.slots { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-top: 16px; }
.slots button { padding: 9px 2px; }
button[aria-pressed=true] { background: var(--accent); color: white; }
button:disabled { text-decoration: line-through; }`,
  `const day = $('select');
const slots = $('.slots');
function show() {
  slots.replaceChildren();
  $('output').textContent = '원하는 시각을 선택하세요.';
  for (const hour of [10, 11, 13, 14, 15, 16]) {
    const button = document.createElement('button');
    button.disabled = [[10, 14], [11, 15]][day.selectedIndex].includes(hour);
    button.textContent = hour + ':00' + (button.disabled ? ' 마감' : '');
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      for (const b of $$('button')) b.setAttribute('aria-pressed', b === button);
      $('output').textContent = day.value + ' ' + button.textContent + ' 선택';
    };
    slots.append(button);
  }
}
day.onchange = show;
show();`);

shop('seats', '공연장 좌석 배치도', '좌석 예매 공연장 선택제한 그리드',
  '선택된 좌석은 aria-pressed로 구분합니다. 최대 수량을 채우면 선택한 좌석만 취소할 수 있도록 처리합니다.',
  '#171924 #fcf6ec #ffae76', '좌석 선택',
  `<div class="stage">STAGE</div>
<div id="map" role="group" aria-label="좌석 배치도"></div>
<output>좌석을 두 개까지 고르세요.</output>`,
  `h2, output { text-align: center; }
.stage { margin: 0 5% 18px; text-align: center; border-top: 3px solid; letter-spacing: .4em; padding-top: 8px; color: var(--accent); }
#map { display: grid; grid-template-columns: repeat(6,1fr); gap: 6px; }
#map button { border-radius: 12px 12px 3px 3px; padding: 0; background: #35394c; }
#map button[aria-pressed=true] { background: var(--accent); color: #151821; }
#map button:disabled { opacity: .45; text-decoration: line-through; }`,
  `for (const row of 'ABC') {
  for (let n = 1; n <= 6; n++) {
    const seat = document.createElement('button');
    seat.textContent = row + n;
    seat.disabled = ['A3','B2','B4','C5'].includes(row + n);
    seat.setAttribute('aria-pressed', 'false');
    seat.onclick = () => {
      const active = seat.getAttribute('aria-pressed') === 'true';
      const selected = $$('button[aria-pressed=true]');
      if (!active && selected.length >= 2) {
        $('output').textContent = '기존 좌석을 한 개 해제하고 선택하세요.';
        return;
      }
      seat.setAttribute('aria-pressed', !active);
      const names = $$('button[aria-pressed=true]').map(b => b.textContent);
      $('output').textContent = names.length ? names.join(' · ') + ' 선택' : '좌석을 두 개까지 고르세요.';
    };
    $('#map').append(seat);
  }
}`);

shop('ratings', '별점과 만족도 문구', '리뷰 별점 평가 라디오 rating',
  '별은 라디오 버튼의 라벨입니다. 같은 name으로 묶어 방향키로도 점수를 변경할 수 있습니다.',
  '#ffdc73 #472710 #813c19 #fff6db 24', '관람은 어떠셨나요?',
  `<div class="stars" role="group" aria-label="관람 평점">
  <label><input type="radio" name="score" value="1" aria-label="1점">★</label>
  <label><input type="radio" name="score" value="2" aria-label="2점">★</label>
  <label><input type="radio" name="score" value="3" aria-label="3점">★</label>
  <label><input type="radio" name="score" value="4" aria-label="4점" checked>★</label>
  <label><input type="radio" name="score" value="5" aria-label="5점">★</label>
</div>
<output></output>`,
  `main { text-align: center; }
.stars { display: flex; justify-content: center; }
label { position: relative; cursor: pointer; color: #d8c8ae; font-size: clamp(38px,9vw,60px); }
label:has(:checked), label:has(~ label :checked) { color: #c05510; }
label:focus-within { outline: 2px solid var(--accent); }
input { position: absolute; opacity: 0; width: 100%; height: 100%; inset: 0; margin: 0; cursor: pointer; }`,
  `function rate() {
  const score = Number($('input:checked').value);
  const labels = ['아쉬워요', '조금 아쉬워요', '보통이에요', '좋았어요', '또 보고 싶어요'];
  $('output').textContent = score + '점 · ' + labels[score - 1];
}
$('.stars').onchange = rate;
rate();`);

shop('bundle', '두 가지 옵션의 재고 연동', '품절 색상 사이즈 재고 옵션',
  '옵션 조합별 재고를 한 곳에 보관하고 색상을 바꿀 때 선택할 수 있는 사이즈만 활성화합니다.',
  '#f2eee8 #36312d #a13e20', '캔버스 재킷',
  `<select aria-label="색상"><option>베이지</option><option>차콜</option></select>
<div class="row">
  <button>S</button><button>M</button><button>L</button><button>XL</button>
</div>
<output></output>`,
  `h2::before { content: ""; display: block; height: 68px; margin-bottom: 18px; border-radius: 3px; background: repeating-linear-gradient(45deg, #0001 0 1px, transparent 1px 3px), var(--cloth); }
button { flex: 1; }
select { width: 100%; margin-bottom: 14px; }
button[aria-pressed=true] { background: #36312d; color: white; }
button:disabled { text-decoration: line-through; }`,
  `const color = $('select');
function refresh() {
  const dark = color.selectedIndex === 1;
  $('h2').style.setProperty('--cloth', dark ? '#383d42' : '#c39d73');
  const stock = dark ? [0,3,0,5] : [5,0,2,4];
  const buttons = $$('button');
  buttons.forEach((button, i) => {
    button.disabled = !stock[i];
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
      $('output').textContent = color.value + ' · ' + button.textContent + ' · 재고 ' + stock[i] + '개';
    };
  });
  buttons.find(b => !b.disabled).click();
}
color.onchange = refresh;
refresh();`);

shop('chips', '다중 조건 상품 필터', '필터 칩 태그 교집합 쇼핑',
  '선택한 모든 조건을 만족하는 상품만 남깁니다. 결과가 없을 때는 초기화 버튼으로 돌아갈 수 있습니다.',
  '#dcf1f0 #143b3b #135f5c white 12', '오늘의 베이커리',
  `<div class="row">
  <button>비건</button><button>무설탕</button><button>쌀가루</button>
  <button id="clear">초기화</button>
</div>
<ul>
  <li data-tags="비건 무설탕">호밀 바게트</li>
  <li data-tags="쌀가루">딸기 찹쌀떡</li>
  <li data-tags="비건 쌀가루">흑임자 스콘</li>
</ul>
<output></output>`,
  `.row { gap: 5px; justify-content: start; }
.row button { padding: 7px 10px; border-radius: 24px; font-size: 14px; }
button[aria-pressed=true] { background: var(--accent); color: white; }
#clear { margin-left: auto; border: 0; text-decoration: underline; }
ul { list-style: none; padding: 0; }
li { padding: 9px 0; border-bottom: 1px solid var(--line); }
li::after { content: attr(data-tags); float: right; font-size: 13px; }`,
  `const filters = $$('button:not(#clear)');
function refresh() {
  const active = filters.filter(b => b.getAttribute('aria-pressed') === 'true');
  for (const li of $$('li')) {
    li.hidden = !active.every(button => li.dataset.tags.split(' ').includes(button.textContent));
  }
  const n = $$('li:not([hidden])').length;
  $('output').textContent = n ? n + '종' : '조건에 맞는 빵이 없어요.';
}
for (const b of filters) {
  b.onclick = () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    refresh();
  };
}
$('#clear').onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed', 'false'));
  refresh();
};
$('#clear').click();`);

shop('stay', '숙박 기간과 박수 계산', '체크인 체크아웃 달력 숙박 예약',
  '날짜 입력의 valueAsNumber는 UTC 기준 밀리초입니다. 체크아웃 최솟값을 입실 다음 날로 바꿉니다.',
  '#20436a #1a3852 #155382 #f5f9fc 4', '바닷가 스테이',
  `<div class="row">
  <label>입실<input type="date" id="start"></label>
  <label>퇴실<input type="date" id="end"></label>
</div>
<p>1박 120,000원</p>
<output></output>`,
  `label { flex: 1 1 170px; min-width: 0; }
input { display: block; width: 100%; margin-top: 8px; }
output { font-size: 24px; padding-top: 16px; border-top: 2px solid; }`,
  `const start = $('#start'), end = $('#end');
const day = 86400000;
const today = new Date();
start.valueAsNumber = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
start.min = start.value;
end.valueAsNumber = start.valueAsNumber + 2 * day;
function update() {
  end.min = start.value ? new Date(start.valueAsNumber + day).toISOString().split('T')[0] : '';
  const nights = (end.valueAsNumber - start.valueAsNumber) / day;
  $('output').textContent = nights > 0 && start.validity.valid
    ? nights + '박 · ' + won(120000 * nights) : '입실일과 퇴실일을 확인하세요.';
}
$('main').oninput = update;
update();`);

form('password', '비밀번호 조건 표시', '패스워드 조건 검증 password',
  '브라우저 안에서만 입력 조건을 검사합니다. 테스트용 문자열을 입력하고, 실제 서비스에서는 서버에서도 검증해 주세요.',
  '#262636 #eeeeff #bcfc91', '비밀번호 조건',
  `<input type="password" aria-label="예시 비밀번호" autocomplete="new-password" placeholder="테스트 문자열 입력">
<ul><li>10자 이상</li><li>영문 포함</li><li>숫자 포함</li></ul>
<output></output>`,
  `input { width: 100%; }
ul { padding: 0; list-style: none; line-height: 2.1; }
li::before { content: "○  "; }
li.pass { color: var(--accent); }
li.pass::before { content: "✓  "; }`,
  `const input = $('input');
function check() {
  const text = input.value;
  const tests = [Array.from(text).length >= 10, /[a-z]/i.test(text), /[0-9]/.test(text)];
  $$('li').forEach((li, i) => li.classList.toggle('pass', tests[i]));
  $('output').textContent = tests.filter(Boolean).length + ' / 3 충족';
}
input.oninput = check;
check();`);

form('terms', '약관 전체 동의와 필수 구분', '약관동의 전체선택 필수 indeterminate',
  '일부만 동의한 상태는 indeterminate로 구분합니다. 필수 약관 조건은 전체 동의와 따로 계산합니다.',
  '#e1e8f5 #1a315e #1840bb white 14', '서비스 이용 동의',
  `<label><input type="checkbox" id="all"> 전체 동의</label>
<div>
  <label><input type="checkbox" required> 이용약관 동의 (필수)</label>
  <label><input type="checkbox" required> 개인정보 처리 동의 (필수)</label>
  <label><input type="checkbox"> 소식 받기 (선택)</label>
</div>
<output></output>`,
  `label { display: flex; align-items: center; gap: 9px; min-height: 44px; cursor: pointer; }
main > label { font-weight: 800; border-bottom: 1px solid var(--line); padding-bottom: 8px; margin-bottom: 8px; }
input { width: 19px; height: 19px; }
output { color: var(--accent); }`,
  `const master = $('#all');
const boxes = $$('div input');
function update() {
  const checked = boxes.filter(box => box.checked).length;
  master.checked = checked === boxes.length;
  master.indeterminate = checked > 0 && !master.checked;
  const ready = boxes.every(box => !box.required || box.checked);
  $('output').textContent = ready ? '필수 동의 완료' : '필수 약관을 확인하세요.';
}
master.onchange = () => boxes.forEach(box => { box.checked = master.checked; });
$('main').onchange = update;
update();`);

form('preview', '프로필 사진 로컬 미리보기', '이미지 파일업로드 미리보기 FileReader',
  '작은 JPEG와 PNG만 FileReader로 읽습니다. 파일을 교체할 때 이전 읽기 작업을 취소하고, 같은 파일도 다시 고를 수 있게 비웁니다.',
  '#c9e0d4 #164431 #175f43 #fbfff9 20', '프로필 사진',
  `<div class="portrait">
  <span aria-hidden="true">+</span>
  <img alt="선택한 사진" hidden>
</div>
<input type="file" accept="image/png,image/jpeg" aria-label="사진 선택">
<button>비우기</button>
<output>JPEG 또는 PNG · 최대 2MB</output>`,
  `main { text-align: center; }
.portrait { width: 112px; aspect-ratio: 1; margin: 0 auto 16px; display: grid; place-items: center; border-radius: 50%; background: #dceae4; overflow: hidden; font-size: 40px; }
img { width: 112px; height: 112px; object-fit: cover; }
input::file-selector-button { background: var(--accent); color: white; border: 0; border-radius: 4px; padding: 6px; }
button { margin-top: 5px; }
output { font-size: 14px; }`,
  `const input = $('input'), image = $('img');
let reader;
function clearPicture() {
  reader?.abort();
  image.hidden = true;
  image.removeAttribute('src');
  $('span').hidden = false;
  input.value = '';
  $('output').textContent = 'JPEG 또는 PNG · 최대 2MB';
}
function failed() {
  clearPicture();
  $('output').textContent = '사진 파일을 확인해 주세요.';
}
input.onchange = () => {
  const file = input.files[0];
  if (!file) return;
  if (!['image/jpeg','image/png'].includes(file.type) || file.size > 2097152) {
    failed();
    return;
  }
  reader?.abort();
  reader = new FileReader();
  reader.onload = () => { image.src = reader.result; };
  reader.onerror = failed;
  reader.readAsDataURL(file);
  $('output').textContent = file.name;
  input.value = '';
};
image.onload = () => {
  $('span').hidden = true;
  image.hidden = false;
};
image.onerror = failed;
$('button').onclick = clearPicture;`);

form('grapheme', '이모지까지 세는 글자 수', '글자수 문자수 한글 이모지 textarea Segmenter',
  'Intl.Segmenter로 여러 코드 포인트가 묶인 이모지도 한 글자로 셉니다. 한글 조합 중에는 판정을 미루고, 제한을 넘긴 내용도 편집할 수 있도록 유지합니다.',
  '#ffedb3 #432800 #90420f', '작가 소개',
  `<textarea aria-label="소개 문구" aria-describedby="count" rows="4">계절의 빛을 기록하는 사진가입니다.</textarea>
<meter min="0" max="60" aria-label="입력 분량"></meter>
<output id="count"></output>`,
  `textarea { display: block; width: 100%; font-size: 19px; line-height: 1.55; resize: vertical; }
meter { display: block; width: 100%; height: 15px; margin-top: 12px; }
output { text-align: right; margin-top: 5px; }
textarea[aria-invalid=true] { border: 2px solid #991800; }`,
  `const field = $('textarea');
const segmenter = Intl.Segmenter ? new Intl.Segmenter('ko', { granularity: 'grapheme' }) : null;
function count(event) {
  if (event?.isComposing) return;
  const chars = segmenter ? segmenter.segment(field.value) : field.value;
  const n = Array.from(chars).length;
  const max = $('meter').max;
  $('meter').value = Math.min(n, max);
  field.setAttribute('aria-invalid', n > max);
  $('output').textContent = n + ' / ' + max + '자' + (n > max ? ' · ' + (n - max) + '자 초과' : '');
}
field.addEventListener('input', count);
field.addEventListener('compositionend', count);
count();`);

form('phone', '휴대폰 번호 자동 구분', '전화번호 휴대폰 010 하이픈 숫자 자동서식 caret',
  '010으로 시작하는 11자리 예제입니다. 변경 전 커서 왼쪽에 있던 숫자 개수를 세면 중간에 입력해도 커서가 끝으로 튀지 않습니다.',
  '#2343af #152959 #2946b7 white 12', '휴대폰 연락처',
  `<label for="phone">국내 휴대폰 번호</label>
<input id="phone" type="tel" inputmode="numeric" placeholder="010-0000-0000" aria-describedby="note" autocomplete="off">
<output id="note">숫자만 입력하세요.</output>`,
  `input { display: block; margin: 12px 0; width: 100%; font-size: clamp(20px,5vw,30px); letter-spacing: .02em; }
output { font-size: 15px; color: var(--accent); }`,
  String.raw`const phone = $('#phone');
function format(event) {
  if (event.isComposing) return;
  const raw = phone.value;
  const before = raw.slice(0, phone.selectionStart).replace(/\D/g, '').length;
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  phone.value = [digits.slice(0,3), digits.slice(3,7), digits.slice(7)].filter(Boolean).join('-');
  const pos = before + Number(before > 3) + Number(before > 7);
  phone.setSelectionRange(pos, pos);
  $('output').textContent = digits.length === 11
    ? (digits.startsWith('010') ? '입력 완료' : '010으로 시작하는 번호를 입력하세요.')
    : digits.length + ' / 11자리';
}
phone.oninput = format;
phone.oncompositionend = format;`);

form('tags', '중복 방지 태그 입력기', '태그 검색어 해시태그 Enter 한글입력',
  '한글 조합이 끝난 뒤 Enter를 처리합니다. 새 태그는 textContent로 넣고, 삭제 버튼에는 어떤 키워드를 지울지 표시합니다.',
  '#222438 #f1f1ff #c9c0ff', '프로젝트 키워드',
  `<div class="row">
  <input placeholder="키워드 입력 후 Enter" maxlength="24" aria-label="새 키워드">
  <button id="add">추가</button>
</div>
<div id="tags"></div>
<output></output>`,
  `input { flex: 1; }
input::placeholder { color: #c8cae5; }
#tags { display: flex; gap: 8px; margin-top: 20px; flex-wrap: wrap; }
#tags button { color: #211d39; background: var(--accent); border-radius: 24px; font-weight: 650; }
output { font-size: 14px; }`,
  `const input = $('input');
const tags = new Set(['그리드', '타이포', '모바일']);
function render() {
  $('#tags').replaceChildren();
  for (const tag of tags) {
    const button = document.createElement('button');
    button.textContent = tag + ' ×';
    button.setAttribute('aria-label', tag + ' 삭제');
    button.onclick = () => { tags.delete(tag); render(); input.focus(); };
    $('#tags').append(button);
  }
  $('output').textContent = tags.size + ' / 6개';
}
function add() {
  const tag = input.value.trim();
  if (!tag) return;
  if (tags.has(tag)) { $('output').textContent = '이미 추가한 키워드입니다.'; return; }
  if (tags.size >= 6) { $('output').textContent = '여섯 개까지 입력할 수 있습니다.'; return; }
  tags.add(tag);
  input.value = '';
  render();
  input.focus();
}
input.onkeydown = event => {
  if (event.key === 'Enter' && !event.isComposing) add();
};
$('#add').onclick = add;
render();`);

form('district', '시도와 시군구 연동 선택', '시군구 지역 셀렉트 연동 select 옵션',
  '상위 선택값이 바뀌면 이전 하위 옵션을 모두 비웁니다. 첫 항목에 빈 값을 두어 이전 지역이 자동으로 제출되는 실수를 막습니다.',
  '#ddedf1 #173946 #14617f', '수령 지점 찾기',
  `<div class="row">
  <label>시도
    <select id="city"><option>서울</option><option>부산</option><option>제주</option></select>
  </label>
  <label>시군구<select id="district"></select></label>
</div>
<output></output>`,
  `label { flex: 1 1 140px; font-weight: 650; min-width: 0; }
label select { display: block; width: 100%; margin-top: 10px; min-height: 52px; background: #fff; }
output { border-left: 4px solid var(--accent); padding: 8px 14px; }`,
  `const areas = {
  서울: ['마포구', '중구', '성동구'],
  부산: ['동래구', '해운대구', '금정구'],
  제주: ['제주시', '서귀포시']
};
const city = $('#city'), district = $('#district');
function show() {
  $('output').textContent = district.value
    ? city.value + ' ' + district.value + ' 수령점'
    : '수령할 지역을 선택하세요.';
}
function loadDistricts() {
  district.replaceChildren(new Option('선택', ''));
  for (const name of areas[city.value]) district.add(new Option(name, name));
  show();
}
city.onchange = loadDistricts;
district.onchange = show;
loadDistricts();`);

form('conditional', '선택에 따라 달라지는 입력란', '라디오 직접입력 조건부 폼 배송 요청사항',
  '직접 입력이 아닐 때는 입력란을 숨기고 비활성화합니다. disabled를 사용하면 보이지 않는 값이 FormData에 섞이지 않습니다.',
  '#f4e8d4 #4c301c #8a4a16 #fffaf2 6', '배송 요청 사항',
  `<label><input type="radio" name="place" value="문 앞" checked> 문 앞에 놓아 주세요</label>
<label><input type="radio" name="place" value="경비실"> 경비실에 맡겨 주세요</label>
<label><input type="radio" name="place" value="custom"> 직접 입력</label>
<input id="memo" aria-label="요청 문구" placeholder="배송 시 요청할 내용" maxlength="50" hidden disabled>
<output></output>`,
  `label { display: flex; align-items: center; gap: 8px; min-height: 48px; border-bottom: 1px solid var(--line); cursor: pointer; }
label:has(:checked) { font-weight: 750; color: var(--accent); }
#memo { margin-top: 14px; width: 100%; }`,
  `const memo = $('#memo');
function sync() {
  const value = $('input:checked').value;
  const custom = value === 'custom';
  memo.hidden = memo.disabled = !custom;
  memo.required = custom;
  $('output').textContent = custom ? memo.value.trim() || '내용을 입력해 주세요.' : '선택 장소 · ' + value;
}
$('main').oninput = sync;
sync();`);

form('repeat', '참여자 입력란 추가와 삭제', '동적입력 반복폼 행추가 일행 template',
  '입력값을 보존하려면 목록 전체를 다시 그리지 말고 새 행만 붙입니다. 삭제 후에는 이전 행이나 다음 행으로 키보드 초점을 보냅니다.',
  '#2b3737 #f5f7ef #a7f3cc', '참여자 명단',
  `<div id="people"></div>
<button id="add">＋ 참여자 추가</button>
<output></output>`,
  `.row { margin: 10px 0; }
input { flex: 1; }
input::placeholder { color: #b6c7c7; }
#add { width: 100%; background: var(--accent); color: #172625; font-weight: 750; }
output { font-size: 14px; }`,
  `const add = $('#add');
function refresh() {
  const rows = $$('.row');
  rows.forEach((row, index) => {
    const label = '참여자 ' + (index + 1);
    const input = row.querySelector('input');
    input.placeholder = label;
    input.setAttribute('aria-label', label);
    const remove = row.querySelector('button');
    remove.disabled = rows.length === 1;
    remove.setAttribute('aria-label', label + ' 삭제');
  });
  add.disabled = rows.length >= 4;
  $('output').textContent = rows.length + ' / 4명';
}
function appendPerson() {
  const row = document.createElement('div');
  row.className = 'row';
  const input = document.createElement('input');
  input.name = 'people[]';
  const remove = document.createElement('button');
  remove.textContent = '삭제';
  remove.onclick = () => {
    const sibling = row.previousElementSibling || row.nextElementSibling;
    row.remove();
    refresh();
    sibling.querySelector('input').focus();
  };
  row.append(input, remove);
  $('#people').append(row);
  refresh();
  return input;
}
add.onclick = () => appendPerson().focus();
appendPerson();
appendPerson();`);

form('budget', '원 단위와 한글 금액 읽기', '금액입력 천단위 숫자 원화 만원 억원',
  '금액을 만 단위로 나누고 0인 그룹은 생략합니다. 원래 입력값을 그대로 둬서 중간 숫자를 수정하기 쉽습니다.',
  '#eef3da #1c442b #30693e', '희망 예산',
  `<div class="row">
  <input type="text" maxlength="12" inputmode="numeric" aria-label="예산 원 단위" value="125000000"><b>원</b>
</div>
<output></output>
<p id="groups"></p>`,
  `input { flex: 1; font-size: clamp(18px,4vw,24px); }
output { font-size: clamp(26px,6vw,44px); letter-spacing: -.06em; padding-top: 16px; border-top: 2px solid; }
#groups { color: var(--accent); font-size: 19px; font-weight: 700; }`,
  String.raw`const field = $('input');
function read() {
  const digits = field.value.trim();
  if (!/^\d{1,12}$/.test(digits)) {
    $('output').textContent = '숫자를 12자리까지 입력해 주세요.';
    $('#groups').textContent = '';
    return;
  }
  let n = Number(digits);
  $('output').textContent = won(n);
  const parts = [];
  for (const unit of ['', '만', '억']) {
    const value = n % 10000;
    if (value) parts.unshift(value + unit);
    n = Math.floor(n / 10000);
  }
  $('#groups').textContent = (parts.join(' ') || '0') + ' 원';
}
field.oninput = read;
read();`);

board('pages', '번호형 게시판 페이지 이동', '게시판 페이지네이션 이전 다음 pagination',
  '시작 인덱스는 페이지 번호에서 1을 뺀 값에 표시 개수를 곱합니다. 현재 페이지에는 aria-current를 지정합니다.',
  '#f8f7f3 #22251f #be381c', '문화센터 강좌',
  `<ul aria-live="polite"></ul>
<nav class="row" aria-label="강좌 목록 페이지">
  <button id="prev" aria-label="이전 페이지">‹</button>
  <div class="row"></div>
  <button id="next" aria-label="다음 페이지">›</button>
</nav>`,
  `h2 { border-left: 6px solid var(--accent); padding-left: 14px; }
ul { list-style: none; margin: 0 0 18px; padding: 0; min-height: 192px; }
li { display: flex; align-items: center; min-height: 48px; gap: 16px; border-bottom: 1px solid var(--line); }
li::before { content: attr(data-index); font: 14px monospace; color: var(--accent); }
nav.row, nav .row { gap: 3px; }
nav button { padding: 4px; min-width: 34px; }
[aria-current] { color: white; background: var(--accent); }`,
  `const names = [
  '실크스크린 입문', '제철 채소 요리', '나무를 깎아 만든 숟가락', '아침 명상',
  '인물 드로잉', '수채화로 남기는 정원', '재즈 기타 기초', '서양 건축사',
  '한지 공예', '봄꽃 관찰 일지', '소설 읽기 모임', '풍경 사진',
  '어린이 그림책 만들기', '현대 미술의 흐름'
];
const size = 4;
const last = Math.ceil(names.length / size);
let page = 1;
const prev = $('#prev'), next = $('#next');
function render(n) {
  page = Math.min(last, Math.max(1, n));
  const start = (page - 1) * size;
  $('ul').replaceChildren();
  names.slice(start, start + size).forEach((name, i) => {
    const li = document.createElement('li');
    li.dataset.index = String(start + i + 1).padStart(2, '0');
    li.textContent = name;
    $('ul').append(li);
  });
  prev.disabled = page === 1;
  next.disabled = page === last;
  $$('nav div button').forEach((button, i) => {
    if (i + 1 === page) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
}
for (let p = 1; p <= last; p++) {
  const button = document.createElement('button');
  button.textContent = p;
  button.onclick = () => render(p);
  $('nav div').append(button);
}
prev.onclick = () => render(page - 1);
next.onclick = () => render(page + 1);
render(1);`);

board('find', '한글 게시물 검색과 강조', '검색어 게시판 하이라이트 mark IME',
  '검색어를 정규식이나 HTML로 실행하지 않고 indexOf로 위치를 찾습니다. 검색 결과는 텍스트와 mark 요소로 나누어 표시합니다.',
  '#e1e8ff #14274b #2547bb white 8', '작업 기록 검색',
  `<input type="search" aria-label="게시물 제목 검색" placeholder="제목 검색" value="디자인">
<ul></ul>
<output></output>`,
  `input { width: 100%; }
ul { padding: 0; list-style: none; }
li { padding: 10px 0; border-bottom: 1px solid var(--line); }
mark { color: inherit; background: #e0f887; }
output { font-size: 14px; color: var(--accent); }`,
  `const posts = [
  '브랜드 디자인 시스템 개편', '모바일 디자인 검토 회의록',
  '공통 UI 라이브러리 반영', '접근성 디자인 체크리스트', '로고 색상 정리'
];
function search(event) {
  if (event?.isComposing) return;
  const query = $('input').value.trim().toLowerCase();
  const list = $('ul');
  list.replaceChildren();
  for (const title of posts) {
    const at = title.toLowerCase().indexOf(query);
    if (at < 0) continue;
    const li = document.createElement('li');
    if (!query) li.textContent = title;
    else {
      const mark = document.createElement('mark');
      mark.textContent = title.slice(at, at + query.length);
      li.append(title.slice(0, at), mark, title.slice(at + query.length));
    }
    list.append(li);
  }
  $('output').textContent = list.childElementCount
    ? list.childElementCount + '건 검색' : '검색어를 바꿔 보세요.';
}
$('input').oninput = search;
$('input').oncompositionend = search;
search();`);

board('bulk', '선택한 행의 상태 일괄 변경', '행선택 일괄처리 체크박스 게시글 상태',
  '항목을 선택하면 작업 도구가 활성화됩니다. 적용한 뒤에는 체크를 풀고 변경한 행의 개수를 알려 줍니다.',
  '#202832 #f2f5fb #96e9c6', '원고 발행 관리',
  `<label><input type="checkbox"> 에디터의 편지 <b>임시</b></label>
<label><input type="checkbox" checked> 골목의 활자들 <b>임시</b></label>
<label><input type="checkbox"> 서점 지도 <b data-live="yes">발행</b></label>
<div class="row">
  <select aria-label="변경할 상태"><option>발행</option><option>임시</option></select>
  <button>선택 적용</button>
</div>
<output></output>`,
  `label { display: flex; gap: 12px; min-height: 50px; align-items: center; cursor: pointer; border-top: 1px solid var(--line); }
b { font-size: 14px; margin-left: auto; color: #d3d9e1; }
b[data-live=yes] { color: var(--accent); }
.row { margin-top: 14px; }
button { background: var(--accent); color: #143d30; font-weight: 750; }
output { margin-top: 8px; font-size: 14px; }`,
  `function count() {
  const n = $$('input:checked').length;
  $('button').disabled = n === 0;
  $('output').textContent = n + '건 선택';
}
$$('input').forEach(box => box.onchange = count);
$('button').onclick = () => {
  const chosen = $$('input:checked');
  const status = $('select').value;
  for (const box of chosen) {
    const badge = box.closest('label').querySelector('b');
    badge.textContent = status;
    badge.dataset.live = status === '발행' ? 'yes' : 'no';
    box.checked = false;
  }
  count();
  $('output').textContent = chosen.length + '건을 ' + status + ' 상태로 설정했습니다.';
  chosen[0]?.focus();
};
count();`);

board('inline', '목록 안에서 제목 수정', '인라인편집 게시물 제목수정 Esc Enter',
  '편집 전 제목은 저장 버튼을 누를 때까지 그대로 둡니다. Enter로 저장하거나 Escape로 취소한 뒤 원래 수정 버튼으로 포커스를 돌립니다.',
  '#f3cfaa #4c2517 #88401e #fff9ee 4', '전시 목차',
  `<div class="row"><span>서문</span><button>수정</button></div>
<div class="row"><span>제1장 · 물건의 자리</span><button>수정</button></div>
<div class="row"><span>제2장 · 남은 풍경</span><button>수정</button></div>
<output></output>`,
  `h2 { font-family: Georgia, "Batang", serif; }
.row { padding: 12px 0; border-top: 1px solid var(--line); }
span, input { flex: 1; min-width: 0; }
.row button { font-size: 14px; padding: 7px 10px; }
.row button:hover { color: white; background: var(--accent); }`,
  `for (const row of $$('.row')) {
  const title = row.querySelector('span');
  const edit = row.querySelector('button');
  edit.onclick = () => {
    const input = document.createElement('input');
    input.value = title.textContent;
    input.setAttribute('aria-label', '변경할 제목');
    const save = document.createElement('button');
    const cancel = document.createElement('button');
    save.textContent = '저장';
    cancel.textContent = '취소';
    row.replaceChildren(input, save, cancel);
    input.focus();
    input.select();
    function finish(commit) {
      if (commit && !input.value.trim()) {
        $('output').textContent = '제목을 입력하세요.';
        input.focus();
        return;
      }
      if (commit) title.textContent = input.value.trim();
      row.replaceChildren(title, edit);
      $('output').textContent = commit ? '제목을 수정했습니다.' : '수정을 취소했습니다.';
      edit.focus();
    }
    save.onclick = () => finish(true);
    cancel.onclick = () => finish(false);
    input.onkeydown = event => {
      if (event.isComposing) return;
      if (event.key === 'Enter') finish(true);
      if (event.key === 'Escape') finish(false);
    };
  };
}`);

board('cards', '모바일 카드형 반응형 표', '반응형표 모바일 카드형 table 미디어쿼리',
  '430px 이하에서는 각 행을 카드처럼 배치합니다. 열 제목을 시각적으로만 숨기고 각 셀에 제목을 복사해 표시합니다.',
  '#d4ede9 #133e3c #12544d', '공간 대여 현황',
  `<button aria-pressed="false">카드 보기</button>
<table aria-label="공간 대여 현황">
  <thead><tr><th>공간</th><th>시간</th><th>정원</th><th>상태</th></tr></thead>
  <tbody>
    <tr><th scope="row">안뜰</th><td>09–11시</td><td>20명</td><td>가능</td></tr>
    <tr><th scope="row">아뜰리에</th><td>13–15시</td><td>8명</td><td>마감</td></tr>
    <tr><th scope="row">자료실</th><td>16–18시</td><td>15명</td><td>가능</td></tr>
  </tbody>
</table>`,
  `button[aria-pressed=true] { color: white; background: var(--accent); }
table { width: 100%; text-align: left; border-collapse: collapse; margin-top: 12px; }
td, th { padding: 13px 8px; border-bottom: 1px solid var(--line); }
thead { background: var(--accent); color: white; }
.cards thead { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; }
.cards, .cards tbody { display: block; }
.cards tbody tr { display: grid; gap: 2px; background: white; margin: 10px 0; padding: 10px; border-radius: 6px; }
.cards td { display: flex; justify-content: space-between; padding: 5px 8px; }
.cards td::before { content: attr(data-title); font-weight: 600; }`,
  `const small = matchMedia('(max-width: 430px)');
const titles = $$('thead th');
for (const cell of $$('td')) {
  cell.dataset.title = titles[cell.cellIndex].textContent;
}
function switchView(cards) {
  $('table').classList.toggle('cards', cards);
  $('button').setAttribute('aria-pressed', cards);
}
$('button').onclick = () => switchView(!$('table').classList.contains('cards'));
small.onchange = () => switchView(small.matches);
switchView(small.matches);`);

board('columns', '표에서 필요한 열만 선택', '표 열숨김 필드 체크박스 테이블',
  '항상 필요한 이름 열은 고정하고 선택한 열의 제목과 본문을 동시에 숨깁니다. 행이 추가되어도 각 행의 cells 순서로 열을 찾습니다.',
  '#fbf1db #4e3520 #8b4314', '대출 도서',
  `<div class="row">
  <label><input type="checkbox" checked> 분야</label>
  <label><input type="checkbox" checked> 반납일</label>
  <label><input type="checkbox"> 위치</label>
</div>
<table aria-label="대출 도서">
  <thead><tr><th>서명</th><th>분야</th><th>반납일</th><th>위치</th></tr></thead>
  <tbody>
    <tr><th scope="row">여백을 걷다</th><td>예술</td><td>05.14</td><td>2층</td></tr>
    <tr><th scope="row">지구의 얼굴</th><td>과학</td><td>05.18</td><td>1층</td></tr>
    <tr><th scope="row">창과 문</th><td>건축</td><td>05.25</td><td>3층</td></tr>
  </tbody>
</table>`,
  `.row { justify-content: start; gap: 16px; }
label { display: flex; gap: 3px; align-items: center; min-height: 40px; cursor: pointer; }
table { width: 100%; text-align: left; border-collapse: collapse; }
thead { border-block: 2px solid; color: var(--accent); }
td, th { padding: 14px 6px; border-bottom: 1px solid var(--line); }
@media(max-width: 420px) {
  table { font-size: 14px; }
  td, th { padding-inline: 3px; }
}`,
  `const controls = $$('input');
function update() {
  for (const row of $('table').rows) {
    controls.forEach((box, i) => {
      row.cells[i + 1].hidden = !box.checked;
    });
  }
}
$('.row').onchange = update;
update();`);

board('comments', '댓글 등록과 본문 줄바꿈', '댓글 텍스트 줄바꿈 pre-wrap Ctrl Enter',
  '사용자 입력은 textContent로 넣고 white-space로 줄바꿈을 살립니다. Ctrl 또는 Command와 Enter를 함께 눌러 등록할 수 있습니다. 내용은 현재 화면에만 남습니다.',
  '#ece6f6 #302341 #5f318b white 16', '작업 피드백',
  `<ul aria-label="댓글">
  <li>표지의 자간을 조금 좁혀 볼까요?</li>
</ul>
<textarea placeholder="새 의견을 남겨 주세요" maxlength="180" rows="2" aria-label="댓글"></textarea>
<div class="row">
  <output>댓글 1개</output>
  <button disabled>등록</button>
</div>`,
  `ul { margin: 0 0 16px; padding: 0; list-style: none; }
li { background: #f1ecfa; border-radius: 12px 12px 12px 0; margin-top: 9px; padding: 14px; width: fit-content; max-width: 96%; white-space: pre-wrap; }
li + li { margin-left: auto; background: #ebe9ed; border-radius: 12px 12px 0 12px; }
textarea { resize: vertical; width: 100%; margin-bottom: 8px; }
button { background: var(--accent); color: white; min-width: 82px; }
output { margin: 0; }`,
  `const field = $('textarea');
const send = $('button');
field.oninput = () => { send.disabled = !field.value.trim(); };
send.onclick = () => {
  const text = field.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  $('ul').append(li);
  field.value = '';
  send.disabled = true;
  $('output').textContent = '댓글 ' + $$('li').length + '개 · 등록 완료';
  field.focus();
};
field.onkeydown = event => {
  if (!event.isComposing && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    send.click();
  }
};`);

board('pin', '공지 글을 목록 상단에 고정', '공지 고정 핀 우선순위 재정렬',
  '원본 목록 순서를 별도 배열에 보관합니다. 고정을 해제하면 날짜순으로 돌아오고 포커스도 이동한 버튼에 유지됩니다.',
  '#212037 #f6f1fb #dcff87', '팀 게시판',
  `<ul>
  <li><span>사진 촬영 일정 확정</span><button aria-pressed="false">고정</button></li>
  <li><span>디자인 리뷰 참여 안내</span><button aria-pressed="true">고정</button></li>
  <li><span>이번 주 회의록 공유</span><button aria-pressed="false">고정</button></li>
  <li><span>폰트 파일 사용 범위</span><button aria-pressed="false">고정</button></li>
</ul>
<output></output>`,
  `ul { margin: 0; padding: 0; }
li { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; border-top: 1px solid var(--line); gap: 8px; }
li button { min-width: 62px; font-size: 14px; }
button[aria-pressed=true] { color: #212037; background: var(--accent); font-weight: 750; }
li:has([aria-pressed=true]) span::before { content: "↑ "; color: var(--accent); }
output { color: var(--accent); font-size: 14px; }`,
  `const original = $$('li');
const pinned = row => row.querySelector('button').getAttribute('aria-pressed') === 'true';
function order() {
  const first = original.filter(pinned);
  const rest = original.filter(row => !pinned(row));
  $('ul').append(...first, ...rest);
  $('output').textContent = first.length + '건 고정 · 전체 ' + original.length + '건';
}
for (const row of original) {
  const button = row.querySelector('button');
  button.setAttribute('aria-label', row.querySelector('span').textContent + ' 상단 고정');
  button.onclick = () => {
    button.setAttribute('aria-pressed', !pinned(row));
    order();
    button.focus();
  };
}
order();`);

board('more', '일정 목록 더 보기와 접기', '더보기 점진로드 목록 공연 일정',
  '이미 표시된 행은 그대로 유지하고 다음 묶음만 추가합니다. 끝까지 펼친 뒤에는 같은 버튼으로 처음 세 건만 남길 수 있습니다.',
  '#eb532f #29140c #4d1f15 #ffead2 3', '이번 달 공연',
  `<ol id="shows"></ol>
<button aria-controls="shows"></button>
<output class="status"></output>`,
  `h2 { font-family: "Batang", serif; }
ol { list-style: none; padding: 0; margin: 0 0 18px; border-top: 2px solid; }
li { display: grid; grid-template-columns: 80px 1fr; align-items: center; min-height: 58px; border-bottom: 1px solid var(--line); font-size: 18px; font-weight: 650; }
time { letter-spacing: -.04em; font: 650 20px monospace; color: #a5361a; }
button { width: 100%; font-weight: 650; }
.status { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }`,
  `const shows = [
  ['02','새벽의 듀엣'], ['08','바다의 사계'], ['11','햇빛 극장'],
  ['16','첼로의 밤'], ['18','푸른 언덕'], ['22','어느 봄날'],
  ['25','빛과 사물'], ['28','주말의 왈츠']
];
const list = $('#shows');
const button = $('button');
const date = new Date();
const month = String(date.getMonth() + 1).padStart(2, '0');
function more() {
  if (list.childElementCount >= shows.length) list.replaceChildren();
  const start = list.childElementCount;
  for (const [day, title] of shows.slice(start, start + 3)) {
    const li = document.createElement('li');
    const time = document.createElement('time');
    time.dateTime = date.getFullYear() + '-' + month + '-' + day;
    time.textContent = month + '.' + day;
    li.append(time, title);
    list.append(li);
  }
  const n = list.childElementCount;
  button.textContent = n < shows.length ? '더 보기  ' + n + ' / ' + shows.length : '처음 세 건만 보기';
  $('output').textContent = n + '개 공연 표시';
}
button.onclick = more;
more();`);

board('attachments', '첨부 파일 목록과 용량 제한', '첨부파일 다중선택 제한 삭제 FileList',
  '파일 이름, 크기, 변경 시각이 같으면 중복으로 처리합니다. 브라우저 메모리에 목록만 유지하며 실제 전송은 하지 않습니다.',
  '#e0e5ec #172b46 #1a509e #fcfdff 10', '자료 첨부',
  `<label>
  <strong>파일 선택</strong>
  <input type="file" multiple>
</label>
<ul></ul>
<output></output>`,
  `label { display: grid; gap: 10px; text-align: center; justify-items: center; padding: 20px 8px; background: #eef4fc; border: 2px dashed #9cb5d5; }
input[type=file]::file-selector-button { border: 0; border-radius: 6px; background: var(--accent); color: #fff; padding: 8px; }
ul { padding: 0; margin: 10px 0; }
li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 0; border-bottom: 1px solid var(--line); }
li button { flex: none; }
output { color: var(--accent); font-size: 14px; }`,
  `const input = $('input');
const files = new Map();
const MB = 1024 * 1024;
function total() {
  return [...files.values()].reduce((size, file) => size + file.size, 0);
}
function render(skipped = 0) {
  $('ul').replaceChildren();
  for (const [key, file] of files) {
    const item = document.createElement('li');
    const remove = document.createElement('button');
    remove.textContent = '삭제';
    remove.setAttribute('aria-label', file.name + ' 삭제');
    remove.onclick = () => { files.delete(key); render(); input.focus(); };
    item.append(file.name, remove);
    $('ul').append(item);
  }
  $('output').textContent = files.size + ' / 5개 · ' + (total() / MB).toFixed(2) + ' / 10MB'
    + (skipped ? ' · 중복 또는 한도 초과 ' + skipped + '개 제외' : '');
}
input.onchange = () => {
  let skipped = 0;
  for (const file of input.files) {
    const key = [file.name, file.size, file.lastModified].join('/');
    if (files.has(key) || files.size >= 5 || total() + file.size > 10 * MB) skipped++;
    else files.set(key, file);
  }
  input.value = '';
  render(skipped);
};
render();`);

const nav = group('내비게이션');

nav('crumb', '이동 경로와 형제 메뉴', '브레드크럼 breadcrumb 경로 드롭다운 상위메뉴',
  '상위 분류가 바뀌면 마지막 단계의 메뉴와 본문 제목을 함께 갱신합니다. 각 select에 단계별 이름을 지정합니다.',
  '#e5ebe6 #233a34 #0c583b white 4', '자료실',
  `<nav aria-label="현재 위치">
  <button>처음</button><span aria-hidden="true">/</span>
  <select aria-label="상위 분류"></select><span aria-hidden="true">/</span>
  <select aria-label="하위 분류" aria-current="page"></select>
</nav>
<article aria-live="polite"><h3></h3><p></p></article>`,
  `nav { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 15px; }
nav select, nav button { padding-inline: 7px; border: 0; background: #eff4f0; }
nav select:last-child { font-weight: 750; color: var(--accent); }
article { border-top: 2px solid; margin-top: 14px; padding-top: 22px; }
h3 { margin: 0; letter-spacing: -.045em; font-size: 26px; }`,
  `const pages = {
  이용안내: { 발급신청: '신청서를 작성하고 방문일을 선택하세요.', 이용시간: '평일 오전 9시부터 오후 6시까지 운영합니다.' },
  열람실: { 일반열람실: '본관 2층에 자유 좌석이 있습니다.', 자료열람실: '예약 자료는 신관 1층에서 열람하세요.' }
};
const [section, page] = $$('select');
for (const name of Object.keys(pages)) section.add(new Option(name, name));
function show() {
  $('h3').textContent = page.value;
  $('p').textContent = pages[section.value][page.value];
}
function fill() {
  page.replaceChildren();
  for (const name of Object.keys(pages[section.value])) page.add(new Option(name, name));
  show();
}
section.onchange = fill;
page.onchange = show;
$('button').onclick = () => { section.selectedIndex = 0; fill(); };
fill();`);

nav('sitemap', '전체 메뉴 펼치기와 바로 가기', '전체메뉴 사이트맵 GNB 앵커 닫기',
  '기본 목록을 제공하고 전체 닫기를 실행하면 메뉴를 숨깁니다. 메뉴 항목을 고르면 선택한 콘텐츠 제목으로 초점을 보냅니다.',
  '#e7e3fa #271e49 #503699 white 12', '시민문화회관',
  `<button id="toggle" aria-expanded="true" aria-controls="all">전체 메뉴 닫기</button>
<nav id="all" aria-label="전체 메뉴">
  <section><h3>프로그램</h3><button>기획 공연</button><button>수강 신청</button></section>
  <section><h3>공간</h3><button>대공연장</button><button>연습실</button></section>
  <section><h3>방문</h3><button>찾아오는 길</button><button>주차 안내</button></section>
</nav>
<article hidden><h3 tabindex="-1"></h3><p></p></article>`,
  `#all { margin-top: 16px; display: grid; gap: 8px; grid-template-columns: repeat(auto-fit,minmax(min(100%,122px),1fr)); }
section { border-top: 2px solid; }
h3 { margin: 12px 0 3px; }
nav button { display: block; border: 0; padding: 6px 0; text-align: left; }
nav button:hover { text-decoration: underline; }
#toggle { color: white; background: var(--accent); }
article { min-height: 130px; padding: 10px 0; }`,
  `const toggle = $('#toggle');
const links = $$('nav button');
const text = [
  '매달 마지막 수요일에 실내악 공연이 열립니다.', '다음 달 강좌 접수는 매월 20일 시작합니다.',
  '본관 1층의 420석 규모 공연장입니다.', '별관 지하 1층에 개인 연습실 6개가 있습니다.',
  '문화회관 정류장에서 도보로 3분입니다.', '관람객은 공연 당일 3시간 무료입니다.'
];
function expand(open) {
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? '전체 메뉴 닫기' : '전체 메뉴 열기';
  $('nav').hidden = !open;
  $('article').hidden = open;
}
function select(button, i) {
  links.forEach(link => link.removeAttribute('aria-current'));
  button.setAttribute('aria-current', 'page');
  $('article h3').textContent = button.textContent;
  $('article p').textContent = text[i];
}
select(links[0], 0);
toggle.onclick = () => expand($('nav').hidden);
links.forEach((button, i) => {
  button.onclick = () => {
    select(button, i);
    expand(false);
    $('article h3').focus();
  };
});
document.onkeydown = event => {
  if (event.key === 'Escape' && !$('nav').hidden) {
    expand(false);
    toggle.focus();
  }
};`);

nav('drawer', '옆에서 열리는 메뉴 서랍', '오프캔버스 다이얼로그 드로어 drawer 사이드메뉴',
  'showModal로 메뉴를 열어 배경 조작을 막습니다. 닫기와 Escape, 메뉴 선택을 같은 닫기 동작으로 연결하고 열기 버튼으로 초점을 돌립니다.',
  '#d2ff65 #171f1a #41483a', 'Field Notes',
  `<button id="open" aria-haspopup="dialog">☰ 목차</button>
<article aria-live="polite"><h3></h3><p></p></article>
<dialog aria-label="기록 목차">
  <button id="close">닫기 ×</button>
  <nav aria-label="기록 목록">
    <button>01. 습지</button>
    <button>02. 자작나무 숲</button>
    <button>03. 능선</button>
  </nav>
</dialog>`,
  `h2 { font: italic 700 clamp(42px,10vw,74px)/1 Georgia,serif; letter-spacing: -.065em; }
#open { background: #171f1a; color: white; border-radius: 24px; padding: 8px 20px; }
article { border-top: 2px solid; margin-top: 24px; }
h3 { font-size: 23px; margin: 15px 0; }
dialog { margin: 0; width: min(84%,350px); max-height: none; height: 100dvh; background: #171f1a; color: white; border: none; padding: 24px; }
dialog::backdrop { background: #16210e80; }
nav { display: grid; text-align: left; gap: 10px; margin-top: 25px; }
nav button { text-align: left; font-size: 21px; border: 0; padding: 10px 0; }
nav button[aria-current], nav button:hover { color: #d2ff65; }
dialog :focus-visible { outline-color: #d2ff65; }
@media(prefers-reduced-motion: no-preference) {
  dialog[open] { animation: slide .22s ease-out; }
  @keyframes slide { from { transform: translateX(-100%); } }
}`,
  `const menu = $('dialog');
const openMenu = $('#open');
const links = $$('nav button');
const notes = ['갈대 사이로 물새가 내려앉았다.', '흰 줄기 위로 아침 햇살이 비친다.', '바람 소리와 함께 왼편에 바다가 열렸다.'];
function visit(i) {
  links.forEach(link => link.removeAttribute('aria-current'));
  links[i].setAttribute('aria-current', 'page');
  $('h3').textContent = links[i].textContent;
  $('p').textContent = notes[i];
}
openMenu.onclick = () => menu.showModal();
$('#close').onclick = () => menu.close();
menu.onclose = () => openMenu.focus();
links.forEach((link, i) => link.onclick = () => {
  visit(i);
  menu.close();
});
visit(0);`);

nav('tree', '중첩 폴더 트리 탐색', '트리 디렉터리 details 폴더 전체펼침',
  'details와 summary를 중첩하면 스크립트 없이도 폴더를 펼칠 수 있습니다. 전체 펼치기와 닫기는 모든 노드의 open 상태를 한 번에 바꿉니다.',
  '#20232a #e6edf6 #93c4ff', '프로젝트 파일',
  `<div class="row"><button id="expand">모두 펼치기</button><button id="collapse">모두 닫기</button></div>
<nav aria-label="소스 파일">
  <details open>
    <summary>스타일</summary>
    <details><summary>테마</summary><button>dark.css</button><button>light.css</button></details>
    <button>base.css</button>
  </details>
  <details><summary>스크립트</summary><button>menu.js</button><button>search.js</button></details>
  <button>index.html</button>
</nav>
<output>파일을 선택하세요.</output>`,
  `.row { justify-content: start; font-size: 14px; margin-bottom: 12px; }
summary { cursor: pointer; padding: 7px 0; color: var(--accent); font-weight: 650; }
details > :not(summary) { margin-left: 24px; }
nav button { display: block; padding: 5px 8px; min-height: 34px; border: 0; font: 16px monospace; }
nav button:hover, nav button[aria-current] { background: #3c516d; }
output { font: 14px monospace; border-top: 1px solid var(--line); padding-top: 12px; }`,
  `function expand(open) {
  for (const branch of $$('details')) branch.open = open;
}
$('#expand').onclick = () => expand(true);
$('#collapse').onclick = () => expand(false);
for (const file of $$('nav button')) {
  file.onclick = () => {
    $$('nav button').forEach(b => b.removeAttribute('aria-current'));
    file.setAttribute('aria-current', 'page');
    const path = [file.textContent];
    let branch = file.closest('details');
    while (branch) {
      path.unshift(branch.querySelector('summary').textContent);
      branch = branch.parentElement.closest('details');
    }
    $('output').textContent = '/ ' + path.join(' / ');
  };
}`);

nav('bottom', '모바일 하단 내비게이션', '하단바 앱 네비게이션 safe-area 고정메뉴',
  '본문에만 스크롤을 적용해 하단 메뉴가 콘텐츠를 가리지 않게 합니다. 기기의 안전 영역을 env()로 여백에 추가합니다.',
  '#e5edf5 #102748 #1351b4', '산책 지도',
  `<section aria-live="polite" tabindex="0">
  <h3></h3><ul></ul>
</section>
<nav aria-label="산책 지도 메뉴">
  <button><span aria-hidden="true">⌂</span>홈</button>
  <button><span aria-hidden="true">◎</span>가까운 길</button>
  <button><span aria-hidden="true">♡</span>관심</button>
  <button><span aria-hidden="true">↗</span>내 기록</button>
</nav>`,
  `main { padding: 0; width: min(100%,400px); background: white; border-radius: 18px; overflow: hidden; display: grid; grid-template-rows: auto minmax(0,1fr) auto; height: min(88dvh,540px); min-height: 300px; }
h2 { margin: 0; padding: 16px 20px; font-size: 19px; }
section { padding: 18px 20px; overflow: auto; background: #eff8e3; }
section:focus-visible { outline-offset: -3px; }
h3 { font-size: 24px; margin: 0; }
ul { padding: 0; list-style: none; margin: 8px 0; }
li { padding: 11px 0; border-bottom: 1px solid var(--line); }
nav { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); padding-bottom: env(safe-area-inset-bottom,0px); }
nav button { border: 0; padding: 7px 2px; font-weight: 650; font-size: 13px; }
span { display: block; font: 700 22px/1.2 Arial; }
[aria-current] { color: var(--accent); box-shadow: inset 0 3px; }
nav button:focus-visible { outline-offset: -3px; }`,
  `const menus = $$('button');
const content = [
  ['오늘의 산책', '한강 물길 · 4.2km', '숲속 오솔길 · 2.1km', '마을 한 바퀴 · 1.6km'],
  ['가까운 길', '느티나무 길 · 도보 3분', '공원 산책로 · 도보 7분'],
  ['저장한 길', '숲속 오솔길 · 2.1km'],
  ['이번 달 기록', '총 거리 · 24.2km', '산책 횟수 · 8회', '누적 시간 · 6시간 10분']
];
function go(i) {
  menus.forEach(b => b.removeAttribute('aria-current'));
  menus[i].setAttribute('aria-current', 'page');
  const [title, ...items] = content[i];
  $('h3').textContent = title;
  $('ul').replaceChildren();
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    $('ul').append(li);
  }
  $('section').scrollTop = 0;
}
menus.forEach((button, i) => button.onclick = () => go(i));
go(0);`);

nav('spy', '스크롤에 맞춰 바뀌는 목차', '스크롤스파이 scrollspy 목차 앵커 섹션',
  'IntersectionObserver의 기준을 개별 스크롤 영역으로 잡습니다. 상단 20% 구간과 만나는 가장 아래쪽 섹션을 현재 위치로 표시합니다.',
  '#f3eadc #39291c #9b2f18', '서촌 산책 안내서',
  `<nav aria-label="페이지 목차">
  <button>출발</button><button>낮</button><button>오후</button>
</nav>
<article aria-label="산책 순서" tabindex="0">
  <section><h3>01  시장 입구</h3><p>아침 햇살이 들기 전, 시장에서 가벼운 아침 식사를 합니다.</p></section>
  <section><h3>02  골목길</h3><p>한옥 사이 좁은 골목을 따라 작은 전시 공간을 만납니다.</p></section>
  <section><h3>03  언덕 위</h3><p>계단을 천천히 올라 오래된 지붕과 산등성이를 바라봅니다.</p></section>
</article>`,
  `nav { display: flex; gap: 16px; border-bottom: 1px solid var(--line); margin-bottom: 12px; }
nav button { border: 0; border-radius: 0; padding: 8px 4px; font-weight: 700; }
button[aria-current] { box-shadow: inset 0 -3px; color: var(--accent); }
article { height: 195px; overflow-y: auto; overscroll-behavior: contain; }
section { min-height: 100%; padding: 22px; background: #ecd2ac; }
section:nth-child(2) { background: #e3b6a6; }
section:nth-child(3) { background: #d2dec7; }
h3 { font: bold 24px "Batang",serif; margin: 0; }
p { line-height: 1.7; word-break: keep-all; }
@media(prefers-reduced-motion: no-preference) { article { scroll-behavior: smooth; } }`,
  `const area = $('article');
const sections = $$('section');
const buttons = $$('button');
const observer = new IntersectionObserver(() => {
  const line = area.getBoundingClientRect().top + area.clientHeight * 0.2;
  const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= line + 1);
  buttons.forEach((button, i) => {
    if (i === current) button.setAttribute('aria-current', 'location');
    else button.removeAttribute('aria-current');
  });
}, { root: area, rootMargin: '0px 0px -156px 0px' });
sections.forEach((section, i) => {
  observer.observe(section);
  buttons[i].onclick = () => {
    const delta = section.getBoundingClientRect().top - area.getBoundingClientRect().top;
    area.scrollBy({ top: delta });
  };
});`);

nav('quick', '키보드 빠른 메뉴 찾기', '빠른이동 자동완성 방향키 combobox 검색',
  '입력란에 포커스를 둔 채 aria-activedescendant로 활성 항목을 알립니다. 방향키로 이동하고 Enter로 선택하거나 Escape로 제안을 닫습니다.',
  '#272d75 #1a2153 #364bb8 #f9faff 14', '어디로 갈까요?',
  `<input role="combobox" aria-label="설정 찾기" aria-expanded="false"
  aria-controls="suggestions" aria-autocomplete="list" autocomplete="off"
  placeholder="설정 이름을 입력하세요">
<ul id="suggestions" role="listbox" aria-label="설정 목록" hidden></ul>
<output>방향키로 선택하고 Enter로 이동하세요.</output>`,
  `input { width: 100%; }
ul { padding: 0; margin: 8px 0; list-style: none; }
li { padding: 9px 12px; font-weight: 650; border-radius: 6px; cursor: pointer; }
li[aria-selected=true] { background: var(--accent); color: white; }
li:hover { text-decoration: underline; }
output { color: #545e82; font-size: 14px; }`,
  `const input = $('input'), list = $('ul'), message = $('output');
const pages = {
  '화면 설정': '밝은 테마 · 기본 글자 크기',
  '알림 설정': '댓글 알림 켜짐 · 광고 알림 꺼짐',
  '저장 공간': '12GB 중 3.2GB 사용 중',
  '언어 설정': '한국어 · 서울 시간'
};
let index = 0;
function closeList() {
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
}
function move(i) {
  const items = $$('li');
  if (!items.length) return;
  index = (i + items.length) % items.length;
  items.forEach((item, n) => item.setAttribute('aria-selected', n === index));
  input.setAttribute('aria-activedescendant', items[index].id);
}
function openList() {
  list.replaceChildren();
  const names = Object.keys(pages).filter(name => name.includes(input.value.trim()));
  if (!names.length) {
    message.textContent = '일치하는 설정이 없습니다.';
    closeList();
    return;
  }
  names.forEach((name, i) => {
    const li = document.createElement('li');
    li.id = 'option-' + i;
    li.setAttribute('role','option');
    li.textContent = name;
    li.onmousedown = event => event.preventDefault();
    li.onclick = () => {
      input.value = name;
      input.focus();
      message.textContent = name + ' · ' + pages[name];
      closeList();
    };
    list.append(li);
  });
  message.textContent = '방향키로 선택하고 Enter로 이동하세요.';
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  move(0);
}
input.oninput = input.onfocus = openList;
input.onclick = () => { if (list.hidden) openList(); };
input.onblur = closeList;
input.onkeydown = event => {
  if (event.isComposing) return;
  if (event.key === 'Escape') closeList();
  if (event.key === 'Enter' && !list.hidden) list.children[index].click();
  if (['ArrowUp','ArrowDown'].includes(event.key)) {
    event.preventDefault();
    if (list.hidden) openList();
    else move(index + (event.key === 'ArrowDown' ? 1 : -1));
  }
};
openList();`);

nav('reader', '이전 글과 다음 글 미리보기', '이전글 다음글 연속읽기 글목록 단축키',
  '이동 버튼에 인접한 글 제목을 표시합니다. 첫 글과 마지막 글에서는 없는 방향을 비활성화하고, 본문에 초점을 두면 좌우 방향키로 이동할 수 있습니다.',
  '#f7bdd6 #391124 #851145', '산문집',
  `<article aria-live="polite" tabindex="0" aria-label="글 읽기, 좌우 방향키로 이동">
  <small></small><h3></h3><p></p>
</article>
<nav aria-label="글 이동">
  <button id="prev">← 이전 글 <b></b></button>
  <button id="next">다음 글 → <b></b></button>
</nav>`,
  `h2 { font-size: 16px; letter-spacing: .2em; }
article { padding: 14px 0; border-block: 1px solid; }
h3 { margin: 6px 0; font: bold clamp(26px,6vw,36px) "Batang",serif; letter-spacing: -.04em; }
small { font: 15px monospace; }
p { word-break: keep-all; line-height: 1.7; }
nav { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; margin-top: 14px; }
nav button { text-align: left; font-size: 13px; }
#next { text-align: right; }
b { display: block; font-size: 16px; margin-top: 4px; }`,
  `const posts = [
  ['틈', '유리창의 작은 틈으로 봄이 먼저 들어왔다.'],
  ['정류장', '출근길 버스가 지나가고 나서야 느티나무의 첫 잎을 보았다.'],
  ['우편함', '손글씨를 알아보는 순간 편지는 이미 읽힌 셈이다.'],
  ['늦은 밤', '골목 끝 세탁소의 불이 꺼지면 비로소 하루가 끝났다.']
];
const prev = $('#prev'), next = $('#next');
let index = 1;
function read(i) {
  if (!posts[i]) return;
  index = i;
  $('small').textContent = (index + 1) + ' / ' + posts.length;
  $('h3').textContent = posts[i][0];
  $('p').textContent = posts[i][1];
  $('#prev b').textContent = posts[i - 1]?.[0] || '첫 글입니다';
  $('#next b').textContent = posts[i + 1]?.[0] || '마지막 글입니다';
  const active = document.activeElement;
  prev.disabled = i === 0;
  next.disabled = i === posts.length - 1;
  if (active.disabled) $('article').focus();
}
prev.onclick = () => read(index - 1);
next.onclick = () => read(index + 1);
$('article').onkeydown = event => {
  if (event.key === 'ArrowLeft') read(index - 1);
  if (event.key === 'ArrowRight') read(index + 1);
};
read(index);`);
