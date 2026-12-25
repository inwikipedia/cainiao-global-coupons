import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkDiscovery, checkLocations, contentFile, inspect, page, policy, products, standaloneGuidePaths, standaloneGuides, toolPaths, helpPaths, topicPaths } from './check-discovery.mjs';

const { destinations, site_url } = JSON.parse(readFileSync(new URL('../site-data.json', import.meta.url), 'utf8'));
const { code } = destinations.find(d => d.slug === 'malaysia');
const html = `<head><link href='${page}' rel=canonical><meta content="index, follow" name="robots"></head><body><code>${code}</code>运费8折</body>`;
const rules = 'User-agent: *\nAllow: /\nUser-agent: Google-Extended\nDisallow: /';
const robots = (body = rules) => new Response(body, { headers: { 'content-type': 'text/plain' } });
const coupon = (body = html, headers = {}) => new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', ...headers } });
const noWait = async () => {};

test('26 synthetic products, sequential same-origin GET pairs, no control-token request', async () => {
  const calls = [];
  let pending = false;
  const rows = await checkDiscovery(async (url, options) => {
    assert.equal(pending, false);
    pending = true;
    await Promise.resolve();
    pending = false;
    calls.push({ url, options });
    return url === page ? coupon() : robots();
  }, noWait);
  assert.equal(products.length, 26);
  assert.equal(new Set(products).size, 26);
  assert.equal(calls.length, 52);
  assert.equal(page, `${site_url}/coupons/malaysia/`);
  assert.ok(rows.every(row => row.ok));
  assert.equal(rows.find(r => r.product === 'Googlebot').controls['Google-Extended'], 'disallow');
  for (const name of ['MistralAI-Index', 'DuckAssistBot', 'Meta-ExternalFetcher', 'Cloudflare-AI-Search']) assert.ok(products.includes(name));
  calls.forEach(({ url, options }, i) => {
    assert.equal(url, i % 2 ? page : `${site_url}/robots.txt`);
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'manual');
    assert.deepEqual(Object.keys(options.headers), ['User-Agent']);
    const ua = options.headers['User-Agent'];
    assert.ok(ua.includes(products[Math.floor(i / 2)]));
    assert.match(ua, /synthetic/);
    assert.doesNotMatch(ua, /Google-Extended/);
  });
});

test('robots groups, wildcard, longest match and equal allow; denied pages are skipped', async () => {
  const body = `User-agent: *\nDisallow: /coupons/*\nUser-agent: bingbot\nUser-agent: GOOGLEBOT\nDisallow: /\nAllow: /coupons/ # ok\nUser-agent: bingbot\nDisallow: /coupons/malaysia/$`;
  assert.equal(policy(body, 'Googlebot'), 'allow');
  assert.equal(policy(body, 'bingbot'), 'disallow');
  assert.equal(policy(body + '\nAllow: /coupons/malaysia/$', 'bingbot'), 'allow');
  const pages = [];
  const rows = await checkDiscovery(async (url, options) => {
    if (url !== page) return robots(body);
    pages.push(options.headers['User-Agent']);
    return coupon();
  }, noWait);
  assert.equal(pages.length, 1);
  assert.match(pages[0], /Googlebot/);
  assert.equal(rows[1].policy, 'disallow');
});

test('requires one self canonical, body text and no applicable noindex', () => {
  const check = body => inspect(body, 'Googlebot').ok;
  for (const fragment of [`<!--${code}-->`, `<script>${code}</script>`, `<div hidden>${code}</div>`, `<b style="display:none">${code}</b>`, `X${code}`, `<a title="${code}"></a>`]) {
    assert.equal(check(html.replace(code, fragment)), false, fragment);
  }
  for (const fragment of ['', '参考码 · 运费8折', '运费88折', '<script>8折</script>', '<span hidden>8折</span>']) {
    assert.equal(check(html.replace('运费8折', fragment)), false, fragment);
  }
  assert.equal(check(html.replace(page, 'https://example.invalid/')), false);
  assert.equal(check(html.replace('</head>', `<link rel=canonical href="${page}"></head>`)), false);
  for (const value of ['noindex','nofollow','nosnippet','max-snippet:0']) assert.equal(check(html.replace('index, follow',value)),false);
  assert.equal(check(html.replace('</head>', '<meta name=googlebot content=none></head>')), false);
});

test('X-Robots-Tag scope and response content type', async () => {
  const rows = await checkDiscovery(async url => url === page ? coupon(html, { 'X-Robots-Tag': 'googlebot: noindex, nofollow' }) : robots(), noWait);
  assert.equal(rows[0].ok, false);
  assert.equal(rows[1].ok, true);
  const invalid = await checkDiscovery(async () => coupon(), noWait);
  assert.ok(invalid.every(r => !r.page && !r.ok));
});

test('redirects are not followed; blocking, challenges and errors stop the batch without retry', async () => {
  const redirected = await checkDiscovery(async () => Response.redirect('https://example.invalid/'), noWait);
  assert.ok(redirected.every(r => r.robots.status === 302 && !r.page));
  for (const response of [new Response('', { status: 403 }), new Response('', { status: 429 }),
    coupon('<title>Just a moment...</title>'), coupon(html, { 'cf-mitigated': 'challenge' }), new Error('timeout')]) {
    let calls = 0;
    const rows = await checkDiscovery(async () => {
      calls++;
      if (response instanceof Error) throw response;
      return response;
    }, noWait);
    assert.equal(calls, 1);
    assert.equal(rows[0].stopped, true);
  }
  const blocked = await checkDiscovery(async url => url === page ? coupon('Verify you are human') : robots(), noWait);
  assert.equal(blocked.length, 1);
  assert.equal(blocked[0].page.challenge, true);
  assert.equal(blocked[0].ok, false);
});

test('sitemap index, tools, help, topics and standalone guides require exact URLs, not just counts', () => {
  const maps = ['home', 'guides', 'coupons', 'tools', 'help', 'topics'].map(name => `${site_url}/sitemap-${name}.xml`);
  const locales = JSON.parse(readFileSync(new URL('../content/languages.json', import.meta.url), 'utf8'));
  const topics = locales.flatMap(({path}) => [path + 'destinations/', path + 'customs/', path + 'promotions/']);
  assert.equal(new Set(topics).size, 72);
  assert.deepEqual([...topicPaths].sort(), topics.sort());
  const urls = toolPaths.map(path => site_url + path);
  for (const hub of ['/tools/', '/en/tools/']) {
    assert.ok(toolPaths.includes(hub));
    assert.equal(toolPaths.filter(path => path.startsWith(hub)).length, 9);
  }
  for (const [file, expected] of [
    ['sitemap.xml', maps], ['sitemap-tools.xml', urls], ['sitemap-help.xml', helpPaths.map(path => site_url + path)],
    ['sitemap-topics.xml', topics.map(path => site_url + path)],
    ['sitemap-guides.xml', standaloneGuidePaths.map(path => site_url + path)],
  ]) {
    const check = entries => {
      const errors = [];
      checkLocations(file, entries, site_url, errors);
      return errors;
    };
    const replaceLast = value => [...expected.slice(0, -1), value];
    assert.deepEqual(check([...expected].reverse()), []);
    assert.ok(check(expected.slice(0, -1)).length);
    assert.ok(check([...expected, expected[0]]).length);
    assert.ok(check(replaceLast(expected[0])).length);
    assert.ok(check(replaceLast(expected.at(-1) + '?bad')).length);
    assert.ok(check(replaceLast(expected.at(-1).replace(site_url, 'https://example.invalid'))).length);
  }
});

test('content files support directory URLs and registered standalone HTML', () => {
  assert.equal(contentFile('/zh-guides/'), 'zh-guides/index.html');
  assert.equal(contentFile('/zh-guides/australia-auonly-volumetric-weight-guide.html'), 'zh-guides/australia-auonly-volumetric-weight-guide.html');
});

test('tool and topic robots restrictions fail discovery even when the coupon is accessible', async () => {
  const blocked = ['/sitemap-tools.xml', '/tools/', '/en/tools/unit-converter/', '/sitemap-topics.xml', '/destinations/', '/en/customs/', '/ja/promotions/'];
  const body = ['User-agent: Googlebot', ...blocked.map(path => `Disallow: ${path}$`)].join('\n');
  const rows = await checkDiscovery(async url => url === page ? coupon() : robots(body), noWait);
  assert.deepEqual(rows[0].blockedTools, blocked);
  assert.equal(rows[0].page.ok, true);
  assert.equal(rows[0].ok, false);
  assert.equal(rows[1].ok, true);
});

const newStandaloneGuides = [
  ['australia-auonly-furniture-consolidation-guide.html', 'AUONLY', 'australia'],
  ['canada-caonly-customs-consolidation-guide.html', 'CAONLY', 'canada'],
  ['japan-jponly-address-delivery-guide.html', 'JPONLY', 'japan'],
  ['malaysia-myonly-sea-air-route-guide.html', 'MYONLY', 'malaysia'],
  ['russia-ruonly-address-pickup-guide.html', 'RUONLY', 'russia'],
  ['thailand-thonly-route-consolidation-guide.html', 'THONLY', 'thailand'],
  ['united-kingdom-gbwx4g-shopping-event-calendar.html', 'GBWX4G', 'united-kingdom'],
  ['united-kingdom-gbwx4g-volumetric-weight-guide.html', 'GBWX4G', 'united-kingdom'],
  ['usa-usonly-international-student-guide.html', 'USONLY', 'united-states'],
  ['canada-caonly-winter-clothing-guide.html', 'CAONLY', 'canada'],
];

const readStandalone = path => readFileSync(new URL('../' + contentFile(path), import.meta.url), 'utf8');
const visibleText = value => value.replace(/<[^>]*>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&amp;/g, '&');
function standaloneJsonLd(html) {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  return JSON.parse(scripts[0][1]);
}

test('standalone registry and Chinese index expose the same 15 articles', () => {
  const articlePaths = standaloneGuidePaths.filter(path => path.endsWith('.html'));
  assert.equal(standaloneGuidePaths.length, 16);
  assert.equal(articlePaths.length, 15);
  assert.equal(new Set(standaloneGuidePaths).size, standaloneGuidePaths.length);
  for (const [file] of newStandaloneGuides) assert.ok(articlePaths.includes(`/zh-guides/${file}`), file);
  assert.equal(standaloneGuides().length, 16);

  const html = readStandalone('/zh-guides/');
  assert.doesNotMatch(html, /权威/);
  assert.match(html, /收录15篇中文专题/);
  const graph = standaloneJsonLd(html)['@graph'];
  const collection = graph.find(item => item['@type'] === 'CollectionPage');
  assert.equal(collection.url, `${site_url}/zh-guides/`);
  assert.equal(collection.inLanguage, 'zh-CN');
  assert.equal(collection.datePublished, '2026-12-24');
  assert.equal(collection.dateModified, '2026-12-24');

  const expectedUrls = articlePaths.map(path => site_url + path);
  const visibleList = html.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] || '';
  const visibleUrls = [...visibleList.matchAll(/<a href='([^']+)'/g)].map(match => site_url + match[1]);
  assert.deepEqual(visibleUrls, expectedUrls);
  const list = graph.find(item => item['@type'] === 'ItemList');
  assert.deepEqual(list.itemListElement.map(item => item.url), expectedUrls);
  assert.deepEqual(list.itemListElement.map(item => item.position), expectedUrls.map((_, index) => index + 1));
});

for (const [file, code, slug] of newStandaloneGuides) {
  test(`standalone article HTML, links, schema, FAQ and wording: ${file}`, () => {
    const path = `/zh-guides/${file}`;
    const canonical = site_url + path;
    const html = readStandalone(path);
    assert.match(html, /^<!DOCTYPE html>/);
    assert.match(html, /<\/html>\s*$/);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
    assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
    assert.ok(html.includes(`<link rel="alternate" hreflang="zh-CN" href="${canonical}">`));
    assert.ok(html.includes(`<meta property="og:url" content="${canonical}">`));
    assert.ok(html.includes('<meta property="og:image" content="https://cainiao-coupons.biggemedtech.com/assets/social-card.png">'));

    const modified = JSON.parse(readFileSync(new URL('../content/page-dates.json',import.meta.url)))[path].modifiedAt;
    for (const signal of [
      '<meta property="article:published_time" content="2026-12-24">',
      `<meta property="article:modified_time" content="${modified}">`,
      `更新日期：${modified}`,
    ]) assert.ok(html.includes(signal), `${file}: ${signal}`);

    const intro = html.match(/<p class=code>([\s\S]*?)<\/p>/)?.[1] || '';
    assert.ok(visibleText(intro).split(/[^A-Z0-9]+/).includes(code), file);
    assert.match(visibleText(intro), /(?<!\d)8\s*折/);
    assert.ok(html.includes('href="/about/"'));
    assert.equal(standaloneJsonLd(html)['@graph'].find(item=>item['@type']==='Article').publisher['@id'],site_url+'/#organization');
    assert.match(html, /结算页|结算时/);
    assert.ok(html.includes('https://apps.apple.com/us/app/cainiao-easier-consolidation/id1601564702'));
    assert.doesNotMatch(html, /参考码|參考碼|保证可用|保证有效|百分百可用/);

    const requiredLinks = [
      `/coupons/${slug}/`,
      `/coupons/${slug}/shipping-calculator/`,
      '/zh-guides/cainiao-coupon-codes-all-destinations.html',
      '/zh-guides/',
    ];
    for (const link of requiredLinks) {
      assert.ok(html.includes(`href='${link}'`) || html.includes(`href="${link}"`), `${file}: ${link}`);
      readStandalone(link);
    }

    const graph = standaloneJsonLd(html)['@graph'];
    const articles = graph.filter(item => item['@type'] === 'Article');
    const faqPages = graph.filter(item => item['@type'] === 'FAQPage');
    assert.equal(articles.length, 1);
    assert.equal(faqPages.length, 1);
    const [article] = articles;
    assert.equal(article.headline, visibleText(html.match(/<h1>([\s\S]*?)<\/h1>/)[1]));
    assert.equal(article.mainEntityOfPage, canonical);
    assert.equal(article.inLanguage, 'zh-CN');
    assert.equal(article.datePublished, '2026-12-24');
    assert.equal(article.dateModified, modified);

    const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map(match => visibleText(match[1]));
    const substantive = headings.filter(heading => !['常见问题', '延伸阅读'].includes(heading));
    assert.ok(substantive.length >= 5, `${file}: ${substantive.length} substantive H2 headings`);
    assert.equal(new Set(substantive).size, substantive.length);

    const faqSection = html.match(/<h2\b[^>]*>常见问题<\/h2>([\s\S]*?)<h2\b[^>]*>延伸阅读<\/h2>/)?.[1] || '';
    const visibleFaqs = [...faqSection.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)]
      .map(match => ({ name: visibleText(match[1]), text: visibleText(match[2]) }));
    assert.ok(visibleFaqs.length >= 4, `${file}: ${visibleFaqs.length} visible FAQs`);
    assert.equal(new Set(visibleFaqs.map(item => item.name)).size, visibleFaqs.length);
    const schemaFaqs = faqPages[0].mainEntity.map(item => ({ name: item.name, text: item.acceptedAnswer.text }));
    assert.deepEqual(schemaFaqs, visibleFaqs);
  });
}
