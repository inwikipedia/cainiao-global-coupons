import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contentFile, standaloneGuidePaths } from './check-discovery.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const origin = new URL(JSON.parse(read('site-data.json')).site_url).origin;
const homes = JSON.parse(read('content/languages.json')).map(lang => lang.path);
const hub = '/zh-guides/';
const overview = '/zh-guides/cainiao-coupon-codes-all-destinations.html';
const children = standaloneGuidePaths.filter(path => path !== hub && path !== overview);
const tutorial = home => `${home}guides/cainiao-promo-codes-explained/`;

// Both quote styles occur in the standalone HTML. Ignore metadata and script strings.
const pages = new Map();
function page(path) {
  if (pages.has(path)) return pages.get(path);
  const html = read(contentFile(path)).replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const links = [];
  for (const [, , href] of html.matchAll(/<a\b[^>]*?\shref\s*=\s*(["'])(.*?)\1/gi)) {
    const url = new URL(href.replaceAll('&amp;', '&'), origin + path);
    if (url.origin === origin) links.push(url);
  }
  const ids = [...html.matchAll(/<[a-z][^>]*?\sid\s*=\s*(["'])(.*?)\1/gi)].map(m => m[2]);
  const result = { html, links, ids };
  pages.set(path, result);
  return result;
}

function direct(from, to) {
  assert.ok(page(from).links.some(url => url.pathname === to), `${from} missing direct link to ${to}`);
  page(to); // A matching href alone does not prove the target exists.
}

test('entry inventory: 24 distinct homes and 14 distinct subarticles', () => {
  assert.equal(homes.length, 24);
  assert.equal(new Set(homes).size, 24);
  assert.equal(children.length, 14);
  assert.equal(new Set(children).size, 14);
});

for (const home of homes) {
  test(`${home} #codes precedes the shipping calculator`, () => {
    const { html, links } = page(home);
    assert.ok(links.some(url => url.pathname === home && url.hash === '#codes'), `${home} missing #codes link`);
    const codes = html.search(/<section\b[^>]*\sid=["']codes["']/i);
    const calculator = html.search(/<section\b[^>]*(?:\sid=["']shipping-tools["']|\sclass=["'][^"']*\bquick-savings\b)/i);
    const intro = html.search(/<section\b[^>]*\sclass=["'][^"']*\bcalculator-section\b/i);
    assert.ok(codes >= 0 && calculator > codes && (intro < 0 || intro > codes), `${home} #codes at ${codes}, calculator at ${calculator}`);
  });
  test(`${home} links directly to its localized promo code tutorial`, () => direct(home, tutorial(home)));
}

test('Simplified Chinese home links to the topic index and overview', () => {
  direct('/', hub);
  direct('/', overview);
});

test('overview and regular promo code tutorial link both ways', () => {
  direct(overview, tutorial('/'));
  direct(tutorial('/'), overview);
});

for (const child of children) {
  test(`${child} links both ways with the overview`, () => {
    direct(overview, child);
    direct(child, overview);
  });
  test(`${child} links to another subarticle`, () => {
    assert.ok(page(child).links.some(({ pathname }) => pathname !== child && children.includes(pathname)),
      `${child} missing a sibling article link`);
  });
}

for (const path of [...homes, ...homes.map(tutorial), ...standaloneGuidePaths]) {
  test(`${path} internal fragments resolve to unique IDs`, () => {
    for (const url of page(path).links) {
      if (!url.hash) continue;
      const id = decodeURIComponent(url.hash.slice(1));
      const matches = page(url.pathname).ids.filter(value => value === id);
      assert.equal(matches.length, 1, `${path} → ${url.pathname}${url.hash}: expected one target`);
    }
  });
}
