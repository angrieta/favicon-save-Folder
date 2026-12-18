# 브랜드 레퍼런스 라이브러리

국내외 유명 회사 공식 웹사이트의 레이아웃, 헤더·푸터·카드·섹션 같은 화면 구성 요소, 버튼, 로고, 배너, 아이콘, 포인트 컬러를 회사와 업종별로 모은 정적 웹 라이브러리입니다.

## [패션·의류와 뷰티·코스메틱 레이아웃](https://angrieta.github.io/favicon-save-Folder/?view=brands&kind=layout&cat=패션_의류,뷰티_코스메틱) · 2026-12-18

두 업종의 공식 홈페이지를 PC와 모바일에서 수집했습니다. [패션·의류](https://angrieta.github.io/favicon-save-Folder/?view=brands&kind=layout&cat=패션_의류)와 [뷰티·코스메틱](https://angrieta.github.io/favicon-save-Folder/?view=brands&kind=layout&cat=뷰티_코스메틱)을 따로 열거나, [첫 화면](https://angrieta.github.io/favicon-save-Folder/?kind=layout&part=hero&cat=패션_의류,뷰티_코스메틱)을 모아 볼 수 있습니다.

- 376개 브랜드에서 PC 279장과 모바일 327장을 추가했습니다. 이 중 230개 브랜드는 두 기기 화면을 모두 볼 수 있습니다.
- 첫 화면, 헤더, 상품 카드, 섹션, 푸터 2,211개를 원본 위의 영역으로 기록했습니다. 각 영역은 검색과 비교에 사용할 수 있습니다.
- 긴 페이지는 PC에서 최대 6,300px, 모바일에서 최대 5,200px까지 담았습니다. 원래 페이지보다 짧은 캡처는 데이터에 `truncated`로 표시합니다. 촬영 시점과 접속 지역에 따라 현재 사이트와 달라질 수 있습니다.
- `fashion-beauty.json`에 추가 브랜드, 캡처 원본 경로, 영역 좌표와 색상 정보를 저장합니다. 자료를 바꾼 후 `node build_catalog.mjs`와 `node test_catalog.mjs`를 실행합니다.

## 매일 들어오는 [새 자료](https://angrieta.github.io/favicon-save-Folder/?collection=feed)

[GitHub Actions](https://github.com/angrieta/favicon-save-Folder/actions/workflows/reference-feed.yml)가 한국 시간 매일 오전 7시 17분에 [Siteinspire](https://www.siteinspire.com/websites/feed), [Minimal Gallery](https://minimal.gallery/feed/), [One Page Love](https://onepagelove.com/feed), [CSS Winner](https://www.csswinner.com/feed), [디자인플러스](https://design.co.kr/feed/)의 공개 RSS를 확인합니다. 새로 발행된 작업이 없으면 확인 시각만 갱신합니다. 실행 시각은 GitHub 대기 상황에 따라 달라질 수 있습니다.

- 출처별로 한 번에 최대 12개를 검사합니다. 링크, 정규화한 제목, 이미지 해시로 중복을 거르고, 실제로 열리는 미리보기와 출처 링크를 저장합니다. 각 자료의 발행일과 라이브러리에 추가된 날을 구분합니다.
- 데이터는 [daily-feed 브랜치](https://github.com/angrieta/favicon-save-Folder/tree/daily-feed)에 누적합니다. 사이트는 실행 시 최신 목록을 읽습니다. 연결이 끊기면 배포에 포함한 초기 127건을 이용할 수 있습니다. 일부 출처가 실패해도 기존 항목을 보존하고, 모든 출처가 실패하면 발행을 건너뜁니다.
- 첫 화면은 최근 작업 중 아직 열지 않은 자료를 우선합니다. [안 본 자료만](https://angrieta.github.io/favicon-save-Folder/?collection=feed&unread=1)은 현재 브라우저의 열람 기록을 사용합니다. 출처와 최근 7일 또는 30일을 함께 고를 수 있습니다. 검색 모음, 참고 서비스, 수집 현황은 탐색의 검색 모음에서 엽니다.
- 수동 갱신은 저장소 Actions의 Daily design references에서 Run workflow를 실행합니다. 사이트의 새로고침은 발행된 목록을 다시 읽습니다. 예약은 `.github/workflows/reference-feed.yml`의 `17 22 * * *` UTC 설정으로 조정합니다. 출처 변경 시 `update_feed.py`와 `reference-feed.js` 양쪽의 호스트 목록을 함께 수정합니다.

## 레퍼런스 탐색 (2026-12-15)

[탐색](https://angrieta.github.io/favicon-save-Folder/) · [검색 모음](https://angrieta.github.io/favicon-save-Folder/?notes=search) · [참고 서비스](https://angrieta.github.io/favicon-save-Folder/?notes=services) · [수집 현황](https://angrieta.github.io/favicon-save-Folder/?notes=quality)

- 검색창에서 `금융 모바일 버튼`, `토스 뱅크`, `#0033ff`를 입력해 보세요. 따옴표로 감싸면 유형이나 기기 이름도 일반 문구로 찾습니다. 화면 속 글자 검색은 한국어 인식 결과가 있는 131개 첫 화면에 적용됩니다. 자동 인식은 일부 글자를 놓칠 수 있습니다.
- 18개 검색 모음과 12개 외부 서비스가 있으며, 필터에서 브랜드와 GDWEB을 전환할 수 있습니다. GDWEB 업종은 동일한 호스트로 연결할 수 있던 기록에만 적용했습니다.
- 화면 비교에서 해당 캡처에 좌표가 있으면 첫 입력 폼이나 푸터로 이동할 수 있습니다. 이미지로 찾기는 로컬 기기에서 색과 밝기 패턴을 비교합니다. 인물이나 개체를 식별하지 않습니다.
- 보관함에 찜과 보드가 모입니다. 보드 순서는 기기 간 동기화에 포함되며 개인 메모는 브라우저와 백업 파일에만 남습니다. 검색 및 관심 브랜드는 브라우저에 저장합니다. 전달용 HTML은 이미지와 원본을 인터넷으로 불러옵니다. 외부 원본은 연결 상태에 따라 미리보기만 볼 수 있습니다.
- `studio-supplement.json`은 32개 브랜드의 PC·모바일 화면 64장과 첫 화면 64장, `brand-links.json`은 업종 연결, `screen-text.json`은 인식 단어와 캡처상의 좌표입니다. 재수집 시 같은 경로의 항목을 중복 추가하지 않도록 세 파일도 갱신하세요.

### 빌드와 검증

GDWEB 미리보기가 바뀌면 `npm install --no-save --no-package-lock sharp` 설치 후 `node build_previews.mjs`를 실행합니다. `preview-index.json`에는 미리보기 파일의 SHA-256과 9×8 색상 정보가 담깁니다. 사용자가 이미지 검색을 실행할 때만 이 색인을 불러옵니다.

Node.js 24에서 `node build_catalog.mjs`로 색인을 만들고 `node test_catalog.mjs`로 원본 키, 검색어, 색상과 보관함을 검사합니다. 이전 목록과 현재 목록의 해시 파일을 함께 유지합니다.

브라우저 회귀 검사는 격리된 로컬 브라우저에서만 실행합니다. `npm install --no-save --no-package-lock playwright`와 `npx playwright install chromium`으로 준비한 후 `python -m http.server 8765 --bind 127.0.0.1`로 사이트를 열고 별도 터미널에서 `node test_browser.mjs`를 실행합니다. 실패하면 화면은 `qa/`에 저장됩니다.

## 탐색 화면 개편 (2026-10-16)

기존 브랜드 자료와 GDWEB 선정 기록을 하나의 검색·상세 뷰·보관함으로 통합했습니다. 기존 이미지, 컬러, 컴포넌트와 사용자의 찜 키를 보존합니다.

- 전체 / 브랜드 / GDWEB 컬렉션 전환, 전체 화면·버튼·로고·아이콘·모바일 빠른 탐색
- GDWEB 지역·연도 필터와 세부 소재 보유 사이트 필터
- 큰 이미지 중심 카드, 카드에서 바로 찜하기, 검색 초기화, 현재 필터 링크 공유
- 최근 본 사이트·이미지 24개를 이 브라우저에 저장하고 다시 열기
- 수집 당시 버튼의 글꼴·크기·여백·테두리 확인과 CSS 복사
- 통합 보드, 다중 선택 비교, 원본 보기, ZIP과 출처 CSV
- 데스크톱 필터 사이드바, 모바일 필터 패널, 키보드 포커스 처리, 라이트·다크 테마

`index.html`, `app.js`, `app.css`, `reference-tools.js`, `reference-upgrades.js`, `reference-workspace.css`가 현재 화면을 구성합니다. 기존 `gdweb.html` 링크는 같은 검색 조건을 유지해 통합 화면으로 연결합니다. 공개 화면은 Python API를 사용하지 않습니다.

### 전체 점검 반영

- 수집 현황을 현재 컬렉션·연도·지역·선택 사이트 범위의 카드로 표시합니다. 선정 기록 수, 이미지 수, 현재 화면 보유 사이트 수를 구별하고 개별 소재가 있는 사이트로 바로 이동합니다.
- 카드에 `현재 화면 보유` / `원본 소재 보유` / `선정 화면만 보유`를 표시합니다. 현재 화면 캡처는 29개 GDWEB 기록, 개별 소재는 174개 기록에 있습니다. 전체 19,143개 기록의 현재 화면을 수집했다는 의미가 아닙니다.
- 수집 버튼의 실제 CSS를 채움·라인·텍스트와 모서리 형태로 정규화했습니다. 빠른 탐색은 검색어·연도·지역을 유지하며, 결과가 없는 유형은 비활성화합니다.
- ZIP 저장 전 이미지 파일과 외부 링크 수를 알려 줍니다. 외부 원본에는 열어볼 수 있는 HTML 링크 목록과 출처 CSV를 제공합니다.
- 보관함 JSON 백업·복원은 수정 시간을 기준으로 병합합니다. 예전 경로 형식의 찜도 현재 키로 연결합니다. 백업에는 이미지 파일과 동기화 비밀 코드가 들어가지 않습니다.
- 프로필 주소 공유·새로고침·브라우저 뒤로 가기, 모바일 44px 주요 터치 영역, 작은 원본 비확대, 최근 본 이미지의 비율 보존을 지원합니다.

### 배포 카탈로그 생성

원본 JSON은 수집·유지보수용입니다. 브라우저는 `catalog/manifest.json`과 해당 컬렉션·연도의 목록만 읽고, 출처·CSS·이미지 분석 상세는 필요한 시점에 읽습니다. 내용 해시가 포함된 파일은 캐시하며 일부 목록 실패 시 성공한 자료를 먼저 보여 주고 재시도를 제공합니다.

```powershell
python analyze_gdweb.py
node build_catalog.mjs
node test_catalog.mjs
```

자료를 바꾼 후 위 명령으로 `catalog/`를 갱신해서 함께 배포하세요. 전체 라이브러리의 초기 JSON은 기존 약 37.2MB에서 약 23.8MB로 줄었고, GDWEB만 열 때는 약 9.2MB, 2026년만 열 때는 약 1.2MB입니다. 이미지와 폰트 전송은 제외한 압축 전 크기입니다. 최신 수치는 `catalog/build-report.json`에 기록됩니다.

## GDWEB 선정 사이트 컬렉션 (2026-10-16)

상단 **GDWEB 선정 사이트**를 누르거나 [공개 컬렉션](https://angrieta.github.io/favicon-save-Folder/?collection=gdweb&view=brands)으로 엽니다. GitHub Pages 배포 원본은 `landing` 브랜치의 루트입니다.
지디웹이 소개하는 개별 사이트를 **전체 321개 목록 페이지, 19,143개 선정 기록**으로 확장했습니다. 같은 사이트의 연도별 리뉴얼이나 PC·모바일 선정은 별도의 디자인 기록입니다. 중복 목록 ID는 제거했습니다.

| 구분 | 선정 기록 | 확인한 목록 페이지 |
| --- | ---: | ---: |
| 국내 웹 | 12,326 | 206 |
| 해외 웹 | 3,491 | 59 |
| 일본 웹 | 931 | 16 |
| 모바일 | 2,395 | 40 |

2005–2026년 연도 필터, 지역별 탐색, 최신순 정렬, 검색, 점진적 카드 로딩을 지원합니다. 전체 목록은 확인했지만 각 기록의 원본 이미지와 현행 사이트의 접속 가능 여부는 열람 시 확인합니다. 과거 사이트는 폐쇄되었거나 이미지가 없을 수 있으며 실패 시 재시도와 출처 링크를 제공합니다.

- 선정 당시 이미지 19,143건을 열람할 수 있는 목록과 기존 세부 소재 1,469개를 연결했습니다. 기존 36곳의 현재 PC·모바일 전체 캡처 45개, 첫 화면 50개, 버튼·CTA 102개 등은 보존했습니다. 모든 선정 기록에 현재 전체 페이지 캡처가 있는 것은 아닙니다.
- 공개 사이트는 `gdweb-static.json`에서 생성한 `catalog/`와 검증·수집된 정적 소재를 사용합니다. 선정 당시 원본은 GDWEB에서 필요할 때 읽습니다. 추가 수집 후 분할 카탈로그를 다시 생성해야 공개 사이트에 반영됩니다.
- 사이트별 디자인 포인트, 검색 가능한 스타일 태그, 실제 사용 글꼴, 선정일, 공식 사이트와 GDWEB 소개 링크
- 기존 찜·보드·비교·개별 저장에 연결, 사이트 단위 ZIP 및 GDWEB 출처를 포함한 CSV 내보내기
- 점검·로딩·모션으로 현재 캡처가 제한되는 사이트는 카드에 표시합니다. 선정 당시 이미지와 현재 화면은 별도 유형입니다. 30,000px를 넘는 현재 캡처는 일부 캡처로 표시합니다.

### 이미지 용량과 품질

새 아카이브 이미지는 필요할 때 읽고, 원본 바이트를 그대로 로컬 캐시합니다. 내용이 동일한 파일은 SHA-256으로 중복 저장하지 않습니다. 크게 보기·비교·다운로드는 원본 해상도를 사용합니다. GDWEB의 작은 158px 썸네일을 확대하지 않고, 원본에서 최대 960px 미리보기를 생성합니다. 미리보기는 표시 크기의 RMS 오차가 1.5/255 이하인 WebP만 채택하고 그렇지 않으면 무손실 WebP를 사용합니다. 화면 밖 카드는 지연 로딩하며, HTTP 캐시로 반복 전송을 줄입니다.

기존 36곳에 대해서는 PNG 419개를 변환 전후 RGBA 픽셀·해상도·색상 프로필을 대조한 뒤 더 작은 무손실 WebP로 교체했습니다. 이 기존 묶음의 원본은 약 384.4MB에서 약 328.4MB로 줄었고 미리보기는 별도 약 41.3MB입니다. 이는 확장된 전체 아카이브의 다운로드 용량을 뜻하지 않습니다.

미리보기는 표시 크기에서 비교한 오차가 작은 WebP만 사용하며, 조건을 만족하지 못하면 무손실 미리보기를 유지합니다. 작은 버튼은 목록에서 원본 픽셀 크기 이상으로 확대하지 않습니다.

목록과 출처는 `gdweb.json`, 전수 확인 기록은 `gdweb-index-report.json`, 기존 세부 파일은 `gdweb/`에 있습니다. 열람하며 추가한 이미지·소재는 `.gdweb-cache/`에 저장됩니다. 캐시된 소재도 새로고침 후 보관함·다운로드에서 사용할 수 있습니다. 기존 회사 자료와 사용자가 수집한 아이콘 데이터는 별도로 유지합니다.

```powershell
python index_gdweb.py --refresh
python enrich_gdweb.py
python export_gdweb_static.py
python serve_references.py --port 4173
```

공개 배포에는 기존 선정작 미리보기와 추가 수집한 원본·미리보기가 포함됩니다. 화면에 나타나는 카드만 지연 로딩합니다. 2026-10-16 보강으로 원본 자료 1,053개를 추가해 원본 카탈로그는 21,667개, 중복 정리 후 화면 목록은 21,666개입니다. 원사이트 링크 1,401개, 디자인 태그 보유 1,221개, 근거 자산이 있는 참고 팔레트 169개를 제공합니다. 신규 파일 순증은 약 153.84MiB이며 새 원본 424개는 RGBA 픽셀·ICC 프로파일 동등성을 검증했고 585개는 원본 바이트를 유지했습니다. 범위와 실패 내역은 `gdweb-enrichment-report.json`, 검증은 `gdweb-enrichment-verification.json`에 있습니다.

`index_gdweb.py`는 공개 목록을 확인하고 기존 수집 자료를 보존합니다. HTTP 수집·재개 방법은 [자료 유지보수 문서](docs/gdweb-data-maintenance.md)를 참고하세요. 2026년 558건 중 557건, 2025년 846건 중 844건에서 원사이트 주소를 확인했습니다. 공개 탐색은 정적으로 동작하며 로컬 API 수집·캐시 기능만 `serve_references.py`를 사용합니다(의존성: requests, beautifulsoup4, Pillow). 원본 저작권은 각 권리자에게 있습니다.

## 기존 컬렉션 수집 현황

<!-- stats:start -->
수집을 마친 뒤 `python library_stats.py`로 갱신합니다.
<!-- stats:end -->

같은 그림은 한 번만 보입니다. 완전히 같은 파일, 같은 회사 안에서 거의 같은 캡처(지각 해시), 최신 캡처와 첫 화면이 같은 예전 캡처는 정리 단계에서 빠집니다.

## 웹에서 할 수 있는 일

**보기**
- 이미지: 모든 자료를 한 화면에 펼쳐 보는 기본 보기, 썸네일 크기 S·M·L·XL
- 회사별: 회사 카드, 포인트 컬러, 회사별 전체 자료 모음
- 컬러: 회사마다 사이트에서 실제로 쓰는 메인·보조·포인트 컬러와 무채색. 색상 계열(빨강, 파랑 등)로 거르고 HEX를 눌러 복사
- 보관함: 찜한 이미지와 직접 만든 보드

**유형과 구성**
- 유형 탭: 레이아웃, 버튼, 배너, 로고, 메뉴·버튼 아이콘, 소셜 공유, 사진·콘텐츠, 그래픽, 앱 아이콘, 파비콘
- 레이아웃을 고르면 구성으로 다시 나눠 봄: 전체 페이지, 첫 화면, 헤더, 네비게이션(GNB, 메가메뉴, 모바일 햄버거 메뉴, 전체 메뉴), 섹션, 카드, 푸터, 플로팅(퀵메뉴, TOP 버튼, 챗봇, 하단 고정 바, 쿠키 배너), 팝업, 검색·폼, 탭
- 버튼을 고르면 스타일(채움·라인)과 모양(알약형·둥근 모서리·각진 모서리)으로 나눠 봄. 크게 보기에서 배경색, 글자색, 테두리, 모서리, 높이, 글자 크기를 확인하고 CSS로 복사

**필터**
- 업종 목록(여러 개 함께 선택), 지역(국내·해외), 기기(PC·모바일), 색상, 톤, 비율, 최소 가로 해상도, 파일 형식, 지난 버전 포함
- 검색: 회사명, 초성(ㄹㄷ), 영문 slug, 버튼 글자, 아이콘 용도. HEX 코드(예: `#FF5A1F`)를 넣으면 그 색과 가까운 자료를 찾음
- 정렬: 추천, 최근 캠페인, 해상도, 회사명, 무작위
- 필터 상태가 주소에 저장되어 새로고침하거나 링크를 공유해도 같은 화면이 열림

**크게 보기**
- ←/→ 이동, 체크·흰색·검정 배경, 원본 크기 보기
- 구성 요소는 전체 페이지 캡처 원본에서 해당 영역만 선명하게 보여 줌
- 대표 색상 팔레트, 회사 포인트 컬러, 같은 색으로 이미지 찾기
- 같은 회사 이미지, 비슷한 이미지(지각 해시·색감), 변천사(지난 버전)
- 이미지를 클립보드에 복사해 Figma에 바로 붙여넣기, 파일 저장, 출처 정보 복사

**모으기와 내보내기**
- 하트(찜)와 여러 개의 보드
- 여러 장 선택(Shift+클릭으로 범위 선택) 후 찜, 보드 추가, 나란히 비교(최대 6개), ZIP 저장, 출처 복사
- ZIP에는 `출처.csv`가 함께 들어감
- 동기화 코드로 다른 컴퓨터에서도 같은 찜 목록과 보드 사용

단축키는 화면 오른쪽 위 키보드 버튼에서 확인할 수 있습니다.

## 파일 구조

```text
assets/업종/회사-slug/          파비콘, OG, 로고, 배너, 참고 이미지 (reference_collector.py, add_companies.py)
layouts/업종/회사-slug/         전체 페이지 캡처 (날짜별)
  2026-09-29-pc.webp
  2026-09-29-mobile.webp
components/업종/회사-slug/      따로 찍은 구성 요소: 팝업, 플로팅, 열린 메뉴, 버튼(2배), 아이콘(3배)
thumbs/                         이미지 벽용 작은 썸네일 (build_library.py)
icons/업종/회사-slug/           예전 방식으로 모은 메뉴·버튼 아이콘
history/업종/회사-slug/         교체된 배너·로고·소셜 이미지

index.html, app.css, app.js     웹 화면
manifest.json, manifest.csv     회사 목록과 이미지 자산
components.json                 수집기가 남긴 구성 요소 원본 기록 (영역 좌표, 버튼 스타일, 사이트 색상)
layouts.json                    전체 페이지 캡처 목록
parts.json                      웹 화면이 읽는 정리된 구성 요소와 캡처 목록 (build_library.py가 생성)
brand_colors.json               회사별 포인트 컬러
analysis.json                   이미지별 대표 색상, 밝기, 채도, 투명 배경, 그래픽 여부
icons.json, history.json
```

헤더, 첫 화면, 섹션, 카드, 푸터, 검색·폼, 탭은 전체 페이지 캡처 위의 좌표로만 저장합니다. 같은 픽셀을 두 번 저장하지 않아 용량이 작고, 크게 보기에서는 원본 캡처에서 그 영역을 바로 잘라 보여 줍니다. 팝업, 플로팅, 열린 메뉴처럼 전체 캡처에 나오지 않는 상태만 따로 찍습니다.

## 로컬에서 보기

```powershell
python serve_references.py --port 4173
```

브라우저에서 `http://localhost:4173/`을 엽니다.

## 회사 추가와 수집

1. 회사 추가 (`company`, `slug`, `url`, `category`, `sub`, `region` 목록 JSON). 파비콘과 OG 이미지를 함께 받습니다.

   ```powershell
   python add_companies.py new_companies.json
   ```

2. 로고, 배너, 참고 이미지 (공식 사이트 첫 화면 HTML 기준)

   ```powershell
   python reference_collector.py --slugs-file slugs.txt --workers 12
   ```

3. 화면 구성 요소, 버튼, 아이콘, 사이트 색상 (설치된 Chrome 또는 Edge, Node.js 22 이상)

   ```powershell
   node collect_components.mjs --workers 6 --skip-existing
   node collect_components.mjs --company 롯데렌터카 --devices pc
   ```

   한 번 방문할 때 로드 팝업을 찍고 숨긴 뒤, 스크롤하며 지연 이미지와 플로팅 요소를 찍고, 화면 단위로 이어 붙인 전체 페이지를 저장합니다. 스크롤 연출이 있는 사이트도 실제 보이는 화면대로 남고, fullPage.js처럼 한 화면씩 넘어가는 사이트는 화면을 차례로 넘기며 찍습니다. PC에서는 메가메뉴(마우스 오버)와 전체 메뉴를, 모바일에서는 햄버거 메뉴를 열어 찍습니다.

4. 정리 (썸네일, 빈 캡처와 중복 제거, 포인트 컬러) 후 색상 분석

   ```powershell
   python build_library.py
   python analyze_assets.py
   python build_library.py --skip-assets
   ```

   수집기는 `components.json`과 `layouts.json`만, 정리 단계는 `parts.json`과 `brand_colors.json`만 씁니다. 그래서 수집 중에도 정리 단계를 돌릴 수 있습니다.

그 밖의 도구: `deep_reference_collector.py`(내부 페이지까지 심층 수집), `capture_layouts.mjs`(전체 페이지만 캡처), `collect_icons.mjs`와 `clean_icons.py`(아이콘만 수집·정리), `optimize_assets.py`(무손실 용량 줄이기), `library_stats.py`(수집 현황).

## 포인트 컬러를 정하는 방법

브라우저로 사이트를 열어 CSS 변수(`--primary`, `--brand`, `--point` 등), `theme-color`, 채움 버튼의 배경색, 강조 글자색, 넓은 유채색 배경, 링크 색을 모으고, 로고와 파비콘의 색을 더합니다. 비슷한 색은 묶고, 여러 근거에서 함께 나온 색에 가중치를 줍니다. 가장 강한 유채색이 메인, 충분히 다른 다음 색이 보조와 포인트가 됩니다. 근거가 CSS 변수 하나뿐이면(프레임워크 기본색일 가능성) 무채색 브랜드로 봅니다.

## 용량

- 전체 페이지는 WebP 품질 60, 따로 찍는 구성 요소는 품질 62, 버튼은 2배 크기에 품질 80
- 헤더·섹션·카드 등은 파일 없이 좌표로만 저장
- 이미지 벽은 가로 480px 이하 썸네일(`thumbs/`)을 먼저 불러오고, 크게 볼 때만 원본을 읽음
- OG 이미지는 가로 1200px 이하 WebP로 변환

## 출처와 사용 범위

모든 이미지의 권리는 각 회사와 원저작권자에게 있습니다. 이 저장소는 디자인 조사와 레퍼런스 확인을 위한 자료 모음이며, 상업적 재사용 전에는 각 출처의 이용 조건과 브랜드 가이드를 확인해야 합니다.
