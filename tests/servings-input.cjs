const assert = require('node:assert/strict');
const { test, after } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><body></body>', { url: 'http://localhost/' });
global.window = dom.window;
global.document = dom.window.document;
global.IS_REACT_ACT_ENVIRONMENT = true;

const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');
const filename = path.resolve(__dirname, '../src/App.tsx');
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true },
}).outputText;
const app = new Module(filename, module);
app.filename = filename;
app.paths = Module._nodeModulePaths(path.dirname(filename));
app._compile(compiled, filename);

const setNativeValue = Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set;
const change = (input, value) => act(() => {
  input.focus();
  setNativeValue.call(input, value);
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
});
const enter = (input) => act(() => {
  input.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
});

function renderCalculator(t) {
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  act(() => root.render(React.createElement(app.exports.default)));
  t.after(() => {
    act(() => root.unmount());
    container.remove();
  });
  return {
    people: container.querySelector('#servings-input'),
    water: container.querySelector('#water-liters-input'),
    slider: container.querySelector('#servings-slider'),
    click(label) {
      const button = [...container.querySelectorAll('button')].find((item) => item.textContent.trim() === label);
      assert.ok(button, `Missing button: ${label}`);
      act(() => { button.focus(); button.click(); });
    },
  };
}

after(() => dom.window.close());

test('people can be cleared and replaced while calculations keep the last valid count', (t) => {
  const { people, water, click } = renderCalculator(t);
  click('小家庭 (4人)');
  change(people, '');
  assert.equal(people.value, '');
  assert.equal(water.value, '1.40');
  change(people, '5');
  assert.equal(people.value, '5');
  assert.equal(water.value, '1.75');
});

test('empty input restores the most recent valid count on blur and Enter', (t) => {
  const { people, water } = renderCalculator(t);
  change(people, '12');
  change(people, '');
  act(() => people.blur());
  assert.equal(people.value, '12');
  assert.equal(water.value, '4.20');
  change(people, '');
  enter(people);
  assert.equal(people.value, '12');
  assert.equal(document.activeElement === people, false);
});

test('out-of-range drafts are normalized only when editing finishes', (t) => {
  const { people, water } = renderCalculator(t);
  change(people, '0');
  assert.equal(people.value, '0');
  assert.equal(water.value, '3.50');
  act(() => people.blur());
  assert.equal(people.value, '1');
  assert.equal(water.value, '0.35');
  change(people, '350');
  assert.equal(people.value, '350');
  assert.equal(water.value, '0.35');
  enter(people);
  assert.equal(people.value, '300');
  assert.equal(water.value, '105.00');
});

test('sliders, presets, water conversion and reset synchronize the people field', (t) => {
  const { people, water, slider, click } = renderCalculator(t);
  change(people, '');
  change(slider, '20');
  assert.equal(people.value, '20');
  assert.equal(water.value, '7.00');
  change(water, '17.5');
  assert.equal(people.value, '50');
  click('小家庭 (4人)');
  assert.equal(people.value, '4');
  assert.equal(water.value, '1.40');
  change(people, '');
  click('重設為預設值');
  assert.equal(people.value, '10');
  assert.equal(water.value, '3.50');
  change(people, '');
  click('基準配方 (10人)');
  assert.equal(people.value, '10');
});
