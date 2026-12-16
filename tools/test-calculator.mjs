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
function fixture(lang = 'en', legacy = false, currency = 'CNY') {
  const html = calculatorFor(lang, currency);
  const fields = {};
  const handlers = {};
  const output = {};
  const details = ['A', 'B'].map(detail => ({ dataset: { detail } }));
  const units = [];
  const listen = (event, fn) => { handlers[event] = fn; };
  if (!legacy) fields.currency = { value: 'CNY', addEventListener: listen };
  for (const [, name, step] of html.matchAll(/<input name="(\w+)"[^>]*step="([\d.]+)"/g)) {
    const control = fields[name] = { value: '' };
    if (!legacy && step === '0.01') units.push({ closest: () => ({ control }) });
  }
  const form = {
    dataset: {}, elements: { namedItem: name => fields[name] }, addEventListener: listen,
    closest: () => ({ lang: legacy ? '' : html.match(/lang="([^"]+)"/)[1] }), querySelector: () => output,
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

const translations = [
  ['ja-JP', 'JPY', '課金重量', '為替換算は行いません', '送料を比較', 'どちらのルートも', 'クーポンなし', '最低額まであと', '割引額', 'お支払い見込額', 'ルート B の方が'],
  ['th-TH', 'THB', 'น้ำหนักที่ใช้คิดค่าขนส่ง', 'ไม่มีการแปลงสกุลเงิน', 'เปรียบเทียบค่าขนส่ง', 'ทั้งสองเส้นทาง', 'ไม่ใช้คูปอง', 'ขาดอีก', 'ส่วนลด', 'ยอดชำระโดยประมาณ', 'เส้นทาง B ถูกกว่า'],
  ['ru-RU', 'RUB', 'Расчётный вес', 'Конвертации валют нет', 'Сравнить стоимость', 'Оба маршрута', 'Без купона', 'не хватает', 'Скидка', 'Итого к оплате', 'Маршрут B дешевле'],
  ['zh-TW', 'TWD', '計費重量', '不提供匯率換算', '比較運費', '兩條路線同價', '未使用優惠券', '距離使用門檻還差', '可折抵', '預估應付', '路線 B 較便宜'],
  ['ms-MY', 'MYR', 'Berat yang dicaj', 'Tiada penukaran mata wang', 'Bandingkan kos', 'Kos kedua-dua laluan sama', 'Tanpa kupon', 'Perlu', 'Diskaun', 'Anggaran jumlah bayaran', 'Laluan B lebih murah'],
  ['fr-CA', 'CAD', 'Poids facturable', 'Aucune conversion de devise', 'Comparer les coûts', 'Les deux trajets coûtent', 'Sans coupon', 'Il manque', 'Rabais', 'Total estimé', 'Le trajet B coûte'],
];

for (const [lang, currency, weight, warning, compare, tie, none, short, saved, total, cheaper] of translations) {
  test(`${lang}: form, tie, coupon minimum, discount and ${currency} comparison`, () => {
    const html = calculatorFor(lang, currency);
    for (const value of [`lang="${lang}"`, `value="${currency}"`, weight, warning, compare]) {
      assert.ok(html.includes(value), value);
    }
    assert.doesNotMatch(html, /undefined|Billable weight|计费重量|Compare costs/);
    assert.equal(html.match(/<input /g).length, 16);
    const { fill, submit, output, details, fields, handlers } = fixture(lang, false, currency);
    submit();
    assert.ok(output.textContent.includes(tie));
    assert.ok(output.textContent.includes('CNY'));
    assert.ok(details[0].textContent.includes(none));
    fields.currency.value = currency;
    handlers.change();
    fill('A', { limit: '0.31', discount: '0.10', fees: '1' });
    fill('B', { limit: '0.30', discount: '0.10', fees: '1' });
    submit();
    const amount = value => ['ru-RU', 'fr-CA'].includes(lang)
      ? `${value.replace('.', ',')}\u00a0${currency}` : `${currency} ${value}`;
    for (const [el, expected] of [
      [details[0], [short, amount('0.01'), total, amount('1.30')]],
      [details[1], [saved, amount('0.10'), total, amount('1.20')]],
      [output, [cheaper, amount('0.10'), amount('1.30'), amount('1.20')]],
    ]) {
      for (const value of expected) assert.ok(el.textContent.includes(value), el.textContent);
      assert.doesNotMatch(el.textContent, /undefined|CNY|预计实付|Estimated total/);
    }
  });
}
