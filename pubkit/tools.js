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
const defs = [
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
      rootSize, sample('이달의 전시'),
      slider('view', '미리볼 화면 너비', 900, 1, 20000, 'px', {
        bounds: s => ({ min: Math.max(1, Math.floor(s.from * .7)), max: Math.ceil(s.to * 1.2) })
      })
    ],
    validate(s) {
      if (s.to <= s.from) return ['to', '최대 화면 너비를 최소 너비보다 크게 입력하세요.'];
      if (s.high < s.low) return ['high', '최대 글자 크기를 최소 크기 이상으로 입력하세요.'];
    },
    calculate(s) {
      const slope = (s.high - s.low) / (s.to - s.from);
      const offset = s.low - slope * s.from;
      const body = round(offset / s.root, 7) + 'rem + ' + round(slope * 100, 7) + 'vw';
      const clamp = 'clamp(' + round(s.low / s.root, 7) + 'rem, ' + body + ', ' + round(s.high / s.root, 7) + 'rem)';
      const actual = Math.min(s.high, Math.max(s.low, slope * s.view + offset));
      return { selector: '.title', css: { 'font-size': clamp }, metric: s.view + 'px → ' + round(actual, 2) + 'px',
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
  }
];

function defaults(tool) {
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
  return { text, html };
}

// Preserve settings while moving between tools. No project content goes to a server.
const drafts = new Map();
let lastTool = defs[0].id;

export function mountTools(host, { copy }) {
  const root = document.createElement('div');
  root.className = 'pkt-workbench';
  const menu = Object.fromEntries(defs.map(tool => [tool.id, tool.label]));
  root.innerHTML = '<nav class="pkt-navigation" aria-label="CSS 도구 선택">' +
    defs.map(tool => '<button type="button" data-tool="' + tool.id + '">' + icon(tool.icon) + tool.label + '</button>').join('') +
    '<select aria-label="CSS 도구 선택">' + toOptions(menu, lastTool) + '</select></nav>' +
    '<div class="pkt-main"></div>';
  host.replaceChildren(root);
  const main = root.querySelector('.pkt-main');
  const menuSelect = root.querySelector('.pkt-navigation select');
  let tool, values, code;

  function show(id) {
    tool = defs.find(t => t.id === id);
    lastTool = id;
    menuSelect.value = id;
    root.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === id)));
    values = drafts.get(id) || defaults(tool);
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

  menuSelect.onchange = () => show(menuSelect.value);
  main.oninput = e => {
    const linked = e.target.dataset.link;
    if (linked) main.querySelector('[data-key="' + linked + '"]').value = e.target.value;
    update();
  };
  root.onclick = e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if (d.tool) show(d.tool);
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
  show(lastTool);
}
