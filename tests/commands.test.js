'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./helpers/app');

test('把客厅灯调暗只降低客厅亮度 20 个百分点，并反馈结果', () => {
  const app = createApp();
  const expected = app.rooms;
  expected[0].brightness = 60;
  assert.match(app.submit('把客厅灯调暗'), /客厅.*调暗.*60%/);
  assert.deepEqual(app.rooms, expected);
});

test('识别中文温度、全角数字和礼貌用语，省略房间时沿用上次选择', () => {
  const app = createApp();
  app.submit('请帮我把卧室的空调设置为二十三度吧！');
  assert.equal(app.selected, 1);
  assert.equal(app.rooms[1].temp, 23);
  app.submit('空调开到 ２６℃');
  assert.equal(app.rooms[1].temp, 26);
  assert.equal(app.rooms[0].temp, 24);
  app.submit('关闭空调');
  assert.equal(app.rooms[1].ac, false);
  assert.match(app.submit('空调开到 24 度'), /卧室.*24°C/);
  assert.equal(app.rooms[1].ac, true);
  assert.equal(app.rooms[1].temp, 24);
});

test('空调接受 16°C 和 30°C 两个边界，调温会自动开机', () => {
  const app = createApp();
  app.submit('厨房空调调到十六度');
  assert.equal(app.rooms[2].ac, true);
  assert.equal(app.rooms[2].temp, 16);
  app.submit('空调设为三十度');
  assert.equal(app.rooms[2].temp, 30);
});

test('关闭所有灯保留其他设备、亮度和当前房间', () => {
  const app = createApp();
  app.submit('启动书房扫地机器人');
  assert.equal(app.rooms[3].robot, true);
  const before = app.rooms;
  app.submit('关闭所有灯');
  assert.deepEqual(app.rooms, before.map(room => ({ ...room, light: false })));
  assert.equal(app.selected, 3);
});

test('全屋调暗时最低 1%，关灯的房间保持关闭，调亮上限为 100%', () => {
  const app = createApp();
  app.submit('书房灯光调到 10%');
  app.submit('把全屋灯都调暗一点');
  assert.deepEqual(app.rooms.map(r => [r.light, r.brightness]), [[true, 60], [false, 45], [true, 70], [true, 1]]);
  app.submit('厨房灯调到 95%');
  app.submit('灯调亮');
  assert.equal(app.rooms[2].brightness, 100);
});

test('窗帘支持指定开合度、全开与全关，机器人支持启停', () => {
  const app = createApp();
  app.submit('把厨房窗帘调到３５％');
  assert.equal(app.rooms[2].curtain, 35);
  app.submit('窗帘关上');
  assert.equal(app.rooms[2].curtain, 0);
  app.submit('打开厨房窗帘');
  assert.equal(app.rooms[2].curtain, 100);
  app.submit('启动扫地机器人');
  assert.equal(app.rooms[2].robot, true);
  app.submit('停止扫地机器人');
  assert.equal(app.rooms[2].robot, false);
});

test('空输入、未知房间、否定句、复合指令及越界数值均报错且不改变状态', () => {
  const app = createApp();
  app.submit('打开书房灯');
  const before = app.rooms;
  for (const text of ['  ', '打开阳台灯', '不要关闭所有灯', '关灯然后打开空调',
    '客厅空调调到 15 度', '空调设为三十一度', '卧室灯调到101%', '窗帘调到120%']) {
    assert.match(app.submit(text), /请输入|未识别|温度可设为/, text);
    assert.equal(app.$('#command').getAttribute('aria-invalid'), 'true', text);
    assert.equal(app.selected, 3, text);
    assert.deepEqual(app.rooms, before, text);
  }
  app.submit('关闭书房灯');
  assert.equal(app.$('#command').getAttribute('aria-invalid'), null);
});
