// node --test tools/test-calculator.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { calculator, calculatorFor } from '../content/my-calculator.mjs';

const script = readFileSync(new URL('../assets/my-calculator.js', import.meta.url), 'utf8');

test('localized markup, currency options and native validation', () => {
  assert.equal(calculator, calculatorFor('zh-CN', 'CNY'));
  assert.equal(calculator.match(/<option /g).length, 1);
  assert.match(calculatorFor('zh', 'MYR'), /不换汇[\s\S]*计费重量/);
  const html = calculatorFor('en-US', 'myr');
  assert.deepEqual([...html.matchAll(/<option value="(.*?)"/g)].map(m => m[1]), ['CNY', 'MYR']);
  assert.match(html, /No currency conversion/);
  assert.doesNotMatch(html, /\p{Script=Han}/u);
  assert.match(html, /<output aria-live="polite"/);
  assert.equal(html.match(/<legend>Route /g).length, 2);
  assert.equal(html.match(/min="0.001"\s+step="0.001"[^>]+required/g).length, 6);
  assert.equal(html.match(/step="0.01"/g).length, 10);
  assert.throws(() => calculatorFor('en', '<script>'), TypeError);
});

// Exercise the actual deferred script with a minimal form, without building pages.
function fixture(lang = 'en', legacy = false) {
  const fields = {};
  const handlers = {};
  const output = {};
  const details = ['A', 'B'].map(detail => ({ dataset: { detail } }));
  const units = [];
  const listen = (event, fn) => { handlers[event] = fn; };
  if (!legacy) fields.currency = { value: 'CNY', addEventListener: listen };
  for (const [, name, step] of calculator.matchAll(/<input name="(\w+)"[^>]*step="([\d.]+)"/g)) {
    const control = fields[name] = { value: '' };
    if (!legacy && step === '0.01') units.push({ closest: () => ({ control }) });
  }
  const form = {
    dataset: {}, elements: { namedItem: name => fields[name] }, addEventListener: listen,
    closest: () => ({ lang }), querySelector: () => output,
    querySelectorAll: selector => selector === '[data-detail]' ? details : units,
  };
  runInNewContext(script, { document: { querySelectorAll: () => [form] } });
  function fill(id, values = {}) {
    const defaults = { weight: '0.3', base: '0.1', step: '0.1', price: '0.1', rate: '0.1' };
    for (const [key, value] of Object.entries({ ...defaults, ...values })) fields[id + key].value = value;
  }
  fill('A');
  fill('B');
  const submit = () => handlers.submit({ preventDefault() {} });
  return { fill, submit, handlers, fields, units, details, output };
}

test('independent weights, exact decimal boundary, one gram over and below base', () => {
  const { fill, submit, details, output } = fixture();
  fill('B', { weight: '0.301' });
  submit();
  assert.match(details[0].textContent, /2 extra increments .* = CNY 0.30/);
  assert.match(details[1].textContent, /3 extra increments/);
  assert.match(output.textContent, /Route A costs CNY 0.10 less/);
  fill('B', { weight: '0.099' });
  submit();
  assert.match(output.textContent, /Route B costs CNY 0.20 less/);
});

test('fees neither qualify for nor absorb discounts; equality qualifies', () => {
  const { fill, submit, details, output } = fixture();
  fill('A', { fees: '3', limit: '0.31', discount: '1' });
  fill('B', { fees: '3', limit: '0.30', discount: '1' });
  submit();
  assert.match(details[0].textContent, /CNY 0.01 below/);
  assert.match(details[1].textContent, /Discount: CNY 0.30/);
  assert.match(output.textContent, /A: CNY 3.30 · B: CNY 3.00/);
});

test('switching units clears money and stale results but not weights; reset restores CNY', () => {
  const { submit, fields, units, handlers, details, output } = fixture('zh-CN');
  submit();
  assert.match(output.textContent, /两条线路同价/);
  fields.currency.value = 'MYR';
  handlers.change();
  assert.equal(fields.Aweight.value, '0.3');
  assert.ok(units.every(u => u.textContent === 'MYR' && u.closest().control.value === ''));
  assert.equal(output.textContent, '');
  assert.ok(details.every(d => d.textContent === ''));
  fields.Aprice.value = fields.Bprice.value = '12';
  fields.Arate.value = fields.Brate.value = '0';
  fields.Adiscount.value = '1.29';
  submit();
  assert.match(output.textContent, /线路 A 更省，预计少付 MYR 1.29/);
  handlers.input();
  assert.equal(output.textContent, '');
  handlers.reset();
  assert.ok(units.every(u => u.textContent === 'CNY'));
});

test('previous Chinese forms still work without a currency selector', () => {
  const { submit, output } = fixture('', true);
  submit();
  assert.match(output.textContent, /两条线路同价，均为 CNY 0.30/);
});
