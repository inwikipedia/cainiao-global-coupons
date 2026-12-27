import {expectedInventory} from './expected-inventory.mjs';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const readFile = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const matches = (text, re) => Array.from(text.matchAll(re), m => m[1]);
const attr = (tag, key) => tag.match(new RegExp(`\\s${key}="([^"]*)"`))?.[1];
const tag = (text, key) => matches(text, new RegExp(`<${key}\\b[^>]*>([\\s\\S]*?)</${key}>`, 'g'));
const fileOf = path => path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
const nodes = html => matches(html, /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)
  .flatMap(raw => { const value = JSON.parse(raw); return value['@graph'] ?? value; });

// Only the primary node establishes attribution. A secondary FAQ or a stray Organization is not sufficient.
export function checkPublisher(html, path, site, home) {
  const graph = nodes(html);
  const about = path.endsWith('/about/');
  const primary = graph.filter(n => home ? n['@type'] === 'WebSite' : about ? n['@type'] === 'AboutPage'
    : ['WebPage', 'CollectionPage', 'Article', 'WebApplication'].includes(n['@type']));
  const field = about ? 'mainEntity' : 'publisher';
  const org = primary[0]?.[field];
  const id = site.site_url + '/#organization';
  if (primary.length !== 1 || org?.['@type'] !== 'Organization' || org['@id'] !== id || org.name !== site.site_name)
    return `${path}: invalid ${primary[0]?.['@type'] ?? 'primary'}.${field} (${org?.name}, ${org?.['@id']})`;
  if (org.url && org.url !== site.site_url + '/') return `${path}: wrong ${field}.url`;
  if (graph.some(n => n['@type'] === 'WebSite' && n.name !== site.site_name)) return `${path}: wrong WebSite.name`;
}

export function auditPublishers(read = readFile) {
  const site = JSON.parse(read('site-data.json'));
  const homes = new Set(JSON.parse(read('content/languages.json')).map(l => l.path));
  const errors = [], paths = new Set();
  const locations = file => tag(read(file), 'loc').map(url => {
    const { pathname } = new URL(url);
    if (site.site_url + pathname !== url) throw Error(`${file}: unexpected URL ${url}`);
    return pathname;
  });
  for (const map of locations('sitemap.xml')) {
    for (const path of locations(fileOf(map))) {
      if (paths.has(path)) errors.push(`duplicate page: ${path}`);
      paths.add(path);
      try {
        const error = checkPublisher(read(fileOf(path)), path, site, homes.has(path));
        if (error) errors.push(error);
      } catch (e) { errors.push(`${path}: ${e.message}`); }
    }
  }
  const expected=expectedInventory(read).paths;
  for(const url of expected) if(!paths.has(url)) errors.push(`sitemaps: missing ${url}`);
  for(const url of paths) if(!expected.has(url)) errors.push(`sitemaps: unregistered ${url}`);
  return { errors, count: paths.size };
}

// Independent destination identities: even a synchronized swap in both site-data tables must fail.
const markets = { australia:'AU', 'united-states':'US', canada:'CA', japan:'JP', singapore:'SG',
  thailand:'TH', taiwan:'TW', malaysia:'MY', russia:'RU', 'united-kingdom':'GB' };
const locale = (l, slug) => l.key === 'en' ? `en-${markets[slug]}` :
  ({ ja:'ja-JP', th:'th-TH', ru:'ru-RU', ms:'ms-MY' })[l.key] ?? l.hreflang;

export function auditMappings(read = readFile) {
  const errors = [];
  const eq = (actual, expected, where) => {
    if (actual !== expected) errors.push(`${where}: expected ${expected}, got ${String(actual).slice(0,120)}`);
  };
  function coverage(actual, expected, where) {
    const missing = new Set(expected);
    for (const key of actual) if (!missing.delete(key)) errors.push(where+': unexpected or duplicate '+key);
    for (const key of missing) errors.push(where+': missing '+key);
  }
  const json = file => JSON.parse(read(file));
  const site = json('site-data.json'), langs = json('content/languages.json');
  const base = site.site_url, ds = site.destinations, slugs = Object.keys(markets);
  const bySlug = new Map(ds.map(d => [d.slug,d]));
  coverage(ds.map(d => d.slug), slugs, 'site-data destinations');
  coverage(Object.keys(site.code_verification), slugs, 'site-data verification');
  eq(new Set(ds.map(d => d.code)).size, 10, 'site-data unique codes');
  eq(langs.length, 24, 'languages');
  eq(new Set(langs.map(l => l.key)).size, 24, 'unique languages');
  for (const d of ds) {
    const where = `site-data ${d.slug}`;
    eq(/^[A-Z]{2}[A-Z0-9]{4}$/.test(d.code) && d.code.startsWith(markets[d.slug]), true, `${where} code ${d.code}`);
    eq(site.code_verification[d.slug]?.code, d.code, `${where} verification`);
    eq(site.app_store.storefronts[d.slug], markets[d.slug]?.toLowerCase(), `${where} storefront`);
    eq(d.flag, [...(markets[d.slug] ?? '')].map(c => String.fromCodePoint(127397+c.charCodeAt(0))).join(''), `${where} flag`);
  }
  if (errors.length) return errors;
  // Inspect each field separately: finding the right code somewhere else is not a pass.
  const knownCodes = new RegExp(ds.map(d=>d.code).join('|'),'g');
  function code(text, d, where) {
    const tokens = String(text).match(/(?<![a-zA-Z0-9])[A-Z][A-Z0-9]{5}(?![a-zA-Z0-9])/g) ?? [];
    const foreign = (String(text).toUpperCase().match(knownCodes) ?? []).filter(c=>c!==d.code);
    eq([...new Set([...tokens,...foreign])].join(','), d.code, where);
  }
  function control(html, d, where) {
    eq(tag(html,'code').join(','), d.code, `${where} visible`);
    eq(matches(html,/\sdata-copy="([^"]*)"/g).join(','), d.code, `${where} copy`);
    code(html, d, `${where} mixed codes`);
  }
  const dir = json('coupon-directory.json');
  eq(site.discountPercent,20,'site-data discountPercent');
  eq(dir.publisher, site.site_name, 'directory publisher');
  coverage(dir.entries.map(e => e.destination), slugs, 'directory destinations');
  const pages = new Map();
  for (const e of dir.entries) {
    const d = bySlug.get(e.destination);
    if (!d) continue;
    eq(e.code, d.code, `directory ${d.slug}`);
    eq(e.status,'verified',`directory ${d.slug} status`);
    eq(e.validity,'long_term',`directory ${d.slug} validity`);
    eq(e.discountPercent,site.discountPercent,`directory ${d.slug} discountPercent`);
    coverage(Object.keys(e.names), langs.map(l=>l.key), `directory names ${d.slug}`);
    for (const key of ['pages','calculators']) coverage(Object.keys(e[key]), langs.map(l=>locale(l,d.slug)), `directory ${key} ${d.slug}`);
  }
  for (const l of langs) {
    const home = fileOf(l.path), html = read(home);
    const names = ['zh','en'].includes(l.key) ? null : json(`content/locales/${l.key}.json`).countries;
    const cards = matches(html, /(<article class="country-card"[^>]*>[\s\S]*?<\/article>)/g);
    coverage(cards.map(c=>attr(c,'id')), slugs, `${home} cards`);
    const items = nodes(html).filter(n=>n['@type']==='ItemList').flatMap(n=>n.itemListElement);
    const options = matches(html, /(<option [^>]*data-url="[^"]+"[^>]*>.*?<\/option>)/g);
    const paths = ds.map(d=>`${l.path}coupons/${d.slug}/`);
    coverage(items.map(i=>i.url), paths.map(p=>base+p), `${home} ItemList`);
    if (!names) coverage(options.map(o=>attr(o,'data-url')),paths.map(p=>p+'shipping-calculator/'),`${home} options`);
    for (const d of ds) {
      const path = `${l.path}coupons/${d.slug}/`, url = base+path, lang = locale(l,d.slug);
      const name = names ? names[d.slug] : d[l.key];
      pages.set(url,{d,lang,name,path});
      const entry = dir.entries.find(e=>e.destination===d.slug);
      eq(entry?.names[l.key], name, `directory name ${path}`);
      eq(entry?.pages[lang], url, `directory page ${path}`);
      eq(entry?.calculators[lang], url+'shipping-calculator/', `directory calculator ${path}`);
      const cardName = l.key === 'zh' && d.slug === 'taiwan' ? '台湾地区' : name;
      const where = `${home} ${d.slug}`, card = cards.find(c=>attr(c,'id')===d.slug) ?? '';
      control(card,d,where);
      eq(tag(card,'h3').join(','),cardName,`${where} name`);
      eq(card.includes(`>${d.flag}</span>`),true,`${where} flag`);
      eq(matches(card,/href="([^"]*)"/g).join(','),path,`${where} link`);
      code(attr(card,'data-search'),d,`${where} search`);
      code(attr(card,'aria-label'),d,`${where} aria-label`);
      eq(items.find(i=>i.url===url)?.name,`${cardName} · ${d.code}`,`${where} ItemList`);
      if (!names) eq(attr(options.find(o=>attr(o,'data-url')===path+'shipping-calculator/') ?? '','value'),d.code,`${where} option`);
      const page = read(fileOf(path));
      control(page,d,path);
      eq(page.match(/<link rel="canonical" href="([^"]*)"/)?.[1],url,path+' canonical');
      for (const field of ['og:title','og:description','twitter:title','twitter:description']) {
        const meta = page.match(new RegExp('<meta (?:property|name)="'+field+'" content="([^"]*)"'));
        code(meta?.[1],d,path+' '+field);
      }
      eq(attr(page,'lang'),lang,`${path} language`);
      const main = nodes(page).find(n=>n['@type']==='WebPage');
      eq(main?.url,url,`${path} WebPage.url`);
      eq(main?.inLanguage,lang,`${path} WebPage.inLanguage`);
      const h1 = tag(page,'h1').join(',');
      pages.get(url).title = h1;
      const alias = { 'en-US':'US', 'en-GB':'UK', 'th-TH':'ไทย', 'ru-RU':'Россию' }[l.key+'-'+markets[d.slug]];
      eq(h1.replaceAll(d.code,'').includes(alias ?? name),true,path+' destination name');
      code(h1,d,`${path} h1`);
      eq(main?.name,h1,`${path} WebPage.name`);
      eq(tag(page,'title').join(','),`${h1} | ${site.site_name}`,`${path} title`);
      code(main?.description,d,`${path} WebPage.description`);
      code(page.match(/<meta name="description" content="([^"]*)"/)?.[1],d,`${path} description`);
    }
  }
  const rss = read('coupons.xml'), items = matches(rss, /(<item\b[^>]*>[\s\S]*?<\/item>)/g);
  eq(tag(rss.split('<item')[0],'title').join(',').split(' · ')[0],site.site_name,'RSS publisher');
  coverage(items.map(i=>tag(i,'link').join(',')),pages.keys(),'RSS links');
  for (const item of items) {
    const url = tag(item,'link').join(','), row = pages.get(url);
    if (!row) continue;
    const {d,lang,path} = row, where = `RSS ${path}`;
    eq(tag(item,'title').join(','),row.title,where+' title');
    eq(tag(item,'guid').join(','),url,`${where} guid`);
    eq(attr(item,'xml:lang'),lang,`${where} locale`);
    eq(tag(item,'category').join(','),d.en,`${where} category`);
    for (const key of ['title','description']) code(tag(item,key).join(','),d,`${where} ${key}`);
  }
  const llms = read('llms.txt').replaceAll('\r','');
  eq(llms.split('\n')[0].split(' — ')[0],`# ${site.site_name}`,'llms.txt publisher');
  const sections = llms.split(/^## /m);
  const lines = heading => (sections.find(s=>s.startsWith(heading)) ?? '').split('\n').filter(s=>s.startsWith('- '));
  const summary = lines('Destination promo codes').filter(s=>!s.startsWith('- ['));
  const faq = lines('各目的地优惠码问答');
  eq(summary.length,10,'llms.txt summary');
  eq(faq.length,10,'llms.txt FAQ');
  for (const d of ds) {
    const suffix = `/coupons/${d.slug}/`, where = `llms.txt ${d.slug}`;
    const line = summary.find(s=>s.startsWith(`- ${d.zh} / ${d.en}: `)) ?? '';
    code(line,d,`${where} summary`);
    eq(matches(line,/\]\(([^)]+)\)/g).join(','),`${base}${suffix},${base}/en${suffix}`,`${where} links`);
    const answer = faq.find(s=>s.startsWith(`- 菜鸟集运${d.zh}优惠码是什么？`)) ?? '';
    code(answer,d,`${where} FAQ`);
    eq(answer.split('页面：')[1]?.split(' ')[0],base+suffix,`${where} FAQ URL`);
  }
  const listed = [];
  for (const line of lines('Coupon pages')) {
    const m = line.match(/^- \[(.*?)\]\(([^)]+)\): (.*)$/);
    if (!m || !/\/coupons\/[^/]+\/$/.test(m[2])) continue;
    listed.push(m[2]);
    const row = pages.get(m[2]);
    if (!row) continue;
    eq(m[1],row.title,'llms.txt '+row.path+' title');
    code(m[1],row.d,`llms.txt ${row.path} title`);
    code(m[3],row.d,`llms.txt ${row.path} description`);
  }
  coverage(listed,pages.keys(),'llms.txt coupon pages');
  // Parse assignment payloads as JSON, never execute generated JS.
  for (const l of langs.filter(l=>l.key!=='en')) {
    const shared = l.key==='zh', file = shared ? 'assets/search-index.js' : `assets/search/${l.key}.js`;
    const prefix = shared ? 'window.CainiaoSearchIndex=' : 'window.CainiaoLocalSearch=';
    const source = read(file).trim();
    eq(source.startsWith(prefix),true,file);
    const data = JSON.parse(source.slice(prefix.length).replace(/;$/,''));
    const rows = [], expected = slugs.map(s=>`${l.path}coupons/${s}/`);
    for (const item of shared ? data : data.pages) {
      const path = shared ? item.path : item.href;
      if (!item.code && !/\/coupons\/[^/]+\/$/.test(path)) continue;
      rows.push(path);
      const row = pages.get(base+path);
      if (!row) continue;
      const {d,name} = row, where = `${file} ${path}`;
      eq(item.code,d.code,`${where} code`);
      code(JSON.stringify(item),d,`${where} mixed codes`);
      if (shared) {
        eq(item.keywords,d.synonyms+' '+d.currency,where+' keywords');
        eq(item.type,'coupons',`${where} type`);
        for (const key of ['zh','en']) eq(item[key],d[key],`${where} ${key}`);
      } else {
        eq(item.locale,l.hreflang,`${where} locale`);
        eq(item.title,name,`${where} title`);
        eq(item.words?.includes(d.synonyms+' '+d.currency),true,where+' keywords');
        code(item.words,d,`${where} words`);
      }
    }
    coverage(rows,expected,file);
  }
  return errors;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const mappings = auditMappings();
  const {errors,count} = auditPublishers();
  for (const group of [mappings,errors]) {
    for (const error of group.slice(0,20)) console.error(error);
    if (group.length > 20) console.error(`... ${group.length-20} more`);
  }
  console.log(`Publishing: 24 × 10 destinations, ${mappings.length} mapping errors; ${count} pages, ${errors.length} publisher errors`);
  if (errors.length || mappings.length) process.exitCode = 1;
}
