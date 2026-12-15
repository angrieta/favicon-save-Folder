import { qaItems } from './qa-items.js';

const KEY = 'pubkit.qa.v1';
const groups = [...new Set(qaItems.map(item => item.group))];
const glyphs = ['layout','text-aa','devices','keyboard','cursor-click','person-arms-spread','gauge','package'];
const keys = qaItems.map(item => item.group + '/' + item.title);
const defaultProject = () => ({ name: '내 프로젝트', done: [] });
const icon = name => '<i class="ph ph-' + name + '" aria-hidden="true"></i>';
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
};

function readProjects(raw) {
  if (raw === null) return { current: 0, projects: [defaultProject()] };
  const { current, projects } = JSON.parse(raw);
  if (!Array.isArray(projects) || !Number.isInteger(current) || !projects[current]) throw Error('Invalid storage');
  return {
    current,
    projects: projects.map(({name, done}) => {
      if (typeof name !== 'string' || !name.trim() || !Array.isArray(done)) throw Error('Invalid project');
      return {name, done: keys.filter(key => done.includes(key))};
    })
  };
}

function markdown({name, done}) {
  const title = name.replace(/[\r\n]/g, ' ').replace(/[\\[\]*_`<>#~]/g, '\\$&');
  const lines = ['# ' + title + ' 납품 체크리스트', '', '확인 완료 ' + done.length + ' / ' + keys.length];
  for (const group of groups) {
    lines.push('', '## ' + group, '');
    qaItems.forEach((item, i) => {
      if (item.group !== group) return;
      lines.push('- [' + (done.includes(keys[i]) ? 'x' : ' ') + '] **' + item.title + '**  ', '  ' + item.how);
    });
  }
  return lines.join('\n') + '\n';
}

function download(project) {
  const link = document.createElement('a');
  const blob = new Blob([markdown(project)], { type: 'text/markdown;charset=utf-8' });
  link.href = URL.createObjectURL(blob);
  link.download = project.name.replace(/[<>:"/\\|?*]/g, '_') + '-체크리스트.md';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export function mountQA(host, { copy, toast }) {
  const root = make('div', 'delivery');
  root.innerHTML = `
    <div class="dl-bar">
      <div class="dl-project">
        <select aria-label="프로젝트 선택"></select>
        <button data-op="rename" aria-label="이름 변경" title="이름 변경">${icon('pencil-simple')}</button>
        <button data-op="delete" aria-label="프로젝트 삭제" title="프로젝트 삭제">${icon('trash')}</button>
        <button data-op="add">${icon('plus')}새 프로젝트</button>
      </div>
      <div class="dl-buttons">
        <button data-op="reset">${icon('arrow-counter-clockwise')}초기화</button>
        <button data-op="copy">${icon('copy')}목록 복사</button>
        <button data-op="export">${icon('download-simple')}Markdown 저장</button>
      </div>
    </div>
    <form class="dl-edit" hidden>
      <label for="dl-name"></label>
      <input id="dl-name" maxlength="60" autocomplete="off" aria-describedby="dl-error" placeholder="프로젝트 이름" required>
      <p class="dl-warning" id="dl-error" role="alert" hidden></p>
      <div>
        <button type="button" data-op="cancel">취소</button>
        <button type="submit" class="dl-submit">추가</button>
      </div>
    </form>
    <p class="dl-warning dl-storage" role="alert" hidden></p>
    <div class="dl-progress">
      <div>
        <strong aria-live="polite"></strong>
        <span>이 브라우저에 자동 저장</span>
      </div>
      <progress aria-label="프로젝트 전체 진행률" max="${keys.length}" value="0"></progress>
    </div>
    <div class="dl-body">
      <aside>
        <div class="dl-nav" role="group" aria-label="점검 분야"></div>
        <select class="dl-filter" aria-label="점검 분야 선택"></select>
      </aside>
      <div class="dl-content">
        <div class="dl-controls">
          <label><input type="checkbox">남은 항목만</label>
          <button data-op="next">다음 미완료 ${icon('arrow-right')}</button>
        </div>
        <div class="dl-list"></div>
        <p class="dl-complete" role="status" hidden></p>
      </div>
    </div>`;
  host.replaceChildren(root);
  const $ = selector => root.querySelector(selector);
  const projects = $('.dl-project select'), groupSelect = $('.dl-filter');
  const pending = $('.dl-controls input'), form = $('.dl-edit'), input = $('#dl-name');
  const error = $('#dl-error'), warning = $('.dl-storage'), status = $('.dl-complete');
  const btn = action => $('[data-op="' + action + '"]');
  let store, lastSaved, operation, group = '', cursor = -1;
  const current = () => store.projects[store.current];
  function caution(message) {
    warning.hidden = false;
    warning.textContent = message + ' 현재 작업은 목록 복사나 Markdown 저장으로 보관해 주세요.';
    $('.dl-progress span').textContent = '이 탭에만 유지';
  }
  try {
    lastSaved = localStorage.getItem(KEY);
    store = readProjects(lastSaved);
  } catch {
    store = readProjects(null);
    caution('브라우저의 프로젝트를 읽을 수 없습니다.');
  }

  function save() {
    if (!warning.hidden) return;
    try {
      if (localStorage.getItem(KEY) !== lastSaved) {
        caution('다른 탭에서 프로젝트가 바뀌어 자동 저장을 멈췄습니다.');
        return;
      }
      const next = JSON.stringify(store);
      localStorage.setItem(KEY, next);
      lastSaved = next;
    } catch {
      caution('브라우저에 저장할 수 없습니다.');
    }
  }

  const nav = ['', ...groups].map((name, index) => {
    const label = name || '전체 항목';
    const button = make('button');
    button.innerHTML = icon(glyphs[index - 1] || 'list-checks');
    const counter = make('small');
    button.append(label, counter);
    button.onclick = () => changeGroup(name);
    $('.dl-nav').append(button);
    const option = new Option(label, name);
    groupSelect.append(option);
    return {button, counter, option, name, label};
  });

  const sections = groups.map((name, index) => {
    const section = make('section');
    const heading = make('h2');
    const count = make('small');
    heading.append(make('span', '', String(index + 1).padStart(2, '0')), name, count);
    section.append(heading);
    $('.dl-list').append(section);
    return {name, section, count, rows: []};
  });

  const rows = qaItems.map(({group, title, how}, i) => {
    const section = sections[groups.indexOf(group)];
    const label = make('label', 'dl-item');
    const check = make('input');
    check.type = 'checkbox';
    check.setAttribute('aria-labelledby', 'dl-title-' + i);
    check.setAttribute('aria-describedby', 'dl-how-' + i);
    const titleNode = make('strong', '', title);
    const howNode = make('span', '', how);
    titleNode.id = 'dl-title-' + i;
    howNode.id = 'dl-how-' + i;
    const text = make('span');
    text.append(titleNode, howNode);
    label.append(check, text);
    const row = { group, label, check };
    section.rows.push(row);
    section.section.append(label);
    check.onchange = () => {
      const {done} = current();
      const wasFocused = document.activeElement === check;
      const at = done.indexOf(keys[i]);
      if (check.checked && at < 0) done.push(keys[i]);
      if (!check.checked && at >= 0) done.splice(at, 1);
      cursor = i;
      save();
      render();
      if (wasFocused && label.hidden) {
        const next = findNext();
        (next < 0 ? pending : rows[next].check).focus();
      }
    };
    return row;
  });

  function findNext() {
    for (let n = 1; n <= rows.length; n++) {
      const i = (cursor + n) % rows.length;
      if (!rows[i].label.hidden && !rows[i].check.checked) return i;
    }
    return -1;
  }

  function render() {
    const done = new Set(current().done);
    $('.dl-progress strong').textContent = done.size + ' / ' + rows.length + ' 완료 · ' +
      Math.round(done.size * 100 / rows.length) + '%';
    $('.dl-progress progress').value = done.size;
    rows.forEach(({group: name, label, check}, i) => {
      check.checked = done.has(keys[i]);
      label.hidden = (group && name !== group) || (pending.checked && check.checked);
    });
    const scores = new Map([['', done.size + '/' + rows.length]]);
    for (const {name, section, rows, count} of sections) {
      section.hidden = rows.every(row => row.label.hidden);
      const score = rows.filter(row => row.check.checked).length + '/' + rows.length;
      scores.set(name, score);
      count.textContent = score;
    }
    for (const {button, option, name, label, counter} of nav) {
      button.setAttribute('aria-pressed', String(group === name));
      counter.textContent = scores.get(name);
      option.textContent = label + '  ' + scores.get(name);
    }
    groupSelect.value = group;
    const complete = findNext() < 0;
    btn('next').disabled = complete;
    btn('reset').disabled = !done.size;
    btn('delete').disabled = store.projects.length === 1;
    status.hidden = !complete;
    status.textContent = done.size === rows.length
      ? '전체 항목을 확인했습니다. 점검 결과를 Markdown으로 저장할 수 있어요.'
      : '이 분야의 항목을 모두 확인했습니다. 다른 분야를 선택해 주세요.';
  }

  function changeGroup(name) {
    cursor = -1;
    group = name;
    render();
  }
  function showProject() {
    projects.replaceChildren(...store.projects.map(({name}, i) => new Option(name, String(i))));
    projects.value = String(store.current);
    form.hidden = true;
    pending.checked = false;
    changeGroup('');
  }
  projects.onchange = () => {
    store.current = Number(projects.value);
    save();
    showProject();
  };
  groupSelect.onchange = () => changeGroup(groupSelect.value);
  pending.onchange = render;
  btn('next').onclick = () => {
    const i = findNext();
    if (i === -1) return;
    cursor = i;
    rows[i].label.scrollIntoView({ block: 'center' });
    rows[i].check.focus({ preventScroll: true });
  };
  btn('export').onclick = () => download(current());
  btn('copy').onclick = () => copy(markdown(current()));

  const actions = {
    add: ['새 프로젝트 이름', '추가'],
    rename: ['프로젝트 이름 변경', '변경'],
    reset: ['의 모든 체크를 해제할까요?', '초기화'],
    delete: [' 프로젝트와 점검 기록을 삭제할까요?', '삭제']
  };
  for (const [type, [prompt, submit]] of Object.entries(actions)) {
    btn(type).onclick = () => {
      operation = type;
      const destructive = type === 'delete' || type === 'reset';
      form.hidden = false;
      error.hidden = true;
      input.hidden = input.disabled = destructive;
      input.value = type === 'rename' ? current().name : '';
      form.querySelector('label').textContent = destructive
        ? '‘' + current().name + '’' + prompt + ' 되돌릴 수 없습니다.' : prompt;
      $('.dl-submit').textContent = submit;
      $('.dl-submit').classList.toggle('dl-danger', destructive);
      if (destructive) btn('cancel').focus();
      else { input.focus(); input.select(); }
    };
  }
  btn('cancel').onclick = () => {
    form.hidden = true;
    btn(operation).focus();
  };
  form.onkeydown = event => {
    if (event.key === 'Escape' && !event.isComposing) btn('cancel').click();
  };
  form.onsubmit = event => {
    event.preventDefault();
    if (form.hidden) return;
    if (operation === 'delete') {
      if (store.projects.length <= 1) return;
      store.projects.splice(store.current, 1);
      store.current = Math.min(store.current, store.projects.length - 1);
    } else if (operation === 'reset') {
      current().done = [];
    } else {
      const name = input.value.trim();
      const duplicate = store.projects.some((p, i) => p.name === name &&
        (operation === 'add' || i !== store.current));
      if (!name || duplicate) {
        error.hidden = false;
        error.textContent = duplicate ? '이미 사용 중인 이름입니다.' : '이름을 입력해 주세요.';
        input.focus();
        return;
      }
      if (operation === 'add') store.current = store.projects.push({name, done: []}) - 1;
      else current().name = name;
    }
    save();
    const label = actions[operation][1];
    showProject();
    projects.focus();
    toast('프로젝트 ' + label + ' 완료');
  };
  showProject();
}
