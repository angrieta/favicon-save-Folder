// These snippets are displayed as text, not evaluated in the host page.
export const handbook = [
  {
    id: 'tip-sticky',
    title: '스크롤해도 헤더가 상단에 붙지 않아요',
    category: '레이아웃',
    tags: ['sticky 안됨', 'position sticky', '고정 헤더', 'overflow hidden', '스크롤'],
    cause: 'sticky는 가장 가까운 스크롤 컨테이너를 기준으로 움직여요. 상위 요소에 overflow가 hidden이나 auto로 설정됐거나 헤더가 움직일 부모 높이가 부족한지 확인해요.',
    fix: '페이지를 스크롤하는 구조라면 불필요한 overflow를 없애고 헤더에 top을 지정해요. 헤더와 긴 본문을 같은 부모 안에 두세요.',
    lang: 'CSS',
    code: `.page {
  overflow: visible;
}

.page > .header {
  position: sticky;
  top: 0;
  z-index: 1;
  background: white;
}`
  },
  {
    id: 'tip-flex-overflow',
    title: '긴 주소 때문에 모바일에서 가로 스크롤이 생겨요',
    category: '레이아웃',
    tags: ['flex', 'min-width', '가로 스크롤', 'URL', '텍스트 넘침', '긴 영문', 'flex-shrink'],
    cause: '가로로 배치한 flex 자식은 기본 최소 너비 때문에 긴 주소보다 작게 줄어들지 않을 수 있어요. 주소를 짧게 바꿨을 때 가로 스크롤이 사라지는지 확인해요.',
    fix: '텍스트를 감싼 flex 자식에 최소 너비 0을 지정하고 긴 단어도 필요할 때 줄을 바꾸도록 허용해요.',
    lang: 'CSS',
    code: `.profile {
  display: flex;
  gap: 12px;
}

.profile > .avatar {
  flex: 0 0 48px;
}

.profile > .info {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}`
  },
  {
    id: 'tip-card-footer',
    title: '카드마다 높이가 달라서 버튼이 어긋나요',
    category: '레이아웃',
    tags: ['카드 높이', '동일 높이', '버튼 하단 정렬', 'grid', 'flex', 'margin auto'],
    cause: '설명 길이가 달라지면 마지막 버튼도 본문을 따라 위아래로 움직여요.',
    fix: '한 행의 카드를 같은 높이로 늘리고 카드 내부를 세로로 배치해요. 마지막 버튼 위의 자동 여백이 남는 공간을 채워요.',
    lang: 'CSS',
    code: `.cards {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  align-items: stretch;
  gap: 20px;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card > .action {
  margin-top: auto;
}`
  },
  {
    id: 'tip-stacking',
    title: 'z-index를 높여도 메뉴가 배너 뒤에 가려져요',
    category: '레이아웃',
    tags: ['z-index 안 먹힘', '쌓임 맥락', 'stacking context', '드롭다운', 'transform', '레이어'],
    cause: '헤더와 본문이 각각 쌓임 맥락을 만들면 메뉴의 z-index는 헤더 안에서만 비교돼요. 조상에 적용한 transform이나 opacity도 확인해요.',
    fix: '같은 부모 아래에 있는 헤더와 본문의 순서를 먼저 정해요. 메뉴가 경계에서 잘린다면 조상의 overflow 설정도 확인하세요.',
    lang: 'CSS',
    code: `.site-header {
  position: relative;
  z-index: 2;
}

.site-main {
  position: relative;
  z-index: 1;
}

.site-header .dropdown {
  position: absolute;
  top: 100%;
  left: 0;
}`
  },
  {
    id: 'tip-grid-gap',
    title: '두 칸을 각각 50%로 설정했는데 오른쪽이 넘쳐요',
    category: '레이아웃',
    tags: ['grid', 'gap', '2단', '반반', '너비', '가로 스크롤', 'minmax'],
    cause: '그리드 열 두 개가 이미 너비의 100%를 차지해서 열 사이 간격만큼 영역이 커져요.',
    fix: '간격을 제외한 공간을 fr 단위로 나눠요. minmax의 최솟값을 0으로 두면 긴 내용이 열의 너비를 밀어내는 현상도 줄일 수 있어요.',
    lang: 'CSS',
    code: `.columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.columns > * {
  overflow-wrap: anywhere;
}`
  },
  {
    id: 'tip-margin-collapse',
    title: '첫 제목의 위쪽 여백이 부모 밖으로 빠져나가요',
    category: '레이아웃',
    tags: ['margin collapse', '마진 병합', '여백 상쇄', 'margin-top', 'flow-root'],
    cause: '일반 블록에서 부모와 첫 자식 사이에 테두리나 안쪽 여백이 없으면 두 요소의 위쪽 마진이 합쳐질 수 있어요.',
    fix: '부모를 flow-root로 지정해 독립된 블록 서식 맥락을 만들어요. 자식의 위쪽 마진이 부모 안에 남아요.',
    lang: 'CSS',
    code: `.article {
  display: flow-root;
  background: #f4f4f4;
}

.article > h2:first-child {
  margin-top: 24px;
}`
  },
  {
    id: 'tip-ellipsis',
    title: '긴 제목에 한 줄 말줄임표가 안 생겨요',
    category: '텍스트',
    tags: ['한 줄 말줄임', 'ellipsis 안됨', 'text-overflow', '제목 생략', 'nowrap', 'flex'],
    cause: '텍스트가 다음 줄로 내려가거나 제목 자체가 내용만큼 늘어나면 말줄임표가 나타날 조건이 생기지 않아요.',
    fix: '제목을 한 줄로 제한하고 넘치는 부분을 숨겨요. 옆에 날짜가 있다면 제목만 남은 너비에 맞춰 줄어들게 해요.',
    lang: 'CSS',
    code: `.notice {
  display: flex;
  gap: 12px;
}

.notice > .title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.notice > time {
  flex: none;
}`
  },
  {
    id: 'tip-line-clamp',
    title: '설명을 두 줄까지만 보이고 싶어요',
    category: '텍스트',
    tags: ['여러 줄 말줄임', '두 줄', '2줄', '3줄', 'line-clamp', 'ellipsis'],
    cause: 'text-overflow만으로는 여러 줄 본문에 표시할 줄 수를 지정할 수 없어요.',
    fix: '본문에 표시할 줄 수와 세로 방향을 함께 설정해요. 세 번째 줄이 살짝 보이면 위아래 패딩을 바깥 요소로 옮겨 보세요.',
    lang: 'CSS',
    code: `.summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  white-space: normal;
  padding-block: 0;
}`
  },
  {
    id: 'tip-korean-wrap',
    title: '한글 단어가 글자 중간에서 잘려요',
    category: '텍스트',
    tags: ['한글 줄바꿈', '어절', '단어 단위', 'word-break', 'keep-all', '영문 줄바꿈'],
    cause: '브라우저는 기본 줄바꿈 규칙에 따라 한글 어절 중간에서도 줄을 나눌 수 있어요.',
    fix: '한글은 어절 단위로 줄을 바꾸되 한 줄보다 긴 주소나 상품명에는 예외를 허용해요.',
    lang: 'CSS',
    code: `.headline {
  white-space: normal;
  word-break: keep-all;
  overflow-wrap: anywhere;
}`
  },
  {
    id: 'tip-font-weight',
    title: '웹폰트를 넣었는데 굵기를 바꿔도 차이가 없어요',
    category: '텍스트',
    tags: ['웹폰트', '가변 폰트', 'font-weight', 'font-face', '한글 폰트', 'woff2', 'variable font'],
    cause: '가변 폰트를 한 가지 굵기로만 등록했거나 파일에 필요한 굵기가 없을 수 있어요. 개발자 도구에서 실제 렌더링된 글꼴과 파일의 굵기 범위를 확인해요.',
    fix: '가변 폰트의 지원 범위를 @font-face에 등록해요. 아래 경로와 100~900 범위는 프로젝트 파일에 맞춰 바꾸고, 고정 굵기 파일은 굵기별로 따로 등록하세요.',
    lang: 'CSS',
    code: `@font-face {
  font-family: "Project Sans";
  src: url("./fonts/project-variable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

.article {
  font-family: "Project Sans", sans-serif;
  font-weight: 400;
}

.article strong {
  font-weight: 700;
}`
  },
  {
    id: 'tip-line-height',
    title: '제목 글자만 키우면 두 줄이 겹쳐요',
    category: '텍스트',
    tags: ['행간', '줄간격', 'line-height', '상속', '글자 겹침', '폰트 크기'],
    cause: '부모가 픽셀 단위로 정한 줄 높이는 자식에서도 같은 길이로 상속돼요. 제목의 글자 크기가 그 길이보다 커지면 두 줄이 겹칠 수 있어요.',
    fix: '줄 높이를 단위 없는 비율로 지정해 각 요소의 글자 크기에 맞춰 행간이 계산되도록 해요.',
    lang: 'CSS',
    code: `.article {
  font-size: 1rem;
  line-height: 1.6;
}

.article h2 {
  font-size: 2rem;
  line-height: 1.3;
}`
  },
  {
    id: 'tip-tabular-nums',
    title: '타이머 숫자가 바뀔 때마다 글자가 좌우로 흔들려요',
    category: '텍스트',
    tags: ['카운트다운', '숫자 고정폭', '가격', 'tabular-nums', 'font-variant-numeric', 'monospace'],
    cause: '숫자마다 폭이 다른 글꼴은 같은 자릿수라도 11과 88이 차지하는 공간이 달라요.',
    fix: '숫자 너비를 맞추는 tabular-nums를 켜고 자릿수가 바뀔 때를 대비해 최소 너비를 확보해요. 지원하지 않는 글꼴은 숫자 부분에만 고정폭 글꼴을 적용하세요.',
    lang: 'CSS',
    code: `/* 00:00 형식 */
.timer {
  display: inline-block;
  min-width: 5ch;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}`
  },
  {
    id: 'tip-image-gap',
    title: '이미지 아래에 틈이 생겨요',
    category: '이미지',
    tags: ['이미지 하단 여백', '이미지 아래 공백', 'img', 'baseline', 'vertical-align', 'display block'],
    cause: '기본 인라인 이미지는 글자 기준선에 맞춰져서 글자의 아래쪽 획을 위한 공간이 남아요.',
    fix: '독립된 사진이나 배너는 블록으로 배치해요. 문장 속 아이콘처럼 글자와 한 줄에 놓을 이미지는 세로 정렬을 조절하세요.',
    lang: 'CSS',
    code: `.banner img {
  display: block;
  max-width: 100%;
  height: auto;
}

.text-icon {
  vertical-align: middle;
}`
  },
  {
    id: 'tip-thumbnail',
    title: '상품 썸네일이 찌그러져요',
    category: '이미지',
    tags: ['썸네일', '이미지 비율', '이미지 잘림', 'object-fit', 'cover', 'contain', 'aspect-ratio'],
    cause: '원본과 다른 비율로 이미지의 너비와 높이를 고정하면 피사체까지 늘어나요.',
    fix: '목록에서 사용할 비율을 정하고 프레임을 꽉 채울 사진은 cover를 써요. 상품 전체나 로고가 보여야 한다면 contain으로 바꿔요.',
    lang: 'CSS',
    code: `.thumbnail {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center;
}

.thumbnail.is-logo {
  object-fit: contain;
}`
  },
  {
    id: 'tip-image-shift',
    title: '사진이 나타날 때 읽던 본문이 아래로 밀려요',
    category: '이미지',
    tags: ['레이아웃 밀림', 'CLS', '로딩', 'width', 'height', '이미지 로드', '화면 흔들림'],
    cause: '브라우저가 이미지 비율을 알기 전에 본문부터 배치하면 사진을 불러온 뒤에야 공간을 다시 계산해요.',
    fix: '원본의 가로와 세로 픽셀 수를 HTML에 적어 불러오기 전부터 공간을 확보해요. CSS에서는 가로 폭에 따라 높이가 달라지도록 해요.',
    lang: 'HTML',
    code: `<img
  src="./images/studio.jpg"
  width="1600"
  height="900"
  alt="큰 창문 아래 나무 책상이 놓인 작업실"
  style="display:block; width:100%; height:auto"
>`
  },
  {
    id: 'tip-image-density',
    title: '고해상도 화면에서 작은 아이콘이 흐릿해요',
    category: '이미지',
    tags: ['레티나', 'retina', 'srcset', '2x', '3x', '고해상도', 'DPR', '아이콘 깨짐'],
    cause: '한 CSS 픽셀을 여러 기기 픽셀로 표현하는 화면에서는 표시 크기와 같은 픽셀 수의 비트맵이 흐려 보일 수 있어요.',
    fix: '표시 크기는 32픽셀로 유지하고 원본에서 각각 32, 64, 96픽셀로 내보낸 파일을 후보로 제공해요. 단순한 도형은 SVG도 좋아요.',
    lang: 'HTML',
    code: `<img
  src="./icons/badge-32.png"
  srcset="./icons/badge-32.png 1x,
          ./icons/badge-64.png 2x,
          ./icons/badge-96.png 3x"
  width="32"
  height="32"
  alt="인증 완료"
>`
  },
  {
    id: 'tip-art-direction',
    title: '모바일 배너에서 중요한 부분이 잘려요',
    category: '이미지',
    tags: ['반응형 이미지', '모바일 이미지 교체', 'picture', 'source', '아트 디렉션', '배너 잘림'],
    cause: '가로로 긴 사진을 세로 화면에 꽉 채우면 양옆의 피사체가 프레임 밖으로 밀려나요.',
    fix: '세로 화면용으로 구도를 다시 잡은 사진을 준비해요. picture 안에 좁은 화면 조건을 먼저 쓰고 나머지 화면에서 쓸 기본 이미지를 마지막에 둬요.',
    lang: 'HTML',
    code: `<picture>
  <source
    media="(max-width: 640px)"
    srcset="./images/exhibit-portrait.jpg"
    width="800" height="1000"
  >
  <img
    src="./images/exhibit-landscape.jpg"
    width="1600" height="800"
    alt="전시장 가운데 놓인 푸른 유리 조각"
    style="display:block; width:100%; height:auto"
  >
</picture>`
  },
  {
    id: 'tip-image-fallback',
    title: '이미지 주소가 깨졌을 때 기본 사진을 보여주고 싶어요',
    category: '이미지',
    tags: ['이미지 없음', '엑스박스', '대체 이미지', '404', 'onerror', 'fallback'],
    cause: '실패한 이미지에 같은 주소를 계속 대입하면 오류 이벤트가 반복될 수 있어요. 스크립트가 실행되기 전에 이미 실패한 이미지도 있어요.',
    fix: '단일 src를 쓰는 프로필 이미지에 기본 파일 경로를 data-fallback으로 넣어 둬요. 본문 아래에서 기존 실패까지 확인하고 교체는 한 번만 실행해요.',
    lang: 'JS',
    code: `document.querySelectorAll('img[data-fallback]').forEach(img => {
  function replaceImage() {
    const fallback = img.dataset.fallback;
    if (!fallback) return;

    delete img.dataset.fallback;
    img.src = fallback;
  }

  if (img.complete && img.naturalWidth === 0) {
    replaceImage();
  } else {
    img.addEventListener('error', replaceImage, { once: true });
  }
});`
  },
  {
    id: 'tip-viewport-height',
    title: '아이폰에서 100vh를 쓰면 하단 버튼이 가려져요',
    category: '모바일',
    tags: ['아이폰 100vh', '사파리', 'iOS', '주소창', '전체 높이', 'dvh', 'svh'],
    cause: '100vh는 브라우저 도구 막대가 접힌 큰 화면을 기준으로 해요. 주소창이 펼쳐지면 보이는 영역보다 화면이 길어질 수 있어요.',
    fix: '주소창 변화에 맞추려면 100dvh를, 스크롤할 때 높이가 바뀌지 않도록 작은 화면에 맞추려면 100svh를 써요. 내용이 늘어날 수 있도록 최소 높이로 적용해요.',
    lang: 'CSS',
    code: `.welcome {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 20px;
}

.welcome > .actions {
  margin-top: auto;
}`
  },
  {
    id: 'tip-safe-area',
    title: '아이폰 하단 홈 표시줄이 버튼과 겹쳐요',
    category: '모바일',
    tags: ['아이폰', 'iOS', 'safe area', '안전 영역', '하단 고정', '홈 인디케이터', 'viewport-fit'],
    cause: '배경을 화면 끝까지 확장하면 기기의 홈 표시줄이나 둥근 모서리와 조작 영역이 겹칠 수 있어요.',
    fix: '기존 viewport 메타 태그에 viewport-fit=cover를 추가하고 하단 바의 기본 여백에 안전 영역을 더해요. 가로 모드에서 양옆도 함께 확인해요.',
    lang: 'HTML',
    code: `<meta name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>
  .bottom-bar {
    padding: 12px 16px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    padding-left: calc(16px + env(safe-area-inset-left, 0px));
    padding-right: calc(16px + env(safe-area-inset-right, 0px));
  }
</style>`
  },
  {
    id: 'tip-viewport-meta',
    title: '휴대폰에서 PC 화면이 통째로 작게 보여요',
    category: '모바일',
    tags: ['반응형 안됨', '미디어 쿼리', 'viewport', '화면 축소', '메타 태그'],
    cause: 'viewport 메타 태그가 없으면 모바일 브라우저가 넓은 가상 화면에 페이지를 배치하고 전체를 축소할 수 있어요.',
    fix: 'head에 viewport를 한 번만 설정해요. 사용자 확대는 허용하고 바깥 레이아웃에 PC용 고정 너비가 남아 있는지도 확인해요.',
    lang: 'HTML',
    code: `<meta name="viewport" content="width=device-width, initial-scale=1">`
  },
  {
    id: 'tip-touch-hover',
    title: '터치한 버튼에 마우스 오버 색이 남아요',
    category: '모바일',
    tags: ['hover', '터치', '마우스 오버', '호버 유지', 'pointer fine', 'active'],
    cause: '터치 브라우저가 탭을 마우스 오버처럼 처리하면 다른 곳을 누를 때까지 hover 상태가 남을 수 있어요.',
    fix: '주 입력 장치가 정밀한 포인터이고 호버를 지원할 때만 마우스용 효과를 적용해요. 터치와 키보드에도 각각 누름 표시와 초점 표시를 제공하세요.',
    lang: 'CSS',
    code: `.action {
  color: white;
  background: #27272a;
}

@media (hover: hover) and (pointer: fine) {
  .action:hover {
    background: #4b5563;
  }
}

.action:active {
  background: #18181b;
}

.action:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}`
  },
  {
    id: 'tip-scroll-table',
    title: '휴대폰에서 표가 찌그러지고 글자가 한 글자씩 내려가요',
    category: '모바일',
    tags: ['반응형 테이블', '표 가로 스크롤', 'table', 'overflow-x', '열 너비'],
    cause: '열이 많은 표를 작은 화면 너비에 맞추면 열마다 글자가 들어갈 공간이 부족해져요.',
    fix: '표의 최소 너비를 유지하고 표를 감싼 영역만 가로로 스크롤하게 해요. 키보드로도 영역에 진입할 수 있게 하고 이름을 붙여요.',
    lang: 'HTML',
    code: `<div role="region" aria-label="배송 현황" tabindex="0"
     style="max-width:100%; overflow-x:auto">
  <table style="width:100%; min-width:36rem">
    <thead>
      <tr>
        <th scope="col">주문일</th>
        <th scope="col">상품명</th>
        <th scope="col">상태</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2026-10-20</td>
        <td>양장 노트 2권 세트</td>
        <td>배송 중</td>
      </tr>
    </tbody>
  </table>
</div>`
  },
  {
    id: 'tip-anchor-offset',
    title: '목차를 누르면 소제목이 고정 헤더 밑에 숨어요',
    category: '모바일',
    tags: ['앵커 이동', '고정 헤더', 'scroll-margin-top', 'scrollIntoView', '목차', '해시 링크'],
    cause: '페이지 안의 링크를 따라 이동할 때 대상이 화면 맨 위에 맞춰져서 고정된 헤더에 가릴 수 있어요.',
    fix: '링크가 가리키는 id가 달린 요소에 헤더 높이와 여유 간격만큼 스크롤 여백을 줘요. 화면 크기에 따라 헤더 높이가 바뀐다면 여백도 함께 바꿔요.',
    lang: 'CSS',
    code: `:root {
  --header-height: 80px;
}

@media (max-width: 640px) {
  :root {
    --header-height: 56px;
  }
}

article [id] {
  scroll-margin-top: calc(var(--header-height) + 12px);
}`
  },
  {
    id: 'tip-focus',
    title: 'Tab 키로 이동할 때 현재 위치가 보이지 않아요',
    category: '접근성',
    tags: ['포커스', '키보드 탭', 'outline none', '초점 표시', 'focus-visible'],
    cause: '초기화 스타일에서 outline을 지우면 키보드로 이동해도 초점 표시가 보이지 않아요. 상위 요소가 테두리를 잘라 내는 경우도 있어요.',
    fix: '초점 표시를 없애는 규칙을 제거하고 밝은 면과 어두운 면 모두에서 구별되는 두 색으로 초점 테두리를 그려요.',
    lang: 'CSS',
    code: `:focus-visible {
  outline: 3px solid #1643b8;
  outline-offset: 2px;
  box-shadow: 0 0 0 2px white;
}`
  },
  {
    id: 'tip-icon-button',
    title: '스크린 리더가 아이콘의 용도를 읽어 주지 않아요',
    category: '접근성',
    tags: ['아이콘 버튼', '대체 텍스트', 'aria-label', '접근 가능한 이름', '닫기 버튼'],
    cause: '버튼 안에 장식용 기호만 있으면 보조 기술이 구체적인 동작을 설명할 이름을 찾지 못해요.',
    fix: '기본 button 요소에 동작을 설명하는 이름을 붙이고 중복으로 읽힐 기호는 숨겨요. 키보드로 이동해 이름과 역할이 함께 전달되는지 확인해요.',
    lang: 'HTML',
    code: `<button type="button" aria-label="검색어 지우기">
  <span aria-hidden="true">×</span>
</button>`
  },
  {
    id: 'tip-dialog',
    title: '팝업을 열어도 뒤쪽 메뉴에 초점이 가고 배경이 스크롤돼요',
    category: '접근성',
    tags: ['모달', '팝업 배경 스크롤 잠금', '포커스 트랩', 'dialog', 'showModal', 'ESC'],
    cause: '화면 위에 레이어를 겹쳐 놓아도 뒤쪽 링크는 키보드로 접근할 수 있어요. 모달이 열려 있는 동안 배경 스크롤도 따로 제한해야 해요.',
    fix: '기본 dialog를 showModal로 열고 닫기 버튼에 초기 초점을 줘요. 문서가 스크롤되는 페이지라면 모달이 열린 동안 루트의 스크롤도 잠가요.',
    lang: 'HTML',
    code: `<style>
  html:has(dialog:modal) {
    overflow: hidden;
  }
</style>

<button id="show-help" type="button">이용 안내</button>
<dialog id="help" aria-labelledby="help-title">
  <h2 id="help-title">이용 안내</h2>
  <p>메뉴에서 원하는 날짜를 선택해 주세요.</p>
  <form method="dialog">
    <button autofocus>닫기</button>
  </form>
</dialog>

<script>
  const trigger = document.querySelector('#show-help');
  const dialog = document.querySelector('#help');
  trigger.addEventListener('click', () => dialog.showModal());
</script>`
  },
  {
    id: 'tip-skip-link',
    title: '본문을 읽으려면 매번 메뉴 전체를 거쳐야 해요',
    category: '접근성',
    tags: ['본문 바로가기', '건너뛰기 링크', '스킵 내비게이션', 'skip link', '키보드 접근'],
    cause: '첫 링크부터 본문까지 반복되는 메뉴가 길면 키보드 사용자가 페이지를 옮길 때마다 여러 번 Tab을 눌러야 해요.',
    fix: '페이지의 첫 번째 조작 요소로 본문 바로가기를 넣어요. 초점을 받으면 링크가 드러나고 Enter를 누르면 기존 main으로 이동하게 해요.',
    lang: 'HTML',
    code: `<style>
  .skip-link {
    position: fixed;
    z-index: 100;
    top: 8px;
    left: 8px;
    padding: 12px 16px;
    background: #18181b;
    color: white;
    transform: translateY(calc(-100% - 16px));
  }
  .skip-link:focus {
    transform: none;
  }
</style>

<a class="skip-link" href="#main">본문 바로가기</a>
<!-- 공통 헤더와 메뉴 -->
<main id="main" tabindex="-1">
  <h1>전시 안내</h1>
</main>`
  },
  {
    id: 'tip-field-error',
    title: '입력 오류가 나도 어떤 칸을 고쳐야 할지 알기 어려워요',
    category: '접근성',
    tags: ['폼 검증', '오류 메시지', 'label', 'aria-invalid', 'aria-describedby', '이메일'],
    cause: '테두리 색만 바꾸거나 입력칸과 설명을 따로 두면 어떤 값을 어떻게 수정해야 하는지 파악하기 어려워요.',
    fix: '오류 상태에서 항목 이름과 수정 방법을 입력칸에 연결해요. 오류가 해소되면 aria-invalid와 오류 설명의 연결을 제거하고 메시지를 숨겨요.',
    lang: 'HTML',
    code: `<!-- 제출 후 오류가 발견된 상태 -->
<label for="contact-email">이메일</label>
<input
  id="contact-email"
  name="email"
  type="email"
  autocomplete="email"
  value="hello@"
  aria-invalid="true"
  aria-describedby="email-error"
>
<p id="email-error">
  @ 뒤에 도메인을 입력해 주세요. 예시 hello@example.com
</p>`
  },
  {
    id: 'tip-reduced-motion',
    title: '기기에서 동작 줄이기를 켜도 화면이 크게 움직여요',
    category: '접근성',
    tags: ['동작 줄이기', '애니메이션', 'prefers-reduced-motion', '모션 감소', '멀미'],
    cause: '페이지가 기기의 동작 설정을 확인하지 않고 등장 효과를 실행해요. 애니메이션만 껐을 때 내용이 투명한 채로 남는 경우도 있어요.',
    fix: '기본 상태에서 내용을 모두 보여주고 동작 줄이기를 요청하지 않은 경우에만 등장 효과를 추가해요.',
    lang: 'CSS',
    code: `.intro {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: no-preference) {
  .intro {
    animation: enter-intro 280ms ease-out;
  }

  @keyframes enter-intro {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }
}`
  },
  {
    id: 'tip-delegate',
    title: '버튼 안의 아이콘을 누르면 클릭이 무시돼요',
    category: '자바스크립트',
    tags: ['이벤트 위임', 'event.target', 'closest', '동적 요소', '버튼 클릭', 'SVG'],
    cause: '이벤트의 target은 실제로 누른 요소예요. 아이콘을 누르면 버튼 대신 안쪽의 span이나 SVG 경로가 선택돼요.',
    fix: '목록에 클릭 이벤트를 한 번 연결하고 target에서 가장 가까운 버튼을 찾아요. 아래 예제는 data-remove 버튼이 속한 data-item 행을 지워요.',
    lang: 'JS',
    code: `const list = document.querySelector('.cart-list');

list.addEventListener('click', event => {
  const button = event.target.closest('button[data-remove]');
  if (!button || !list.contains(button)) return;

  const item = button.closest('[data-item]');
  if (item && list.contains(item)) item.remove();
});`
  },
  {
    id: 'tip-duplicate-listener',
    title: '한 번 눌렀는데 클릭 이벤트가 여러 번 실행돼요',
    category: '자바스크립트',
    tags: ['중복 이벤트', 'addEventListener', '초기화', '이벤트 핸들러', '두 번 실행'],
    cause: '화면을 갱신할 때마다 새 익명 함수를 등록하면 같은 버튼에 여러 개의 이벤트 리스너가 쌓여요.',
    fix: '반복 호출하는 초기화 함수 바깥에 핸들러를 정의해요. 같은 요소에 같은 이벤트 유형과 캡처 설정으로 동일한 함수를 등록하면 한 번만 연결돼요.',
    lang: 'JS',
    code: `function increment(event) {
  const button = event.currentTarget;
  const count = Number(button.dataset.count || 0) + 1;
  button.dataset.count = String(count);
  button.textContent = '추가 ' + count + '회';
}

function initCounter() {
  const button = document.querySelector('[data-count]');
  button?.addEventListener('click', increment);
}

initCounter();`
  },
  {
    id: 'tip-unwanted-submit',
    title: '폼 안에서 보조 버튼을 누르면 페이지가 새로고침돼요',
    category: '자바스크립트',
    tags: ['폼 전송', 'form submit', '버튼 새로고침', 'type button', 'preventDefault'],
    cause: '일반적인 form 안에서 type을 생략한 button은 제출 버튼으로 동작해요. 클릭 핸들러를 연결해도 기본 제출 동작이 남아 있어요.',
    fix: '화면만 조작하는 버튼에는 type="button"을 지정해요. 실제 전송 버튼에만 submit을 지정하면 Enter로 제출하는 동작도 유지할 수 있어요.',
    lang: 'HTML',
    code: `<form role="search" action="/search">
  <label for="query">검색어</label>
  <input id="query" name="q" type="search">
  <button type="button" id="open-filters">상세 조건</button>
  <button type="submit">검색</button>
</form>`
  },
  {
    id: 'tip-search-race',
    title: '검색어를 바꿨는데 이전 결과가 다시 나타나요',
    category: '자바스크립트',
    tags: ['비동기', '검색 순서', 'fetch', '요청 취소', 'AbortController', '자동 완성'],
    cause: '앞선 검색 요청이 나중에 끝나면 더 오래된 응답이 최신 목록을 덮어쓸 수 있어요.',
    fix: '새 검색 전에 직전 요청을 취소하고 결과를 그릴 때도 현재 요청인지 확인해요. 예제는 문자열 배열을 반환하는 검색 API와 결과 목록 #results를 사용해요.',
    lang: 'JS',
    code: `let activeSearch;
const results = document.querySelector('#results');

async function search(query) {
  activeSearch?.abort();
  const request = new AbortController();
  activeSearch = request;
  results.replaceChildren();
  if (!query.trim()) return;

  try {
    const params = new URLSearchParams({ q: query.trim() });
    const response = await fetch('/api/search?' + params, {
      signal: request.signal
    });
    if (!response.ok) throw new Error('Search failed');
    const items = await response.json();
    if (request !== activeSearch) return;

    results.replaceChildren(...items.map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
  } catch {
    if (request === activeSearch) {
      results.textContent = '검색 결과를 불러오지 못했어요.';
    }
  }
}

document.querySelector('#query').addEventListener('input', event => {
  search(event.target.value);
});`
  },
  {
    id: 'tip-dom-ready',
    title: '분명히 있는 요소인데 querySelector가 null을 반환해요',
    category: '자바스크립트',
    tags: ['DOM 로딩', 'null 오류', 'DOMContentLoaded', 'script defer', 'addEventListener 오류'],
    cause: 'head의 스크립트가 본문을 읽기 전에 실행되면 뒤에 있는 요소를 찾을 수 없어요. 선택자의 오타나 나중에 추가되는 동적 요소인지도 확인해요.',
    fix: '정적 HTML의 요소를 찾는 외부 일반 스크립트에는 defer를 붙여요. HTML 파싱이 끝난 뒤 문서에 적힌 순서대로 실행돼요.',
    lang: 'HTML',
    code: `<!-- head 안에 배치 -->
<script src="./js/helpers.js" defer></script>
<script src="./js/main.js" defer></script>`
  },
  {
    id: 'tip-korean-ime',
    title: '한글을 입력하는 중에 미완성 글자로 목록이 필터링돼요',
    category: '자바스크립트',
    tags: ['한글 입력', '한글 조합', 'IME', 'isComposing', 'compositionend', 'input 이벤트', '실시간 검색'],
    cause: '한글 자음과 모음을 조합하는 동안에도 input 이벤트가 여러 번 발생해요. 매번 필터를 실행하면 완성 전 글자에 맞춰 목록이 깜빡여요.',
    fix: '조합 중에는 필터 실행을 미루고 조합이 끝나면 확정된 값으로 검색해요. 뒤이어 같은 값의 input이 들어와도 중복 처리하지 않도록 해요.',
    lang: 'JS',
    code: `const field = document.querySelector('#query');
const rows = document.querySelectorAll('[data-search-item]');
let lastQuery;

function filterRows() {
  const query = field.value.trim().toLowerCase();
  if (query === lastQuery) return;
  lastQuery = query;

  rows.forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(query);
  });
}

field.addEventListener('input', event => {
  if (!event.isComposing) filterRows();
});
field.addEventListener('compositionend', filterRows);
filterRows();`
  }
];
