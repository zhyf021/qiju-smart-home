'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./helpers/app');

// 从已保存的离家状态重新打开，排除默认空调对本次峰值的影响。
function startAway() {
  const storage = new Map();
  createApp(storage).scenes.away.onclick();
  return createApp(storage);
}

test('灯光功率随房间额定功率和亮度变化，关闭后功率为零', () => {
  const { deviceWatts } = createApp();
  const half = { light: true, brightness: 50 };
  assert.deepEqual([0, 1, 2, 3].map(i => deviceWatts('light', half, i, 0)), [30, 15, 20, 15]);
  assert.equal(deviceWatts('light', { light: false, brightness: 100 }, 0, 0), 0);
});

test('空调功率受设定温度与运行周期影响，关闭后不耗电', () => {
  const { deviceWatts } = createApp();
  const ac = { ac: true, temp: 24 };
  // 客厅第 0 秒的负载系数为 1.045，24°C 和 23°C 的基准功率分别为 760 W 和 800 W。
  assert.equal(deviceWatts('ac', ac, 0, 0), 794);
  assert.equal(deviceWatts('ac', { ...ac, temp: 23 }, 0, 0), 836);
  assert.notEqual(deviceWatts('ac', ac, 0, 4), 794);
  assert.equal(deviceWatts('ac', { ...ac, ac: false }, 0, 0), 0);
});

test('首屏回推曲线不增加本次用电或峰值，刷新后从当前设备状态重新计量', () => {
  const storage = new Map();
  const app = createApp(storage);
  assert.equal(app.$('#energy-used').textContent, '0.00');
  assert.equal(app.$('#energy-peak').textContent, app.$('#energy-now').textContent);
  app.elapse(10000);
  app.scenes.away.onclick();
  assert.notEqual(app.$('#energy-used').textContent, '0.00');
  const next = createApp(storage);
  assert.equal(next.$('#energy-used').textContent, '0.00');
  assert.equal(next.$('#energy-peak').textContent, '0');
});

test('操作时按上一段功率积分，30 W 和 60 W 各半小时共 45 Wh，关灯后保留累计与峰值', () => {
  const app = startAway();
  const { $ } = app;
  app.submit('客厅灯调到50%');
  assert.equal($('#energy-now').textContent, '30');
  app.elapse(1_800_000);
  app.submit('客厅灯调到100%');
  assert.equal($('#energy-now').textContent, '60');
  assert.equal($('#energy-used').textContent, '15.00');
  app.elapse(1_800_000);
  app.submit('关灯');
  assert.equal($('#energy-used').textContent, '45.00');
  app.elapse(3_600_000);
  app.sample();
  assert.equal($('#energy-now').textContent, '0');
  assert.equal($('#energy-peak').textContent, '60');
  assert.equal($('#energy-used').textContent, '45.00');
});

test('全屋功率汇总灯光、机器人和窗帘，实时与累计排行各自按降序显示', () => {
  const app = startAway();
  const { $ } = app;
  const ranking = () => $('#energy-ranking').children.filter(row => !row.hidden)
    .map(row => [row.dataset.name, row.querySelector('.rank-value').textContent]);
  app.submit('启动厨房扫地机器人');
  app.submit('卧室窗帘调到1%');
  app.submit('客厅灯调到50%');
  assert.equal($('#live-power').textContent, '76 W');
  assert.equal(ranking().length, 5);
  assert.deepEqual(ranking().slice(0, 3), [['厨房扫地机器人', '45 W'], ['客厅灯光', '30 W'], ['卧室窗帘', '1 W']]);
  app.elapse(3_600_000);
  app.sample();
  assert.equal($('#energy-used').textContent, '76.00');
  app.submit('停止厨房扫地机器人');
  assert.equal(ranking()[0][0], '客厅灯光');
  app.metrics.wh.onclick();
  $('#expand-ranking').onclick();
  assert.equal(ranking().length, 16);
  assert.deepEqual(ranking().slice(0, 3), [['厨房扫地机器人', '45.00 Wh'], ['客厅灯光', '30.00 Wh'], ['卧室窗帘', '1.00 Wh']]);
});
