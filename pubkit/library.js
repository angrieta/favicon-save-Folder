import {featured} from './featured.js';
import {examples} from './examples.js';
import {patterns} from './patterns.js';
import {workflows} from './workflows.js';
import {motion} from './motion.js';
import {cssOnly} from './css-only.js';
import {handbook as essentials} from './handbook.js';
import {moreGuide} from './guide-more.js';

export const handbook = [...essentials,...moreGuide];
const additions = new Set([...patterns,...workflows,...motion,...cssOnly,...moreGuide]);
export const isNew = item => additions.has(item);

// Keep different types of examples next to each other when browsing by recommendation.
function interleave(items) {
  const queues = new Map();
  for (const item of items) {
    if (!queues.has(item.category)) queues.set(item.category,[]);
    queues.get(item.category).push(item);
  }
  const result = [];
  while (result.length < items.length) {
    for (const queue of queues.values()) if (queue.length) result.push(queue.shift());
  }
  return result;
}
const first = 'field flow-seats headset fx-tilt collage ex-calendar artweek flow-cart fx-orbit navigation fx-donut stay'.split(' ');
const pool = [...featured,...examples,...patterns,...motion,...workflows,...cssOnly];
export const demos = [
  ...first.map(id => pool.find(item=>item.id===id)),
  ...interleave(pool.filter(item=>!first.includes(item.id)))
];

function project(id,title,image,brief,examples,reading,tools) {
  return {id,title,image,brief,examples:examples.split(' '),reading:reading.split(' '),tools:tools.split(' ')};
}
export const projects = [
  project('shop','브랜드 쇼핑몰','audio','상품 탐색부터 옵션 선택, 할인과 배송비 계산까지 연결해 보세요.',
    'headset flow-chips lamp flow-compare fx-pan flow-bundle flow-cart flow-coupon flow-delivery flow-ratings',
    'tip-thumbnail tip2-numeric-total tip2-live-result tip2-sizes-hint','object-fit ratio grid'),
  project('booking','숙소와 예약','room','객실을 소개하고 날짜와 인원에 맞춰 예약 금액을 보여 주세요.',
    'stay slides ex-calendar flow-stay flow-slots ex-counter fx-timeline dialog faq',
    'tip2-date-local tip-dialog tip2-decimal-step tip2-radio-group','ratio shadow radius'),
  project('festival','전시와 공연 예매','museum','포스터와 공연 회차를 보여 주고 관람객이 직접 좌석을 고르게 해 보세요.',
    'artweek ex-tabs flow-more flow-seats ex-counter ex-stepper flow-repeat fx-transfer',
    'tip2-horizontal-tabs tip2-touch-area tip2-toggle-state tip-safe-area','type contrast pattern'),
  project('portfolio','디자이너 포트폴리오','flower','작업 인덱스와 비대칭 그리드로 작품을 배치하고 전후 사진을 비교해 보세요.',
    'studio-index collage fx-iris ex-compare stack edge fx-spot fx-underline',
    'tip-art-direction tip-image-shift tip2-hover-jitter tip2-hero-priority','grid clip filter'),
  project('recruit','기업 소개와 채용','portrait','기업 성과와 직원 인터뷰를 소개하고 채용 공고에서 지원서로 이어 보세요.',
    'navigation fx-count voices jobs pure-counter flow-conditional flow-attachments flow-grapheme dialog',
    'tip2-file-upload tip-field-error tip2-outside-submit tip2-disabled-submit','spacing flex clamp'),
  project('mobile','모바일 서비스','citrus','손가락으로 탐색하기 편한 메뉴와 선택창, 로딩과 오류 상태를 구성하세요.',
    'flow-bottom flow-drawer snap fx-sheet fx-skeleton fx-retry ex-palette chat fx-heart',
    'tip-viewport-height tip-safe-area tip2-pan-lock tip2-sheet-height tip2-scroll-chain','radius gradient shadow'),
  project('campaign','캠페인 랜딩 페이지','tennis','첫 화면부터 스크롤에 맞춰 이미지와 문구에 움직임을 더해 보세요.',
    'field fx-letters fx-chapter fx-path ex-marquee fx-tilt fx-orbit buttons fx-flip',
    'tip-reduced-motion tip2-motion-stagger tip2-compose-transform tip2-scroll-reveal','transition transform text-shadow'),
  project('board','공공기관 게시판','studio','전체 메뉴부터 검색, 공지 고정, 첨부 파일과 모바일 목록까지 구성하세요.',
    'pure-skip flow-sitemap flow-crumb ex-board flow-pin flow-find flow-pages flow-cards flow-reader flow-comments',
    'tip-korean-ime tip2-table-heading tip-skip-link tip2-history-filter tip2-debounce-filter','truncate units contrast'),
  project('dashboard','데이터 대시보드','glass','수치에 맞는 차트를 고르고 필터와 편집이 가능한 관리 표를 붙여 보세요.',
    'fx-donut fx-bars fx-spark fx-heat fx-report fx-radar ex-table flow-bulk flow-columns flow-inline',
    'tip-tabular-nums tip-scroll-table tip2-natural-sort tip2-print-layout','color grid flex'),
  project('signup','회원가입과 프로필','lamp','필수 동의부터 입력 오류 안내와 프로필 사진 미리보기까지 설계하세요.',
    'flow-terms ex-form pure-floating flow-password fx-caps flow-phone flow-district flow-preview flow-tags',
    'tip-unwanted-submit tip-field-error tip2-validation-reset tip2-file-preview tip2-auto-next','contrast spacing radius'),
  project('magazine','온라인 매거진','fuji','긴 인터뷰와 사진, 각주를 작은 화면에서도 잘 읽히게 배치하세요.',
    'columns pure-shape edge sticky-aside flow-spy pure-footnotes flow-reader pure-switch',
    'tip-korean-wrap tip-line-height tip2-figma-tracking tip2-font-preload tip2-newlines','type clamp spacing'),
  project('responsive','반응형 페이지','coast','그리드와 컨테이너 크기를 바꾸면서 카드 정렬과 이미지 잘림을 점검하세요.',
    'split container footer-align pure-subgrid pure-ratio pure-shadows snap pricing',
    'tip-flex-overflow tip-grid-gap tip2-sidebar-card tip2-full-bleed tip2-overflow-finder','grid flex object-fit')
];
