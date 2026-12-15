// Searchable symptoms and snippets. Project-specific selectors, file paths and endpoints are examples.
export const moreGuide = [
  {
    id: "tip2-border-box",
    title: "너비를 100%로 맞춘 입력창이 패딩만큼 튀어나와요",
    category: "레이아웃",
    tags: ["box-sizing","border-box","content-box","width 100%","padding","가로 넘침"],
    cause: "개발자 도구의 박스 모델에서 콘텐츠 너비에 좌우 패딩과 테두리가 더해졌는지 봐요.",
    fix: "지정한 너비 안에 패딩과 테두리를 포함해요. 바깥쪽 margin은 여전히 별도로 계산돼요.",
    lang: "CSS",
    code: `.field {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #858585;
}`
  },
  {
    id: "tip2-height-percent",
    title: "높이를 100%로 지정해도 상자를 채우지 않아요",
    category: "레이아웃",
    tags: ["height 100%","부모 높이","세로 채우기","퍼센트 높이","auto"],
    cause: "일반 문서 흐름에서 부모의 높이가 내용에 따라 정해지면 자식이 비율을 계산할 기준이 없어요.",
    fix: "높이가 고정된 영역이라면 부모 높이를 먼저 정해요. 이 예제에서는 긴 내용도 볼 수 있도록 내부에 스크롤을 허용해요.",
    lang: "CSS",
    code: `.preview {
  height: 24rem;
}

.preview > .content {
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
}`
  },
  {
    id: "tip2-inner-scroll",
    title: "채팅 목록만 스크롤하고 싶은데 페이지 전체가 늘어나요",
    category: "레이아웃",
    tags: ["flex column","min-height 0","내부 스크롤","채팅창","overflow auto"],
    cause: "세로 flex의 중간 자식이 내용 높이 아래로 줄지 못하면 그 안의 목록에도 높이 제한이 생기지 않아요.",
    fix: "헤더와 입력창 사이의 본문이 남은 공간만 차지하도록 최소 높이를 풀고 그 안에서 목록을 스크롤해요.",
    lang: "CSS",
    code: `.chat {
  display: flex;
  flex-direction: column;
  height: 32rem;
}

.chat > .body {
  flex: 1;
  min-height: 0;
}

.body > .messages {
  height: 100%;
  overflow-y: auto;
}`
  },
  {
    id: "tip2-short-page",
    title: "내용이 짧은 페이지에서 푸터가 중간에 떠 있어요",
    category: "레이아웃",
    tags: ["하단 고정","footer","sticky footer","빈 화면","푸터 내리기"],
    cause: "본문 높이가 화면보다 작으면 문서 흐름을 따르는 푸터가 바로 뒤에 붙어요.",
    fix: "페이지에 화면 높이만큼 최소 공간을 주고 푸터의 위 여백으로 빈 공간을 채워요. 본문이 길어지면 푸터도 자연스럽게 내려가요.",
    lang: "CSS",
    code: `body {
  margin: 0;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

body > footer {
  margin-top: auto;
}`
  },
  {
    id: "tip2-badge-origin",
    title: "카드 구석에 둔 배지가 화면 모서리로 이동해요",
    category: "레이아웃",
    tags: ["absolute","relative","절대 위치","배지","포지셔닝"],
    cause: "절대 위치 요소는 위치 계산의 기준을 만드는 조상을 찾아요. 카드에 위치 지정이 없다면 더 바깥 요소를 기준으로 삼을 수 있어요.",
    fix: "카드를 위치 기준으로 지정하고 배지를 위쪽과 글이 끝나는 쪽에 배치해요.",
    lang: "CSS",
    code: `.card {
  position: relative;
}

.card > .badge {
  position: absolute;
  inset-block-start: 12px;
  inset-inline-end: 12px;
}`
  },
  {
    id: "tip2-fixed-ancestor",
    title: "화면에 고정한 상담 버튼이 배너와 함께 움직여요",
    category: "레이아웃",
    tags: ["position fixed","transform","고정 버튼","플로팅","컨테이닝 블록"],
    cause: "조상에 transform이 적용되면 고정 요소의 위치 기준이 그 조상으로 바뀔 수 있어요. 개발자 도구에서 조상의 변형을 잠시 꺼 보세요.",
    fix: "배너 애니메이션은 안쪽 요소에 적용하고 상담 링크를 변형이 없는 바깥 영역에 배치해요.",
    lang: "HTML",
    code: `<section class="banner">
  <div style="transform:translateX(8px)">여름 기획전</div>
</section>

<a href="/contact" style="position:fixed; right:16px; bottom:24px">
  상담 신청
</a>`
  },
  {
    id: "tip2-scroll-width",
    title: "스크롤바가 생길 때마다 가운데 콘텐츠가 옆으로 움직여요",
    category: "레이아웃",
    tags: ["scrollbar-gutter","스크롤바","화면 흔들림","레이아웃 이동","모달"],
    cause: "화면 너비를 차지하는 스크롤바가 나타나고 사라지면서 콘텐츠의 중심도 바뀌어요.",
    fix: "실제로 스크롤되는 요소에 스크롤바 자리부터 확보해요. 콘텐츠 위에 겹쳐 뜨는 스크롤바 환경에서는 별도 공간이 생기지 않아요.",
    lang: "CSS",
    code: `html {
  scrollbar-gutter: stable;
}`
  },
  {
    id: "tip2-sidebar-card",
    title: "같은 카드가 본문에선 괜찮은데 사이드바에서 깨져요",
    category: "레이아웃",
    tags: ["컨테이너 쿼리","container-type","반응형 카드","사이드바","@container"],
    cause: "미디어 쿼리는 브라우저 너비가 같으면 두 카드에 같은 스타일을 적용해요. 실제 카드가 들어갈 공간은 다를 수 있어요.",
    fix: "카드를 감싸는 요소에 너비 기준을 두고 충분한 공간이 있을 때만 내부를 두 열로 나눠요.",
    lang: "CSS",
    code: `.card-slot {
  container-type: inline-size;
}

.product {
  display: grid;
  gap: 16px;
}

@container (min-width: 28rem) {
  .product {
    grid-template-columns: 9rem minmax(0, 1fr);
  }
}`
  },
  {
    id: "tip2-full-bleed",
    title: "본문은 가운데 두고 배너만 화면 끝까지 펼치고 싶어요",
    category: "레이아웃",
    tags: ["풀 블리드","full bleed","전체 너비","컨테이너","100vw","그리드"],
    cause: "최대 너비가 설정된 부모 안에서는 너비 100%도 부모 안쪽까지만 넓어져요.",
    fix: "화면 폭을 쓰는 부모를 세 열로 나누고 일반 콘텐츠는 가운데 열에, 배너는 모든 열에 걸쳐 배치해요.",
    lang: "CSS",
    code: `.page {
  display: grid;
  grid-template-columns:
    1fr min(68rem, calc(100% - 32px)) 1fr;
}

.page > * {
  grid-column: 2;
  min-width: 0;
}

.page > .hero {
  grid-column: 1 / -1;
}`
  },
  {
    id: "tip2-float-parent",
    title: "띄워 놓은 이미지가 다음 문단 영역을 침범해요",
    category: "레이아웃",
    tags: ["float","clear","clearfix","높이 사라짐","텍스트 감싸기"],
    cause: "float로 띄운 사진이 본문보다 크면 부모의 일반 흐름 높이를 넘어 다음 영역의 글자까지 밀어낼 수 있어요.",
    fix: "글과 사진을 묶은 블록 안에서만 글자가 사진을 감싸도록 새 블록 서식 맥락을 만들어요.",
    lang: "CSS",
    code: `.bio {
  display: flow-root;
}

.bio > img {
  float: left;
  width: min(36%, 9rem);
  height: auto;
  margin: 0 16px 8px 0;
}`
  },
  {
    id: "tip2-inline-size",
    title: "span에 너비와 높이를 줬는데 적용되지 않아요",
    category: "레이아웃",
    tags: ["inline","inline-flex","버튼 크기","뱃지","span width"],
    cause: "기본 인라인 텍스트 요소는 글자 흐름에 따라 크기가 정해져요. 개발자 도구에서 display 값을 확인해요.",
    fix: "문장 안의 위치를 유지하면서 크기를 정할 수 있게 inline-flex를 써요. 긴 값이 들어와도 늘어날 수 있도록 최소 크기를 지정해요.",
    lang: "CSS",
    code: `.count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 1.75em;
  min-height: 1.75em;
  padding-inline: 0.4em;
  vertical-align: middle;
}`
  },
  {
    id: "tip2-nav-push",
    title: "로고는 왼쪽, 로그인 메뉴만 오른쪽 끝에 두고 싶어요",
    category: "레이아웃",
    tags: ["margin-left auto","flex","정렬","헤더 메뉴","space-between"],
    cause: "모든 항목을 균등하게 벌리면 로고와 주 메뉴 사이 간격까지 커져요.",
    fix: "오른쪽 묶음의 시작 여백만 자동으로 설정해 남는 공간을 한곳에 배분해요. 좁은 화면에서는 줄바꿈을 허용해요.",
    lang: "CSS",
    code: `.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.topbar > .account {
  margin-inline-start: auto;
}`
  },
  {
    id: "tip2-newlines",
    title: "관리자가 입력한 줄바꿈이 본문에서 사라져요",
    category: "텍스트",
    tags: ["개행","엔터","white-space","pre-wrap","줄바꿈 유지"],
    cause: "일반 텍스트는 연속 공백과 개행 문자를 한 칸으로 합쳐 표시해요.",
    fix: "원문은 텍스트 그대로 넣고 개행을 보존하도록 지정해요. 연속 공백까지 유지하려면 pre-wrap으로 바꿔요.",
    lang: "CSS",
    code: `.description {
  white-space: pre-line;
  overflow-wrap: anywhere;
}`
  },
  {
    id: "tip2-responsive-type",
    title: "큰 화면에서는 제목이 너무 크고 작은 화면에서는 너무 작아요",
    category: "텍스트",
    tags: ["clamp","유동 폰트","vw","반응형 글자","폰트 크기"],
    cause: "너비에만 비례하는 vw로 크기를 정하면 화면 양 끝에서 읽기 어려워져요.",
    fix: "clamp로 최소와 최대를 정하고 중간값에 rem과 vw를 함께 써요. 글자 확대와 긴 제목도 확인해요.",
    lang: "CSS",
    code: `.hero-title {
  font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem);
  line-height: 1.2;
  overflow-wrap: anywhere;
}`
  },
  {
    id: "tip2-figma-tracking",
    title: "피그마의 자간을 CSS로 옮기면 느낌이 달라요",
    category: "텍스트",
    tags: ["피그마","figma","letter-spacing","자간 변환","퍼센트","em"],
    cause: "디자인 툴의 퍼센트 자간은 글자 크기에 대한 비율이에요. 숫자만 픽셀로 옮기면 다른 간격이 돼요.",
    fix: "퍼센트 값을 100으로 나눠 em으로 적어요. 예를 들어 24px 글자에 자간이 -2%라면 간격은 -0.48px이에요.",
    lang: "CSS",
    code: `.headline {
  font-size: 24px;
  letter-spacing: -0.02em;
}`
  },
  {
    id: "tip2-hanging-marker",
    title: "두 줄로 넘어간 목록의 둘째 줄이 번호 아래에서 시작해요",
    category: "텍스트",
    tags: ["리스트 들여쓰기","번호 정렬","list-style-position","marker","목록"],
    cause: "번호가 본문 안에 포함되면 다음 줄이 번호가 시작한 위치로 돌아와요.",
    fix: "번호는 항목 바깥에 두고 목록 시작 부분에 번호가 들어갈 여백을 확보해요.",
    lang: "CSS",
    code: `.steps {
  list-style: decimal outside;
  padding-inline-start: 2.5em;
}

.steps li {
  display: list-item;
  padding-inline-start: 0.3em;
}`
  },
  {
    id: "tip2-underline",
    title: "링크 밑줄이 글자에 붙어서 읽기 불편해요",
    category: "텍스트",
    tags: ["밑줄 간격","text-decoration","underline","링크","글자 겹침"],
    cause: "밑줄의 기본 위치와 두께는 글꼴에 따라 달라져요. 작은 글자나 굵은 글꼴에서 특히 가까워 보여요.",
    fix: "글자 크기에 맞춰 밑줄 위치와 두께를 조정해요. 링크가 두 줄로 넘어갈 때 아래 행과 겹치지 않는지도 확인해요.",
    lang: "CSS",
    code: `.article a {
  text-decoration-line: underline;
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.22em;
  line-height: 1.6;
}`
  },
  {
    id: "tip2-bidi",
    title: "영문 옆에 아랍어 이름이 나오면 괄호와 숫자 순서가 섞여요",
    category: "텍스트",
    tags: ["아랍어","다국어","RTL","bdi","양방향 텍스트"],
    cause: "서로 다른 쓰기 방향의 텍스트 사이에 있는 숫자와 기호는 주변 글자의 영향을 받아 예상과 다른 자리에 놓일 수 있어요.",
    fix: "방향을 모르는 사용자 이름만 bdi로 감싸서 주변 문장과 분리해요. 이름 자체는 원래의 읽기 순서를 유지해요.",
    lang: "HTML",
    code: `<p>
  <bdi dir="auto">ليلى</bdi> (주문 42건)
</p>`
  },
  {
    id: "tip2-code-wrap",
    title: "코드 블록이 모바일 본문보다 넓어져요",
    category: "텍스트",
    tags: ["pre","code","들여쓰기","코드 줄바꿈","탭 크기","가로 스크롤"],
    cause: "pre는 원래 공백과 줄 길이를 유지해요. 한 줄이 화면보다 길면 코드 영역 밖으로 넘칠 수 있어요.",
    fix: "들여쓰기는 유지하면서 긴 줄을 접고 탭 간격을 일정하게 맞춰요. 줄을 그대로 읽어야 한다면 white-space를 pre로 두고 코드 영역만 스크롤해요.",
    lang: "CSS",
    code: `.article pre {
  min-width: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  overflow-x: auto;
}

.article pre code {
  white-space: inherit;
}`
  },
  {
    id: "tip2-svg-color",
    title: "아이콘 색상이 버튼 글자색을 따라오지 않아요",
    category: "이미지",
    tags: ["SVG","currentColor","아이콘 색","fill","stroke"],
    cause: "SVG의 도형에 고정된 색이 지정돼 있으면 버튼의 글자색만 바꿔도 도형은 그대로예요.",
    fix: "인라인 SVG의 선이나 채움에 currentColor를 연결해요. 별도 img로 불러온 SVG 안쪽에는 바깥 버튼의 색이 상속되지 않아요.",
    lang: "HTML",
    code: `<button type="button" style="color:#1255b6">
  <svg width="16" height="16" viewBox="0 0 16 16"
       fill="none" stroke="currentColor" stroke-width="2"
       aria-hidden="true">
    <path d="M8 2v12M2 8h12"/>
  </svg>
  항목 추가
</button>`
  },
  {
    id: "tip2-svg-scale",
    title: "SVG 크기를 줄이면 그림의 일부가 잘려요",
    category: "이미지",
    tags: ["viewBox","SVG 잘림","preserveAspectRatio","벡터 크기"],
    cause: "바깥 표시 크기만 줄이고 내부 좌표 범위를 지정하지 않으면 원래 좌표의 그림이 화면 밖으로 나갈 수 있어요.",
    fix: "실제 그림의 좌표 범위를 viewBox에 적고 바깥 크기로 표시 폭을 조절해요. 선의 두께까지 좌표 범위 안에 들어오는지 봐요.",
    lang: "HTML",
    code: `<svg viewBox="0 0 120 60" width="60" height="30"
     role="img" aria-label="절반 채워진 진행 막대">
  <rect width="120" height="60" fill="#eee"/>
  <rect width="60" height="60" fill="#176444"/>
</svg>`
  },
  {
    id: "tip2-video-embed",
    title: "동영상 플레이어가 좁은 화면에서 잘리거나 너무 길어요",
    category: "이미지",
    tags: ["iframe","유튜브","임베드","영상 비율","16대9"],
    cause: "공유 코드에 있는 고정 너비와 높이는 부모의 가로 폭이 변해도 함께 바뀌지 않아요.",
    fix: "실제 영상 비율에 맞게 플레이어의 높이를 자동 계산해요. 예제는 가로 16 대 세로 9 영상이에요.",
    lang: "CSS",
    code: `.video-embed iframe {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 0;
}`
  },
  {
    id: "tip2-background-layer",
    title: "사진 위에 어두운 막을 넣었더니 글자까지 흐려져요",
    category: "이미지",
    tags: ["opacity","배경만 투명","어두운 배경","오버레이","gradient"],
    cause: "부모의 opacity는 자식인 글자와 버튼까지 합쳐서 투명하게 만들어요.",
    fix: "첫 번째 배경 레이어에 반투명 색을 넣고 그 아래에 사진을 배치해요. 가장 밝은 사진에서도 글자가 구별되는지 봐요.",
    lang: "CSS",
    code: `.cover {
  color: white;
  background:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)),
    url("./cover.webp") center / cover no-repeat;
}`
  },
  {
    id: "tip2-tiled-image",
    title: "배경 로고가 여러 번 반복돼요",
    category: "이미지",
    tags: ["background-repeat","배경 반복","no-repeat","로고","contain"],
    cause: "배경은 지정된 영역보다 이미지가 작을 때 가로와 세로로 반복될 수 있어요.",
    fix: "한 번만 그리도록 반복을 끄고 영역 안에 전체 그림이 보이게 해요. 의미가 있는 로고에는 대체 텍스트가 있는 img를 사용하세요.",
    lang: "CSS",
    code: `.watermark {
  background-image: url("./mark.svg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}`
  },
  {
    id: "tip2-file-preview",
    title: "사진을 고른 직후 업로드 전에 미리 보고 싶어요",
    category: "이미지",
    tags: ["파일 미리보기","input file","object URL","프로필","로컬 이미지"],
    cause: "파일 입력창의 value는 브라우저가 표시하는 경로라서 이미지 주소로 사용할 수 없어요.",
    fix: "선택된 파일에서 임시 주소를 만들고 이미지 요소에 연결해요. 새 사진으로 바꾸거나 폼을 초기화할 때 이전 주소를 해제해요.",
    lang: "JS",
    code: `const input = document.querySelector('#photo');
const preview = document.querySelector('#preview');
let url;

function clearPhoto() {
  preview.hidden = true;
  preview.removeAttribute('src');
  if (url) URL.revokeObjectURL(url);
  url = undefined;
}

input.addEventListener('change', () => {
  clearPhoto();
  const file = input.files[0];
  if (!file?.type.startsWith('image/')) return;
  url = URL.createObjectURL(file);
  preview.src = url;
  preview.hidden = false;
});
input.form?.addEventListener('reset', clearPhoto);`
  },
  {
    id: "tip2-canvas-blur",
    title: "캔버스에 그린 선과 글자가 흐릿하게 보여요",
    category: "이미지",
    tags: ["canvas","DPR","devicePixelRatio","캔버스","해상도"],
    cause: "CSS로 캔버스 폭만 키우면 픽셀 버퍼까지 늘어나지 않아 낮은 해상도의 그림이 확대돼요.",
    fix: "표시 크기에 기기의 픽셀 비율을 곱해서 버퍼 크기를 정해요. 크기 설정은 그림을 지우므로 변환을 적용한 뒤 다시 그려요.",
    lang: "JS",
    code: `const canvas = document.querySelector('canvas');
const ratio = window.devicePixelRatio || 1;
canvas.style.width = '240px';
canvas.style.height = '100px';
canvas.width = Math.round(240 * ratio);
canvas.height = Math.round(100 * ratio);

const ctx = canvas.getContext('2d');
ctx.scale(canvas.width / 240, canvas.height / 100);
ctx.font = '20px sans-serif';
ctx.fillText('월별 방문 기록', 16, 40);`
  },
  {
    id: "tip2-radio-group",
    title: "한 가지만 선택해야 하는데 라디오가 둘 다 선택돼요",
    category: "입력·폼",
    tags: ["radio","name","라디오 버튼","중복 선택","fieldset"],
    cause: "같은 폼 안에서 라디오 입력의 name이 다르면 브라우저는 별도의 선택 그룹으로 처리해요.",
    fix: "묶음 안의 name은 통일하고 전송할 value를 다르게 지정해요. 질문은 legend에 넣어 선택지와 연결해요.",
    lang: "HTML",
    code: `<fieldset>
  <legend>수령 방법</legend>
  <label>
    <input type="radio" name="delivery" value="post" checked>
    택배
  </label>
  <label>
    <input type="radio" name="delivery" value="pickup">
    매장 방문
  </label>
</fieldset>`
  },
  {
    id: "tip2-postal-code",
    title: "우편번호 맨 앞의 0이 사라져요",
    category: "입력·폼",
    tags: ["앞자리 0","number","inputmode","우편번호","숫자 키패드"],
    cause: "우편번호를 숫자로 변환하거나 수량 필드처럼 처리하면 선행 0이 보존되지 않을 수 있어요.",
    fix: "계산하지 않는 코드는 문자열로 유지하고 숫자 키패드를 요청해요. 아래 예제는 국내 우편번호 5자리 입력에 맞췄어요.",
    lang: "HTML",
    code: `<label for="postal">우편번호 5자리</label>
<input id="postal" name="postal" type="text"
       autocomplete="postal-code" inputmode="numeric"
       pattern="[0-9]{5}" maxlength="5" required>`
  },
  {
    id: "tip2-disabled-submit",
    title: "화면에 보이는 회원번호가 폼 전송값에서 빠져요",
    category: "입력·폼",
    tags: ["disabled","readonly","폼 데이터 누락","name","FormData"],
    cause: "disabled 상태의 입력이나 name이 없는 입력은 폼 데이터에 포함되지 않아요. 개발자 도구에서 실제로 전송한 항목을 확인해요.",
    fix: "수정만 막을 텍스트 입력에는 name과 readonly를 지정해요. 서버에서는 회원번호를 로그인 정보와 별도로 대조해야 해요.",
    lang: "HTML",
    code: `<label for="member">회원번호</label>
<input id="member" name="member" type="text"
       value="K-2408" readonly>`
  },
  {
    id: "tip2-decimal-step",
    title: "숫자 입력에 소수점을 넣으면 유효하지 않다고 나와요",
    category: "입력·폼",
    tags: ["소수점","stepMismatch","input number","step","min"],
    cause: "number 입력은 기본 간격이 1이에요. 최소값부터 지정한 간격에 맞지 않는 수는 브라우저의 검증을 통과하지 못할 수 있어요.",
    fix: "허용할 최소값과 입력 간격을 함께 지정해요. 간격 제한 없이 소수를 받으려면 step 값으로 any를 사용해요.",
    lang: "HTML",
    code: `<label for="weight">무게 (kg 단위, 0.1씩 입력)</label>
<input id="weight" name="weight" type="number"
       min="0" step="0.1" inputmode="decimal">`
  },
  {
    id: "tip2-checkbox-array",
    title: "여러 개 선택한 체크박스에서 첫 값만 읽혀요",
    category: "입력·폼",
    tags: ["체크박스 배열","FormData","getAll","다중 선택","checkbox"],
    cause: "같은 name으로 값이 반복되면 FormData의 get은 첫 값만 가져와요. 단일 객체로 바꾸는 과정에서도 중복 키가 사라질 수 있어요.",
    fix: "체크박스의 name을 맞춘 다음 getAll로 배열을 읽어요. 한 개도 선택하지 않으면 빈 배열을 받아요.",
    lang: "JS",
    code: `const form = document.querySelector('#preferences');
form.addEventListener('change', () => {
  const fields = new FormData(form);
  const topics = fields.getAll('topic');
  document.querySelector('#summary').textContent =
    topics.join(' · ') || '선택한 주제 없음';
});`
  },
  {
    id: "tip2-outside-submit",
    title: "고정 하단 바의 저장 버튼이 폼을 제출하지 않아요",
    category: "입력·폼",
    tags: ["외부 버튼","form 속성","submit","풋터","저장 버튼"],
    cause: "폼 밖의 버튼은 별도의 연결이 없으면 어떤 폼을 제출할지 알 수 없어요.",
    fix: "폼에 문서에서 유일한 id를 주고 버튼의 form 속성에 같은 값을 적어요. 브라우저의 입력 검증도 그대로 사용할 수 있어요.",
    lang: "HTML",
    code: `<form id="profile" method="post" action="/profile">
  <label>닉네임 <input name="nickname" required></label>
</form>

<footer>
  <button type="submit" form="profile">저장</button>
</footer>`
  },
  {
    id: "tip2-submit-check",
    title: "자바스크립트로 제출하면 필수 입력 검사가 건너뛰어져요",
    category: "입력·폼",
    tags: ["requestSubmit","form.submit","required","submit 이벤트","유효성 검사"],
    cause: "폼의 submit 메서드는 제약 조건 검증과 submit 이벤트를 거치지 않아요.",
    fix: "프로그램에서 일반 제출 흐름을 시작하려면 requestSubmit을 호출해요. 아래는 메모 편집기에 저장 단축키를 연결하는 예제예요.",
    lang: "JS",
    code: `const note = document.querySelector('#note');
note.addEventListener('keydown', event => {
  if (event.isComposing) return;
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    if (!event.repeat) note.form?.requestSubmit();
  }
});`
  },
  {
    id: "tip2-file-upload",
    title: "첨부 파일 이름만 전송되고 실제 파일은 빠져요",
    category: "입력·폼",
    tags: ["파일 업로드","multipart","enctype","POST","file"],
    cause: "기본 폼 인코딩은 첨부 파일 본문을 보내는 방식에 맞지 않아요. 네트워크 탭에서 요청의 Content-Type과 파일 필드를 확인해요.",
    fix: "브라우저로 파일을 직접 제출할 때는 POST와 multipart 인코딩을 사용하고 파일 입력에도 이름을 지정해요. 제출 경로는 서버에 맞춰 바꿔요.",
    lang: "HTML",
    code: `<form action="/attachments" method="post"
      enctype="multipart/form-data">
  <label>
    사진 첨부
    <input type="file" name="photo" accept="image/*" required>
  </label>
  <button type="submit">업로드</button>
</form>`
  },
  {
    id: "tip2-date-local",
    title: "오늘 날짜를 채웠는데 아침에는 어제로 표시돼요",
    category: "입력·폼",
    tags: ["input date","toISOString","UTC","한국 시간","날짜 하루 차이"],
    cause: "toISOString은 UTC로 날짜를 변환해요. 사용자의 달력 날짜와 UTC 날짜가 자정 부근에 다를 수 있어요.",
    fix: "기기의 현지 날짜를 쓰는 입력이라면 연도와 월, 일을 현지 시간 기준으로 읽어요. 월은 0부터 시작하고 입력값은 두 자리 월과 일이 필요해요.",
    lang: "JS",
    code: `const today = new Date();
const pad = value => String(value).padStart(2, '0');
document.querySelector('#start-date').value = [
  today.getFullYear(),
  pad(today.getMonth() + 1),
  pad(today.getDate())
].join('-');`
  },
  {
    id: "tip2-validation-reset",
    title: "오류를 고쳤는데도 같은 유효성 메시지가 계속 나와요",
    category: "입력·폼",
    tags: ["setCustomValidity","오류 초기화","비밀번호 확인","입력 검증","customError"],
    cause: "setCustomValidity로 등록한 오류는 입력값이 바뀌어도 직접 지우기 전까지 남아요.",
    fix: "두 입력값 중 어느 쪽이 달라져도 비교하고 일치할 때는 빈 문자열로 오류를 지워요. 빈 칸은 각 입력의 required로 검사해요.",
    lang: "JS",
    code: `const first = document.querySelector('#password');
const again = document.querySelector('#confirm-password');

function checkMatch() {
  const mismatch = again.value && first.value !== again.value;
  again.setCustomValidity(mismatch ? '비밀번호가 달라요.' : '');
}

first.addEventListener('input', checkMatch);
again.addEventListener('input', checkMatch);
first.form?.addEventListener('reset', () => {
  again.setCustomValidity('');
});
checkMatch();`
  },
  {
    id: "tip2-scroll-chain",
    title: "바텀시트 안의 목록을 끝까지 밀면 배경이 따라 움직여요",
    category: "모바일",
    tags: ["overscroll-behavior","스크롤 체이닝","내부 스크롤","터치","바텀시트"],
    cause: "스크롤 영역의 경계에 도달한 다음 같은 방향으로 계속 움직이면 바깥 스크롤 영역으로 움직임이 전달될 수 있어요.",
    fix: "실제로 스크롤되는 내부 목록에서 스크롤 전달을 제한해요. 모달 전체의 배경 잠금은 별도로 처리하세요.",
    lang: "CSS",
    code: `.sheet-content {
  max-height: 60vh;
  max-height: 60dvh;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}`
  },
  {
    id: "tip2-pan-lock",
    title: "가로 드래그 슬라이더 위에서 세로 스크롤이 막혀요",
    category: "모바일",
    tags: ["touch-action","스와이프","pan-y","슬라이더","pointermove"],
    cause: "터치 이동을 모두 취소하거나 touch-action을 none으로 두면 페이지 스크롤과 확대까지 막혀요.",
    fix: "스크립트가 가로 드래그를 처리하는 영역에서는 세로 이동과 두 손가락 확대를 허용해요. touchmove를 무조건 취소하던 코드도 제거하세요.",
    lang: "CSS",
    code: `.drag-carousel {
  touch-action: pan-y pinch-zoom;
}`
  },
  {
    id: "tip2-touch-area",
    title: "아이콘은 잘 보이는데 손가락으로 누르기 어려워요",
    category: "모바일",
    tags: ["터치 영역","작은 버튼","터치 타깃","오클릭","탭"],
    cause: "아이콘 크기와 실제 클릭 영역이 같으면 인접한 버튼을 잘못 누르기 쉬워요. 개발자 도구에서 버튼의 박스 크기를 확인해요.",
    fix: "아이콘은 그대로 두고 부모 버튼의 최소 크기와 이웃 버튼 사이 간격을 늘려요.",
    lang: "CSS",
    code: `.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.toolbar button {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
}

.toolbar svg {
  width: 20px;
  height: 20px;
}`
  },
  {
    id: "tip2-sheet-height",
    title: "휴대폰을 가로로 돌리면 팝업의 확인 버튼이 잘려요",
    category: "모바일",
    tags: ["가로 모드","landscape","짧은 화면","팝업 잘림","높이 제한"],
    cause: "팝업에 고정 높이를 주거나 내용을 넘칠 때 숨기면 세로 공간이 부족한 화면에서 끝부분을 읽을 수 없어요.",
    fix: "팝업 높이의 상한을 보이는 화면보다 조금 작게 두고 내부에 스크롤을 허용해요. 가로 모드와 글자 확대를 함께 확인해요.",
    lang: "CSS",
    code: `dialog.notice {
  box-sizing: border-box;
  width: min(30rem, calc(100% - 32px));
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
}`
  },
  {
    id: "tip2-auto-next",
    title: "휴대폰 키보드에 검색 대신 일반 엔터 키가 떠요",
    category: "모바일",
    tags: ["enterkeyhint","검색 키보드","모바일 키패드","검색 버튼","input search"],
    cause: "터치 키보드는 입력 타입과 주변 폼을 보고 실행 키의 표시를 정해요. 일반 텍스트 입력만으로는 검색 의도가 드러나지 않을 수 있어요.",
    fix: "검색 입력 타입과 실행 키 힌트를 함께 제공해요. 기기별 키 모양은 다를 수 있으므로 화면에도 제출 버튼을 유지하세요.",
    lang: "HTML",
    code: `<form action="/search" role="search">
  <label for="keyword">상품 검색</label>
  <input id="keyword" type="search" name="q"
         enterkeyhint="search">
  <button type="submit">검색</button>
</form>`
  },
  {
    id: "tip2-horizontal-tabs",
    title: "옆으로 넘기는 메뉴에서 버튼이 전부 찌그러져요",
    category: "모바일",
    tags: ["탭 스크롤","가로 메뉴","flex-shrink","내비게이션","줄바꿈 방지"],
    cause: "가로 flex 메뉴의 항목이 내용보다 작게 수축하면서 글자가 여러 줄로 접혀요.",
    fix: "메뉴 안쪽 링크는 원래 폭을 유지하고 목록만 가로로 이동하도록 해요. 초점 테두리를 그릴 여유도 남겨요.",
    lang: "CSS",
    code: `.category-menu {
  display: flex;
  gap: 12px;
  padding: 6px;
  overflow-x: auto;
}

.category-menu > a {
  flex: none;
  white-space: nowrap;
  padding: 12px;
}`
  },
  {
    id: "tip2-snap-cards",
    title: "카드 목록을 손으로 넘기면 중간에서 어정쩡하게 멈춰요",
    category: "모바일",
    tags: ["scroll-snap","캐러셀","가로 스크롤","카드 정렬","스냅"],
    cause: "가로 스크롤만 설정하면 사용자가 멈춘 위치에서 카드가 일부 잘려 보일 수 있어요.",
    fix: "카드 시작점을 스냅 위치로 등록하고 왼쪽 여백도 반영해요. proximity는 시작점 근처에서만 정렬을 유도해요.",
    lang: "CSS",
    code: `.shelf {
  display: flex;
  gap: 12px;
  padding-inline: 16px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 16px;
}

.shelf > article {
  flex: 0 0 min(82%, 20rem);
  scroll-snap-align: start;
}`
  },
  {
    id: "tip2-native-control",
    title: "클릭되는 div가 키보드로는 작동하지 않아요",
    category: "접근성",
    tags: ["키보드 접근","엔터","스페이스","role button","시맨틱"],
    cause: "일반 div의 클릭 이벤트만으로는 탭 이동과 키보드 실행 동작이 생기지 않아요.",
    fix: "페이지 안의 동작은 기본 버튼에 연결하고 주소 이동은 실제 링크로 제공해요. 버튼에는 기존 클릭 핸들러를 연결하세요.",
    lang: "HTML",
    code: `<button type="button" id="open-filters">필터 열기</button>
<a href="/products">상품 목록 보기</a>`
  },
  {
    id: "tip2-live-result",
    title: "검색 결과 개수가 바뀌어도 스크린 리더가 조용해요",
    category: "접근성",
    tags: ["aria-live","status","실시간 알림","스크린 리더","비동기 검색"],
    cause: "보조 기술은 현재 초점 밖의 일반 텍스트 변경을 항상 안내하지는 않아요.",
    fix: "처음부터 상태 영역을 만들고 검색이 끝날 때 그 안의 텍스트만 갱신해요. 입력할 때마다 목록 전체를 읽게 하지 않도록 주의해요.",
    lang: "HTML",
    code: `<p id="search-status" role="status" aria-atomic="true"></p>

<script>
  function announceResult(count) {
    document.querySelector('#search-status').textContent =
      '검색 결과 ' + count + '건';
  }
  // 검색이 끝났을 때 announceResult(결과개수)를 호출해요.
</script>`
  },
  {
    id: "tip2-hidden-menu",
    title: "닫아 둔 메뉴 안으로 Tab 키가 들어가요",
    category: "접근성",
    tags: ["숨겨진 메뉴","tabindex","aria-expanded","hidden","키보드"],
    cause: "투명도나 위치만 바꾸면 화면에서 사라진 링크도 키보드 이동 순서에 남아요.",
    fix: "간단한 펼침 메뉴에는 기본 details와 summary를 사용해요. 닫혔을 때 내부 링크를 건너뛰는지 키보드로 확인해요.",
    lang: "HTML",
    code: `<details>
  <summary>고객 지원</summary>
  <nav aria-label="고객 지원">
    <a href="/faq">자주 묻는 질문</a>
    <a href="/contact">고객 문의</a>
  </nav>
</details>`
  },
  {
    id: "tip2-table-heading",
    title: "표를 읽을 때 숫자가 어떤 행과 열의 값인지 모르겠어요",
    category: "접근성",
    tags: ["table","scope","th","caption","표 접근성"],
    cause: "모든 칸을 td로 표시하면 제목과 데이터 사이의 관계를 보조 기술이 알아내기 어려워요.",
    fix: "표의 주제를 caption으로 설명하고 단순한 표의 열과 행 제목은 th의 scope로 구분해요.",
    lang: "HTML",
    code: `<table>
  <caption>분기별 출고량 (건)</caption>
  <thead>
    <tr>
      <th scope="col">지역</th>
      <th scope="col">1분기</th>
      <th scope="col">2분기</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">대구</th>
      <td>128</td>
      <td>156</td>
    </tr>
  </tbody>
</table>`
  },
  {
    id: "tip2-active-menu",
    title: "현재 페이지를 메뉴 색상으로만 표시하고 있어요",
    category: "접근성",
    tags: ["aria-current","현재 위치","내비게이션","활성 메뉴","색각"],
    cause: "색만 바꾸면 색을 구별하기 어려운 사람이나 음성으로 탐색하는 사용자에게 현재 위치가 전달되지 않아요.",
    fix: "현재 페이지 링크 한 곳에만 aria-current를 지정하고 밑줄처럼 색상 이외의 표시도 더해요.",
    lang: "HTML",
    code: `<style>
  nav a[aria-current="page"] {
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }
</style>
<nav aria-label="주 메뉴">
  <a href="/news" aria-current="page">새 소식</a>
  <a href="/about">소개</a>
</nav>`
  },
  {
    id: "tip2-duplicate-alt",
    title: "링크의 상품명이 두 번씩 읽혀요",
    category: "접근성",
    tags: ["대체 텍스트","alt","중복 낭독","상품 카드","장식 이미지"],
    cause: "같은 링크 안에서 사진의 대체 텍스트와 눈에 보이는 이름이 같으면 한 이름을 두 번 읽을 수 있어요.",
    fix: "옆 글자에 사진 정보가 모두 있을 때는 이미지의 alt 값을 비워요. 사진에만 있는 중요 정보는 텍스트나 대체 설명으로 남겨요.",
    lang: "HTML",
    code: `<a href="/products/teapot">
  <img src="./teapot.webp" alt="" width="160" height="160">
  <span>청색 도자기 주전자 600ml</span>
</a>`
  },
  {
    id: "tip2-sr-only",
    title: "검색칸의 라벨을 숨겼더니 접근 가능한 이름도 사라져요",
    category: "접근성",
    tags: ["visually hidden","sr-only","라벨","숨김 텍스트","display none"],
    cause: "연결된 라벨이나 별도의 이름이 없는 입력칸에서는 용도를 파악하기 어려워요. placeholder는 입력 중에 사라져요.",
    fix: "맥락상 시각적 라벨을 생략할 수 있을 때만 라벨을 화면에서 가리고 입력과 연결은 유지해요. 이 클래스는 조작 버튼에 사용하지 않아요.",
    lang: "HTML",
    code: `<style>
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
</style>

<label class="sr-only" for="catalog-search">자료 검색</label>
<input type="search" id="catalog-search" name="q">`
  },
  {
    id: "tip2-toggle-state",
    title: "찜 버튼을 눌렀는지 보조 기술에서 알 수 없어요",
    category: "접근성",
    tags: ["토글 버튼","aria-pressed","북마크","즐겨찾기","상태 표시"],
    cause: "클래스만 변경하면 버튼이 눌린 상태인지 접근성 정보에 반영되지 않아요.",
    fix: "버튼 이름은 유지하고 aria-pressed 값을 바꿔요. 같은 속성을 스타일 기준으로 쓰면 시각적 표시도 함께 바뀌어요.",
    lang: "HTML",
    code: `<style>
  #favorite[aria-pressed="true"] {
    box-shadow: inset 0 0 0 2px currentColor;
    font-weight: bold;
  }
</style>
<button id="favorite" type="button" aria-pressed="false">찜</button>
<script>
  const favorite = document.querySelector('#favorite');
  favorite.addEventListener('click', () => {
    const pressed = favorite.getAttribute('aria-pressed') === 'true';
    favorite.setAttribute('aria-pressed', String(!pressed));
  });
</script>`
  },
  {
    id: "tip2-static-list",
    title: "방금 추가한 항목이 전체 선택에서 빠져요",
    category: "자바스크립트",
    tags: ["querySelectorAll","NodeList","동적 생성","체크박스 전체 선택","DOM"],
    cause: "querySelectorAll 결과는 조회한 순간의 목록이에요. 추가되거나 삭제된 항목은 기존 목록에 자동으로 반영되지 않아요.",
    fix: "전체 선택을 실행하는 시점마다 대상 항목을 다시 조회해요. 비활성 항목과 전체 선택 버튼 자체는 제외하세요.",
    lang: "JS",
    code: `const selectAll = document.querySelector('#select-all');
const list = document.querySelector('#items');

selectAll.addEventListener('change', () => {
  const items = list.querySelectorAll(
    'input[type="checkbox"][name="item"]:enabled'
  );
  items.forEach(item => {
    item.checked = selectAll.checked;
  });
});`
  },
  {
    id: "tip2-component-scope",
    title: "두 번째 수량 버튼을 눌러도 첫 번째 숫자만 바뀌어요",
    category: "자바스크립트",
    tags: ["querySelector","반복 컴포넌트","수량 변경","선택자 범위","카드"],
    cause: "문서 전체에 querySelector를 실행하면 일치하는 첫 요소만 선택돼요. 반복한 카드에 같은 id를 썼는지도 확인해요.",
    fix: "각 카드 안에서 자기 버튼과 입력칸을 찾아 연결해요. 수량 입력은 step이 정해진 number 타입으로 두고 버튼에 type=\"button\"을 지정해요.",
    lang: "JS",
    code: `document.querySelectorAll('.order-row').forEach(row => {
  const quantity = row.querySelector('input[type="number"]');
  const add = row.querySelector('button[data-add]');
  if (!quantity || !add) return;

  add.addEventListener('click', () => {
    quantity.stepUp();
    quantity.dispatchEvent(new Event('input', { bubbles: true }));
  });
});`
  },
  {
    id: "tip2-numeric-total",
    title: "금액을 더했는데 100과 20이 10020이 돼요",
    category: "자바스크립트",
    tags: ["문자열 더하기","금액 합계","Number","valueAsNumber","NaN"],
    cause: "입력의 value 속성은 문자열이라 더하기 연산이 문자열 연결로 처리될 수 있어요.",
    fix: "가격마다 number 타입 입력의 valueAsNumber를 읽고 빈 값도 확인해요. 계산이 끝난 뒤에만 천 단위 구분 기호를 붙여요.",
    lang: "JS",
    code: `const prices = document.querySelector('#prices');
const total = document.querySelector('#total');

function sumPrices() {
  const amounts = Array.from(
    prices.querySelectorAll('input[type="number"]'),
    input => input.valueAsNumber
  );
  total.textContent = amounts.every(Number.isFinite)
    ? amounts.reduce((sum, n) => sum + n, 0).toLocaleString('ko-KR') + '원'
    : '금액을 확인해 주세요.';
}

prices.addEventListener('input', sumPrices);
sumPrices();`
  },
  {
    id: "tip2-data-boolean",
    title: "data 값이 false인데도 기능이 켜져요",
    category: "자바스크립트",
    tags: ["dataset","불리언","타입 변환","문자열 false","조건문"],
    cause: "dataset에서 읽은 false는 비어 있지 않은 문자열이라 조건식에서 참으로 처리돼요.",
    fix: "저장할 문자열 규칙을 정하고 정확한 값으로 비교해요. 속성의 존재가 기준이면 hasAttribute를 사용해요.",
    lang: "JS",
    code: `document.querySelectorAll('[data-expanded]').forEach(panel => {
  const expanded = panel.dataset.expanded === 'true';
  const body = panel.querySelector('.panel-body');
  if (body) body.hidden = !expanded;
});`
  },
  {
    id: "tip2-escape-id",
    title: "특수문자가 들어간 id를 선택하면 오류가 나요",
    category: "자바스크립트",
    tags: ["querySelector 오류","CSS.escape","아이디 선택자","SyntaxError","특수문자"],
    cause: "문서의 id로 쓸 수 있는 값이 그대로 CSS 선택자 문법에 맞는 것은 아니에요. 점이나 콜론 등이 다른 의미로 해석될 수 있어요.",
    fix: "id 값만 알고 있다면 getElementById를 사용해요. 특정 영역 안의 CSS 선택자를 만들 때만 id 부분을 CSS.escape로 변환해요.",
    lang: "JS",
    code: `const id = 'faq.2026:07';
const direct = document.getElementById(id);

const scoped = document
  .querySelector('.faq-list')
  ?.querySelector('#' + CSS.escape(id));`
  },
  {
    id: "tip2-click-outside",
    title: "메뉴를 눌러도 바깥 클릭 처리 때문에 바로 닫혀요",
    category: "자바스크립트",
    tags: ["외부 클릭","이벤트 버블링","드롭다운 닫기","contains","click outside"],
    cause: "버튼에서 시작한 클릭도 문서까지 전달돼요. 문서에 단 닫기 함수가 클릭 위치를 구분하지 않으면 연 직후에 닫혀요.",
    fix: "버튼과 패널을 같은 묶음에 넣고 그 밖의 클릭만 닫기 동작으로 처리해요. Escape로 닫으면 초점도 버튼으로 돌려줘요.",
    lang: "JS",
    code: `const box = document.querySelector('.disclosure');
const toggle = box.querySelector('button');
const menu = box.querySelector('.panel');

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
}

setOpen(false);
toggle.addEventListener('click', () => setOpen(menu.hidden));
document.addEventListener('click', event => {
  if (!box.contains(event.target)) setOpen(false);
});
box.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    setOpen(false);
    toggle.focus();
  }
});`
  },
  {
    id: "tip2-history-filter",
    title: "브라우저 뒤로 가기를 눌러도 필터가 돌아오지 않아요",
    category: "자바스크립트",
    tags: ["History API","popstate","pushState","URLSearchParams","검색 조건 유지"],
    cause: "주소만 바꾸고 화면 상태를 복원하지 않으면 이전 기록으로 이동해도 목록은 마지막 선택에 남아요.",
    fix: "초기 로드와 popstate에서 같은 복원 함수를 호출해요. pushState 직후에는 직접 화면을 갱신하고, 복원 중에는 새 기록을 추가하지 않아요. 전체 선택의 value는 빈 문자열로 둬요.",
    lang: "JS",
    code: `const category = document.querySelector('#category');

function restoreFilter() {
  const value = new URL(location.href).searchParams.get('category');
  category.value = value || '';
  if (category.selectedIndex === -1) category.value = '';

  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = !!category.value && card.dataset.category !== category.value;
  });
}

category.addEventListener('change', () => {
  const url = new URL(location.href);
  if (category.value) url.searchParams.set('category', category.value);
  else url.searchParams.delete('category');
  history.pushState(null, '', url);
  restoreFilter();
});

window.addEventListener('popstate', restoreFilter);
restoreFilter();`
  },
  {
    id: "tip2-clipboard-fallback",
    title: "복사 버튼을 눌러도 클립보드가 바뀌지 않아요",
    category: "자바스크립트",
    tags: ["클립보드","clipboard","writeText","코드 복사","권한"],
    cause: "클립보드 쓰기는 HTTPS 같은 보안 컨텍스트와 브라우저의 허용 조건에 영향을 받아요. 실패를 무시하면 복사하지 못해도 성공 메시지를 띄우게 돼요.",
    fix: "사용자 클릭 안에서 쓰기를 요청하고 성공한 뒤에만 안내해요. 실패한 경우 읽기 전용 textarea의 값을 선택해 직접 복사할 수 있게 해요.",
    lang: "JS",
    code: `const code = document.querySelector('textarea#code');
const status = document.querySelector('#copy-status');

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.value);
    status.textContent = '복사했어요.';
  } catch {
    code.focus();
    code.select();
    status.textContent = '선택된 코드를 직접 복사해 주세요.';
  }
});`
  },
  {
    id: "tip2-natural-sort",
    title: "파일 목록에서 10번이 2번보다 먼저 나와요",
    category: "자바스크립트",
    tags: ["sort","자연 정렬","숫자 정렬","파일명","Intl.Collator"],
    cause: "문자열을 순서대로 비교하면 10의 첫 글자인 1이 2보다 앞에 와요.",
    fix: "숫자 묶음을 수치로 비교하는 정렬기를 사용해요. 다른 화면이 원래 순서를 사용한다면 배열을 복사한 다음 정렬해요.",
    lang: "JS",
    code: `const files = ['시안10.webp', '시안2.webp', '시안1.webp'];
const byName = new Intl.Collator('ko', { numeric: true });
const sorted = [...files].sort(byName.compare);
console.log(sorted);
// 시안1.webp, 시안2.webp, 시안10.webp`
  },
  {
    id: "tip2-broken-storage",
    title: "저장한 설정이 깨지면 화면 전체가 멈춰요",
    category: "자바스크립트",
    tags: ["localStorage","JSON.parse","브라우저 저장","초기화","기본값"],
    cause: "저장소에 남은 이전 형식의 문자열을 JSON으로 읽거나 접근이 제한된 저장소를 호출하면 예외가 발생할 수 있어요.",
    fix: "설정 읽기만 별도로 감싸고 값의 형식과 허용 범위를 확인해요. 실패하더라도 다른 설정을 삭제하지 않고 기본 보기로 돌아가요.",
    lang: "JS",
    code: `function readLayout() {
  try {
    const prefs = JSON.parse(localStorage.getItem('site-prefs'));
    if (['grid', 'list'].includes(prefs?.layout)) return prefs.layout;
  } catch {
    return 'grid';
  }
  return 'grid';
}

document.documentElement.dataset.layout = readLayout();`
  },
  {
    id: "tip2-ease-return",
    title: "마우스를 올릴 때는 부드럽고 뗄 때는 갑자기 돌아와요",
    category: "모션",
    tags: ["transition","hover","역방향","롤오버","버튼 전환"],
    cause: "전환 설정까지 hover 안에 두면 마우스를 떼는 순간 기본 상태에서 전환 시간이 사라져요.",
    fix: "양쪽 상태에 공통인 전환 속성은 기본 선택자에 두고 바뀌는 값만 hover와 키보드 초점 상태에 적어요.",
    lang: "CSS",
    code: `.link-button {
  color: white;
  background-color: #222;
}

.link-button:is(:hover, :focus-visible) {
  background-color: #1659b5;
}

@media (prefers-reduced-motion: no-preference) {
  .link-button {
    transition: background-color 180ms ease-out;
  }
}`
  },
  {
    id: "tip2-compose-transform",
    title: "회전 효과를 추가했더니 가운데 정렬이 풀려요",
    category: "모션",
    tags: ["translate","rotate","transform 덮어쓰기","중앙 정렬","회전"],
    cause: "새 transform 선언이 기존의 translate까지 통째로 대체하면 중심 좌표가 바뀌어요.",
    fix: "한 선언에 이동과 회전을 같이 적고 변경할 각도만 변수로 분리해요. 부모에는 위치 기준을 지정해요.",
    lang: "CSS",
    code: `.stage {
  position: relative;
}

.dial {
  --angle: 0deg;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(var(--angle));
}

.dial.is-active {
  --angle: 30deg;
}

@media (prefers-reduced-motion: no-preference) {
  .dial {
    transition: transform 200ms ease;
  }
}`
  },
  {
    id: "tip2-hover-jitter",
    title: "카드 모서리에 마우스를 두면 위아래로 떨려요",
    category: "모션",
    tags: ["마우스 올리면 깜빡임","hover 떨림","움직이는 버튼","translateY","카드"],
    cause: "마우스를 감지하는 상자 자체가 이동하면 포인터가 영역을 벗어나요. 원래 위치로 돌아올 때 다시 hover가 걸려요.",
    fix: "고정된 바깥 링크에서 포인터를 감지하고 안쪽 장식만 움직여요. 위쪽에는 이동 거리만큼 여유를 둬요.",
    lang: "CSS",
    code: `.card-link, .card-link > .surface {
  display: block;
}

.card-link {
  padding-top: 6px;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .card-link > .surface {
    transition: transform 160ms ease-out;
  }

  .card-link:hover > .surface {
    transform: translateY(-6px);
  }
}`
  },
  {
    id: "tip2-motion-end",
    title: "등장 애니메이션이 끝나면 이미지가 다시 사라져요",
    category: "모션",
    tags: ["animation-fill-mode","키프레임","애니메이션 종료","opacity 0","딜레이"],
    cause: "기본 스타일이 투명한 상태이면 키프레임의 적용 시간이 끝난 직후 그 스타일로 돌아가요.",
    fix: "기본 스타일을 최종 모습으로 두고 시작 키프레임만 지정해요. backwards를 사용하면 대기 시간에도 첫 프레임이 적용돼요.",
    lang: "CSS",
    code: `.poster {
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .poster {
    animation: show-poster 320ms ease-out 120ms backwards;
  }

  @keyframes show-poster {
    from { opacity: 0; }
    to { opacity: 1; }
  }
}`
  },
  {
    id: "tip2-motion-stagger",
    title: "목록이 한꺼번에 나타나서 순차적으로 보여주고 싶어요",
    category: "모션",
    tags: ["순차 등장","stagger","animation-delay","딜레이","CSS 변수"],
    cause: "같은 애니메이션을 모든 항목에 동시에 적용하면 시작 시점도 같아요.",
    fix: "각 항목의 순번에 짧은 간격을 곱해서 지연 시간을 정해요. 긴 목록에서도 마지막 항목을 너무 오래 기다리지 않게 상한을 줘요.",
    lang: "HTML",
    code: `<style>
  @media (prefers-reduced-motion: no-preference) {
    .reveal-list li {
      animation: reveal-row 220ms ease-out backwards;
      animation-delay: min(360ms, calc(var(--i, 0) * 60ms));
    }

    @keyframes reveal-row {
      from { opacity: 0; transform: translateY(6px); }
    }
  }
</style>

<ul class="reveal-list">
  <li style="--i:0">기획</li>
  <li style="--i:1">디자인</li>
  <li style="--i:2">퍼블리싱</li>
</ul>`
  },
  {
    id: "tip2-replay",
    title: "두 번째 클릭부터 애니메이션이 다시 재생되지 않아요",
    category: "모션",
    tags: ["애니메이션 재실행","재생","Web Animations API","animate","클릭 효과"],
    cause: "이미 붙어 있는 클래스를 또 추가하면 계산된 스타일에 변화가 없어 애니메이션이 새로 시작되지 않아요.",
    fix: "클릭마다 이전 효과만 취소한 뒤 새 애니메이션을 시작해요. 예제의 버튼 안에는 움직일 .icon 요소가 있어야 해요.",
    lang: "JS",
    code: `const button = document.querySelector('#refresh');
const icon = button.querySelector('.icon');
icon.style.display = 'inline-block';
let spin;

button.addEventListener('click', () => {
  spin?.cancel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  spin = icon.animate(
    [{ transform: 'rotate(0turn)' }, { transform: 'rotate(1turn)' }],
    { duration: 360, easing: 'ease-out' }
  );
});`
  },
  {
    id: "tip2-scroll-reveal",
    title: "페이지 아래의 등장 효과가 보기도 전에 끝나요",
    category: "모션",
    tags: ["스크롤 등장","IntersectionObserver","뷰포트 진입","한 번만 실행","스크롤 이벤트"],
    cause: "페이지를 불러올 때 모든 효과를 시작하면 화면 밖 요소도 동시에 재생돼요.",
    fix: "화면에 들어온 대상을 감지해 효과를 한 번만 실행해요. 스크립트가 없거나 동작 줄이기를 켰어도 본문은 기본 상태에서 보여야 해요.",
    lang: "JS",
    code: `if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) continue;
      entry.target.animate(
        [{ transform: 'translateY(10px)' }, { transform: 'translateY(0)' }],
        { duration: 280, easing: 'ease-out' }
      );
    }
  });

  document.querySelectorAll('[data-reveal]').forEach(element => {
    observer.observe(element);
  });
}`
  },
  {
    id: "tip2-hero-priority",
    title: "첫 화면의 대표 사진이 가장 늦게 나타나요",
    category: "성능·로딩",
    tags: ["LCP","fetchpriority","첫 화면","이미지 지연 로딩","히어로"],
    cause: "네트워크 탭에서 대표 이미지 요청이 늦게 시작되는지 확인해요. 처음부터 보이는 사진에 lazy를 쓰거나 스크립트로 뒤늦게 주소를 넣었을 수 있어요.",
    fix: "첫 화면의 핵심 사진은 초기 HTML에 경로를 넣고 우선순위를 높여 달라고 요청해요. 모든 사진에 같은 힌트를 주지 마세요.",
    lang: "HTML",
    code: `<img src="./hero.webp"
     fetchpriority="high"
     width="1440" height="810"
     alt="유리 온실 속 식물 전시">`
  },
  {
    id: "tip2-lazy-iframe",
    title: "아래쪽 지도와 영상 때문에 첫 화면 요청이 너무 많아요",
    category: "성능·로딩",
    tags: ["iframe","지도","동영상","loading lazy","지연 로딩"],
    cause: "페이지 아래에 넣은 외부 프레임도 자체 문서와 스크립트를 내려받아요. 네트워크 탭에서 어떤 프레임이 요청을 일으켰는지 확인해요.",
    fix: "처음에 보이지 않는 프레임은 브라우저가 화면 가까이 왔을 때 불러오도록 요청해요. 미리 높이를 정해서 본문 이동도 줄여요.",
    lang: "HTML",
    code: `<iframe src="./location-map.html"
        title="전시장 위치 지도"
        loading="lazy"
        width="720" height="420"
        style="max-width:100%; border:0">
</iframe>`
  },
  {
    id: "tip2-sizes-hint",
    title: "작은 카드인데도 원본 크기 이미지를 받아요",
    category: "성능·로딩",
    tags: ["srcset","sizes","반응형 이미지","네트워크 용량","이미지 최적화"],
    cause: "너비별 이미지 후보를 제공해도 실제 이미지 슬롯의 크기가 빠져 있으면 화면 전체 폭에 가까운 후보를 고를 수 있어요.",
    fix: "동일한 구도의 파일을 여러 너비로 준비하고 실제 CSS 폭과 sizes를 맞춰요. 기기 픽셀 비율과 currentSrc를 함께 확인하세요.",
    lang: "HTML",
    code: `<img
  src="./park-720.webp"
  srcset="./park-360.webp 360w,
          ./park-720.webp 720w,
          ./park-1080.webp 1080w"
  sizes="(max-width: 392px) calc(100vw - 32px), 360px"
  style="width:min(calc(100vw - 32px), 360px); height:auto"
  width="720" height="480" alt="공원의 나무 산책로"
>`
  },
  {
    id: "tip2-font-preload",
    title: "미리 불러온 폰트가 다시 요청돼요",
    category: "성능·로딩",
    tags: ["font preload","crossorigin","woff2","중복 요청","리소스 힌트"],
    cause: "폰트 미리 불러오기와 실제 글꼴 요청의 주소나 교차 출처 설정이 다르면 브라우저가 이전 요청을 재사용하지 못할 수 있어요.",
    fix: "두 곳의 최종 URL이 같은지 확인하고 폰트 preload에 crossorigin을 지정해요. 첫 화면에 실제로 쓰는 글꼴만 미리 요청하세요.",
    lang: "HTML",
    code: `<link rel="preload" href="./fonts/body.woff2"
      as="font" type="font/woff2" crossorigin>
<style>
  @font-face {
    font-family: "Body Text";
    src: url("./fonts/body.woff2") format("woff2");
    font-display: swap;
  }
  body { font-family: "Body Text", sans-serif; }
</style>`
  },
  {
    id: "tip2-debounce-filter",
    title: "검색어를 한 글자 입력할 때마다 목록 전체가 멈춰요",
    category: "성능·로딩",
    tags: ["디바운스","debounce","필터 성능","검색 지연","setTimeout"],
    cause: "입력 이벤트마다 모든 행의 텍스트를 다시 읽고 화면까지 갱신하면 입력이 버벅일 수 있어요.",
    fix: "정적인 목록이라면 검색용 문자열을 한 번만 만들고 마지막 입력 뒤 짧은 시간이 지나면 필터를 실행해요. 행 내용이 바뀌면 색인도 갱신해요.",
    lang: "JS",
    code: `const field = document.querySelector('#filter');
const rows = Array.from(document.querySelectorAll('.result'), el => ({
  el, text: el.textContent.toLowerCase()
}));
let timer;

function scheduleSearch(event) {
  clearTimeout(timer);
  if (event.isComposing) return;
  timer = setTimeout(() => {
    const query = field.value.trim().toLowerCase();
    for (const row of rows) row.el.hidden = !row.text.includes(query);
  }, 180);
}

field.addEventListener('input', scheduleSearch);
field.addEventListener('compositionend', scheduleSearch);`
  },
  {
    id: "tip2-frame-batch",
    title: "마우스를 빠르게 움직이면 미리보기가 버벅여요",
    category: "성능·로딩",
    tags: ["requestAnimationFrame","pointermove","드래그","프레임","마우스 추적"],
    cause: "화면이 한 번 그려지는 동안에도 포인터 이동 이벤트가 여러 번 들어와 불필요한 스타일 변경이 쌓일 수 있어요.",
    fix: "최신 좌표만 저장하고 다음 페인트 전에 한 번만 위치를 반영해요. 예제의 .marker는 화면 왼쪽 위에 고정된 장식 요소예요.",
    lang: "JS",
    code: `const marker = document.querySelector('.marker');
Object.assign(marker.style, {
  position: 'fixed', top: '0', left: '0', pointerEvents: 'none'
});
let frame = null;
let x, y;

window.addEventListener('pointermove', event => {
  x = event.clientX;
  y = event.clientY;
  if (frame !== null) return;

  frame = requestAnimationFrame(() => {
    marker.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    frame = null;
  });
});`
  },
  {
    id: "tip2-layout-reads",
    title: "카드 크기를 반복 계산할 때 레이아웃 작업이 폭증해요",
    category: "성능·로딩",
    tags: ["강제 리플로우","레이아웃 스래싱","offsetWidth","getBoundingClientRect","성능 분석"],
    cause: "치수를 읽고 레이아웃을 바꾸는 작업을 번갈아 하면 다음 치수를 읽을 때마다 브라우저가 배치를 다시 계산할 수 있어요.",
    fix: "CSS만으로 배치할 수 없다면 한 번에 치수를 모두 읽은 다음 변경을 모아서 반영해요. 예제는 각 카드의 실제 폭을 자식의 CSS 변수로 전달해요.",
    lang: "JS",
    code: `const cards = Array.from(document.querySelectorAll('.item-card'));
const widths = cards.map(card => card.getBoundingClientRect().width);

cards.forEach((card, i) => {
  card.style.setProperty('--measured-width', widths[i] + 'px');
});`
  },
  {
    id: "tip2-list-batch",
    title: "처음부터 수천 개의 목록을 그리느라 페이지가 늦게 열려요",
    category: "성능·로딩",
    tags: ["더보기","페이지네이션","대량 렌더링","DocumentFragment","DOM 개수"],
    cause: "초기 화면에 필요하지 않은 행까지 모두 생성하면 브라우저가 처리할 요소 수와 배치 비용이 커져요.",
    fix: "우선 한 묶음만 그리고 더보기 버튼을 누를 때 다음 행을 추가해요. 데이터 전송량도 크다면 서버에서 페이지 단위로 나눠 요청해요.",
    lang: "JS",
    code: `function mountList(names, list, more) {
  let offset = 0;
  list.replaceChildren();

  function appendBatch() {
    const batch = names.slice(offset, offset + 30);
    const fragment = document.createDocumentFragment();
    for (const name of batch) {
      const li = document.createElement('li');
      li.textContent = name;
      fragment.append(li);
    }
    list.append(fragment);
    offset += batch.length;
    more.disabled = offset >= names.length;
  }

  more.onclick = appendBatch;
  appendBatch();
}

const names = Array.from({ length: 75 }, (_, i) => '강연 ' + (i + 1));
mountList(names,
  document.querySelector('#list'), document.querySelector('#more'));`
  },
  {
    id: "tip2-duplicate-id",
    title: "두 번째 라벨을 눌러도 첫 입력칸에 초점이 가요",
    category: "검수·협업",
    tags: ["중복 id","label for","폼 연결","콘솔 점검","반복 마크업"],
    cause: "폼 블록을 복제할 때 id까지 복사하면 라벨이 잘못된 입력을 가리켜요.",
    fix: "개발자 도구 콘솔에서 중복된 id를 확인해요. 각 입력에 고유한 이름을 부여하고 해당 라벨의 for와 관련 ARIA 참조도 함께 수정해요.",
    lang: "JS",
    code: `const groups = new Map();
for (const element of document.querySelectorAll('[id]')) {
  const value = element.id;
  if (!groups.has(value)) groups.set(value, []);
  groups.get(value).push(element);
}

for (const [id, elements] of groups) {
  if (!id || elements.length > 1) console.log(id, elements);
}`
  },
  {
    id: "tip2-broken-anchor",
    title: "개편 후 목차 일부를 눌러도 아무 곳으로도 이동하지 않아요",
    category: "검수·협업",
    tags: ["앵커 링크 검사","깨진 링크","해시","누락 id","바로가기"],
    cause: "섹션 이름이나 id를 바꿀 때 기존 목차에 남은 주소가 실제 요소와 달라질 수 있어요.",
    fix: "문서 안의 id를 가리키는 링크를 콘솔에서 점검한 뒤 대상 id와 주소를 맞춰요. 해시로 라우팅하는 앱이라면 해당 링크는 따로 구분하세요.",
    lang: "JS",
    code: `for (const link of document.querySelectorAll('a[href^="#"]')) {
  const hash = link.getAttribute('href').slice(1);
  if (!hash) continue;
  try {
    const id = decodeURIComponent(hash);
    if (!document.getElementById(id)) console.log('대상 없음', link);
  } catch {
    console.log('주소 형식 확인', link);
  }
}`
  },
  {
    id: "tip2-overflow-finder",
    title: "어떤 요소 때문에 화면이 옆으로 밀리는지 모르겠어요",
    category: "검수·협업",
    tags: ["수평 스크롤 원인","가로 넘침 찾기","디버깅","콘솔","overflow hidden"],
    cause: "큰 고정 너비나 음수 여백, 화면 밖으로 이동한 장식이 문서 폭을 늘릴 수 있어요.",
    fix: "가로 스크롤을 처음 위치로 옮기고 콘솔에서 화면 경계를 벗어난 후보를 확인해요. 의도한 캐러셀이나 잘린 자식은 제외하고 원인 요소의 너비를 정리해요.",
    lang: "JS",
    code: `const viewport = document.documentElement.clientWidth;
const suspects = [...document.body.querySelectorAll('*')].filter(el => {
  const { width, left, right } = el.getBoundingClientRect();
  return width > 0 && (left < -1 || right > viewport + 1);
});

console.log('경계 밖 요소', suspects);`
  },
  {
    id: "tip2-print-layout",
    title: "인쇄 미리보기에서 메뉴가 본문을 덮고 카드가 중간에 잘려요",
    category: "검수·협업",
    tags: ["프린트","인쇄 CSS","PDF 출력","break-inside","페이지 나눔"],
    cause: "화면용 고정 메뉴가 인쇄에도 남고 카드 중간에 페이지 경계가 들어갈 수 있어요.",
    fix: "인쇄할 필요가 없는 조작부를 숨기고 짧은 카드는 가능한 한 페이지 안에 묶어요. 한 페이지보다 긴 카드는 내용이 나뉠 수 있어요.",
    lang: "CSS",
    code: `@media print {
  .site-nav, .toolbar, .floating-actions {
    display: none;
  }

  .print-content {
    overflow: visible;
    height: auto;
    color: #111;
    background: white;
  }

  .print-card {
    break-inside: avoid;
  }

  h2, h3 {
    break-after: avoid;
  }
}`
  },
  {
    id: "tip2-asset-path",
    title: "로컬에선 보이던 이미지가 하위 경로 배포 후 사라져요",
    category: "검수·협업",
    tags: ["GitHub Pages","상대 경로","배포 404","대소문자","이미지 경로"],
    cause: "슬래시로 시작하는 경로는 도메인 최상위에서 출발해요. 프로젝트가 하위 폴더에 있으면 요청 주소에서 그 폴더가 빠질 수 있어요.",
    fix: "네트워크 탭의 실제 요청 주소와 파일 이름의 대소문자를 비교해요. 아래는 HTML과 같은 위치에 css와 images 폴더가 있는 구조예요.",
    lang: "HTML",
    code: `<!-- 문서의 head 안 -->
<link rel="stylesheet" href="./css/site.css">

<!-- 문서의 body 안 -->
<img src="./images/logo.svg" alt="우리 공방">`
  },
  {
    id: "tip2-print-urls",
    title: "인쇄물에서는 링크를 어디서 열어야 하는지 모르겠어요",
    category: "검수·협업",
    tags: ["인쇄 주소","참고 링크","attr href","출력","external link"],
    cause: "종이에 출력하면 링크 텍스트만 남아서 실제 주소를 열어볼 수 없어요.",
    fix: "공개 가능한 외부 참고 링크에만 표시용 클래스를 주고 인쇄할 때 주소를 덧붙여요. 개인별 초대 주소나 임시 다운로드 링크는 제외해요.",
    lang: "CSS",
    code: `@media print {
  a.print-source[href^="https://"]::after {
    content: " (" attr(href) ")";
    font-size: 0.9em;
    overflow-wrap: anywhere;
  }
}`
  },
  {
    id: "tip2-theme-controls",
    title: "다크 모드에서 달력과 선택 상자만 하얗게 보여요",
    category: "검수·협업",
    tags: ["color-scheme","다크 테마","기본 컨트롤","날짜 선택","폼 배경색"],
    cause: "사이트가 쓰는 테마와 브라우저가 기본 입력 컨트롤을 그릴 때 참고하는 색상 체계가 다를 수 있어요.",
    fix: "테마 속성과 같은 위치에서 color-scheme도 명시해요. 직접 꾸민 입력의 글자색과 배경색은 별도로 맞춰요.",
    lang: "CSS",
    code: `:root {
  color-scheme: light;
  --paper: #fff;
  --text: #222;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --paper: #191919;
  --text: #f4f4f4;
}

body {
  background: var(--paper);
  color: var(--text);
}`
  },
  {
    id: "tip2-preview-lang",
    title: "한국어 페이지가 영어 발음으로 읽히거나 번역 안내가 잘못 떠요",
    category: "검수·협업",
    tags: ["문서 언어","lang ko","스크린 리더 발음","다국어 검수","html lang"],
    cause: "초기 템플릿의 lang 값이 실제 문서 언어와 다르면 언어를 판단하는 보조 기술에 잘못된 정보를 줄 수 있어요.",
    fix: "페이지의 주 언어를 html에 명시하고, 문장 단위로 바뀌는 외국어는 해당 문장에 따로 지정해요.",
    lang: "HTML",
    code: `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <title>전시 안내</title>
  </head>
  <body>
    <h1>전시 안내</h1>
    <p lang="en">Admission is free.</p>
  </body>
</html>`
  }
];
