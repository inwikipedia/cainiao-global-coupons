#!/usr/bin/env node
import { validateVerification } from './code-verification.mjs';
// Check the generated site as a crawler would, without importing any page generator.
import fs from 'node:fs';
import { checkLocations, contentFile } from './check-discovery.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => fs.readFileSync(path.join(root,name),'utf8').replaceAll('\r\n','\n');
const site = JSON.parse(read('site-data.json'));
const base = site.site_url.replace(/\/$/,'');
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const date = new Date(value+'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0,10)===value;
}
const robots = read('robots.txt');
assert(new URL(base).hostname === read('CNAME').trim(), 'CNAME and canonical domain differ');
assert(/User-agent: \*\s+Allow: \//i.test(robots) && !/^Disallow:\s*\//im.test(robots),'Review crawler access');
const rootMap = '/sitemap.xml';
assert(robots.includes(`Sitemap: ${base+rootMap}`),'Missing root sitemap index');
const mapUrls = [...read(rootMap).matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
checkLocations('sitemap.xml', mapUrls, base, errors);
if (errors.length) throw Error(errors.join('\n'));
const sitemaps = mapUrls.map(url=>new URL(url));
const paths = new Set();
for (const map of sitemaps) {
  assert(map.origin===base,`Foreign sitemap: ${map}`);
  const xml = read(map.pathname);
  for (const [,entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const location = entry.match(/<loc>([^<]+)<\/loc>/)?.[1] || map.pathname;
    const modified = [...entry.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)];
    assert(modified.length===1 && validDate(modified[0]?.[1]),`Missing or invalid lastmod: ${location}`);
  }
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  if (['/sitemap-guides.xml','/sitemap-tools.xml','/sitemap-help.xml','/sitemap-topics.xml'].includes(map.pathname)) checkLocations(map.pathname.slice(1), locations, base, errors);
  for (const location of locations) {
    const u = new URL(location);
    assert(u.origin===base && u.href===base+u.pathname && !paths.has(u.pathname),`Invalid or duplicate ${u}`);
    paths.add(u.pathname);
  }
}
const staleStatus = /未核验|未核实代码|尚未核实|未经独立确认|待验证的|尚未確認|未確認です|ยังไม่ยืนยัน|не подтверждены|belum disahkan|restent à confirmer|unverified|not independently verified|reader[ -]submi|user[ -]submi|not confirmed offers|用户投稿|not a guarantee from Cainiao|garantie officielle de Cainiao|Cainiao公式の保証|การรับประกันจาก Cainiao|официальная гарантия Cainiao|已核验|已核驗|长期有效|長期有效|\bverified\s+(?:for\s+)?long[ -]term(?:\s+use)?\b|\boperator\s+verified\b|\bconfirmed\s+(?:these\s+)?codes\s+for\s+long[ -]term\s+use\b/i;
for(const file of ['llms.txt','coupons.xml','coupon-directory.json']) assert(!staleStatus.test(read(file)),`Old code status in ${file}`);
const titles = new Map(), descriptions = new Map(), edges = new Map(), languages = new Map();
const assets = new Set();
for (const url of paths) {
  const html = read(contentFile(url));
  assert(!staleStatus.test(html),`Old code status in ${url}`);
  for (const [kind, re, pool] of [
    ['title', /<title>(.*?)<\/title>/g, titles],
    ['description', /<meta name="description" content="([^"]+)"/g, descriptions],
    ['canonical', /<link rel="canonical" href="([^"]+)"/g],
    ['og:url', /<meta property="og:url" content="([^"]+)"/g]
  ]) {
    const values = [...html.matchAll(re)].map(m=>m[1]);
    assert(values.length===1 && values[0],`${url}: expected one ${kind}`);
    if (pool) {
      assert(!pool.has(values[0]),`${url}: same ${kind} as ${pool.get(values[0])}`);
      pool.set(values[0],url);
    } else assert(values[0]===base+url,`${url}: ${kind} mismatch`);
  }
  for (const [kind, re, expected] of [
    ['robots', /<meta name="robots" content="([^"]+)"/g, 'index,follow,max-image-preview:large,max-snippet:-1'],
    ['og:image', /<meta property="og:image" content="([^"]+)"/g, base+'/assets/social-card.png'],
    ['og:image:width', /<meta property="og:image:width" content="([^"]+)"/g, '1200'],
    ['og:image:height', /<meta property="og:image:height" content="([^"]+)"/g, '630'],
    ['og:image:alt', /<meta property="og:image:alt" content="([^"]+)"/g],
    ['twitter:card', /<meta name="twitter:card" content="([^"]+)"/g, 'summary_large_image'],
    ['twitter:image', /<meta name="twitter:image" content="([^"]+)"/g, base+'/assets/social-card.png'],
    ['twitter:image:alt', /<meta name="twitter:image:alt" content="([^"]+)"/g]
  ]) {
    const values = [...html.matchAll(re)].map(m=>m[1]);
    assert(values.length===1 && values[0] && (!expected || values[0]===expected),`${url}: expected one valid ${kind}`);
  }
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(jsonLd.length>0,`Missing JSON-LD: ${url}`);
  for (const [index,match] of jsonLd.entries()) {
    try {
      const value = JSON.parse(match[1]);
      assert(value && typeof value==='object',`${url}: invalid JSON-LD value ${index+1}`);
    } catch (error) {
      errors.push(`${url}: invalid JSON-LD ${index+1}: ${error.message}`);
    }
  }
  assert((html.match(/<h1[ >]/g)||[]).length===1,`H1 count: ${url}`);
  assert(new RegExp(`<title>[^<]*${site.site_name}[^<]*</title>`).test(html),`Missing brand in title: ${url}`);
  assert(html.includes(`<meta property="og:site_name" content="${site.site_name}"`),`Missing Open Graph brand: ${url}`);
  assert(!html.includes('ShipSaver'),`Old brand remains: ${url}`);
  assert(!/<meta[^>]+(?:noindex|nofollow|nosnippet)|\$\{|\[object Object\]|\bundefined\b/i.test(html),`Check rendering or indexing: ${url}`);
  if (!url.endsWith('/about/')) {
    const buttons = [...html.matchAll(/<a class="app-download" href="([^"]+)"([^>]*)>/g)];
    assert(buttons.length===1,`Expected one iOS download link on ${url}`);
    for (const [,href,attrs] of buttons) {
      const store = new URL(href);
      const market = url.match(/\/coupons\/([^/]+)\//)?.[1];
      assert(store.origin==='https://apps.apple.com' && /^\/[a-z]{2}\/app\/[^/]+\/id1601564702$/.test(store.pathname) && !store.search && !store.hash,`Unexpected App Store URL: ${url}`);
      if(market) assert(store.pathname.startsWith('/'+site.app_store.storefronts[market]+'/'),`Wrong storefront: ${url}`);
      assert(attrs.includes('rel="noopener"') && attrs.includes('referrerpolicy="origin"'),`Check download referrer: ${url}`);
    }
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert(ids.length === new Set(ids).size,`Duplicate HTML ID: ${url}`);
  const alt = new Map();
  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    assert(!alt.has(m[1]) && m[2].startsWith(base+'/'),`Duplicate or foreign alternate: ${url}`);
    alt.set(m[1],new URL(m[2]).pathname);
  }
  languages.set(url,alt);
  const links = new Set();
  for (const m of html.matchAll(/<a\s[^>]*?href=(["'])(.*?)\1/g)) {
    const target = new URL(m[2],base+url);
    if (target.origin===base) links.add(target.pathname);
  }
  edges.set(url,links);
  for (const m of html.matchAll(/<(?:link|img|script|meta property="og:image")[^>]*?(?:src|href|content)="([^"]+)"/g)) {
    const u = new URL(m[1], base+url);
    if(u.origin===base && (u.pathname.startsWith('/assets/') || [site.logo,site.icon].includes(u.pathname))) assets.add(u.pathname);
  }
}
for (const [url, alt] of languages) {
  for (const peer of alt.values()) {
    const back = languages.get(peer);
    assert(back && [...alt].every(([lang,href])=>back.get(lang)===href),`Asymmetric hreflang: ${url} → ${peer}`);
  }
}
for (const asset of assets) assert(fs.existsSync(path.join(root,asset)),`Missing ${asset}`);
for (const {path:prefix} of JSON.parse(read('content/languages.json'))) {
  const page = prefix+'about/';
  assert(languages.get(page)?.get('x-default')==='/en/about/',`Missing international fallback: ${page}`);
}
const feed = '/coupon-directory.json';
const directory = JSON.parse(read(feed));
const rssPath = '/coupons.xml';
const rss = read(rssPath);
const rssEntries = [...rss.matchAll(/<item xml:lang="([^"]+)">([\s\S]*?)<\/item>/g)];
assert(rssEntries.length===directory.entries.reduce((count,e)=>count+Object.keys(e.pages).length,0), 'RSS item count');
assert(read('llms.txt').includes(base+rssPath),'Missing RSS discovery in llms.txt');
for (const file of sitemaps.map(map=>map.pathname.slice(1))) for (const [,entry] of read(file).matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const page = new URL(entry.match(/<loc>([^<]+)<\/loc>/)[1]).pathname;
  const mapLinks = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/>/g)];
  const headLinks = languages.get(page);
  assert(mapLinks.length===headLinks.size && new Set(mapLinks.map(m=>m[1])).size===headLinks.size && mapLinks.every(([,lang,href])=>href===base+headLinks.get(lang)), `Language sitemap differs from HTML: ${page}`);
}

const verification = validateVerification(site);
const reviewPages = new Map(JSON.parse(read('content/languages.json')).map(({key,path})=>[
  path, {key,html:read(path+'about/index.html')}
]));
const directoryFields = ['destination','names','code','source','status','validity','reviewedOn','redeemedOn','expiresOn','pages','calculators'].sort().join(',');
function checkReferenceNote(html, location) {
  const notes = [...html.matchAll(/<strong class="shipping-discount">([^<]*)<\/strong>/g)].map(m=>m[1]);
  assert(notes.length>0 && notes.every(text=>text.trim()),`Missing or empty shipping reference note: ${location}`);
  assert(notes.every(text=>!staleStatus.test(text) &&
    !/8\s*折|20\s*(?:%|％|percent\b)|\bverified\b|\blong[ -]term\b/i.test(text)),
    `Fixed discount or verification promise: ${location}`);
}
for (const {path:home} of JSON.parse(read('content/languages.json'))) {
  const html = read(home+'index.html');
  const cards = [...html.matchAll(/<article class="country-card" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert(cards.length===site.destinations.length,`Unexpected country card count: ${home}`);
  if (home==='/') {
    assert(html.includes('你要寄往的国家/地区'),'Missing updated Chinese destination heading');
    const taiwan = cards.find(([,slug])=>slug==='taiwan');
    assert(taiwan?.[2].includes('台湾地区'),'Missing updated Taiwan region label');
  }
  for (const [,slug,card] of cards) checkReferenceNote(card,home+'#'+slug);
}
assert(directory.entries.length===site.destinations.length &&
  new Set(directory.entries.map(e=>e.destination)).size===site.destinations.length &&
  read('llms.txt').includes(base+feed), 'Directory is incomplete or unlinked');
for (const d of site.destinations) {
  const entry = directory.entries.find(x=>x.destination===d.slug);
  const review = verification[d.slug];
  assert(Object.keys(entry || {}).sort().join(',')===directoryFields && entry?.code===d.code &&
    review.code===d.code && entry.source==='site_operator' && entry.status==='reference' &&
    entry.validity==='checkout_determined' && validDate(entry.reviewedOn) && entry.reviewedOn===review.reviewedOn &&
    entry.expiresOn===review.expiresOn && entry.redeemedOn===(review.redemption?.redeemedOn ?? null) &&
    entry.names && typeof entry.names==='object' && !Array.isArray(entry.names) && Object.keys(entry.names).length>0,
    `Review code evidence: ${d.slug}`);
  for (const [lang,url] of Object.entries(entry.pages)) {
    const page=new URL(url).pathname;
    const rootPath=page.replace(/coupons\/[^/]+\/$/,'');
    const about=reviewPages.get(rootPath);
    const reviewRow=`href="${page}">${entry.names[about?.key]} · <bdi>${d.code}</bdi></a> · <time datetime="${review.reviewedOn}" dir="ltr">${review.reviewedOn}</time>`;
    assert(about?.html.includes(reviewRow), `Review date or destination mismatch on ${rootPath}about/: ${d.slug}`);
    const listed = rssEntries.filter(([,locale,body])=>locale===lang && body.includes(`<link>${url}</link>`));
    assert(listed.length===1 && listed[0][2].includes(d.code),`RSS mismatch: ${url}`);
    for (const path of [page,page+'shipping-calculator/']) {
      const alternate=languages.get(path);
      const english = '/en/coupons/'+d.slug+'/'+(path===page?'':'shipping-calculator/');
      assert(alternate?.get('x-default')===english && alternate?.get('en')===english,`Missing international fallback: ${path}`);
      const html=read(path+'index.html');
      const main=html.split('<main>')[1]?.split('</main>')[0]||'';
      assert(html.includes(`type="application/rss+xml" title="cainiao集运 · Cainiao" href="${base+rssPath}"`),`Missing RSS link: ${path}`);
      checkReferenceNote(main,path);
      assert(main.includes(`<code>${d.code}</code>`) && !site.destinations.some(other=>other!==d&&main.includes(other.code)),`Ambiguous code: ${path}`);
    }
    assert(paths.has(page) && url===base+page && languages.get(page).get(lang)===page && read(page+'index.html').includes(`data-copy="${d.code}"`),`Directory entry mismatch: ${url}`);
  }
  for (const [lang,url] of Object.entries(entry.pages)) {
    const calc = entry.calculators[lang];
    const tool = new URL(url).pathname+'shipping-calculator/';
    assert(calc===base+tool && paths.has(tool) && languages.get(tool)?.get(lang)===tool, `Missing localized calculator: ${url}`);
    assert(edges.get(new URL(url).pathname)?.has(tool), `Missing localized link to ${tool}`);
    assert(read(tool+'index.html').includes(`value="${d.currency}"`),`Missing local currency: ${tool}`);
  }
}
const depth = new Map([['/',0]]);
for (const [url,level] of depth) {
  for (const next of edges.get(url)||[]) if (!depth.has(next)) depth.set(next,level+1);
}
for (const url of paths) assert(depth.get(url)<=3,`Unreachable in 3 links: ${url}`);
for (const d of site.destinations) for (const {path:prefix} of JSON.parse(read('content/languages.json'))) {
  const hub = `${prefix}coupons/${d.slug}/`;
  const tool = hub+'shipping-calculator/';
  assert(edges.get(prefix)?.has(hub) && edges.get(hub)?.has(tool),`Missing destination path: ${hub}`);
  assert(read(tool+'index.html').includes(`value="${d.currency}"`),`Missing local currency: ${tool}`);
}
console.log(`${paths.size} pages, ${titles.size} titles, ${descriptions.size} descriptions, ${assets.size} assets, max depth ${Math.max(...depth.values())}`);
if (errors.length) { console.error(errors.join('\n')); throw Error(`${errors.length} checks failed`); }

// Optional post-deployment check. Compare public bytes, not just HTTP 200 responses.
if (process.argv.includes('--live')) {
  const files = ['/robots.txt','/llms.txt', feed, rssPath, rootMap, ...sitemaps.map(u=>u.pathname), ...assets, ...paths];
  const version = process.env.RELEASE_ID;
  // Cloudflare Search for Agents adds four head tags, and Cloudflare Fonts
  // rewrites Google Fonts links into inline CSS. Strip only these deterministic
  // transformations, never scripts, directives, titles or canonical links.
  function normalize(buffer,file) {
    const text = buffer.toString().replaceAll('\r\n','\n');
    if (!file.endsWith('/') && !file.endsWith('.html')) return text;
    return text
      .replace(/<meta name="agent:(?:instructions|endpoint|method|documentation)" content="[^"]*">/g,'')
      .replace(/\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com"[^>]*>\s*<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/[^>]*>\s*/g,'')
      .replace(/\s*<style type="text\/css">@font-face[\s\S]*?<\/style>\s*/g,'');
  }
  async function check(file) {
    const plain = base+file;
    const publicUrl = version ? plain+'?release='+encodeURIComponent(version) : plain;
    const r = await fetch(publicUrl,{signal:AbortSignal.timeout(20000)});
    if (r.status!==200 || r.redirected) throw Error(`HTTP ${r.status}, final URL ${r.url}`);
    if (/noindex|nosnippet|nofollow/i.test(r.headers.get('x-robots-tag')||'')) throw Error('X-Robots-Tag');
    const remote = Buffer.from(await r.arrayBuffer());
    const local = fs.readFileSync(path.join(root,contentFile(file)));
    if (!remote.equals(local) && (file.endsWith('.png') || normalize(remote,file)!==normalize(local,file))) throw Error('content differs');
  }
  let index=0;
  async function worker() {
    while (index<files.length) {
      const file=files[index++];
      try { await check(file); } catch(e) { errors.push(`${file}: ${e.message}`); }
    }
  }
  await Promise.all(Array.from({length:4},worker));
  console.log(`Production matches: ${files.length-errors.length}/${files.length}`);
  if(errors.length) throw Error(errors.slice(0,18).join('\n'));
}
