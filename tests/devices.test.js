'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./helpers/app');

test('面板亮度调到零时关灯，再开灯恢复上次的非零亮度', () => {
  const { $ } = createApp();
  const slider = $('#brightness');
  slider.oninput({ target: { value: '37' } });
  slider.oninput({ target: { value: '0' } });
  assert.equal($('#light-switch').getAttribute('aria-checked'), 'false');
  assert.equal(slider.value, 0);
  $('#light-switch').onclick();
  assert.equal(slider.value, 37);
});

test('房间面板的全部关闭只影响选中房间的四台设备', () => {
  const app = createApp();
  app.$('.floor').children[2].querySelector('.choose').onclick();
  app.$('#air-switch').onclick();
  app.$('#clean').onclick();
  const before = app.rooms;
  assert.equal(app.selected, 2);
  assert.equal(before[2].robot, true);
  app.$('#all-off').onclick();
  assert.deepEqual(app.rooms, before.map((room, i) => i === 2
    ? { ...room, light: false, ac: false, curtain: 0, robot: false }
    : room));
});

test('记住设备状态时可跨页面恢复，关闭记忆后重新打开使用日常预设', () => {
  const storage = new Map();
  const first = createApp(storage);
  const initial = first.rooms;
  first.$('#clean').onclick();
  const next = createApp(storage);
  assert.equal(next.rooms[0].robot, true);
  assert.deepEqual(next.rooms, first.rooms);
  next.$('#remember').onclick();
  assert.deepEqual(createApp(storage).rooms, initial);
});

test('本地记录损坏或含越界温度时整组回退到日常预设', () => {
  const initial = createApp().rooms;
  const invalid = structuredClone(initial);
  invalid[0].robot = true;
  invalid[3].temp = 31;
  for (const raw of ['{', JSON.stringify({ rooms: invalid })]) {
    assert.deepEqual(createApp(new Map([['qiju.home.v1', raw]])).rooms, initial);
  }
});
