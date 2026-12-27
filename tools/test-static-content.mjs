import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { toolPaths, helpPaths, sitemapFiles, standaloneGuidePaths } from './check-discovery.mjs';
const read = file => readFileSync(new URL('..' + file, import.meta.url), 'utf8');
const page = path => read(path+'index.html');
const paths = file => [...read('/'+file).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);

test('every bilingual content URL has a search result and each result has a real page', () => {
  const entries = JSON.parse(read('/assets/search-index.js').trim().slice('window.CainiaoSearchIndex='.length,-1));
  const results = entries.flatMap(item => [item.zh && item.path, item.en && '/en'+item.path].filter(Boolean));
  const expected = sitemapFiles.flatMap(paths).filter(path => /^\/(en\/)?(tools|help|coupons|guides|about|destinations|customs|promotions)\//.test(path));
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

test('every published page exposes the same RSS feed in the head and top navigation',()=>{
  const origin=JSON.parse(read('/site-data.json')).site_url;
  for(const path of sitemapFiles.flatMap(paths)) {
    const html=path.endsWith('/') ? page(path) : read(path);
    const links=[...html.split('</head>')[0].matchAll(/<link rel="alternate" type="application\/rss\+xml"[^>]*href="([^"]+)"/g)];
    const locale=JSON.parse(read('/content/languages.json')).find(l=>path===l.path||path===l.path+'guides/');
    assert.equal(links.length,locale?2:1,path);
    if(locale){
      assert.equal(links[1][1],origin+locale.path+'feed.xml',path);
      assert.ok(html.includes(`href="${locale.path}feed.xml"`),path);
    }
    assert.equal(new URL(links[0][1],origin+path).href,origin+'/coupons.xml');
    const anchors=[...html.matchAll(/<a class="rss-subscribe" href="\/coupons\.xml">[^<]*RSS[^<]*<\/a>/g)];
    assert.equal(anchors.length,1,path);
    assert.ok(anchors[0].index<html.indexOf('<h1'),path);
  }
});

test('each Chinese coupon page has one matching responsive checkout image and image sitemap entry',()=>{
  const {site_url,destinations}=JSON.parse(read('/site-data.json'));
  const sitemap=read('/sitemap-coupons.xml');
  assert.match(sitemap,/xmlns:image="http:\/\/www.google.com\/schemas\/sitemap-image\/1.1"/);
  assert.equal(sitemap.match(/<image:loc>/g).length,destinations.length);
  for(const {slug,code,zh} of destinations){
    const url=`/coupons/${slug}/`, html=page(url);
    const src=`/assets/coupon-images/${slug}-${code.toLowerCase()}-1280.webp`;
    assert.ok(html.includes(slug==='canada'?'id="landed-cost"':'id="quote-example"'),url);
    const figure=html.match(/<figure id="checkout-example"[\s\S]*?<\/figure>/)?.[0];
    assert.ok(figure?.includes(`src="${src}"`) && figure.includes(`${src.replace('1280','640')} 640w`),url);
    const alt=figure.match(/alt="([^"]+)"/)?.[1];
    assert.ok(alt?.includes(zh) && alt.includes(code),url);
    if(slug==='canada') {
      assert.match(alt,/结算指南.*100 元.*80 元/);
      assert.match(figure,/运费试算/);
      assert.doesNotMatch(figure,/红框|界面示例/);
    }
    for (const width of [640,1280]) {
      const file=readFileSync(new URL('..'+src.replace('1280',width),import.meta.url));
      assert.equal(file.toString('ascii',8,12),'WEBP');
      assert.ok(file.length<220000);
    }
    assert.ok(html.includes(`"contentUrl":"${site_url}${src}"`));
    assert.ok(sitemap.split(`<loc>${site_url}${url}</loc>`)[1].split('</url>')[0].includes(`<image:loc>${site_url}${src}</image:loc>`));
    assert.ok(!page('/en'+url).includes('checkout-example'));
  }
});

test('article feeds cover all localized guides once, preserve publication dates and sort by revision',()=>{
  const base=JSON.parse(read('/site-data.json')).site_url;
  const locales=JSON.parse(read('/content/languages.json'));
  const schedule=JSON.parse(read('/content/article-schedule.json'));
  const special=JSON.parse(read('/content/page-dates.json'));
  const sitemap=new Map([...read('/sitemap-guides.xml').matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map(([,url,date])=>[url,date]));
  const seen=new Set();
  for(const l of locales){
    const feed=read(l.path+'feed.xml');
    assert.ok(feed.includes(`<language>${l.hreflang}</language>`));
    assert.ok(feed.includes(`href="${base+l.path}feed.xml" rel="self"`));
    const items=[...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)];
    const independent=l.key==='zh'?standaloneGuidePaths.filter(u=>u.endsWith('.html')).length:0;
    assert.equal(items.length,JSON.parse(read('/content/guide-manifest.json')).translatedPairs+independent);
    let previous='9999-12-31';
    for (const [,item] of items){
      const url=item.match(/<link>([^<]+)<\/link>/)[1];
      assert.ok(!seen.has(url)&&sitemap.has(url),url);seen.add(url);
      const path=new URL(url).pathname;
      assert.ok(path.startsWith(l.path+'guides/') || (l.key==='zh'&&path.startsWith('/zh-guides/')),url);
      const published=schedule[path.slice(1)+'index.html']??special[path]?.publishedAt;
      assert.ok(item.includes(`<pubDate>${new Date(published+'T00:00:00Z').toUTCString()}</pubDate>`),url);
      assert.ok(item.includes(`<guid isPermaLink="true">${url}</guid>`),url);
      const date=sitemap.get(url);
      assert.ok(item.includes(`<atom:updated>${date}T00:00:00Z</atom:updated>`) && date<=previous,url);
      assert.doesNotMatch(item,/\{\{|\[object Object\]|<description><\/description>/);
      previous=date;
    }
  }
  assert.equal(seen.size,sitemap.size-locales.length-1);
});
