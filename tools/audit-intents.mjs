// Offline audit of published HTML. No generator imports or network access.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const languages = JSON.parse(read('content/languages.json')).sort((a,b) => b.path.length-a.path.length);
const site = JSON.parse(read('site-data.json'));
const origin = new URL(site.site_url).origin;
const markets = new Map(site.destinations.map(d => [d.slug, d.code]));
const names = [...markets.keys(), 'us', 'usa'];
const columns = ['导航','领券','核价','节日','清关','选线','售后物流','选品','操作教程','站点信息'];

export function route(path) {
  const { key: lang, path: prefix } = languages.find(l => path.startsWith(l.path));
  const local = '/' + path.slice(prefix.length);
  const [, family, slug, detail] = local.split('/');
  const article = Boolean(slug && ['guides','zh-guides'].includes(family));
  const name = article && names.find(n => slug.startsWith(n+'-') || slug === 'taobao-shipping-to-'+n);
  const country = family === 'coupons' ? slug : name ? (['us','usa'].includes(name) ? 'united-states' : name) : null;
  let intent = '导航';
  if (family === 'about') intent = '站点信息';
  else if (family === 'customs' || local === '/help/restrictions/') intent = '清关';
  else if (family === 'promotions') intent = '节日';
  else if (family === 'tools' && slug) intent = slug === 'unit-converter' ? '操作教程' : '核价';
  else if (family === 'help' && slug) intent = '售后物流';
  else if (family === 'coupons') {
    if (!detail || ['redemption','myonly'].includes(detail)) intent = '领券';
    else if (/calculator|^december-2026$/.test(detail)) intent = '核价';
    else if (detail === 'troubleshooting') intent = '售后物流';
    else if (/routes|sea-freight/.test(detail)) intent = '选线';
    else intent = '操作教程';
  } else if (article) {
    if (/promo-code|coupon-code|fake-deal|fake-discount/.test(slug)) intent = '领券';
    else if (/customs|prohibited|sensitive|realname/.test(slug)) intent = '清关';
    else if (/weight|budget|landed-cost|shipping-fee/.test(slug)) intent = '核价';
    else if (/calendar|black-friday|double-11|^618-|spring-festival/.test(slug)) intent = '节日';
    else if (/delivery|tracking|^track-|return|claims|arrival|overdue/.test(slug)) intent = '售后物流';
    else if (/route|-vs-|shipping-to-|shipping-options/.test(slug)) intent = '选线';
    else if (/unboxing|to-buy|goods-list|sourcing|wholesale/.test(slug)) intent = '选品';
    else intent = '操作教程';
  }
  return { path, lang, local, country, article, intent, family, slug, detail };
}

const text = s => s.replace(/<[^>]*>/g,' ').replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"').replace(/\s+/g,' ').trim();
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s\p{Cf}]/gu,'');
function articleData(html) {
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const data = JSON.parse(m[1]);
    const article = (data['@graph'] ?? [data]).find(n => [n['@type']].flat().includes('Article'));
    if (article) return article;
  }
  return {};
}

export function inspectPage(path, html) {
  const page = route(path);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  const body = main.replace(/<(script|style|nav|footer|header)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const heading = text(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
  const errors = [], links = [];
  if (!heading) errors.push('缺少有效 H1');
  let data = {};
  if (page.article) {
    try { data = articleData(html); } catch { errors.push('文章 JSON-LD 无法解析'); }
  }
  // The localized generator stores a category first, followed by optional
  // short heading, market and code. Never promote the latter two to keywords.
  const editorial = ['zh','zh-tw','en'].includes(page.lang);
  const primary = Array.isArray(data.keywords) ? data.keywords[0] : data.keywords;
  const keyword = editorial && typeof primary === 'string' && primary !== data.articleSection ? primary.trim() : '';
  for (const m of body.matchAll(/<a\b([^>]*?)>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].match(/(?:^|\s)href\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (!href || href.startsWith('#') || /\bhreflang=/.test(m[1])) continue;
    let url;
    try { url = new URL(href, origin+path); } catch { errors.push(`无效链接 ${href}`); continue; }
    if (url.origin !== origin) continue;
    const target = url.pathname.replace(/\/index\.html$/, '/');
    if (target !== path && /(?:\/|\.html)$/.test(target)) links.push({ path: target, label: text(m[2]) });
  }
  return { ...page, heading, keyword, links, errors };
}

// Same-language pairs only. A heading prefix alone (e.g. a country name)
// isn't enough; require equal full headings, equal primary terms or near copies.
export function competition(pages) {
  const groups = new Map(), pairs = [];
  for (const page of pages) {
    if (!page.article) continue;
    const title = normalize(page.heading), term = normalize(page.keyword);
    const chars = Array.from(title);
    const grams = new Set(chars.slice(1).map((c,i) => chars[i]+c));
    const group = groups.get(page.lang) ?? [];
    for (const other of group) {
      let reason;
      if (title && title === other.title) reason = '标题相同';
      else if (term && term === other.term) reason = `主词相同：${page.keyword}`;
      else if (page.country && other.page.country && page.country !== other.page.country) continue;
      else if (Math.min(grams.size, other.grams.size) >= 10) {
        let overlap = 0;
        for (const gram of grams) if (other.grams.has(gram)) overlap++;
        const score = 2*overlap/(grams.size+other.grams.size);
        if (score >= 0.82) reason = `标题相似 ${Math.round(score*100)}%`;
      }
      if (reason) pairs.push({ a: other.page, b: page, reason });
    }
    group.push({ page, title, term, grams });
    groups.set(page.lang, group);
  }
  return pairs;
}

export function analyze(pages) {
  const index = new Map(pages.map(p => [p.path,p]));
  const errors = new Set(), foreign = [], gaps = [], checks = new Map();
  for (const p of pages) {
    const fail = msg => errors.add(`${p.path} — ${msg}`);
    p.errors.forEach(fail);
    if (p.country && !markets.has(p.country)) fail(`未知目的地 ${p.country}`);
    const targets = new Set();
    for (const link of p.links) {
      const q = index.get(link.path);
      if (!q) { fail(`正文目标不存在 ${link.path}`); continue; }
      if (q.family === 'coupons') {
        const tokens = link.label.toUpperCase().match(/[A-Z0-9]+/g) ?? [];
        const named = site.destinations.find(d => d[p.lang] && d[p.lang].toLowerCase() === link.label.toLowerCase());
        if (named && named.slug !== q.country) fail(`国家名 ${link.label} 与目标不符 ${q.path}`);
        const codes = [...markets.values()].filter(code => tokens.includes(code));
        if (codes.length === 1 && codes[0] !== markets.get(q.country)) fail(`锚文本 ${codes[0]} 与目标不符 ${q.path}`);
      }
      if (p.lang === q.lang) targets.add(q);
    }
    const same = [...targets];
    for (const q of same) {
      if (p.country && q.country && p.country !== q.country) foreign.push({ p, q });
    }
    function expect(label, predicate) {
      const stat = checks.get(label) ?? { total: 0, hit: 0 };
      stat.total++;
      if (same.some(predicate)) stat.hit++;
      else gaps.push({ p, label });
      checks.set(label, stat);
    }
    if (p.country) {
      const home = `/coupons/${p.country}/`;
      if (p.local !== home) expect('国家内容 → 本国优惠页', q => q.local === home);
      if (p.local === home || p.intent === '选线') expect('优惠页或选线 → 本国运费试算', q => q.local === home+'shipping-calculator/');
      if (p.local === home) expect('优惠页 → 本国文章或专题', q => q.country === p.country && (q.article || (q.detail && q.detail !== 'shipping-calculator')));
    }
    if (p.article) expect('文章 → 不同意图内容', q => q.intent !== p.intent && !['导航','站点信息'].includes(q.intent));
    if (p.article && p.intent === '核价') expect('核价文章 → 计算工具', q => q.family === 'tools' && q.slug || q.detail === 'shipping-calculator');
    if (p.article && p.intent === '清关') expect('清关文章 → 限寄帮助或清关中心', q => ['/help/restrictions/','/customs/'].includes(q.local));
    if (p.local === '/promotions/') expect('活动中心 → 优惠试算', q => q.local === '/tools/discount-calculator/');
    if (p.local === '/customs/') expect('清关中心 → 限寄帮助', q => q.local === '/help/restrictions/');
    if (p.local === '/destinations/') expect('目的地中心 → 国家优惠页', q => q.family === 'coupons' && !q.detail);
  }
  return { errors: [...errors], foreign, gaps, checks, pairs: competition(pages) };
}

function inventory() {
  const files = new Set(), listed = new Set(), visited = new Set();
  function scan(dir) {
    for (const entry of readdirSync(new URL(dir, root), {withFileTypes:true})) {
      if (entry.isDirectory() && !['.git','node_modules','reports'].includes(entry.name)) scan(dir+entry.name+'/');
      if (!entry.isFile()) continue;
      if (entry.name === 'index.html') files.add('/'+dir);
      else if (dir === 'zh-guides/' && entry.name.endsWith('.html')) files.add('/'+dir+entry.name);
    }
  }
  function visit(file) {
    if (visited.has(file)) return;
    visited.add(file);
    for (const [,type,loc] of read(file).matchAll(/<(sitemap|url)\b[^>]*>\s*<loc>([^<]+)<\/loc>/g)) {
      const url = new URL(loc);
      if (url.origin !== origin) throw Error(`站点地图域名错误 ${loc}`);
      if (type === 'sitemap') visit(url.pathname.slice(1));
      else listed.add(url.pathname);
    }
  }
  scan('');
  visit('sitemap.xml');
  const pages = [...files].sort().map(path => inspectPage(path,read(path.slice(1)+(path.endsWith('/')?'index.html':''))));
  const errors = [...listed].filter(p => !files.has(p)).map(p => `站点地图目标不存在 ${p}`);
  if (!listed.size || !pages.length) errors.push('站点地图或静态页面为空');
  return { pages, errors, listed };
}

const cell = value => String(value).replaceAll('|','\\|').replace(/[\r\n]+/g,' ');
const row = values => '| '+values.map(cell).join(' | ')+' |';
function table(columns, rows) {
  return [row(columns),row(columns.map(()=>'---')),...rows.map(row)].join('\n');
}
function report(pages, listed, result) {
  const { errors, foreign, pairs, gaps, checks } = result;
  const articles = pages.filter(p=>p.article);
  const unlisted = pages.filter(p=>!listed.has(p.path));
  const matrix = list => [...columns.map(c => list.filter(p=>p.intent===c).length),list.length];
  const sample = p => `[${p.path}](..${p.path}${p.path.endsWith('/')?'index.html':''})`;
  const routes = new Map();
  for (const {p,q} of foreign) {
    const key = `${p.local} → ${q.local}`;
    const group = routes.get(key) ?? { p, q, count: 0 };
    group.count++;
    if (p.lang === 'zh') Object.assign(group, {p,q});
    routes.set(key,group);
  }
  const lines = ['# 搜索意图与站内链接审计',
    `公开静态页 **${pages.length}**（参考基线 4432），站点地图 ${listed.size}，未登记 ${unlisted.length}。文章 ${articles.length} 篇，其中 ${articles.filter(p=>p.keyword).length} 篇使用编辑主词。`,
    `**阻断错误 ${errors.length}** · 以下仅提示：同语言竞争 ${pairs.length} 对、跨国引用 ${foreign.length} 条、跨主题缺口 ${gaps.length} 项（${new Set(gaps.map(g=>g.p.path)).size} 页）。`,
    '## 语言 × 主搜索意图（页）',
    '按静态 URL 的页面职责及主题词归入一个主意图，不代表真实搜索量。领券含用码与验码；马来西亚 2026 年 12 月指南归核价。',
    table(['语言',...columns,'合计'], [...languages.map(l=>[l.key,...matrix(pages.filter(p=>p.lang===l.key))]),['全站',...matrix(pages)]]),
    '## 国家 × 主搜索意图（页）',
    '只统计路径明确指向国家的页面；通用文章举例使用某国优惠码不算国家页。',
    table(['目的地',...columns,'合计'], [...markets.keys()].map(c=>[c,...matrix(pages.filter(p=>p.country===c))])),
    '## 阻断错误', errors.length ? errors.map(e=>'- '+cell(e)).join('\n') : '无。',
    '## 同语言文章竞争：人工复核',
    '简中、繁中、英文比较 Article 首个编辑主词；其他译文首词是分类，不参与竞争。所有文章比较规范化完整 H1，排除不同国家套用相同标题模板后，至少 10 个不同字符二元组时另算 Dice 相似度（≥82%）。先核对目标问题和受众，再决定是否区分标题或合并。最多列 30 对。',
    pairs.length ? table(['语言','信号','文章 A','文章 B'],pairs.slice(0,30).map(({a,b,reason})=>[a.lang,reason,`${sample(a)} ${a.heading}`,`${sample(b)} ${b.heading}`])) : '未发现候选。',
    '## 跨国引用：人工复核',
    '明确国家名或单个优惠码与优惠链接目的地不符会阻断；不同国家之间的正文链接可能是对比，以下仅提示（合并语言版本，最多 20 组）。',
    foreign.length ? table(['来源','目标','语言数'],[...routes.values()].slice(0,20).map(({p,q,count})=>[sample(p),sample(q),count])) : '未发现候选。',
    '## 跨主题路径：人工复核',
    '只看同语言正文直链，排除导航、页眉、页脚、自链和外站。缺口不等于错误；按任务需要补链，不要求每页套用相同模板。每条规则最多列 3 个不同路径样本。',
    table(['建议路径','命中 / 适用','缺口','待复核来源'], [...checks].map(([label,{hit,total}])=>{
      const examples = new Map();
      for (const g of gaps) if (g.label===label && (!examples.has(g.p.local) || g.p.lang === 'zh')) examples.set(g.p.local,sample(g.p));
      return [label,`${hit} / ${total}`,total-hit,[...examples.values()].slice(0,3).join(' 、') || '—'];
    }))];
  if (unlisted.length) lines.push('未登记样本：'+unlisted.slice(0,10).map(sample).join(' 、'));
  return lines.join('\n\n')+'\n';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { pages, errors, listed } = inventory();
  const result = analyze(pages);
  result.errors.push(...errors);
  writeFileSync(new URL('reports/search-intents.md', root), report(pages,listed,result));
  console.log(`${pages.length} pages, ${result.errors.length} errors; review: ${result.pairs.length} pairs, ${result.foreign.length} cross-market links, ${result.gaps.length} gaps. reports/search-intents.md`);
  if (result.errors.length) process.exitCode = 1;
}
