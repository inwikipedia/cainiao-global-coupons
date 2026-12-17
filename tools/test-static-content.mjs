import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toolPaths, helpPaths, sitemapFiles } from './check-discovery.mjs';
const read = file => readFileSync(new URL('..' + file, import.meta.url), 'utf8');
const page = path => read(path+'index.html');
const paths = file => [...read('/'+file).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);

test('every bilingual content URL has a search result and each result has a real page', () => {
  const entries = JSON.parse(read('/assets/search-index.js').trim().slice('window.CainiaoSearchIndex='.length,-1));
  const results = entries.flatMap(item => [item.zh && item.path, item.en && '/en'+item.path].filter(Boolean));
  const expected = sitemapFiles.flatMap(paths).filter(path => /^\/(en\/)?(tools|help|coupons|guides|about)\//.test(path));
  assert.deepEqual(results.sort(),expected.sort());
  for (const prefix of ['/','/en/']) {
    for (const dir of ['','tools/','guides/','help/']) {
      const html=page(prefix+dir);
      assert.match(html,/data-site-search/);
      assert.match(html,/search-index\.js.*site-search\.js/s);
    }
  }
});

test('inline artwork decodes to standalone SVG on every home, guide hub, tool and help page', () => {
  const homes = paths('sitemap-home.xml');
  for (const path of [...homes,'/guides/','/en/guides/',...toolPaths,...helpPaths]) {
    const images = [...page(path).matchAll(/src="data:image\/svg\+xml;base64,([^"]+)"/g)];
    assert.equal(images.length,homes.includes(path) ? 4 : path.endsWith('/guides/') ? 10 : 1,path);
    for (const [,uri] of images) {
      const svg = Buffer.from(uri,'base64').toString();
      assert.match(svg,/^<svg .*<\/svg>$/s);
      assert.doesNotMatch(svg,/<script|href=|<image/i);
    }
  }
});

test('each guide appears once in the task directory, with unboxing last', () => {
  const guides=paths('sitemap-guides.xml');
  for (const hub of ['/guides/','/en/guides/']) {
    const html=page(hub);
    const groups=[...html.matchAll(/class="hub-section" id="(.*?)"/g)].map(m=>m[1]);
    assert.equal(groups[0],'tutorial');
    assert.equal(groups.at(-1),'unboxing');
    const cards=[...html.matchAll(/class="hub-card" href="(.*?)"/g)].map(m=>new URL(m[1],'https://example.org'+hub).pathname);
    assert.deepEqual(cards.sort(),guides.filter(url=>url.startsWith(hub)&&url!==hub).sort());
  }
});
