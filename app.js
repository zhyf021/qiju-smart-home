'use strict';

// 图标只使用本地 SVG 路径，继承设备的状态色。
const paths = {
  bolt: '<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
  pulse: '<path d="M2 13h5l3.5-10 4 18 3-10H22"/>',
  ranking: '<path d="M3 4v16h18M7 6h13M7 11h9M7 16h5"/>',
  spark: '<path d="M9.5 4C8.3 10.2 7.2 11.3 1.8 12.5c5.4 1.1 6.5 2.3 7.7 8.5 1.2-6.2 2.3-7.4 7.7-8.5C11.8 11.3 10.7 10.2 9.5 4ZM18.5 2v6m-3-3h6M19 16v5m-2.5-2.5h5"/>',
  enter: '<path d="M20 5v7a2 2 0 0 1-2 2H4m5-5-5 5 5 5" stroke-width="2.2"/>',
  alert: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6m0 3v.2"/>',
  settings: '<path d="m9.5 4 .6-2h3.8l.6 2 2.8 1.6 2-.5 1.9 3.3-1.5 1.5v4.2l1.5 1.5-1.9 3.3-2-.5-2.8 1.6-.6 2h-3.8l-.6-2-2.8-1.6-2 .5-1.9-3.3 1.5-1.5V9.9L2.8 8.4l1.9-3.3 2 .5z"/><circle cx="12" cy="12" r="3.5"/>',
  home: '<path d="m3 10 9-7.5 9 7.5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 16h6"/>',
  away: '<path d="M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6m-2 9h12m-4-4 4 4-4 4"/>',
  moon: '<path d="M20.8 14.1A9.2 9.2 0 0 1 9.9 3.2 9.2 9.2 0 1 0 20.8 14z"/>',
  film: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m10.3 9 4.5 3-4.5 3z"/>',
  thermo: '<path d="M9 13.2V5a3 3 0 1 1 6 0v8.2a5 5 0 1 1-6 0zM12 9v8"/><circle cx="12" cy="17" r="1"/>',
  drop: '<path d="M12 2s-7 8-7 12a7 7 0 0 0 14 0c0-4-7-12-7-12z"/>',
  bulb: '<path d="M9 17h6c0-3.2 4-3.7 4-8a7 7 0 1 0-14 0c0 4.3 4 4.8 4 8ZM9.5 20h5M11 22h2"/>',
  ac: '<rect x="2" y="3.5" width="20" height="11" rx="2.6"/><path d="M5.2 14v-3h13.6v3M16 7h2M8 17.3q0 2.7-2 2.7m6-2.7V21m4-3.7q0 2.7 2 2.7"/>',
  curtain: '<path d="M2 4h20M4 4v16h5c0-3.4-1.9-6-1.9-6S11 11 11 4m9 0v16h-5c0-3.4 1.9-6 1.9-6S13 11 13 4M4 14h3m10 0h3"/>',
  robot: '<circle cx="12" cy="12" r="9.4"/><circle cx="12" cy="9.2" r="2.1"/><path d="M3.4 15.4q8.6 2.1 17.2 0M11 19h2"/>',
  power: '<path d="M12 2v10m-5-7a9 9 0 1 0 10 0"/>',
  snow: '<path d="M12 2v20M3.4 7l17.2 10M3.4 17l17.2-10M9 4l3 2 3-2M9 20l3-2 3 2M3.6 10.5 7 9 6.9 5.5m10.2 13L17 15l3.4-1.5M3.6 13.5 7 15l-.1 3.5M17.1 5.5 17 9l3.4 1.5"/>',
  plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  check: '<path d="m5.5 12 4.25 4.3L19 7" stroke-width="2.4"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>', arrow: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="M6.5 5.1a.8.8 0 0 1 1.2-.7l12 7a.72.72 0 0 1 0 1.2l-12 7a.8.8 0 0 1-1.2-.7z"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  reset: '<path d="M3 5v6h6m-6 0a9 9 0 1 1 2 7"/>',
  sliders: '<path d="M3 6h4m4 0h10M3 18h9m4 0h5M3 12h11m4 0h3"/><circle cx="9" cy="6" r="2.1"/><circle cx="16" cy="12" r="2.1"/><circle cx="14" cy="18" r="2.1"/>',
};
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
}
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const rooms = [
  { name: '客厅', id: 'living', temp: 24, humidity: 48, windowCenter: 25.6, windowWidth: 26 },
  { name: '卧室', id: 'bedroom', temp: 25, humidity: 52, windowCenter: 28, windowWidth: 29 },
  { name: '厨房', id: 'kitchen', temp: 26, humidity: 55, windowCenter: 26.9, windowWidth: 21 },
  { name: '书房', id: 'study', temp: 24, humidity: 46, windowCenter: 25, windowWidth: 25.5 },
];
const devices = [
  { key: 'light', name: '灯光', icon: 'bulb', theme: 'lamp' },
  { key: 'ac', name: '空调', icon: 'ac', theme: 'air' },
  { key: 'curtain', name: '窗帘', icon: 'curtain', theme: 'drapes' },
  { key: 'robot', name: '扫地机器人', icon: 'robot', theme: 'robot' },
];
const panel = $('.panel');
const settings = $('#settings');
const compact = matchMedia('(max-width: 1020px)');
const storageKey = 'qiju.home.v1';
let selected = 0;
let remember = true;
let canSave = true;
let still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function home() {
  return [
    { light: true, brightness: 80, kelvin: 3500, ac: true, temp: 24, curtain: 65, robot: false },
    { light: false, brightness: 45, kelvin: 3000, ac: true, temp: 25, curtain: 30, robot: false },
    { light: true, brightness: 90, kelvin: 5300, ac: false, temp: 26, curtain: 100, robot: false },
    { light: true, brightness: 70, kelvin: 3800, ac: false, temp: 24, curtain: 50, robot: false },
  ];
}
const off = { light: false, ac: false, curtain: 0, robot: false };
const away = () => home().map(room => ({ ...room, ...off }));
const scenes = {
  home: { rooms: home(), focus: 0, message: '回家模式已开启，已恢复日常设置' },
  movie: { rooms: away(), focus: 0, message: '观影模式已开启，客厅灯光 18%，窗帘已关' },
  sleep: { rooms: away(), focus: 1, message: '睡眠模式已开启，卧室关灯，空调 24°C' },
  away: { rooms: away(), focus: 0, message: '离家模式已开启，全屋设备已关闭' },
};
Object.assign(scenes.movie.rooms[0], { light: true, brightness: 18, kelvin: 2700, ac: true });
Object.assign(scenes.sleep.rooms[1], { ac: true, temp: 24 });
let states = home();

function validRoom(r) {
  const inRange = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;
  return r && ['light', 'ac', 'robot'].every(k => typeof r[k] === 'boolean') &&
    inRange(r.brightness, 1, 100) && inRange(r.kelvin, 2700, 6500) && r.kelvin % 100 === 0 &&
    inRange(r.temp, 16, 30) && inRange(r.curtain, 0, 100);
}
function loadState() {
  let raw;
  try { raw = localStorage.getItem(storageKey); }
  catch { canSave = remember = false; return; }
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    if (typeof saved.still === 'boolean') still = saved.still;
    remember = saved.remember !== false;
    if (remember && Array.isArray(saved.rooms) && saved.rooms.length === rooms.length && saved.rooms.every(validRoom)) {
      states = saved.rooms;
    }
  } catch { /* 本地记录损坏时沿用初始状态。 */ }
}
function save() {
  if (!canSave) return;
  try { localStorage.setItem(storageKey, JSON.stringify({ remember, still, rooms: remember ? states : null })); }
  catch { canSave = remember = false; showPreferences(); }
}
function showPreferences() {
  document.documentElement.classList.toggle('still', still);
  $('#still').setAttribute('aria-checked', still);
  $('#remember').setAttribute('aria-checked', remember);
  $('#remember').disabled = !canSave;
  if (!canSave) $('#memory-info').textContent = '当前浏览器限制了本地存储，状态仅在本次有效';
}
let noticeTimeout;
function notify(message) {
  const notice = $('#notice');
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => notice.classList.remove('visible'), 1800);
}

const embeddedArt = JSON.parse($('#room-art')?.textContent || '{}');
function roomImage(file) {
  return embeddedArt[file] || 'assets/' + file;
}
function artwork(room) {
  // 两组光照分别叠加窗帘图层。窗帘的投影位置与各房间的窗户对齐。
  const layers = ['night', 'light'].map(mode => {
    const src = room.id + '-' + mode;
    return '<span class="' + mode + '"><img alt="" src="' + roomImage(src + '.webp') + '">' +
      '<img class="fabric" alt="" src="' + roomImage(src + '-closed.webp') + '"></span>';
  });
  return '<span class="art" aria-hidden="true">' + layers.join('') + '<span class="vacuum"></span></span>';
}
function makeCard(room, i) {
  const card = document.createElement('article');
  card.className = 'room';
  const quick = devices.map(d =>
    '<button class="quick ' + d.theme + '" data-device="' + d.key + '" aria-label="' + room.name + d.name + '">' + icon(d.icon) + '</button>'
  );
  card.innerHTML = '<button class="choose" aria-label="控制' + room.name + '">' + artwork(room) +
      '<span class="room-info"><strong>' + room.name + '</strong>' +
      '<span class="climate">' + icon('thermo') + '<span class="room-temp"></span>' +
      icon('drop') + room.humidity + '%</span></span>' +
      '<span class="selected-mark">' + icon('check') + '</span><span class="more">' + icon('arrow') + '</span>' +
    '</button><div class="quick-actions">' + quick.join('') + '</div>' +
    '<svg class="filters" aria-hidden="true"><filter id="tone-' + room.id + '" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></svg>';
  card.querySelector('.light').style.filter = 'url(#tone-' + room.id + ')';
  card.querySelector('.choose').onclick = () => {
    selected = i;
    render();
    if (compact.matches) {
      panel.showModal();
      panel.scrollTop = 0;
    }
  };
  card.querySelectorAll('.quick').forEach((button, index) => {
    button.onclick = () => {
      selected = i;
      toggle(button.dataset.device);
      if (compact.matches) notify(room.name + ' · ' + describe(states[i], devices[index]));
    };
  });
  $('.floor').append(card);
  return card;
}
function describe(state, device) {
  const value = state[device.key];
  if (device.key === 'robot') return value ? '正在清扫' : '扫地机器人待机中';
  if (!value) return device.name + '已关闭';
  if (device.key === 'light') return '灯光亮度 ' + state.brightness + '%';
  if (device.key === 'ac') return '空调制冷 ' + state.temp + '°C';
  return '窗帘已打开 ' + state.curtain + '%';
}
function renderArt(card, room, state) {
  const { light, brightness, kelvin, curtain, robot } = state;
  const level = light ? brightness / 100 : 0;
  const warm = Math.max(0, (3500 - kelvin) / 800);
  const cool = Math.max(0, (kelvin - 3500) / 3000);
  const red = 1.02 + warm * .09 - cool * .24;
  const green = 1 - warm * .14 + cool * .04;
  const blue = 1 - warm * .34 + cool * .44;
  const values = [red,0,0,0,0, 0,green,0,0,0, 0,0,blue,0,0, 0,0,0,1,0].join(' ');
  const filter = card.querySelector('feColorMatrix');
  if (filter.getAttribute('values') !== values) filter.setAttribute('values', values);
  const halfGap = room.windowWidth * curtain / 200;
  const style = card.style;
  style.setProperty('--left', room.windowCenter - halfGap + '%');
  style.setProperty('--right', room.windowCenter + halfGap + '%');
  style.setProperty('--daylight', .84 + .18 * curtain / 100 + .09 * level);
  style.setProperty('--lit', Math.pow(level, .55));
  const tint = [255 - 145 * cool, 174 - 48 * warm + 10 * cool, 85 - 20 * warm + 170 * cool];
  style.setProperty('--ambience', light ? 'rgb(' + tint.join(' ') + ' / ' + (.05 + level * .23) + ')' : '#6592d51f');
  card.classList.toggle('cleaning', robot);
}
function renderCard(card, i, updateAll) {
  const room = rooms[i], state = states[i];
  card.classList.toggle('chosen', selected === i);
  card.querySelector('.choose').setAttribute('aria-pressed', selected === i);
  if (!updateAll && selected !== i) return;
  card.querySelector('.room-temp').textContent = (state.ac ? state.temp : room.temp) + '°C';
  renderArt(card, room, state);
  card.querySelectorAll('.quick').forEach((button, j) => {
    button.setAttribute('aria-pressed', Boolean(state[devices[j].key]));
    button.title = describe(state, devices[j]);
  });
}
function slider(id, value, unit) {
  const input = document.getElementById(id);
  if (input.valueAsNumber !== value) input.value = value;
  input.style.setProperty('--value', value + '%');
  input.setAttribute('aria-valuetext', value + unit);
  $('output[for="' + id + '"]').value = value + unit;
}
function renderPanel() {
  const state = states[selected];
  const title = rooms[selected].name + '控制';
  if ($('#panel-title').textContent !== title) $('#panel-title').innerHTML = icon('sliders') + title;
  if (compact.matches) {
    const preview = $('.preview');
    const card = cards[selected];
    if (preview.dataset.room !== rooms[selected].id) {
      preview.dataset.room = rooms[selected].id;
      preview.replaceChildren(card.querySelector('.art').cloneNode(true));
    }
    preview.style.cssText = card.style.cssText;
    preview.classList.toggle('cleaning', state.robot);
    const climate = card.querySelector('.climate');
    if ($('#panel-climate').textContent !== climate.textContent) $('#panel-climate').innerHTML = climate.innerHTML;
  }
  $('#all-off').disabled = !devices.some(d => state[d.key]);
  $('#light-switch').setAttribute('aria-checked', state.light);
  slider('brightness', state.light ? state.brightness : 0, '%');
  slider('kelvin', state.kelvin, 'K');
  $('#air-switch').setAttribute('aria-checked', state.ac);
  $('#ac-mode span').textContent = state.ac ? '制冷' : '已关闭';
  $('#ac-mode').classList.toggle('idle', !state.ac);
  if ($('#setpoint').textContent !== state.temp + '°C') $('#setpoint').innerHTML = state.temp + '<small>°C</small>';
  $('#minus').disabled = state.temp <= 16;
  $('#plus').disabled = state.temp >= 30;
  slider('curtain', state.curtain, '%');
  $$('[data-open]').forEach(button => button.setAttribute('aria-pressed', +button.dataset.open === state.curtain));
  $('#job').textContent = state.robot ? '清扫中' : '待机中';
  if ($('#clean').getAttribute('aria-pressed') !== String(state.robot)) {
    $('#clean').setAttribute('aria-pressed', state.robot);
    $('#clean').innerHTML = state.robot ? icon('stop') + '停止' : icon('play') + '启动';
  }
}
function render(updateAll = true) {
  cards.forEach((card, i) => renderCard(card, i, updateAll));
  renderPanel();
  const active = states.reduce((n, s) => n + devices.filter(d => s[d.key]).length, 0);
  $('#count').textContent = active;
  meter.sample();
  $$('[data-scene]').forEach(button => {
    const expected = scenes[button.dataset.scene].rooms;
    const matches = expected.every((room, i) => Object.keys(room).every(k => room[k] === states[i][k]));
    button.setAttribute('aria-pressed', matches);
  });
}
function change(values) {
  $('.floor').classList.remove('scene-change');
  Object.assign(states[selected], values);
  render(false);
  save();
}
function applyScene(key) {
  const scene = scenes[key];
  states = scene.rooms.map(room => ({ ...room }));
  selected = scene.focus;
  $('.floor').classList.add('scene-change');
  render();
  save();
  return scene.message;
}
function toggle(key) {
  const value = states[selected][key];
  change({ [key]: key === 'curtain' ? (value ? 0 : 100) : !value });
}

const cards = rooms.map(makeCard);
loadState();
showPreferences();
const meter = createEnergyMeter();
render();
$('#light-switch').onclick = () => toggle('light');
$('#brightness').oninput = e => {
  const level = +e.target.value;
  change(level ? { light: true, brightness: level } : { light: false });
};
$('#kelvin').oninput = e => change({ light: true, kelvin: +e.target.value });
$('#air-switch').onclick = () => toggle('ac');
$('#minus').onclick = () => change({ ac: true, temp: Math.max(16, states[selected].temp - 1) });
$('#plus').onclick = () => change({ ac: true, temp: Math.min(30, states[selected].temp + 1) });
$('#curtain').oninput = e => change({ curtain: +e.target.value });
$$('[data-open]').forEach(button => button.onclick = () => change({ curtain: +button.dataset.open }));
$('#clean').onclick = () => toggle('robot');
$('#all-off').onclick = () => change(off);
$$('[data-scene]').forEach(button => button.onclick = () => notify(applyScene(button.dataset.scene)));

// 先匹配完整指令，校验通过后才更改设备。无法识别的房间、否定句和多条指令都不执行。
const sceneNames = { 回家: 'home', 居家: 'home', 观影: 'movie', 睡眠: 'sleep', 离家: 'away' };
const deviceNames = { 灯: 'light', 空调: 'ac', 窗帘: 'curtain', 扫地机器人: 'robot' };
const commandInput = $('#command');
const feedback = $('#feedback');
let feedbackTimer;

function parseCommand(raw) {
  let text = raw.normalize('NFKC').replace(/\s+/g, '').replace(/[。!]+$/, '')
    .replace(/^(?:请)?(?:帮我)?(?:把|将)?/, '').replace(/(?:一下|吧)$/, '');
  if (!text) return { error: '请输入指令，例如「关闭所有灯」' };

  const scene = text.match(/^(?:打开|开启|启动|进入|切换(?:到|至)?)?(回家|居家|观影|睡眠|离家)(?:模式|场景)?$/);
  if (scene) return { scene: sceneNames[scene[1]] };

  const scope = text.match(/(客厅|卧室|厨房|书房|全屋|所有房间|所有|全部)的?/);
  const room = scope ? rooms.findIndex(r => r.name === scope[1]) : selected;
  if (scope) text = text.replace(scope[0], '');
  text = text.replace(/灯光|灯泡/, '灯');
  if (room === -1) text = text.replace('都', '');

  const mode = text.match(/^灯(?:的?亮度)?(?:调|变)?(暗|亮)(?:一点|些|点)?$/);
  if (mode) return { room, dim: mode[1] === '暗' };

  const temp = text.match(/^空调(?:的?温度)?(?:开到|调到|调至|设为|设置为|设到|设置到|开|调)?(\d+|[一二三四五六七八九]?十[一二三四五六七八九]?)(?:度|摄氏度|°C?)?$/i);
  if (temp) {
    const digits = '零一二三四五六七八九';
    const [tens, ones] = temp[1].split('十');
    const degrees = ones === undefined ? Number(tens) : 10 * digits.indexOf(tens || '一') + digits.indexOf(ones || '零');
    if (degrees < 16 || degrees > 30) return { error: '空调温度可设为 16 至 30 度' };
    return { room, values: { ac: true, temp: degrees }, message: '空调已开启，温度设为 ' + degrees + '°C' };
  }

  const level = text.match(/^(灯(?:的?亮度)?|窗帘)(?:开到|调到|调至|设为|设置为|开|调)?(\d+)%?$/);
  if (level) {
    const value = Number(level[2]);
    if (value > 100) return { error: '请输入 0% 到 100% 之间的数值' };
    if (level[1] === '窗帘') return { room, values: { curtain: value }, message: '窗帘开合度已设为 ' + value + '%' };
    return { room, values: value ? { light: true, brightness: value } : { light: false },
      message: value ? '灯光亮度已设为 ' + value + '%' : '灯光已关闭' };
  }

  const action = text.match(/^(打开|开启|启动|关闭|关掉|关上|停止|开|关)(灯|空调|窗帘|扫地机器人)$/)
    || text.match(/^(灯|空调|窗帘|扫地机器人)(打开|开启|启动|关闭|关掉|关上|停止|开|关)$/);
  if (action) {
    const [device, verb] = deviceNames[action[1]] ? [action[1], action[2]] : [action[2], action[1]];
    const on = /^(打开|开启|启动|开)$/.test(verb);
    const key = deviceNames[device];
    const value = key === 'curtain' ? Number(on) * 100 : on;
    const status = key === 'robot' ? (on ? '已启动' : '已停止') : (on ? '已开启' : '已关闭');
    return { room, values: { [key]: value }, message: (device === '灯' ? '灯光' : device) + status };
  }
  return { error: '未识别指令，试试「空调开到 24 度」' };
}

function executeCommand(command) {
  if (command.scene) return applyScene(command.scene);
  const all = command.room === -1;
  const scope = all ? '全屋' : rooms[command.room].name;
  const targets = all ? states : [states[command.room]];
  let message = command.message;
  if ('dim' in command) {
    for (const room of targets) {
      if (command.dim && !room.light) continue;
      const current = room.light ? room.brightness : 0;
      room.brightness = Math.min(100, Math.max(1, current + (command.dim ? -20 : 20)));
      room.light = true;
    }
    if (all) {
      message = command.dim ? '灯光已调暗' : '灯光已调亮';
      if (!targets.some(r => r.light)) message = '灯光已关闭，无需调暗';
    } else {
      const lamp = targets[0];
      const action = command.dim ? '调暗' : '调亮';
      message = lamp.light ? '灯光已' + action + '至 ' + lamp.brightness + '%' : '灯光已关闭，无需调暗';
    }
  } else {
    targets.forEach(room => Object.assign(room, command.values));
  }
  if (!all) selected = command.room;
  $('.floor').classList.remove('scene-change');
  render();
  save();
  return scope + message;
}

function hideFeedback() {
  clearTimeout(feedbackTimer);
  feedback.classList.remove('visible');
  commandInput.removeAttribute('aria-invalid');
}
commandInput.addEventListener('input', hideFeedback);
commandInput.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.isComposing) hideFeedback();
});
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('#commands')) hideFeedback();
});
$('#commands').addEventListener('submit', event => {
  event.preventDefault();
  hideFeedback();
  $('#notice').classList.remove('visible');
  const command = parseCommand(commandInput.value);
  const result = command.error || executeCommand(command);
  if (command.error) {
    commandInput.setAttribute('aria-invalid', 'true');
    commandInput.select();
  } else {
    commandInput.value = '';
  }
  feedback.classList.toggle('invalid', Boolean(command.error));
  feedback.innerHTML = icon(command.error ? 'alert' : 'check');
  feedback.append(document.createTextNode(result));
  feedback.classList.add('visible');
  feedbackTimer = setTimeout(hideFeedback, 5000);
});

// 窄屏时沿用同一套控件，通过原生对话框管理焦点和键盘关闭。
function adaptPanel() {
  if (panel.open) panel.close();
  if (!compact.matches) panel.open = true;
}
adaptPanel();
compact.addEventListener('change', adaptPanel);
for (const dialog of [settings, panel]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
}
$('.settings-button').onclick = () => settings.showModal();
$('#remember').onclick = () => { remember = !remember; showPreferences(); save(); };
$('#still').onclick = () => { still = !still; showPreferences(); save(); };
$('#reset').onclick = () => {
  applyScene('home');
  settings.close();
  notify('已恢复初始设备状态');
};
function updateTime() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  $('#today').textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日  星期' + '日一二三四五六'[now.getDay()];
  $('#time').textContent = pad(now.getHours()) + ':' + pad(now.getMinutes());
  $('#clock').dateTime = now.toISOString();
  setTimeout(updateTime, 60000 - now.getTime() % 60000);
}
updateTime();

// 模拟功率以瓦为单位。空调负荷随设定温度和压缩机周期波动，其余设备按状态计算。
function deviceWatts(key, state, index, second) {
  if (!state[key]) return 0;
  switch (key) {
    case 'light': return [60, 30, 40, 30][index] * state.brightness / 100;
    case 'ac': {
      const phase = second + index * 3;
      const load = 1 + .08 * Math.sin(phase / 4) + .045 * Math.cos(phase / 1.8) + .02 * Math.sin(phase * 2.2);
      return Math.round(([760, 580, 640, 520][index] + (24 - state.temp) * 40) * load);
    }
    case 'curtain': return 1; // 开启时模拟控制器保持供电
    case 'robot': return 45;
  }
}

function createEnergyMeter() {
  const chart = $('#energy-chart');
  const context = chart.getContext('2d');
  const trend = $('#power-trend polyline');
  const tooltip = $('#chart-tip');
  const ranking = $('#energy-ranking');
  const expand = $('#expand-ranking');
  const start = performance.now();
  const windowMs = 60000;
  const history = [];
  let lastTime = start;
  let peak = 0;
  let metric = 'watts';
  let expanded = false;
  let pointerX = null;
  let tooltipTimer;
  const entries = rooms.flatMap((room, index) => devices.map(device => ({
    index, device, name: room.name + device.name, watts: 0, wh: 0,
  })));
  const wattsAt = (entry, second) => deviceWatts(entry.device.key, states[entry.index], entry.index, second);
  const power = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 });
  const energy = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const smallEnergy = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 3 });
  const formatPower = power.format;
  const formatEnergy = n => n > 0 && n < .001 ? '<0.001' : (n < 1 ? smallEnergy : energy).format(n);

  // 首屏按打开时的设备状态回推曲线。本次用电和峰值只从打开页面后计算。
  for (let s = -60; s < 0; s++) {
    history.push({ time: start + s * 1000, watts: entries.reduce((sum, entry) => sum + wattsAt(entry, s), 0) });
  }

  const rows = entries.map(() => {
    const row = document.createElement('li');
    row.innerHTML = '<span class="rank-index"></span><i></i><span class="rank-name"></span>' +
      '<span class="rank-bar"><span></span></span><span class="rank-value"></span>';
    ranking.append(row);
    return row;
  });

  function showRanking() {
    const sorted = [...entries].sort((a, b) => b[metric] - a[metric]);
    const max = sorted[0][metric];
    sorted.forEach((entry, i) => {
      const row = rows[i];
      row.hidden = !expanded && i >= 5;
      if (row.hidden) return;
      if (row.dataset.name !== entry.name) {
        row.dataset.name = entry.name;
        row.className = entry.device.theme;
        row.querySelector('.rank-index').textContent = String(i + 1).padStart(2, '0');
        row.querySelector('i').innerHTML = icon(entry.device.icon);
        row.querySelector('.rank-name').textContent = entry.name;
      }
      const value = entry[metric];
      row.querySelector('.rank-bar span').style.width = (max ? value / max * 100 : 0) + '%';
      row.querySelector('.rank-value').textContent = metric === 'watts'
        ? formatPower(value) + ' W' : formatEnergy(value) + ' Wh';
    });
  }

  function drawChart() {
    const width = chart.clientWidth;
    const height = chart.clientHeight;
    if (!width || !height || !history.length) return;
    const scale = Math.min(3, window.devicePixelRatio || 1);
    if (chart.width !== Math.round(width * scale) || chart.height !== Math.round(height * scale)) {
      chart.width = Math.round(width * scale);
      chart.height = Math.round(height * scale);
    }
    const ctx = context;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const first = lastTime - windowMs;
    const values = history.map(point => point.watts);
    const max = Math.max(...values);
    const min = Math.min(...values);
    // 纵轴随负载缩放，保留小幅亮度变化的细节，零负载时也有有效量程。
    const span = Math.max(4, max - min, max * .08);
    const unit = 10 ** Math.floor(Math.log10(span / 4));
    const step = Math.ceil(span / (3 * unit)) * unit;
    const low = Math.max(0, Math.floor(((max + min) / 2 - 2 * step) / unit) * unit);
    const high = low + 4 * step;
    const left = width < 350 ? 37 : 46;
    const right = width - 10;
    const top = 12;
    const bottom = height - 29;
    const toX = time => left + (right - left) * Math.max(0, (time - first) / windowMs);
    const toY = watts => bottom - (bottom - top) * (watts - low) / (high - low);
    ctx.font = '12px Arial, sans-serif';
    ctx.fillStyle = '#a0a8b2';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#ffffff1a';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 5]);
    for (let n = 0; n <= 4; n++) {
      const tick = low + step * n;
      const y = toY(tick);
      ctx.fillText(String(tick), left - 8, y);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    const divisions = width < 400 ? 3 : 6;
    for (let i = 0; i <= divisions; i++) {
      ctx.textAlign = i === 0 ? 'left' : i === divisions ? 'right' : 'center';
      const seconds = 60 - 60 * i / divisions;
      ctx.fillText(seconds ? '-' + seconds + 's' : '现在', left + (right - left) * i / divisions, height - 7);
    }
    const line = new Path2D();
    const points = [];
    history.forEach((p, i) => {
      const x = toX(p.time), y = toY(p.watts);
      if (i === 0) line.moveTo(x, y);
      else line.lineTo(x, y);
      const miniX = 1 + 62 * (x - left) / (right - left);
      const miniY = 2 + 16 * (y - top) / (bottom - top);
      points.push(miniX.toFixed(1) + ',' + miniY.toFixed(1));
    });
    trend.setAttribute('points', points.join(' '));
    const area = new Path2D(line);
    area.lineTo(right, bottom);
    area.lineTo(left, bottom);
    area.closePath();
    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
    gradient.addColorStop(0, '#66e3bc55');
    gradient.addColorStop(1, '#66e3bc02');
    ctx.fillStyle = gradient;
    ctx.fill(area);
    ctx.strokeStyle = '#78e3c2';
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.stroke(line);
    let target = history[history.length - 1];
    if (pointerX !== null) {
      for (const point of history) {
        if (Math.abs(toX(point.time) - pointerX) < Math.abs(toX(target.time) - pointerX)) target = point;
      }
      const x = toX(target.time);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.strokeStyle = '#78e3c275';
      ctx.lineWidth = 1;
      ctx.stroke();
      const age = Math.round((lastTime - target.time) / 1000);
      const when = age ? age + ' 秒前' : '现在';
      tooltip.textContent = when + ' · ' + formatPower(target.watts) + ' W' + (target.time < start ? '（模拟回推）' : '');
      tooltip.hidden = false;
      tooltip.style.left = Math.min(width - tooltip.offsetWidth, Math.max(0, x - tooltip.offsetWidth / 2)) + 'px';
      tooltip.style.top = (toY(target.watts) < 48 ? toY(target.watts) + 14 : toY(target.watts) - 42) + 'px';
    }
    for (const radius of [9, 4]) {
      ctx.beginPath();
      ctx.arc(toX(target.time), toY(target.watts), radius, 0, 2 * Math.PI);
      ctx.fillStyle = radius === 9 ? '#78e3c238' : '#93ffde';
      ctx.fill();
    }
  }

  function sample() {
    const now = performance.now();
    const seconds = Math.floor((now - start) / 1000);
    const hours = (now - lastTime) / 3600000;
    let total = 0, used = 0;
    for (const entry of entries) {
      // 使用上一时间段的实际模拟功率积分，开关瞬间不丢失已用电量。
      entry.wh += entry.watts * hours;
      entry.watts = wattsAt(entry, seconds);
      total += entry.watts;
      used += entry.wh;
    }
    peak = Math.max(peak, total);
    lastTime = now;
    // 每秒记录，同时采集控制事件。合并同一帧附近的拖动，限制历史长度。
    const last = history[history.length - 1];
    if (Math.floor(now / 50) === Math.floor(last.time / 50)) history.pop();
    history.push({ time: now, watts: total });
    while (history.length > 1 && history[1].time <= now - windowMs) history.shift();
    const current = formatPower(total);
    $('#energy-now').textContent = current;
    $('#live-power').textContent = current + ' W';
    $('.power-link').setAttribute('aria-label', '当前功率 ' + current + ' 瓦，查看能耗面板');
    $('#energy-used').textContent = formatEnergy(used);
    $('#energy-peak').textContent = formatPower(peak);
    showRanking();
    drawChart();
  }
  for (const button of $$('[data-metric]')) {
    button.onclick = () => {
      metric = button.dataset.metric;
      for (const option of $$('[data-metric]')) option.setAttribute('aria-pressed', option === button);
      ranking.setAttribute('aria-label', metric === 'watts' ? '设备实时功率排行' : '设备累计用电排行');
      showRanking();
    };
  }
  expand.onclick = () => {
    expanded = !expanded;
    expand.setAttribute('aria-expanded', expanded);
    expand.querySelector('span').textContent = expanded ? '收起排行' : '查看全部 16 台设备';
    showRanking();
    if (!expanded) expand.scrollIntoView({block: 'nearest'});
  };
  function inspect(event) {
    clearTimeout(tooltipTimer);
    pointerX = event.clientX - chart.getBoundingClientRect().left;
    drawChart();
  }
  function hideTooltip() {
    pointerX = null;
    tooltip.hidden = true;
    drawChart();
  }
  chart.addEventListener('pointerdown', inspect);
  chart.addEventListener('pointermove', inspect);
  chart.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') tooltipTimer = setTimeout(hideTooltip, 2500);
    else hideTooltip();
  });
  new ResizeObserver(drawChart).observe(chart);
  setInterval(sample, 1000);
  return { sample };
}
