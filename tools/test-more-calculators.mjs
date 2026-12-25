// node --test tools/test-calculator.mjs tools/test-more-calculators.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { renderLocalTool } from './local-tools.mjs';
import { calculatorFor } from '../content/my-calculator.mjs';
import { calculatorText } from '../content/calculator-i18n.mjs';

const languages = JSON.parse(readFileSync(new URL('../content/languages.json', import.meta.url)));
const script = readFileSync(new URL('../assets/my-calculator.js', import.meta.url), 'utf8');

// Exercise the deferred script using the controls and locale in the actual rendered form.
function mount(html) {
  const [, lang, dir] = html.match(/<section class="my-calculator" lang="([^"]+)"(?: dir="(rtl)")?>/);
  const handlers = {};
  const listen = (type, fn) => { handlers[type] = fn; };
  const output = {};
  const fields = { currency: { value: 'CNY', addEventListener: listen } };
  const units = [];
  for (const [, name, step] of html.matchAll(/<input name="(\w+)"[^>]*step="([\d.]+)"/g)) {
    const control = fields[name] = { value: '' };
    if (step === '0.01') units.push({ closest: () => ({ control }) });
  }
  const details = Array.from(html.matchAll(/data-detail="(\w+)"/g), ([, detail]) => ({ dataset: { detail } }));
  const form = {
    dataset: {}, closest: () => ({ lang, dir }), addEventListener: listen,
    elements: { namedItem: key => fields[key] }, querySelector: () => output,
    querySelectorAll: selector => selector === '[data-detail]' ? details : units,
  };
  runInNewContext(script, { document: { querySelectorAll: () => [form] } });
  function fill(id, values = {}) {
    const defaults = { weight: '1.1', base: '1', step: '0.5', price: '10', rate: '2', fees: '1', limit: '', discount: '' };
    for (const [key, value] of Object.entries({ ...defaults, ...values })) fields[id + key].value = value;
  }
  return { fill, fields, units, handlers, details, output, submit: () => handlers.submit({ preventDefault() {} }) };
}

test('each configured hreflang produces a complete, distinct form, including regional variants', () => {
  const titles = new Set();
  for (const { hreflang, variants = [] } of languages) {
    const { text, locale } = calculatorText(hreflang);
    const html = calculatorFor(hreflang, 'usd');
    assert.equal(locale.split('-')[0], hreflang.split('-')[0]);
    titles.add(text.title);
    for (const key of Object.keys(calculatorText('en').text)) {
      assert.ok(text[key]?.trim() && html.includes(text[key]), `${hreflang}: ${key}`);
    }
    assert.equal(html.match(/<input /g).length, 16);
    assert.match(html, /<option value="USD">USD<\/option>/);
    for (const variant of variants) {
      if (variant !== 'pa-Arab') assert.equal(calculatorFor(variant, 'USD'), html);
    }
  }
  assert.equal(titles.size, languages.length);
  for (const [variant, canonical] of [['zh-Hant-HK','zh-TW'], ['ZH_hans_CN','zh-CN'], ['pa-PK','pa-Arab'], ['pa-Guru-IN','pa'], ['ar-SA','ar'], ['my-MM','my'], ['km-KH','km'], ['unknown','zh-CN']]) {
    assert.equal(calculatorFor(variant), calculatorFor(canonical));
  }
});

test('Spanish standalone tools use decimal commas for display, not numeric control values', () => {
  const render = slug => renderLocalTool(slug, 'es', { destinations: [] }, s => s);
  const html = render('consolidation-calculator');
  assert.ok(html.includes('<option value="0.5">0,5 kg</option>'));
  const input = html.match(/<input type="number"[^>]*name="aKg"[^>]*>/)[0];
  assert.equal(Number(input.match(/value="([^"]+)"/)[1]), 1.2);
  assert.ok(input.includes('min="0.001"'));
  assert.match(render('discount-calculator'), /step="0\.01"[^>]*placeholder="500,00"/);

  // The underlying scripts supply en-US measurements and fixed-point amounts.
  const weight = { textContent: '1,234.5 kg' };
  const cost = { textContent: 'CNY 12.50' };
  const form = {
    lang: html.match(/lang="([^"]+)" data-local-tool/)[1],
    hasAttribute: name => name === 'data-extra', addEventListener() {},
    querySelector: () => ({ textContent: '' }),
    querySelectorAll: selector => selector.startsWith('[data-cost]') ? [cost] : [weight],
  };
  runInNewContext(readFileSync(new URL('../assets/local-tools.js', import.meta.url), 'utf8'), {
    document: { querySelector: () => form }, window: { addEventListener() {} },
  });
  assert.equal(weight.textContent, new Intl.NumberFormat('es').format(1234.5) + ' kg');
  assert.match(cost.textContent, /^12,50\sCNY$/);
});

// Locale, tie, no coupon, shortfall, savings, estimated total, cheaper route.
const cases = [
  ['es','Ambas rutas','Sin cupón','Faltan','Descuento','Total estimado','menos'],
  ['ta','இரு வழிகளிலும்','கூப்பன் இல்லை','தேவை','தள்ளுபடி','மதிப்பிடப்பட்ட மொத்தம்','சேமிக்கலாம்'],
  ['pa','ਦੋਵਾਂ','ਕੋਈ ਕੂਪਨ ਨਹੀਂ','ਹੋਰ ਚਾਹੀਦੇ','ਛੋਟ','ਅੰਦਾਜ਼ਨ','ਬਚਤ'],
  ['pa-Arab','دوواں','کوئی کوپن نہیں','ہور چاہیدے','چھوٹ','اندازاً','بچت'],
  ['vi','Cả hai','Không dùng','Còn thiếu','Giảm','Tổng tiền','rẻ hơn'],
  ['fil','Parehong','Walang kupon','Kulang','Diskuwento','Tinatayang','Makakatipid'],
  ['ar','المسارين','بدون قسيمة','ينقصك','الخصم','الإجمالي التقديري','أوفر'],
  ['ko','두 경로','쿠폰 미사용','부족','할인액','예상 결제 금액','저렴'],
  ['pt','As duas','Sem cupom','Faltam','Desconto','Total estimado','menos'],
  ['ur','دونوں','کوپن استعمال نہیں ہوا','درکار','رعایت','تخمینی','بچت'],
  ['pl','obu tras','Bez kuponu','brakuje','Rabat','Szacowana suma','tańsza'],
  ['ro','Ambele','Fără cupon','Mai lipsesc','Reducere','Total estimat','mai puțin'],
  ['bn','দুই রুটের','কুপন নেই','প্রয়োজন','ছাড়','আনুমানিক','সাশ্রয়'],
  ['hi','दोनों','कोई कूपन नहीं','और चाहिए','छूट','अनुमानित','बचत'],
  ['id','kedua rute','Tanpa kupon','Masih kurang','Potongan','Perkiraan','lebih murah'],
  ['my','နှစ်ခုလုံး','ကူပွန်မသုံးပါ','လိုသေးသည်','လျှော့ငွေ','ခန့်မှန်းစုစုပေါင်း','သက်သာမည်'],
  ['km','ទាំងពីរ','មិនប្រើគូប៉ុង','នៅខ្វះ','បញ្ចុះតម្លៃ','សរុបប៉ាន់ស្មាន','ថោកជាង'],
];
for (const [lang, tie, none, short, saved, total, cheaper] of cases) {
  test(`${lang}: both routes, coupon threshold, discount, currency and reset`, () => {
    const html = calculatorFor(lang, 'CAD');
    assert.equal(html.includes('dir="rtl"'), ['ar','ur','pa-Arab'].includes(lang));
    assert.doesNotMatch(html, /undefined|Billable weight|计费重量|Compare costs/);
    const { fill, fields, units, handlers, details, output, submit } = mount(html);
    fill('A'); fill('B'); submit();
    assert.ok(output.textContent.includes(tie) && output.textContent.includes('CNY'));
    assert.ok(details.every(el => el.textContent.includes(none)));
    fields.currency.value = 'CAD';
    handlers.change();
    assert.equal(fields.Aweight.value, '1.1');
    assert.ok(units.every(el => el.textContent === 'CAD' && el.closest().control.value === ''));
    const fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: 'CAD', currencyDisplay: 'code' });
    for (const winner of ['A','B']) {
      fill(winner, { limit: '12', discount: '0.25' });
      fill(winner === 'A' ? 'B' : 'A', { limit: '12.01', discount: '0.25' });
      submit();
      for (const el of details) {
        const wins = el.dataset.detail === winner;
        for (const part of [total, wins ? saved : short, fmt.format(wins ? 0.25 : 0.01), fmt.format(wins ? 12.75 : 13)]) {
          assert.ok(el.textContent.includes(part), el.textContent);
        }
      }
      const summary = output.textContent.split(' A:')[0].replace(/\u2066A:.*/, '');
      assert.ok(summary.includes(cheaper) && summary.includes(winner) && summary.includes(fmt.format(0.25)), summary);
    }
    handlers.reset();
    assert.ok(units.every(el => el.textContent === 'CNY'));
    assert.ok([output, ...details].every(el => el.textContent === ''));
  });
}

test('large totals retain exact hundredths beyond safe integer range', () => {
  const { fill, output, submit } = mount(calculatorFor('es', 'USD'));
  for (const id of ['A','B']) fill(id, { weight: '999999999', base: '0.001', step: '0.001', price: '0.07', rate: '999999999', fees: '0' });
  submit();
  const whole = (999999999000n - 1n) * 999999999n;
  assert.ok(output.textContent.includes(`${whole.toLocaleString('es')},07`), output.textContent);
});
