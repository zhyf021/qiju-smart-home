'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./helpers/app');

function activeDevices(app) {
  return app.rooms.map(({ light, ac, curtain, robot }) => [light, ac, curtain, robot]);
}

const off = [false, false, 0, false];

test('离家停止全屋清扫并关闭所有设备，回家恢复四个房间的独立预设', () => {
  const app = createApp();
  const initial = app.rooms;
  app.submit('启动全屋扫地机器人');
  assert.ok(app.rooms.every(room => room.robot));
  app.scenes.away.onclick();
  assert.deepEqual(activeDevices(app), [off, off, off, off]);
  assert.equal(app.$('#count').textContent, 0);
  assert.equal(app.$('#energy-now').textContent, '0');
  app.scenes.home.onclick();
  assert.deepEqual(app.rooms, initial);
  assert.deepEqual(activeDevices(app), [
    [true, true, 65, false], [false, true, 30, false],
    [true, false, 100, false], [true, false, 50, false],
  ]);
  assert.equal(app.$('#count').textContent, 9);
});

test('观影只保留客厅暖光和空调，手动修改后再次切换能还原预设', () => {
  const app = createApp();
  app.scenes.movie.onclick();
  const movie = app.rooms;
  assert.deepEqual(activeDevices(app), [[true, true, 0, false], off, off, off]);
  assert.equal(movie[0].brightness, 18);
  assert.equal(movie[0].kelvin, 2700);
  assert.equal(movie[0].temp, 24);
  app.submit('客厅灯调亮');
  assert.equal(app.scenes.movie.getAttribute('aria-pressed'), 'false');
  app.submit('开启观影模式');
  assert.equal(app.scenes.movie.getAttribute('aria-pressed'), 'true');
  assert.deepEqual(app.rooms, movie);
});

test('睡眠只开卧室 24°C 空调，并将后续未指定房间的指令定位到卧室', () => {
  const app = createApp();
  app.submit('请切换到睡眠模式');
  assert.deepEqual(activeDevices(app), [off, [false, true, 0, false], off, off]);
  assert.equal(app.rooms[1].temp, 24);
  assert.equal(app.selected, 1);
  app.submit('关闭空调');
  assert.deepEqual(activeDevices(app), [off, off, off, off]);
});

test('四种场景的中文指令与对应按钮产生相同状态和选中房间', () => {
  const byButton = createApp();
  const byText = createApp();
  for (const [scene, text] of Object.entries({ sleep: '进入睡眠场景', movie: '开启观影模式', away: '离家', home: '居家模式' })) {
    byButton.scenes[scene].onclick();
    byText.submit(text);
    assert.deepEqual(byText.rooms, byButton.rooms, scene);
    assert.equal(byText.selected, byButton.selected, scene);
    assert.equal(byText.scenes[scene].getAttribute('aria-pressed'), 'true', scene);
  }
});
