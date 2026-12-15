// Each preview and its export use the same calculated values.
const round = (n, digits = 5) => String(Number(n.toFixed(digits)));
const px = n => round(n) + 'px';
const escapeHTML = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const icon = name => '<i class="ph ph-' + name + '" aria-hidden="true"></i>';
const number = (key, label, value, min, max, unit = 'px', extra = {}) =>
  ({ key, label, value, min, max, unit, type: 'number', ...extra });
const list = (key, label, options, extra = {}) =>
  ({ key, label, value: Object.keys(options)[0], options, type: 'list', ...extra });
const options = values => Object.fromEntries(values.map(v => [v, v]));
const color = (key, label, value, extra = {}) => ({ key, label, value, type: 'color', ...extra });
const slider = (key, label, value, min, max, unit = 'px', extra = {}) =>
  number(key, label, value, min, max, unit, { slider: true, wide: true, ...extra });
const sample = (value = '오늘의 서울') => ({ type: 'text', key: 'sample', label: '미리보기 문구', value, wide: true });
const rootSize = number('root', '1rem 기준', 16, 1, 200);
const fontWeight = list('weight', '굵기', {
  regular: '400 Regular', medium: '500 Medium', semibold: '600 SemiBold',
  bold: '700 Bold', heavy: '800 ExtraBold', black: '900 Black'
}, { value: 'bold' });

function reduceRatio(a, b) {
  let x = a, y = b;
  while (y) [x, y] = [y, x % y];
  return [a / x, b / x];
}

function normalizeHex(value) {
  let s = value.trim().replace(/^#/, '');
  if (s.length === 3) s = [...s].map(c => c + c).join('');
  return /^[\da-f]{6}$/i.test(s) ? '#' + s.toUpperCase() : '';
}

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
function contrast(a, b) {
  function luminance(hex) {
    const [r, g, blue] = rgb(hex).map(n => {
      const v = n / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * blue;
  }
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function applyStyle(style) {
  return escapeHTML(Object.entries(style).map(([key, value]) => key + ':' + value).join(';'));
}
const swap = (label, a, b) => ({ label, apply: values => ({ ...values, [a]: values[b], [b]: values[a] }) });
const blockCount = number('count', '항목 수', 6, 1, 36, '개', { integer: true });
function blocks(values, style, flex = false) {
  const items = Array.from({ length: values.count }, (_, i) => '<span>' + String(i + 1).padStart(2, '0') + '</span>');
  return '<div class="pkt-blocks ' + (flex ? 'pkt-flex' : '') + '" style="' + applyStyle(style) + '">' + items.join('') + '</div>';
}
const imageNames = { coast: '해안', alps: '눈 덮인 산', studio: '스튜디오', lamp: '조명' };
const photoField = list('photo', '미리보기 사진', imageNames, { wide: true });
const photo = (s, css) => '<img src="media/' + s.photo + '.webp" alt="' + imageNames[s.photo] +
  '" style="' + applyStyle(css) + '">';
const preset = (label, values) => ({ label, apply: s => ({ ...s, ...values }) });
const tile = css => '<div class="pkt-square" style="' + applyStyle(css) + '">' + icon('flower') + '</div>';
const channel = n => round(n, 5);
function hsl(hex) {
  const [r, g, b] = rgb(hex).map(n => n / 255);
  const high = Math.max(r, g, b), low = Math.min(r, g, b);
  const delta = high - low, light = (high + low) / 2;
  if (!delta) return '0 0% ' + channel(light * 100) + '%';
  const sat = delta / (1 - Math.abs(2 * light - 1));
  const sector = high === r ? (g - b) / delta : high === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return channel((sector * 60 + 360) % 360) + ' ' + channel(sat * 100) + '% ' + channel(light * 100) + '%';
}
function fluidValue({ from, to, low, high, root, view }) {
  const slope = (high - low) / (to - from);
  const offset = low - slope * from;
  const middle = round(offset / root, 7) + 'rem + ' + round(slope * 100, 7) + 'vw';
  const clamp = 'clamp(' + round(low / root, 7) + 'rem, ' + middle + ', ' + round(high / root, 7) + 'rem)';
  const actual = Math.min(high, Math.max(low, slope * view + offset));
  return { clamp, actual, metric: view + 'px → ' + round(actual, 2) + 'px' };
}
const screenWidth = slider('view', '미리볼 화면 너비', 900, 1, 20000, 'px', {
  bounds: s => ({ min: Math.max(1, Math.floor(s.from * .7)), max: Math.ceil(s.to * 1.2) })
});
export const defs = [
  {
    id: 'type', label: 'Figma 타이포그래피', icon: 'text-t',
    intro: '시안의 행간은 배수로, 자간은 글자 크기에 맞춰 em으로 바꿉니다.',
    fields: [
      number('size', '글자 크기', 42, 1, 400), fontWeight,
      number('line', '행간', 56, 0, 2000, ['px', '%']),
      number('spacing', '자간', -3, -100, 500, ['%', 'px']),
      list('unit', '출력 단위', options(['rem', 'px'])),
      { ...rootSize, when: s => s.unit === 'rem' },
      sample('오늘의 서울\nSeoul in Motion')
    ],
    calculate(s) {
      const weight = fontWeight.options[s.weight].slice(0, 3);
      const line = s.line / (s.lineUnit === 'px' ? s.size : 100);
      const tracking = s.spacing / (s.spacingUnit === 'px' ? s.size : 100);
      const css = {
        'font-size': s.unit === 'px' ? px(s.size) : round(s.size / s.root) + 'rem',
        'font-weight': weight, 'line-height': round(line), 'letter-spacing': round(tracking) + 'em'
      };
      const style = applyStyle({ ...css, 'font-size': px(s.size) });
      return { selector: '.title', css, metric: px(s.size) + ' / ' + px(line * s.size),
        preview: '<p class="pkt-type" style="' + style + '">' + escapeHTML(s.sample) + '</p>' };
    }
  },
  {
    id: 'clamp', label: '반응형 글자 크기', icon: 'arrows-out-line-horizontal',
    intro: '화면 너비 두 곳의 글자 크기를 지정하고 중간 크기를 직접 확인하세요.',
    fields: [
      number('from', '최소 화면 너비', 360, 1, 10000), number('to', '최대 화면 너비', 1440, 2, 20000),
      number('low', '최소 글자 크기', 24, 1, 400), number('high', '최대 글자 크기', 64, 1, 400),
      rootSize, sample('이달의 전시'), screenWidth
    ],
    validate(s) {
      if (s.to <= s.from) return ['to', '최대 화면 너비를 최소 너비보다 크게 입력하세요.'];
      if (s.high < s.low) return ['high', '최대 글자 크기를 최소 크기 이상으로 입력하세요.'];
    },
    calculate(s) {
      const { clamp, actual, metric } = fluidValue(s);
      return { selector: '.title', css: { 'font-size': clamp }, metric,
        preview: '<p class="pkt-type" style="font-weight:750;font-size:' + px(actual) + '">' + escapeHTML(s.sample) + '</p>' };
    }
  },
  {
    id: 'units', label: 'CSS 단위 변환', icon: 'ruler',
    intro: '요소 너비를 여섯 가지 단위로 바꿉니다. 결과를 누르면 해당 값만 복사됩니다.',
    fields: [
      number('amount', '입력값', 240, 0, 100000, ['px', 'rem', 'em', '%', 'vw', 'vh']),
      list('unit', '출력 단위', options(['rem', 'px', 'em', '%', 'vw', 'vh'])),
      rootSize, number('em', '요소 글자 크기', 16, 1, 1000),
      number('vw', '화면 너비', 1440, 1, 100000), number('vh', '화면 높이', 900, 1, 100000),
      number('container', '부모 콘텐츠 너비', 1200, 1, 100000, 'px', { wide: true })
    ],
    calculate(s) {
      const scale = { px: 1, rem: s.root, em: s.em, '%': s.container / 100, vw: s.vw / 100, vh: s.vh / 100 };
      const pixels = s.amount * scale[s.amountUnit];
      const convert = key => round(pixels / scale[key], 6) + key;
      const cells = Object.keys(scale).map(key => {
        const text = convert(key);
        return '<button type="button" data-value="' + text + '" aria-label="' + text + ' 복사"><b>' + text + '</b>' + icon('copy') + '</button>';
      });
      return { selector: '.box', css: { width: convert(s.unit) }, metric: px(pixels),
        preview: '<div class="pkt-units">' + cells.join('') + '</div>' };
    }
  },
  {
    id: 'contrast', label: '명도 대비 검사', icon: 'circle-half',
    intro: '단색 배경에서 글자색의 WCAG 명도 대비를 확인합니다.',
    fields: [color('text', '글자색', '#2D3530'), color('bg', '배경색', '#E1EDC3'), sample('나무가 만든 그늘')],
    actions: [swap('글자색과 배경색 맞바꾸기', 'text', 'bg')],
    hint: '큰 글자는 24px 이상, 굵은 글자는 약 18.7px 이상입니다. 판정에는 반올림 전 대비값을 사용합니다.',
    calculate(s) {
      const ratio = contrast(s.text, s.bg);
      const css = { color: s.text, 'background-color': s.bg };
      const grade = (level, target) => '<span>' + level + ' ' + target + '∶1 <strong class="pkt-' +
        (ratio >= target ? 'yes">통과' : 'no">미달') + '</strong></span>';
      return { selector: '.text', css, metric: round(ratio, 3) + '∶1',
        preview: '<div class="pkt-contrast"><div style="' + applyStyle(css) + '"><b>' + escapeHTML(s.sample) +
          '</b><span>햇빛 아래 시원한 산책길을 따라 걸어요.</span></div>' +
          '<p>일반 글자' + grade('AA', 4.5) + grade('AAA', 7) + '</p>' +
          '<p>큰 글자' + grade('AA', 3) + grade('AAA', 4.5) + '</p></div>' };
    }
  },
  {
    id: 'grid', label: '그리드 배치', icon: 'squares-four',
    intro: '고정 열 수 또는 최소 너비에 맞춰 열이 바뀌는 반응형 그리드를 만듭니다.',
    fields: [
      list('mode', '배치 방식', { fixed: '열 수 고정', auto: '자동 맞춤' }, { wide: true }),
      number('columns', '열 수', 3, 1, 12, '열', { integer: true, when: s => s.mode === 'fixed' }),
      number('min', '최소 열 너비', 160, 1, 3000, 'px', { when: s => s.mode === 'auto' }),
      blockCount, slider('row', '세로 간격', 12, 0, 100), slider('column', '가로 간격', 12, 0, 100)
    ],
    calculate(s) {
      const fixed = s.mode === 'fixed';
      const rule = fixed ? s.columns + ', minmax(0, 1fr)' : 'auto-fit, minmax(min(100%, ' + px(s.min) + '), 1fr)';
      const css = { display: 'grid', 'grid-template-columns': 'repeat(' + rule + ')', gap: px(s.row) + ' ' + px(s.column) };
      return { selector: '.grid', css, metric: fixed ? s.columns + '열' : '최소 ' + px(s.min), preview: blocks(s, css) };
    }
  },
  {
    id: 'flex', label: '플렉스 배치', icon: 'columns',
    intro: '축 방향과 정렬 규칙을 바꾸며 항목이 옮겨지는 모습을 확인하세요.',
    fields: [
      list('direction', '배치 방향', options(['row', 'row-reverse', 'column', 'column-reverse']), { wide: true }),
      list('justify', '주축 정렬', options(['space-between', 'flex-start', 'center', 'flex-end', 'space-around', 'space-evenly']), { wide: true }),
      list('align', '교차축 정렬', options(['center', 'flex-start', 'flex-end', 'stretch', 'baseline']), { wide: true }),
      list('wrap', '줄 바꿈', options(['wrap', 'nowrap', 'wrap-reverse'])), { ...blockCount, value: 4 },
      slider('gap', '항목 간격', 10, 0, 80)
    ],
    hint: '가로와 세로 정렬을 비교할 수 있도록 예제 영역의 높이는 240px로 설정했습니다.',
    calculate(s) {
      const css = { display: 'flex', 'flex-direction': s.direction, 'flex-wrap': s.wrap,
        'justify-content': s.justify, 'align-items': s.align, gap: px(s.gap) };
      return { selector: '.stack', css, metric: s.direction, preview: blocks(s, css, true) };
    }
  },
  {
    id: 'shadow', label: '그림자', icon: 'stack',
    intro: '그림자의 위치와 퍼짐을 미세하게 조절해 깊이를 표현합니다.',
    fields: [
      color('color', '그림자색', '#182236'), list('kind', '방향', { outer: '바깥쪽', inset: '안쪽' }),
      slider('x', '가로 이동', 0, -100, 100), slider('y', '세로 이동', 16, -100, 100),
      slider('blur', '흐림', 30, 0, 150), slider('spread', '확산', -8, -70, 100),
      slider('opacity', '불투명도', 28, 0, 100, '%')
    ],
    calculate(s) {
      const tone = 'rgb(' + rgb(s.color).join(' ') + ' / ' + s.opacity + '%)';
      const shape = (s.kind === 'inset' ? 'inset ' : '') + [s.x, s.y, s.blur, s.spread].map(px).join(' ');
      const css = { 'box-shadow': shape + ' ' + tone };
      return { selector: '.panel', css, metric: s.opacity + '%',
        preview: '<div class="pkt-shadow" style="' + applyStyle(css) + '">' + icon('stack') + '</div>' };
    }
  },
  {
    id: 'gradient', label: '그라디언트', icon: 'gradient',
    intro: '두세 가지 색상의 전환 위치와 각도를 조절합니다.',
    fields: [
      color('start', '시작 색상', '#FFEABA'), color('end', '끝 색상', '#513266'),
      list('mode', '색상 개수', { three: '3가지', two: '2가지' }),
      color('mid', '중간 색상', '#ED755F', { when: s => s.mode === 'three' }),
      slider('at', '중간 위치', 47, 0, 100, '%', { when: s => s.mode === 'three' }),
      slider('angle', '각도', 135, 0, 360, '°')
    ],
    actions: [swap('시작 색상과 끝 색상 맞바꾸기', 'start', 'end')],
    calculate(s) {
      const middle = s.mode === 'three' ? s.mid + ' ' + s.at + '%, ' : '';
      const css = { 'background-image': 'linear-gradient(' + s.angle + 'deg, ' + s.start + ' 0%, ' + middle + s.end + ' 100%)' };
      return { selector: '.banner', css, metric: s.angle + '°', preview: '<div class="pkt-gradient" style="' + applyStyle(css) + '"></div>' };
    }
  },
  {
    id: 'ratio', label: '화면 비율', icon: 'frame-corners',
    intro: '이미지 원본의 비율을 구하고 크기를 바꿨을 때의 치수를 계산합니다.',
    fields: [
      number('width', '원본 너비', 1920, 1, 100000, 'px', { integer: true }),
      number('height', '원본 높이', 1080, 1, 100000, 'px', { integer: true }),
      list('dim', '고정할 기준', { width: '너비', height: '높이' }),
      number('target', '변경 크기', 720, 1, 100000)
    ],
    actions: [[16,9], [4,3], [3,2], [1,1], [9,16]].map(([w,h]) =>
      ({ label: w + '∶' + h, apply: s => ({ ...s, width: w * 100, height: h * 100 }) })),
    calculate(s) {
      const [w, h] = reduceRatio(s.width, s.height);
      const factor = s.target / (s.dim === 'width' ? w : h);
      const metric = round(w * factor, 2) + ' × ' + round(h * factor, 2) + 'px';
      const css = { 'aspect-ratio': w + ' / ' + h, [s.dim]: px(s.target), [s.dim === 'width' ? 'height' : 'width']: 'auto' };
      const size = 'min(92%, ' + round(210 * w / h, 5) + 'px)';
      return { selector: '.frame', css, metric, preview: '<div class="pkt-ratio" style="width:' + size + ';aspect-ratio:' + css['aspect-ratio'] +
        '"><b>' + w + '∶' + h + '</b></div>' };
    }
  },
  {
    id: 'filter', label: '이미지 필터', icon: 'sliders-horizontal',
    intro: '명도, 대비와 채도를 조절합니다. 사진을 바꿔 같은 값이 다른 색에서 어떻게 보이는지 확인하세요.',
    fields: [
      photoField, slider('bright', '밝기', 104, 0, 250, '%'), slider('contrast', '대비', 108, 0, 250, '%'),
      slider('saturate', '채도', 120, 0, 300, '%'), slider('gray', '흑백', 0, 0, 100, '%'),
      slider('sepia', '세피아', 0, 0, 100, '%'), slider('blur', '흐림', 0, 0, 20)
    ],
    actions: [
      preset('원본', { bright:100, contrast:100, saturate:100, gray:0, sepia:0, blur:0 }),
      preset('흑백 필름', { bright:96, contrast:128, saturate:100, gray:100, sepia:6, blur:0 }),
      preset('따뜻한 오후', { bright:109, contrast:94, saturate:125, gray:0, sepia:32, blur:0 })
    ],
    calculate(s) {
      const parts = [
        ['brightness', s.bright, 100], ['contrast', s.contrast, 100], ['saturate', s.saturate, 100],
        ['grayscale', s.gray, 0], ['sepia', s.sepia, 0], ['blur', s.blur, 0]
      ].filter(([,v,initial]) => v !== initial);
      const filter = parts.map(([key, v]) => key + '(' + v + (key === 'blur' ? 'px' : '%') + ')').join(' ');
      const css = { filter: filter || 'none' };
      return { selector: '.photo', css, metric: parts.length ? '효과 ' + parts.length + '개' : '원본', preview: photo(s, css) };
    }
  },
  {
    id: 'text-shadow', label: '글자 그림자', icon: 'text-aa',
    intro: '글자와 바탕색을 정하고, 그림자의 방향과 강도를 조절하세요.',
    fields: [
      sample('Type Play'), color('text', '글자색', '#FFE3A8'), color('bg', '바탕색', '#A92E33'),
      color('shadow', '그림자색', '#581A31'), number('size', '글자 크기', 62, 4, 250),
      slider('x', '가로 이동', 4, -60, 60), slider('y', '세로 이동', 5, -60, 60),
      slider('blur', '흐림', 0, 0, 70), slider('opacity', '불투명도', 92, 0, 100, '%')
    ],
    actions: [
      preset('부드럽게', { x:0, y:7, blur:14, opacity:55 }),
      preset('인쇄 효과', { x:3, y:4, blur:0, opacity:94 }),
      preset('네온', { x:0, y:0, blur:20, opacity:100, bg:'#192733', text:'#FAFFE6', shadow:'#C3FF3C' })
    ],
    calculate(s) {
      const shade = 'rgb(' + rgb(s.shadow).join(' ') + ' / ' + s.opacity + '%)';
      const css = { 'font-size': px(s.size), color: s.text, 'background-color': s.bg,
        'text-shadow': [s.x,s.y,s.blur].map(px).join(' ') + ' ' + shade };
      return { selector: '.title', css, metric: px(s.blur) + ' 흐림',
        preview: '<div class="pkt-letter" style="' + applyStyle(css) + '"><span>' + escapeHTML(s.sample) + '</span></div>' };
    }
  },
  {
    id: 'radius', label: '모서리 반경', icon: 'corners-in',
    intro: '왼쪽 위부터 시계 방향으로 각 모서리를 조절하세요. 같은 값은 CSS 단축 속성으로 묶습니다.',
    fields: [
      list('unit', '반경 단위', options(['px','%'])), color('tone', '표면 색상', '#DE7045'),
      ...['왼쪽 위', '오른쪽 위', '오른쪽 아래', '왼쪽 아래'].map((label, i) =>
        slider('r' + i, label, [56,18,56,18][i], 0, 150, ''))
    ],
    actions: [
      preset('둥근 사각형', { unit:'px', r0:20, r1:20, r2:20, r3:20 }),
      preset('원', { unit:'%', r0:50, r1:50, r2:50, r3:50 }),
      preset('나뭇잎', { unit:'%', r0:72, r1:0, r2:72, r3:0 })
    ],
    calculate(s) {
      const radii = [s.r0,s.r1,s.r2,s.r3];
      if (s.r1 === s.r3) {
        radii.pop();
        if (s.r0 === s.r2) {
          radii.pop();
          if (s.r0 === s.r1) radii.pop();
        }
      }
      const radius = radii.map(v => v + s.unit).join(' ');
      const css = { 'border-radius': radius, 'background-color': s.tone };
      return { selector: '.surface', css, metric: radius, preview: tile(css) };
    }
  },
  {
    id: 'clip', label: '도형 마스크', icon: 'polygon',
    intro: '사진에서 보여 줄 영역을 정합니다. 요소의 크기가 달라져도 같은 비율로 잘립니다.',
    fields: [
      photoField,
      list('shape', '모양', { arch:'아치', circle:'원', diagonal:'사선', hex:'육각형', diamond:'마름모' }, { wide:true }),
      slider('x', '중심 가로 위치', 50, 0, 100, '%', { when:s=>s.shape==='circle' }),
      slider('y', '중심 세로 위치', 50, 0, 100, '%', { when:s=>s.shape==='circle' }),
      slider('radius', '반지름', 41, 5, 90, '%', { when:s=>s.shape==='circle' }),
      slider('curve', '아치 높이', 70, 0, 100, '%', { when:s=>s.shape==='arch' }),
      slider('inset', '잘라 낼 비율', 19, 0, 49, '%', { when:s=>['diagonal','hex'].includes(s.shape) })
    ],
    calculate(s) {
      const from = s.inset + '%', to = 100 - s.inset + '%';
      const shapes = {
        arch: 'inset(0 round 50% 50% 0 0 / ' + s.curve + '% ' + s.curve + '% 0 0)',
        circle: 'circle(' + s.radius + '% at ' + s.x + '% ' + s.y + '%)',
        diagonal: 'polygon(0 ' + from + ', 100% 0, 100% ' + to + ', 0 100%)',
        hex: 'polygon(' + from + ' 0, ' + to + ' 0, 100% 50%, ' + to + ' 100%, ' + from + ' 100%, 0 50%)',
        diamond: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)'
      };
      const css = { 'clip-path': shapes[s.shape] };
      return { selector: '.mask', css, metric: s.shape, preview: photo(s, css) };
    }
  },
  {
    id: 'transition', label: '전환 효과', icon: 'wave-sine',
    intro: '미리보기의 트랙을 눌러 이동 속도와 가속 곡선을 비교합니다.',
    fields: [
      list('ease', '속도 곡선', { 'ease-in-out':'ease-in-out', ease:'ease', linear:'linear',
        'ease-in':'ease-in', 'ease-out':'ease-out', custom:'cubic-bezier 직접 입력' }, { wide:true }),
      slider('duration', '진행 시간', 600, 0, 4000, 'ms'), slider('delay', '대기 시간', 0, 0, 2000, 'ms'),
      ...['x1','y1','x2','y2'].map((key, i) => number(key, key.toUpperCase(), [.22,.82,.3,1][i],
        i % 2 ? -3 : 0, i % 2 ? 3 : 1, '', { when:s=>s.ease==='custom' }))
    ],
    actions: [
      preset('부드러운 감속', { ease:'custom', x1:.2, y1:.8, x2:.2, y2:1 }),
      preset('바운스', { ease:'custom', x1:.34, y1:1.56, x2:.64, y2:1 })
    ],
    hint: '복사한 코드에서는 .track에 is-active 클래스를 붙이면 이동합니다. 기기의 모션 감소 설정을 따릅니다.',
    calculate(s) {
      const ease = s.ease === 'custom' ? 'cubic-bezier(' + [s.x1,s.y1,s.x2,s.y2].join(', ') + ')' : s.ease;
      const css = { width:'25%', transition:'transform ' + s.duration + 'ms ' + ease + ' ' + s.delay + 'ms' };
      const after = '.track.is-active .item { transform: translateX(300%); }\n@media (prefers-reduced-motion: reduce) {\n  .item { transition: none; }\n}';
      return { selector: '.item', css, after, metric: (s.duration + s.delay) + 'ms',
        preview: '<button class="pkt-track" data-play aria-pressed="false" type="button">' +
          '<span style="' + applyStyle(css) + '">→</span><b>눌러서 이동</b></button>' };
    }
  },
  {
    id: 'spacing', label: '반응형 여백', icon: 'arrows-out-cardinal',
    intro: '화면 너비에 따라 달라지는 여백을 clamp()로 바꿉니다. 색이 있는 띠가 계산된 여백입니다.',
    fields: [
      list('property', '적용 위치', { 'padding-block':'위아래 안쪽', 'padding-inline':'좌우 안쪽', gap:'항목 간격' }, { wide:true }),
      number('from', '최소 화면 너비', 360, 1, 10000), number('to', '최대 화면 너비', 1280, 2, 20000),
      number('low', '최소 여백', 16, 0, 300), number('high', '최대 여백', 72, 0, 300), rootSize, screenWidth
    ],
    validate(s) {
      if (s.to <= s.from) return ['to', '최대 화면 너비를 최소 너비보다 크게 입력하세요.'];
      if (s.high < s.low) return ['high', '최대 여백을 최소 여백 이상으로 입력하세요.'];
    },
    calculate(s) {
      const { clamp, actual, metric } = fluidValue(s);
      const css = { ...(s.property === 'gap' ? { display:'grid' } : {}), [s.property]:clamp };
      const style = applyStyle({ [s.property]:px(actual) });
      return { selector: '.section', css, metric,
        preview: '<div class="pkt-space" style="' + style + '"><span>01</span><span>02</span></div>' };
    }
  },
  {
    id: 'truncate', label: '여러 줄 말줄임', icon: 'text-align-left',
    intro: '한 줄과 여러 줄에 맞춰 적절한 말줄임 코드를 생성합니다. 상자의 너비와 실제 문구를 바꿔 보세요.',
    fields: [
      slider('lines', '최대 줄 수', 2, 1, 8, '줄', { integer:true }),
      slider('width', '상자 너비', 300, 80, 900), slider('font', '글자 크기', 18, 10, 50),
      sample('고요한 새벽, 커튼 사이로 들어오는 빛을 바라보다가 오늘은 조금 다른 길로 출근해야겠다는 생각을 했다. 작은 변화로 시작된 하루의 기록.')
    ],
    actions: [preset('한 줄', {lines:1}), preset('두 줄', {lines:2}), preset('세 줄', {lines:3})],
    calculate(s) {
      const rule = s.lines === 1 ? { display:'block', 'white-space':'nowrap', 'text-overflow':'ellipsis' } :
        { display:'-webkit-box', '-webkit-box-orient':'vertical', '-webkit-line-clamp':String(s.lines), 'overflow-wrap':'anywhere' };
      const css = { width:'min(100%, ' + px(s.width) + ')', 'font-size':px(s.font), 'line-height':'1.55', ...rule, overflow:'hidden' };
      return { selector: '.excerpt', css, metric:s.lines + '줄',
        preview:'<p class="pkt-excerpt" style="' + applyStyle(css) + '">' + escapeHTML(s.sample) + '</p>' };
    }
  },
  {
    id: 'pattern', label: '반복 배경 패턴', icon: 'dots-nine',
    intro: '이미지 없이 반복되는 점, 격자와 줄무늬 배경을 만듭니다.',
    fields: [
      list('type', '무늬', { dots:'점', grid:'격자', stripe:'사선' }, { wide:true }),
      color('fg', '무늬색', '#475C68'), color('bg', '배경색', '#E4EDE4'),
      slider('size', '반복 간격', 24, 3, 120), slider('width', '선 두께 또는 점 지름', 4, 1, 48),
      slider('angle', '각도', 45, 0, 180, '°', { when:s=>s.type==='stripe' })
    ],
    actions:[swap('무늬색과 배경색 맞바꾸기','fg','bg')],
    validate(s) { if (s.width >= s.size) return ['width', '두께와 지름은 반복 간격보다 작게 설정하세요.']; },
    calculate(s) {
      const stop = s.fg + ' 0 ' + px(s.width) + ', transparent ' + px(s.width);
      const layers = {
        dots:'radial-gradient(circle, ' + s.fg + ' ' + px(s.width/2) + ', transparent ' + px(s.width/2+.5) + ')',
        grid:'linear-gradient(90deg, ' + stop + '), linear-gradient(' + stop + ')',
        stripe:'repeating-linear-gradient(' + s.angle + 'deg, ' + stop + ' ' + px(s.size) + ')'
      };
      const css = { 'background-color':s.bg, 'background-image':layers[s.type] };
      if (s.type !== 'stripe') css['background-size'] = px(s.size) + ' ' + px(s.size);
      return { selector: '.pattern', css, metric:px(s.size),
        preview:'<div class="pkt-gradient" style="' + applyStyle(css) + '"></div>' };
    }
  },
  {
    id: 'transform', label: '이동과 회전', icon: 'perspective',
    intro: '기준점을 옮겨 회전, 크기와 기울기가 어떻게 달라지는지 확인하세요. 점선은 원래 자리입니다.',
    fields: [
      list('origin', '기준점', options(['center','top left','top right','bottom left','bottom right']), {wide:true}),
      slider('angle','회전', -15,-180,180,'°'), slider('scale','크기',100,10,200,'%'),
      slider('skew','가로 기울기',0,-60,60,'°'), slider('x','가로 이동',10,-160,160), slider('y','세로 이동',0,-120,120)
    ],
    actions:[preset('원래 위치', { angle:0, scale:100, skew:0, x:0, y:0 })],
    calculate(s) {
      const css = { 'transform-origin':s.origin, transform:'translate(' + px(s.x) + ', ' + px(s.y) +
        ') rotate(' + s.angle + 'deg) skewX(' + s.skew + 'deg) scale(' + round(s.scale / 100) + ')' };
      return { selector: '.item', css, metric:s.angle + '°',
        preview:'<div class="pkt-origin">' + tile(css) + '</div>' };
    }
  },
  {
    id: 'object-fit', label: '이미지 채우기', icon: 'crop',
    intro: '이미지의 가로세로 비율과 맞춤 방식을 정한 뒤 잘리는 부분의 위치를 조절합니다.',
    fields: [
      photoField, list('ratio','상자 비율',options(['1 / 1','16 / 9','4 / 3','3 / 4','9 / 16'])),
      list('fit','맞춤 방식',options(['cover','contain','fill','none','scale-down'])),
      slider('x','가로 위치',50,0,100,'%'), slider('y','세로 위치',50,0,100,'%')
    ],
    actions:[preset('좌상단', {x:0, y:0}),preset('중앙', {x:50, y:50}),preset('우하단', {x:100, y:100})],
    calculate(s) {
      const css = { width:'100%', height:'auto', 'aspect-ratio':s.ratio,
        'object-fit':s.fit, 'object-position':s.x + '% ' + s.y + '%' };
      const [w,h] = s.ratio.split(' / ').map(Number);
      return { selector: '.thumbnail', css, metric:s.fit,
        preview:'<div class="pkt-photo" style="width:' + px(244*w/h) + '">' + photo(s,css) + '</div>' };
    }
  },
  {
    id: 'color', label: '색상 코드 변환', icon: 'palette',
    intro: 'HEX를 입력하고 불투명도를 정하세요. 원하는 형식을 누르면 색상 값만 복사됩니다.',
    fields: [
      color('hex','기준색','#E06434'),list('output','출력 형식',options(['HEX','RGB','HSL'])),
      slider('opacity','불투명도',100,0,100,'%')
    ],
    actions:[preset('25%', {opacity:25}),preset('50%', {opacity:50}),preset('75%', {opacity:75}),preset('100%', {opacity:100})],
    calculate(s) {
      const alpha = s.opacity === 100 ? '' : ' / ' + s.opacity + '%';
      const suffix = s.opacity === 100 ? '' : Math.round(s.opacity * 255 / 100).toString(16).padStart(2,'0').toUpperCase();
      const codes = { HEX:s.hex + suffix, RGB:'rgb(' + rgb(s.hex).join(' ') + alpha + ')', HSL:'hsl(' + hsl(s.hex) + alpha + ')' };
      const palette = Object.values(codes).map(code => '<button type="button" data-value="' + code +
        '" aria-label="' + code + ' 복사">' + code + icon('copy') + '</button>').join('');
      return { selector: '.text', css:{ color:codes[s.output] }, metric:s.opacity + '%',
        preview:'<div class="pkt-swatch"><div style="--tone:' + codes[s.output] + '"></div>' + palette + '</div>' };
    }
  }
];

export function defaults(tool) {
  const data = {};
  for (const f of tool.fields) {
    data[f.key] = f.value;
    if (Array.isArray(f.unit)) data[f.key + 'Unit'] = f.unit[0];
  }
  return data;
}

const toOptions = (pairs, current) => Object.entries(pairs).map(([value, label]) =>
  '<option value="' + escapeHTML(value) + '"' + (value === current ? ' selected' : '') + '>' + escapeHTML(label) + '</option>').join('');

function renderField(f, values) {
  const value = escapeHTML(values[f.key]);
  const id = 'pkt-value-' + f.key;
  const key = 'id="' + id + '" data-key="' + f.key + '"';
  let control;
  if (f.type === 'color') {
    control = '<input aria-label="' + f.label + ' 선택" type="color" value="' + value + '" data-link="' + f.key + '">' +
      '<input ' + key + ' type="text" value="' + value + '" spellcheck="false" maxlength="7" required>';
  } else if (f.type === 'list') {
    control = '<select ' + key + '>' + toOptions(f.options, values[f.key]) + '</select>';
  } else if (f.type === 'text') {
    control = '<textarea ' + key + ' rows="2" maxlength="120">' + value + '</textarea>';
  } else {
    const unit = Array.isArray(f.unit) ?
      '<select class="pkt-unit" aria-label="' + f.label + ' 단위" data-key="' + f.key + 'Unit">' +
        toOptions(options(f.unit), values[f.key + 'Unit']) + '</select>' :
      '<span class="pkt-suffix">' + f.unit + '</span>';
    control = '<input ' + key + ' type="number" min="' + f.min + '" max="' + f.max +
      '" step="' + (f.integer ? 1 : 'any') + '" value="' + value + '" required>' + unit;
  }
  const range = f.slider ? '<input type="range" data-link="' + f.key + '" aria-label="' + f.label + ' 슬라이더" ' +
    'min="' + f.min + '" max="' + f.max + '" value="' + value + '">' : '';
  return '<div class="pkt-field' + (f.wide ? ' pkt-wide' : '') + (f.slider ? ' pkt-row' : '') +
    '" data-field="' + f.key + '"><label for="' + id + '" class="pkt-label">' + f.label + '</label>' + range +
    '<div class="pkt-input">' + control + '</div></div>';
}

function formatCode(result) {
  const { css, selector } = result;
  const entries = Object.entries(css);
  const text = selector + ' {\n' + entries.map(([k,v]) => '  ' + k + ': ' + v + ';').join('\n') + '\n}';
  const html = '<b>' + escapeHTML(selector) + '</b> {\n' +
    entries.map(([k,v]) => '  <span>' + escapeHTML(k) + '</span>: ' + escapeHTML(v) + ';').join('\n') + '\n}';
  const extra = result.after ? '\n' + result.after : '';
  return { text:text + extra, html:html + escapeHTML(extra) };
}

// Preserve settings while moving between tools. No project content goes to a server.
const drafts = new Map();
let lastTool = defs[0].id;
const groups = [
  ['텍스트', ['type', 'clamp', 'truncate', 'text-shadow']],
  ['레이아웃', ['units', 'spacing', 'grid', 'flex', 'ratio']],
  ['색과 배경', ['color', 'contrast', 'gradient', 'pattern']],
  ['이미지', ['object-fit', 'filter', 'clip']],
  ['효과와 모션', ['shadow', 'radius', 'transform', 'transition']]
].map(([label, ids]) => ({ label, tools:ids.map(id => defs.find(tool => tool.id === id)) }));

export function mountTools(host, { copy }) {
  const root = document.createElement('div');
  root.className = 'pkt-workbench';
  const sections = groups.map(({label,tools}) => '<details><summary>' + label + icon('caret-down') + '</summary>' +
    tools.map(tool => '<button type="button" data-tool="' + tool.id + '">' + icon(tool.icon) + tool.label + '</button>').join('') +
    '</details>').join('');
  const groupedOptions = groups.map(({label,tools}) => '<optgroup label="' + label + '">' +
    toOptions(Object.fromEntries(tools.map(t => [t.id, t.label])), lastTool) + '</optgroup>').join('');
  root.innerHTML = '<nav class="pkt-navigation" aria-label="CSS 도구 선택">' +
    sections + '<select aria-label="CSS 도구 선택">' + groupedOptions + '</select></nav>' +
    '<div class="pkt-main"></div>';
  host.replaceChildren(root);
  const main = root.querySelector('.pkt-main');
  const menuSelect = root.querySelector('.pkt-navigation select');
  let tool, values, code;

  function show(id) {
    tool = defs.find(t => t.id === (id || lastTool)) || defs[0];
    lastTool = tool.id;
    menuSelect.value = tool.id;
    root.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === tool.id)));
    root.querySelectorAll('details').forEach(section => {
      section.open = !!section.querySelector('[aria-pressed="true"]');
    });
    values = drafts.get(tool.id) || defaults(tool);
    const actions = (tool.actions || []).map(({ label }, index) =>
      '<button type="button" data-preset="' + index + '">' + label + '</button>').join('');
    main.innerHTML =
      '<div class="pkt-heading"><div><h2>' + tool.label + '</h2><p>' + tool.intro + '</p></div>' +
      '<button type="button" data-reset>' + icon('arrow-counter-clockwise') + '초기화</button></div>' +
      '<div class="pkt-panels"><section class="pkt-preview">' +
      '<header><h3>미리보기</h3><output></output></header>' +
      '<div class="pkt-stage" data-kind="' + tool.id + '"></div></section>' +
      '<section class="pkt-controls" aria-label="속성 설정"><h3>속성 설정</h3>' +
      '<div class="pkt-fields">' + tool.fields.map(f => renderField(f, values)).join('') + '</div>' +
      '<p class="pkt-message" role="alert"></p>' + (actions ? '<div class="pkt-presets">' + actions + '</div>' : '') +
      (tool.hint ? '<p class="pkt-hint">' + tool.hint + '</p>' : '') + '</section>' +
      '<section class="pkt-code"><header><h3>CSS</h3><button type="button" data-copy>' +
      icon('copy') + '코드 복사</button></header><pre><code></code></pre></section></div>';
    update();
  }

  function update() {
    const data = { ...values };
    let invalid;
    const fields = main.querySelectorAll('[data-field]');
    tool.fields.forEach((field, index) => {
      const wrap = fields[index];
      const key = field.key;
      const control = wrap.querySelector('[data-key]');
      control.removeAttribute('aria-invalid');
      wrap.hidden = field.when ? !field.when(data) : false;
      if (wrap.hidden) return;
      const secondary = wrap.querySelector('[data-link]');
      if (field.type === 'number') {
        let { min, max } = field;
        if (field.bounds && !invalid) {
          const dynamic = field.bounds(data);
          if (dynamic.max >= dynamic.min && (dynamic.min !== Number(control.min) || dynamic.max !== Number(control.max))) {
            min = dynamic.min;
            max = dynamic.max;
            secondary.min = control.min = min;
            secondary.max = control.max = max;
            if (Number.isFinite(control.valueAsNumber)) control.value = Math.min(max, Math.max(min, control.valueAsNumber));
          }
        }
        min = Number(control.min);
        max = Number(control.max);
        const n = control.valueAsNumber;
        if (!Number.isFinite(n) || n < min || n > max || (field.integer && !Number.isInteger(n))) {
          invalid ??= [key, field.label + ' 항목에 ' + min + '에서 ' + max + ' 사이의 ' + (field.integer ? '정수' : '숫자') + '를 입력하세요.'];
        } else {
          data[key] = n;
          if (secondary) secondary.value = n;
        }
        if (Array.isArray(field.unit)) data[key + 'Unit'] = wrap.querySelector('select').value;
      } else if (field.type === 'color') {
        const hex = normalizeHex(control.value);
        if (hex) data[key] = secondary.value = hex;
        else invalid ??= [key, field.label + ' 항목에 3자리 또는 6자리 HEX 코드를 입력하세요.'];
      } else data[key] = control.value;
    });
    invalid ??= tool.validate?.(data);
    main.querySelector('.pkt-message').textContent = invalid?.[1] || '';
    main.querySelector('[data-copy]').disabled = !!invalid;
    main.querySelector('.pkt-preview').inert = !!invalid;
    if (invalid) {
      main.querySelector('[data-key="' + invalid[0] + '"]').setAttribute('aria-invalid', 'true');
      main.querySelector('output').textContent = '입력값 확인';
      return;
    }
    values = data;
    drafts.set(tool.id, values);
    const result = tool.calculate(values);
    const formatted = formatCode(result);
    code = formatted.text;
    main.querySelector('code').innerHTML = formatted.html;
    main.querySelector('.pkt-stage').innerHTML = result.preview;
    main.querySelector('output').textContent = result.metric;
  }

  function navigate(id) {
    if (location.hash !== '#tools/' + id) location.hash = 'tools/' + id;
  }
  menuSelect.onchange = () => navigate(menuSelect.value);
  root.querySelectorAll('details').forEach(group => {
    group.ontoggle = () => {
      if (group.open) root.querySelectorAll('details').forEach(el => {
        if (el !== group) el.open = false;
      });
    };
  });
  main.oninput = e => {
    const linked = e.target.dataset.link;
    if (linked) main.querySelector('[data-key="' + linked + '"]').value = e.target.value;
    update();
  };
  root.onclick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if (d.tool) navigate(d.tool);
    else if ('play' in d) {
      const active = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(active));
      btn.querySelector('span').textContent = active ? '←' : '→';
      btn.querySelector('b').textContent = active ? '눌러서 복귀' : '눌러서 이동';
    }
    else if (d.value) copy(d.value);
    else if ('copy' in d) copy(code);
    else if ('reset' in d) {
      drafts.delete(tool.id);
      show(tool.id);
      main.querySelector('[data-reset]').focus({ preventScroll: true });
    } else if ('preset' in d) {
      drafts.set(tool.id, tool.actions[Number(d.preset)].apply(values));
      show(tool.id);
      main.querySelector('[data-preset="' + d.preset + '"]').focus({ preventScroll: true });
    }
  };
  show(location.hash.match(/^#tools\/([^/?]+)/)?.[1]);
  return show;
}
