import test from 'node:test';
import assert from 'node:assert/strict';
import { auditPageDates, checkPageDates } from './audit-page-dates.mjs';

const today = '2032-02-29';
const earlier = '2032-02-28';
const loc = 'https://example.test/story.html';
const ld = data => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
const page = (type, dateModified = today) => ({ '@type': type, dateModified });
const article = { ...page('Article'), datePublished: earlier };
const published = `<meta content='${earlier}' property='article:published_time'>`;
const modified = `<meta property="article:modified_time" content="${today}">`;
const check = (html, options) => checkPageDates({ html, loc, today, lastmod: today, ...options });

test('home checks CollectionPage, not WebSite, ItemList or embedded pages', () => {
  const children = [page('WebSite', earlier), { '@type': 'ItemList', itemListElement: [page('CollectionPage')] }];
  const home = { home: true, loc: 'https://example.test/fr/' };
  check(ld({ '@graph': [...children, page('CollectionPage')] }), home);
  assert.throws(() => check(ld([...children, page('WebPage')]), home), /Missing main JSON-LD/);
  assert.throws(() => check(ld([...children, { '@type': 'CollectionPage' }]), home), /dateModified/);
});

test('only the main page contributes dateModified', () => {
  for (const type of ['WebPage', 'AboutPage', 'WebApplication', 'CollectionPage']) {
    const other = { ...page(type, earlier), url: 'https://example.test/other/' };
    check(ld([other, page('FAQPage', earlier)]) + ld({ ...page(type), url: loc }));
    assert.throws(() => check(ld({ '@type': type, mainEntity: page('Article') })), /dateModified/);
    assert.throws(() => check(ld(page(type, earlier))), /dateModified .* != lastmod/);
  }
  assert.throws(() => check(ld(page('HowTo'))), /Missing main JSON-LD/);
  assert.throws(() => check(ld({}).replace('{}', '{')), /Invalid JSON-LD/);
});

test('lastmod is a real calendar day no later than the review day', () => {
  for (const lastmod of ['2031-02-29', '2032-02-30', '2032-2-09', '', null]) {
    assert.throws(() => check(ld(page('WebPage', lastmod)), { lastmod }), /lastmod: invalid/);
  }
  const lastmod = '2032-03-01';
  assert.throws(() => check(ld(page('WebPage', lastmod)), { lastmod }), /exceeds reviewDay/);
});

test('Article requires valid publication on or before modification and matching OG dates', () => {
  const html = ld({ '@graph': [page('FAQPage', earlier), article, page('HowTo')] });
  check(html + published + modified);
  check(ld({ ...article, datePublished: today }) + published.replace(earlier, today) + modified);
  for (const datePublished of [undefined, '2032-02-31', '2032-03-01']) {
    assert.throws(() => check(ld({ ...article, datePublished }) + published + modified), /datePublished/);
  }
  for (const tag of ['', published.replace(earlier, today), published + published]) {
    assert.throws(() => check(html + tag + modified), /article:published_time/);
  }
  for (const tag of ['', modified.replace(today, earlier), modified + modified]) {
    assert.throws(() => check(html + published + tag), /article:modified_time/);
  }
});

test('scan keeps URL entries separate, handles both URL layouts and continues after errors', () => {
  const entry = (path, date = '') => `<url><loc>https://example.test/${path}</loc>${date}</url>`;
  const date = `<lastmod>${today}</lastmod>`;
  const files = {
    'sitemap-home.xml': `<urlset>${entry('', date)}</urlset>`,
    'sitemap-guides.xml': `<urlset>${entry('missing/')}${entry('story.html', date)}${entry('bad/', date)}</urlset>`,
    'empty.xml': '<urlset/>',
    'index.html': ld(page('CollectionPage')),
    'story.html': ld(article) + published + modified,
    'bad/index.html': ld(page('WebPage', earlier)),
  };
  const result = auditPageDates(Object.keys(files).filter(k => k.endsWith('.xml')), key => files[key], today);
  assert.equal(result.pages, 4);
  assert.equal(result.issues.length, 3);
  assert.match(result.issues[0], /missing\/.*lastmod/);
  assert.match(result.issues[1], /bad\/.*dateModified/);
  assert.match(result.issues[2], /empty.xml: Empty/);
});

import {resolveDates} from './page-dates.mjs';
test('review dates do not bump lastmod and cannot overwrite publication',()=>{
  const path='/guides/demo/';
  const review=resolveDates(path,{reviewedAt:today},earlier,today);
  assert.equal(review.updated,earlier);
  assert.equal(review.reviewed,today);
  const edit=resolveDates(path,{modifiedAt:today},earlier,today);
  assert.equal(edit.published,earlier);
  assert.equal(edit.updated,today);
  assert.throws(()=>resolveDates(path,{modifiedAt:earlier},today,today),/before publication/);
  assert.throws(()=>resolveDates(path,{modifiedAt:'2032-03-01'},earlier,today),/future/);
  assert.throws(()=>resolveDates(path,{publishedAt:today},earlier,today),/Conflicting/);
});
