# Pubkit

[퍼블리셔 작업실 열기](https://angrieta.github.io/favicon-save-Folder/pubkit/) · [실전 모음](https://angrieta.github.io/favicon-save-Folder/pubkit/#projects) · [납품 체크](https://angrieta.github.io/favicon-save-Folder/pubkit/#qa) · [반응형 헤더 편집](https://angrieta.github.io/favicon-save-Folder/pubkit/#gallery/navigation) · [CSS 도구](https://angrieta.github.io/favicon-save-Folder/pubkit/#tools) · [실무 사전](https://angrieta.github.io/favicon-save-Folder/pubkit/#guide)

HTML과 CSS, 바닐라 자바스크립트를 다루는 한국어 실습 사이트입니다. 기존 레퍼런스와 같은 GitHub Pages의 `pubkit/` 경로에서 독립적으로 동작합니다. 별도의 빌드 과정이나 계정 설정이 없습니다.

## 사용해 보기

1. 컴포넌트 120개 중 하나를 열고 HTML, CSS, JS 탭에서 코드를 수정합니다. 0.45초 후 미리보기가 자동으로 갱신됩니다. 실행 버튼 또는 Ctrl/Cmd + Enter로 다시 시작할 수도 있습니다.
2. 화면 너비를 직접 입력하거나 375px, 768px, 1280px 버튼을 누릅니다. 가용 공간을 넘는 너비는 축소해서 보여 줍니다. 긴 제목, 큰 글자, 이미지 숨김, 모션 끄기로 표시 상태를 확인합니다. 테스트 효과는 HTML 저장에 포함되지 않습니다.
3. 코드 복사는 현재 탭만 복사합니다. 사진이 들어간 예제를 다른 곳으로 옮기려면 HTML 저장을 사용하세요. 기본 예제의 로컬 사진이 파일 안에 포함됩니다. 저장한 파일은 시스템 기본 글꼴에 따라 글자 폭이 조금 달라질 수 있습니다.
4. CSS 도구 20종은 수치와 옵션을 바꾸면 결과와 코드가 함께 바뀝니다. 실무 사전은 120개 문제를 증상으로 찾습니다. 검색 예시는 ‘sticky 안됨’, ‘이미지 아래’, ‘말줄임’입니다.

5. 실전 모음에서 쇼핑몰, 예약, 기업 채용 등 12개 프로젝트에 맞게 선별한 예제와 관련 사전, 도구를 함께 봅니다. 컴포넌트에서는 30개의 HTML과 CSS 전용 예제를 언어 필터로 찾을 수 있습니다.
6. 납품 체크에서 프로젝트별로 8개 분야 72개 항목을 점검합니다. 미완료 목록을 확인하고 진행 상황을 Markdown으로 복사하거나 저장할 수 있습니다.

납품 체크 기록, 보관함과 수정본, 최근 본 순서, 테마와 그리드 설정은 현재 브라우저의 로컬 저장소에 남습니다. 다른 기기로 동기화되지 않습니다. 공유한 URL은 같은 예제를 열며 편집한 코드는 전송하지 않습니다. 예제 편집기는 스크립트 실행을 허용하는 별도의 샌드박스 프레임 안에서 동작합니다. 외부 API와 임의의 외부 리소스 로드는 제한됩니다. 저장한 HTML은 일반 문서로 실행되므로 신뢰하는 코드만 사용하세요.

## 개발 및 배포

저장소 루트에서 `python -m http.server 8765 --bind 127.0.0.1`을 실행하고 [로컬 작업실](http://127.0.0.1:8765/pubkit/)을 엽니다. 파일을 직접 열면 브라우저가 모듈 로드를 제한할 수 있습니다. Node.js 24에서 `node pubkit/check.mjs`로 콘텐츠, 예제 스크립트, 정적 파일과 내보내기를 확인합니다.

- `library.js`가 `featured.js`, `examples.js`, `patterns.js`, `motion.js`, `workflows.js`, `css-only.js`의 예제를 모으고 실전 모음에 연결합니다. `app.js`에서 목록, 검색, 보관함을 연결합니다.
- `editor.js`가 편집기와 미리보기, 단일 HTML 저장을 관리합니다.
- `tools.js`와 `tools.css`에서 도구를 관리합니다. `handbook.js`와 `guide-more.js`는 실무 사전 콘텐츠입니다.
- `qa-items.js`는 점검 기준, `quality.js`와 `quality.css`는 프로젝트별 진행 상태와 내보내기를 관리합니다.
- 예제는 직접 작성한 고정 콘텐츠입니다. 기존 브랜드 레퍼런스의 자동 수집 자료는 상단과 하단 링크에서 따로 열 수 있습니다.

## 사용한 리소스

- [CodeMirror 5.65.16](https://codemirror.net/5/)과 [Phosphor Web 2.1.1](https://phosphoricons.com/)의 배포 파일과 라이선스는 `vendor/`에 있습니다.
- 본문 글꼴은 [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9를 jsDelivr에서 불러옵니다.
- 표식은 기존 레퍼런스 사이트의 로고를 사용했습니다. `media/`의 사진 13장은 이 작업실의 예제를 위해 AI로 생성한 이미지입니다.
