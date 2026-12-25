import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyze, competition, inspectPage, route } from './audit-intents.mjs';

function page(path, heading, body = '', keywords = []) {
  const schema = { '@graph': [{ '@type': 'Article', keywords }] };
  return inspectPage(path, `<script type="application/ld+json">${JSON.stringify(schema)}</script>
    <main><h1>${heading}</h1>${body}</main>`);
}

test('country aliases, editorial examples and non-offer price guide', () => {
  assert.equal(route('/fr-ca/guides/taobao-shipping-to-us/').country, 'united-states');
  assert.equal(route('/zh-guides/usa-usonly-address-customs-checklist.html').country, 'united-states');
  assert.equal(page('/guides/combine-parcels/', '合箱', 'CAONLY').country, null);
  assert.equal(route('/ms/coupons/malaysia/december-2026/').intent, '核价');
  assert.equal(route('/en/coupons/japan/').intent, '领券');
  assert.equal(route('/guides/us-customs-and-duties/').intent, '清关');
});

test('localized category, market and coupon code are not article targets', () => {
  const a = page('/ja/guides/a/', '配送方法', '', ['送料と節約術','配送方法','カナダ','CAONLY']);
  const b = page('/ja/guides/b/', '容積重量', '', ['送料と節約術','容積重量','カナダ','CAONLY']);
  const c = page('/ja/guides/c/', '配送方法！');
  assert.deepEqual(competition([a,b]), []);
  assert.equal(competition([a,c])[0].reason, '标题相同');
});

test('normalized same-language editorial terms are warnings, not errors', () => {
  const a = page('/en/guides/a/', 'Fees', '', ['Cargo Weight']);
  const b = page('/en/guides/b/', 'Size', '', ['cargo-weight']);
  const c = page('/guides/c/', 'Fees', '', ['Cargo Weight']);
  const result = analyze([a,b,c]);
  assert.equal(result.pairs.length, 1);
  assert.match(result.pairs[0].reason, /主词相同/);
  assert.deepEqual(result.errors, []);
});

test('near-identical H1s are flagged except for distinct destination templates', () => {
  const a = page('/en/guides/taobao-shipping-to-canada/', 'Shipping Taobao orders to Canada');
  const b = page('/en/guides/taobao-shipping-to-japan/', 'Shipping Taobao orders to Japan');
  const c = page('/en/guides/canada-route-comparison/', 'Shipping Taobao orders to Canada 2');
  assert.equal(competition([a,b]).length, 0);
  assert.match(competition([a,c])[0].reason, /标题相似/);
});

test('explicit mismatched code, exact country label and broken URL block', () => {
  const a = page('/en/guides/a/', 'Offers', `<a href='../../coupons/japan/'>Use CAONLY</a>
    <a href="/en/coupons/japan/">Canada</a><a href="/en/guides/missing/">More</a>`);
  const b = page('/en/coupons/japan/', 'Japan');
  const { errors } = analyze([a,b]);
  assert.equal(errors.length, 3);
  assert.match(errors.join(' '), /CAONLY.*Canada.*missing/);
});

test('cross-market reading is advisory and cannot satisfy a domestic conversion path', () => {
  const a = page('/guides/canada-route-comparison/', '选线', `<nav><a href="/coupons/canada/">加拿大</a></nav>
    <a href="/coupons/japan/">其他目的地</a><a href="https://example.org/">来源</a>`);
  const result = analyze([a,page('/coupons/japan/', '日本'),page('/coupons/canada/', '加拿大')]);
  assert.deepEqual(result.errors, []);
  assert.equal(result.foreign.length, 1);
  assert.ok(result.gaps.some(g => g.p === a && g.label.includes('本国优惠页')));
});

test('only same-language content links close a topic gap; resolve query and hash', () => {
  const tool = page('/tools/discount-calculator/', '试算');
  const local = page('/en/tools/discount-calculator/', 'Calculator');
  const hub = href => page('/en/promotions/', 'Events', `<a href="${href}">Go</a>`);
  assert.equal(analyze([hub(tool.path),tool]).gaps.length, 1);
  assert.equal(analyze([hub('../tools/discount-calculator/?a=b#sum'),local]).gaps.length, 0);
});

test('missing H1 and malformed Article JSON-LD are deterministic errors', () => {
  const p = inspectPage('/guides/a/', '<script type="application/ld+json">{</script>');
  assert.equal(analyze([p]).errors.length, 2);
});
