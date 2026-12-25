import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SOURCES } from '../content/sources.mjs';
import { review, scan, render } from './audit-sources.mjs';

const origin = 'https://site.example';
const id = 'th-customs-postal-import';
const source = { ...SOURCES[id], checked: '2024-01-30' };
const single = (changes = {}, day = '2024-02-29') => review({ [id]: { ...source, ...changes } }, day, origin);

test('严格校验基准日和 checked，包括闰日及相对基准日的未来日期', () => {
  for (const day of ['', '2024-2-01', '2023-02-29', '2024-04-31', '0000-01-01', '9999-01-01']) {
    assert.throws(() => single({}, day), /--as-of/);
    assert.throws(() => single({ checked: day }), /checked/);
  }
  assert.throws(() => single({ checked: '2024-03-01' }), /未来/);
});

test('校验来源、归属和 URL 唯一性', () => {
  assert.throws(() => single({ publisher: ' ' }), /publisher/);
  assert.throws(() => single({ title: { zh: '标题' } }), /title.en/);
  assert.throws(() => single({ title: { en: 'Title' } }), /title.zh/);
  for (const url of ['broken', 'http://example.org/', origin, 'https://user@example.org/'])
    assert.throws(() => single({ url }), /URL/);
  assert.throws(() => review({ unknown: source }, '2024-02-29', origin), /主题/);
  assert.throws(() => review({ [id]: source, 'iata-batteries': { ...source, url: source.url + '#part' } }, '2024-02-29', origin), /重复/);
});

test('按 UTC 自然日计算临期、到期、过期；过期仍能生成报告', () => {
  for (const [day, status] of [['2024-02-21', '正常'], ['2024-02-22', '临期'], ['2024-02-29', '今日到期'], ['2024-03-01', '已过期']]) {
    const entries = single({}, day);
    const row = entries.get(source.url);
    assert.equal(row.due, '2024-02-29');
    assert.equal(row.status, status);
    assert.ok(render(entries, day, 0).includes(`| ${status} | 泰国 | 进口与清关 |`));
  }
});

test('仅按 sitemap 页面上的真实锚点计数，去重、解码查询串并保留完整路径', () => {
  const entries = single();
  const escaped = source.url.replaceAll('&', '&amp;');
  const files = {
    '/sitemap.xml': `<sitemapindex><sitemap><loc>${origin}/a.xml</loc></sitemap></sitemapindex>`,
    '/a.xml': '<urlset>' + ['/ja/guide/', '/', '/g.html', '/g.html'].map(p => `<url><loc>${origin}${p}</loc></url>`).join('') + '</urlset>',
    '/ja/guide/index.html': `<a href="${escaped}#top">a</a><a href='${source.url}'>b</a>`,
    '/g.html': `<A class="link" HREF = '${escaped.slice(6)}'>c</A>`,
    '/index.html': `<script>"<a href='${source.url}'>"</script><!-- <a href="${source.url}"> --><link href="${source.url}"><a data-href="${source.url}" href="${source.url}x">d</a>`,
    '/extra.html': `<a href="${source.url}">outside</a>`
  };
  const count = scan(path => files[path], origin, entries);
  assert.equal(count, 3);
  assert.deepEqual(entries.get(source.url).paths, new Set(['/ja/guide/', '/g.html']));
  const report = render(entries, '2024-02-29', count);
  assert.ok(report.includes('/g.html\n/ja/guide/'));
  assert.equal(report, render(entries, '2024-02-29', count));
  assert.throws(() => scan(() => '<urlset/>', origin, single()), /站点地图/);
});

test('已有站点：覆盖全部登记来源，识别多语言目录及含参数的泰国海关外链', () => {
  const read = path => readFileSync(new URL('..' + path, import.meta.url), 'utf8');
  const site = new URL(JSON.parse(read('/site-data.json')).site_url).origin;
  const entries = review(SOURCES, new Date().toISOString().slice(0, 10), site);
  assert.equal(entries.size, Object.keys(SOURCES).length);
  const count = scan(read, site, entries);
  const paths = entries.get(SOURCES[id].url).paths;
  assert.ok(paths.has('/guides/taobao-shipping-to-thailand/'));
  assert.ok(paths.has('/en/guides/taobao-shipping-to-thailand/'));
  assert.ok(entries.get(SOURCES['cainiao-consolidation'].url).paths.has('/'));
  for (const row of entries.values()) assert.ok(row.paths.size <= count);
});

test('each destination and calculator exposes only its own import references in HTML and JSON-LD',()=>{
  const profiles=JSON.parse(readFileSync(new URL('../content/market-profiles.json',import.meta.url)));
  const site=JSON.parse(readFileSync(new URL('../site-data.json',import.meta.url)));
  const langs=JSON.parse(readFileSync(new URL('../content/languages.json',import.meta.url)));
  for(const {slug} of site.destinations){
    const {sourceRegion,sources}=profiles[slug];
    assert.equal(sourceRegion,site.app_store.storefronts[slug]);
    assert.ok(sources.length>0);
    const expected=sources.map(id=>SOURCES[id].url);
    for(const {path} of langs) for(const suffix of ['','shipping-calculator/']) {
      const route=path+'coupons/'+slug+'/'+suffix;
      const html=readFileSync(new URL('..'+route+'index.html',import.meta.url),'utf8');
      const section=html.match(/<section class="official-sources"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(section?.includes(`id="${slug}-sources"`),route);
      assert.deepEqual([...section.matchAll(/href="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&')),expected,route);
      assert.deepEqual([...section.matchAll(/datetime="([^"]+)"/g)].map(m=>m[1]),sources.map(id=>SOURCES[id].checked),route);
      const page=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      assert.deepEqual(page.citation,expected,route);
    }
  }
});
