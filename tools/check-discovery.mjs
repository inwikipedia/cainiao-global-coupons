// node tools/check-discovery.mjs --live  (synthetic HTTP checks, not crawler verification)
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';

export const products = `Googlebot bingbot OAI-SearchBot ChatGPT-User Claude-SearchBot Claude-User
PerplexityBot Perplexity-User Applebot DuckDuckBot YandexBot Baiduspider Yeti Bytespider Amazonbot
Meta-ExternalAgent MistralAI-User MistralAI-Index DuckAssistBot Meta-ExternalFetcher Cloudflare-AI-Search
GPTBot ClaudeBot Google-CloudVertexBot CCBot FacebookBot`.split(/\s+/);

const site = JSON.parse(readFileSync(new URL('../site-data.json', import.meta.url), 'utf8'));
const origin = 'https://cainiao-coupons.biggemedtech.com';
const { slug, code } = site.destinations.find(d => d.slug === 'malaysia');
const path = `/coupons/${slug}/`;
export const page = origin + path;

// Keep crawler expectations independent of the page generator.
const toolSlugs = [
  'shipping-calculator', 'discount-calculator', 'volumetric-weight', 'chargeable-weight',
  'consolidation-calculator', 'repacking-calculator', 'cbm-calculator', 'unit-converter',
];
const roots = JSON.parse(readFileSync(new URL('../content/languages.json',import.meta.url),'utf8')).map(l=>l.path);
export const toolPaths = roots.map(p=>p+'tools/').flatMap(hub => [hub, ...toolSlugs.map(slug => hub + slug + '/')]);
export const helpPaths = roots.map(p=>p+'help/').flatMap(hub => [hub, ...['tracking','problems','restrictions'].map(slug => hub + slug + '/')]);
export const topicPaths = roots.flatMap(root => ['destinations/', 'customs/', 'promotions/'].map(topic => root + topic));
const sectionMaps = new Map([
  ['sitemap-tools.xml', toolPaths], ['sitemap-help.xml', helpPaths], ['sitemap-topics.xml', topicPaths],
]);
export const sitemapFiles = ['sitemap-home.xml', 'sitemap-guides.xml', 'sitemap-coupons.xml', ...sectionMaps.keys()];
const sectionTargets = [...sectionMaps].flatMap(([file, paths]) => ['/' + file, ...paths]);

// Independently maintained Simplified Chinese articles keep their published .html URLs.
export const standaloneGuidePaths = [
  '/zh-guides/',
  '/zh-guides/cainiao-coupon-codes-all-destinations.html',
  '/zh-guides/australia-auonly-volumetric-weight-guide.html',
  '/zh-guides/usa-usonly-address-customs-checklist.html',
  '/zh-guides/taiwan-tw8llq-realname-consolidation-guide.html',
  '/zh-guides/singapore-sg5bse-consolidation-rhythm-guide.html',
  '/zh-guides/australia-auonly-furniture-consolidation-guide.html',
  '/zh-guides/canada-caonly-customs-consolidation-guide.html',
  '/zh-guides/japan-jponly-address-delivery-guide.html',
  '/zh-guides/malaysia-myonly-sea-air-route-guide.html',
  '/zh-guides/russia-ruonly-address-pickup-guide.html',
  '/zh-guides/thailand-thonly-route-consolidation-guide.html',
  '/zh-guides/united-kingdom-gbwx4g-shopping-event-calendar.html',
  '/zh-guides/united-kingdom-gbwx4g-volumetric-weight-guide.html',
  '/zh-guides/usa-usonly-international-student-guide.html',
  '/zh-guides/canada-caonly-winter-clothing-guide.html',
  '/zh-guides/thailand-thonly-2027-import-duty-guide.html',
  '/zh-guides/australia-auonly-sea-green-line-guide.html',
  '/zh-guides/spring-festival-2027-consolidation-deadlines.html',
  '/zh-guides/japan-jponly-new-year-spring-festival-guide.html',
  '/zh-guides/united-kingdom-gbwx4g-spring-student-luggage-guide.html',
  '/zh-guides/canada-caonly-spring-student-luggage-guide.html',
  '/zh-guides/australia-auonly-february-student-luggage-guide.html',
  '/zh-guides/canada-caonly-ski-equipment-guide.html',
  '/zh-guides/united-kingdom-gbwx4g-cast-iron-cookware-guide.html',
  '/zh-guides/usa-usonly-fitness-equipment-guide.html',
  '/zh-guides/japan-jponly-bedding-guide.html',
  '/zh-guides/singapore-sg5bse-baby-stroller-guide.html',
  '/zh-guides/malaysia-myonly-furniture-lighting-guide.html',
  '/zh-guides/taiwan-tw8llq-110v-appliances-guide.html',
];
export const contentFile = path => path.slice(1) + (path.endsWith('/') ? 'index.html' : '');

export function standaloneGuides() {
  return standaloneGuidePaths.map(path => {
    const html = readFileSync(new URL('../' + contentFile(path), import.meta.url), 'utf8');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const mod = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/?>/g)]
      .map(([,hreflang,href]) => ({hreflang,href}));
    if (canonical !== origin + path || !mod || alternates.length !== 1 ||
        alternates[0].hreflang !== 'zh-CN' || alternates[0].href !== canonical) {
      throw new Error(`Check standalone guide canonical, modified date and self alternate: ${path}`);
    }
    return {url:path,loc:canonical,mod,alternates};
  });
}

export function checkLocations(file, locations, base, errors) {
  if (file === 'sitemap-guides.xml') {
    for (const path of standaloneGuidePaths) {
      const location = base + path;
      const count = locations.filter(value => value === location).length;
      if (count !== 1) errors.push(`Expected exactly one ${location} in ${file}, found ${count}`);
    }
    return;
  }
  const paths = file === 'sitemap.xml' ? sitemapFiles.map(name => '/' + name) : sectionMaps.get(file);
  if (!paths) throw new Error('Unsupported sitemap: ' + file);
  if (locations.length !== paths.length) errors.push(`Expected ${paths.length} locations in ${file}, found ${locations.length}`);
  for (const path of paths) {
    if (!locations.includes(base + path)) errors.push(`${file} missing ${base + path}`);
  }
}

// Merge repeated groups; exact product beats *.
export function policy(body, product, target = path) {
  const groups = [];
  let group;
  for (const line of body.split(/[\r\n]+/)) {
    const match = line.split('#')[0].match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
    if (!match) continue;
    const [, field, value] = match;
    const key = field.toLowerCase();
    if (key === 'user-agent') {
      if (!group || group.rules.length) groups.push(group = { agents: [], rules: [] });
      group.agents.push(value.toLowerCase());
    } else if (group && ['allow', 'disallow'].includes(key)) group.rules.push({ key, value });
  }
  const forAgent = name => groups.filter(g => g.agents.includes(name));
  const exact = forAgent(product.toLowerCase());
  let best = -1, decision = 'allow';
  for (const { key, value } of (exact.length ? exact : forAgent('*')).flatMap(g => g.rules)) {
    if (!value) continue;
    if (value.length > 512) return 'unknown';
    const pattern = value.replace(/\$$/, '').replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*+/g, '.*');
    if (!new RegExp('^' + pattern + (value.endsWith('$') ? '$' : '')).test(target)) continue;
    if (value.length > best || (value.length === best && key === 'allow')) {
      best = value.length;
      decision = key;
    }
  }
  return decision;
}

function attr(tag, key) {
  const m = tag.match(new RegExp(`\\s${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return (m?.[1] ?? m?.[2] ?? m?.[3] ?? '').trim();
}

function restricted(header, product) {
  let applies = true;
  return header.split(',').some(part => {
    const scope = part.trim().match(/^([\w-]+)\s*:/);
    if (scope && !/^(?:max-|unavailable_after)/i.test(scope[1])) {
      applies = ['*', product.toLowerCase()].includes(scope[1].toLowerCase());
    }
    return applies && /\b(?:noindex|none|nosnippet|nofollow|max-snippet:\s*0)\b/i.test(part);
  });
}

// Static HTML signals only; no scripts, CSS rendering or linked resources are fetched.
export function inspect(html, product) {
  const clean = html.replace(/<!--[\s\S]*?-->|<(script|style|template|noscript|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  const head = clean.split(/<\/head\s*>|<body\b/i)[0];
  const canonical = (head.match(/<link\b[^>]*>/gi) ?? [])
    .filter(tag => attr(tag, 'rel').toLowerCase().split(/\s+/).includes('canonical'))
    .map(tag => attr(tag, 'href'));
  const meta = (head.match(/<meta\b[^>]*>/gi) ?? [])
    .filter(tag => ['robots', product.toLowerCase()].includes(attr(tag, 'name').toLowerCase()))
    .map(tag => attr(tag, 'content'));
  const text = clean.replace(/^[\s\S]*?<body\b[^>]*>/i, '').replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, '')
    .replace(/<([\w-]+)\b[^>]*\s(?:hidden\b|aria-hidden=["']true["']|style=["'][^"']*(?:display\s*:\s*none|visibility\s*:\s*hidden))[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<[^>]*>/g, ' ');
  const visibleCode = text.split(/[^\w-]+/).includes(code);
  const visibleDiscount = /(?<!\d)8\s*折/.test(text) && !/参考码|參考碼/.test(text);
  const ok = canonical.length === 1 && canonical[0] === page && visibleCode && visibleDiscount && !meta.some(v => /\b(noindex|none|nosnippet|nofollow|max-snippet:\s*0)\b/i.test(v));
  return { canonical, visibleCode, visibleDiscount, meta, ok };
}

async function get(request, url, product) {
  const response = await request(url, {
    method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(12000),
    headers: { 'User-Agent': `SiteDiscoveryCheck/1.0 ${product} (synthetic)` },
  });
  const { status, headers } = response;
  const body = await response.text();
  const type = headers.get('content-type') ?? '';
  const xRobots = headers.get('x-robots-tag') ?? '';
  const challenge = headers.get('cf-mitigated') === 'challenge' || /captcha|challenge/i.test(headers.get('location') ?? '') ||
    /<title[^>]*>\s*(?:just a moment|access denied|attention required|verify you are human|security check|captcha)|\/cdn-cgi\/challenge-platform\/|cf-chl-|g-recaptcha|hcaptcha|verify you are (?:a )?human/i.test(body);
  const stop = challenge || [401, 403, 407, 429, 451, 503].includes(status) || headers.has('retry-after');
  return { body, stop, info: { status, type, xRobots, challenge } };
}

export async function checkDiscovery(request, pause = () => wait(500)) {
  if (site.site_url.replace(/\/$/, '') !== origin) throw new Error('Unexpected site_url; review the allowed origin');
  const rows = [];
  for (const product of products) {
    const row = { product, ok: false };
    rows.push(row);
    try {
      if (rows.length > 1) await pause();
      const robots = await get(request, origin + '/robots.txt', product);
      row.robots = robots.info;
      if (robots.stop) { row.stopped = true; break; }
      if (robots.info.status !== 200 || !/^text\/plain\b/i.test(robots.info.type)) continue;
      row.policy = policy(robots.body, product);
      row.blockedTools = sectionTargets.filter(target => policy(robots.body, product, target) !== 'allow');
      // A control token only: never send Google-Extended as an HTTP User-Agent.
      if (product === 'Googlebot') row.controls = { 'Google-Extended': policy(robots.body, 'Google-Extended') };
      if (row.policy !== 'allow') continue;
      await pause();
      const coupon = await get(request, page, product);
      row.page = coupon.info;
      if (coupon.stop) { row.stopped = true; break; }
      if (coupon.info.status !== 200 || !/^text\/html\b/i.test(coupon.info.type)) continue;
      const signals = inspect(coupon.body, product);
      row.page = { ...row.page, ...signals, ok: signals.ok && !restricted(row.page.xRobots, product) };
      row.ok = row.page.ok && !row.blockedTools.length;
    } catch (error) {
      row.error = error.message;
      row.stopped = true;
      break;
    }
  }
  return rows;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.slice(2).join(' ') !== '--live') {
    console.log('Usage: node tools/check-discovery.mjs --live');
  } else {
    const rows = await checkDiscovery(fetch);
    console.log(JSON.stringify({ scope: 'Synthetic HTTP only; not evidence of crawler access, indexing or citation.',
      page, expectedCode: code, planned: products.length, attempted: rows.length, rows }, null, 2));
    if (rows.some(row => !row.ok)) process.exitCode = 1;
  }
}
