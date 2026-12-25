'use strict';

const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

// 执行完整脚本，保留页面实际注册的表单、按钮和采样回调。
const script = new vm.Script(readFileSync(join(__dirname, '../../app.js'), 'utf8'), { filename: 'app.js' });

// 只记录测试会读取的界面状态。画布无尺寸，跳过绘图，仍会计算能耗和排行。
function element(dataset = {}) {
  const attributes = new Map();
  const nodes = new Map();
  return {
    dataset,
    children: [],
    classList: { add() {}, remove() {}, toggle() {} },
    style: { setProperty() {} },
    setAttribute(name, value) { attributes.set(name, String(value)); },
    getAttribute(name) { return attributes.get(name) ?? null; },
    removeAttribute(name) { attributes.delete(name); },
    addEventListener(type, handler) { this['on' + type] = handler; },
    append(child) {
      if (typeof child === 'string') this.textContent = child;
      else this.children.push(child);
    },
    querySelector(selector) {
      if (!nodes.has(selector)) nodes.set(selector, element());
      return nodes.get(selector);
    },
    querySelectorAll() { return []; },
    getContext() { return null; },
    select() {},
  };
}

function createApp(storage = new Map()) {
  const scenes = Object.fromEntries(['home', 'movie', 'sleep', 'away'].map(scene => [scene, element({ scene })]));
  const metrics = { watts: element({ metric: 'watts' }), wh: element({ metric: 'wh' }) };
  const document = element();
  const $ = selector => document.querySelector(selector);
  document.documentElement = element();
  document.createElement = () => element();
  document.createTextNode = text => text;
  document.getElementById = id => $('#' + id);
  document.querySelectorAll = selector => {
    if (selector === '[data-scene]') return Object.values(scenes);
    if (selector === '[data-metric]') return Object.values(metrics);
    return [];
  };

  let now = 0;
  let sample;
  const context = vm.createContext({
    document,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    ResizeObserver: class { observe() {} },
    performance: { now: () => now },
    setInterval(handler, ms) { if (ms === 1000) sample = handler; },
    setTimeout() {},
    clearTimeout() {},
  });
  script.runInContext(context);

  return {
    $, scenes, metrics,
    get rooms() { return structuredClone(vm.runInContext('states', context)); },
    get selected() { return vm.runInContext('selected', context); },
    deviceWatts: context.deviceWatts,
    submit(text) {
      $('#command').value = text;
      $('#commands').onsubmit({ preventDefault() {} });
      return $('#feedback').textContent;
    },
    // 显式推进时钟。可让下一次设备操作或定时采样结算刚过去的时间段。
    elapse(ms) { now += ms; },
    sample() { sample(); },
  };
}

module.exports = { createApp };
