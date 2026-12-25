'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const read = file => readFileSync(join(__dirname, '..', file));
const source = file => read(file).toString('utf8').replace(/\r\n/g, '\n');
const html = source('index.html');

test('离线页面内嵌最新脚本和样式，无需加载独立 JS 或 CSS 文件', () => {
  assert.ok(!/<script\b[^>]*\bsrc\s*=|<link\b[^>]*rel=["']stylesheet["']/i.test(html));
  for (const [tag, file] of [['script', 'app.js'], ['style', 'style.css']]) {
    const embedded = html.match(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>'));
    assert.ok(embedded, '缺少内嵌 ' + file);
    assert.ok(embedded[1].trim() === source(file).trim(), '请将 ' + file + ' 同步到 index.html');
  }
});

test('离线页面的图标及四个房间的 16 张明暗、开合图与 assets 一致', () => {
  const logo = 'data:image/svg+xml;base64,' + Buffer.from(source('assets/logo.svg')).toString('base64');
  assert.ok(html.includes('href="' + logo + '"'));
  assert.ok(html.includes('src="' + logo + '"'));

  const block = html.match(/<script\b[^>]*id="room-art"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(block, '缺少 room-art 数据');
  const art = JSON.parse(block[1]);
  for (const room of ['living', 'bedroom', 'kitchen', 'study']) {
    for (const variant of ['light', 'light-closed', 'night', 'night-closed']) {
      const file = room + '-' + variant + '.webp';
      const expected = 'data:image/webp;base64,' + read('assets/' + file).toString('base64');
      assert.ok(art[file] === expected, '请同步 ' + file);
    }
  }
});
