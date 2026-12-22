import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkDiscovery, checkLocations, contentFile, inspect, page, policy, products, standaloneGuidePaths, toolPaths, helpPaths } from './check-discovery.mjs';

const { destinations, site_url } = JSON.parse(readFileSync(new URL('../site-data.json', import.meta.url), 'utf8'));
const { code } = destinations.find(d => d.slug === 'malaysia');
const html = `<head><link href='${page}' rel=canonical><meta content="index, follow" name="robots"></head><body><code>${code}</code></body>`;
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

test('sitemap index, tools, help and standalone guides require exact URLs, not just counts', () => {
  const maps = ['home', 'guides', 'coupons', 'tools', 'help'].map(name => `${site_url}/sitemap-${name}.xml`);
  const urls = toolPaths.map(path => site_url + path);
  for (const hub of ['/tools/', '/en/tools/']) {
    assert.ok(toolPaths.includes(hub));
    assert.equal(toolPaths.filter(path => path.startsWith(hub)).length, 9);
  }
  for (const [file, expected] of [
    ['sitemap.xml', maps], ['sitemap-tools.xml', urls], ['sitemap-help.xml', helpPaths.map(path => site_url + path)],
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

test('tool robots restrictions fail discovery even when the coupon is accessible', async () => {
  const blocked = ['/sitemap-tools.xml', '/tools/', '/en/tools/unit-converter/'];
  const body = ['User-agent: Googlebot', ...blocked.map(path => `Disallow: ${path}$`)].join('\n');
  const rows = await checkDiscovery(async url => url === page ? coupon() : robots(body), noWait);
  assert.deepEqual(rows[0].blockedTools, blocked);
  assert.equal(rows[0].page.ok, true);
  assert.equal(rows[0].ok, false);
  assert.equal(rows[1].ok, true);
});
