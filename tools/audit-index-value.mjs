import { readFileSync, writeFileSync } from 'node:fs';
import { sitemapFiles, contentFile } from './check-discovery.mjs';
import { locales } from '../content/language-menu.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const { destinations } = JSON.parse(read('site-data.json'));
const roots = [...locales].sort((a, b) => b.path.length - a.path.length);
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const codes = new RegExp('(?<![a-z])(?:' + ['CNY', 'RMB', '人民币', '美元', '加元', '澳元', '日元', '新币', '泰铢', '台币', '英镑', '卢布', '马币', ...destinations.flatMap(d => [d.code, d.currency])].join('|') + ')(?![a-z])', 'gi');
function normalizer(key) {
  const countries = ['zh', 'en'].includes(key) ? {} : JSON.parse(read(`content/locales/${key}.json`)).countries;
  const names = destinations.flatMap(d => [countries[d.slug], d[key], d.en, ...d.synonyms.split(' ').filter(s => s.length > 2 || /\p{Script=Han}/u.test(s))]);
  const alternatives = [...new Set(names.filter(Boolean))].sort((a,b) => b.length - a.length).map(s => {
    const term = escape(s.normalize('NFKC'));
    return /^[a-z]/i.test(s) ? `(?<!\\p{Script=Latin})${term}(?!\\p{Script=Latin})` : term;
  });
  const country = new RegExp(alternatives.join('|'), 'giu');
  return text => text.normalize('NFKC').replace(codes, '¤').replace(country, '¤')
    .replace(/\b(?:US|UK|GB|JP|AU|CA|SG|MY|TW|TH|RU)\b/g, '¤')
    .toLowerCase().replace(/[^\p{L}\p{N}\p{M}]/gu, '');
}

function extract(html, route) {
  const main = html.replace(/<!--[\s\S]*?-->|<(script|style|template|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw Error(`Missing main: ${route}`);
  const body = main.replace(/<(nav|footer|aside|header)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  if (/^(?:|guides|zh-guides|tools|help|destinations|customs|promotions)$/.test(route)) {
    const links = new Set([...body.matchAll(/<a\b[^>]*\bhref=["']([^"'#?]+)/gi)].map(m => m[1]).filter(s => !/^\w+:/.test(s)));
    if (links.size >= 3) return { type: '目录' };
  }
  if (/^(tools\/|coupons\/[^/]+\/shipping-calculator$)/.test(route) && /<input\b/.test(body) && /<output\b|class="results"/.test(body)) return { type: '工具' };
  const type = /^(?:zh-)?guides\//.test(route) ? '指南' : route.startsWith('coupons/') ? route.split('/')[2] || '国别页' : route.split('/')[0];
  // Country templates place the coupon banner and suggested destinations outside article.
  const article = body.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1] ?? body;
  const text = article.replace(/<h2 id="related"[\s\S]*/i, '')
    .replace(/<section\b[^>]*class="(?:related|official-sources|my-calculator)"[^>]*>[\s\S]*?<\/section>/gi, '')
    .replace(/<div class="guide-hero">[\s\S]*?(?=<div class="wrap guide-layout")/gi, '')
    .replace(/<(button|form|select|h[1-6]|code|small)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, ' ')
    .replace(/<[^>]*>|&(?:#\w+|\w+);/g, ' ').replace(/\s+/g, ' ').trim();
  return { type, text };
}

const pages = new Map();
for (const file of sitemapFiles) {
  const entries = [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)];
  if (!entries.length) throw Error(`Empty sitemap: ${file}`);
  for (const [, loc] of entries) {
    const path = new URL(loc).pathname;
    if (pages.has(path)) throw Error(`Duplicate: ${path}`);
    const locale = roots.find(l => path.startsWith(l.path));
    const route = path.slice(locale.path.length).replace(/\/$/, '');
    pages.set(path, { path, lang: locale.key, route, ...extract(read(contentFile(path)), route) });
  }
}
const all = [...pages.values()];
const groups = new Map(), pairs = [];
const threshold = 0.75;
let comparisons = 0, possible = 0;
const median = values => values.sort((a,b) => a-b)[Math.floor(values.length / 2)] ?? 0;
function compare(group, normalize, floor) {
  const freq = new Map();
  possible += group.length * (group.length - 1) / 2;
  for (const p of group) {
    const text = normalize(p.text);
    p.size = text.length;
    p.grams = new Set();
    for (let i = 0; i + 7 <= text.length; i++) p.grams.add(text.slice(i, i + 7));
    for (const g of p.grams) freq.set(g, (freq.get(g) ?? 0) + 1);
  }
  const eligible = [];
  for (const p of group) {
    let unique = 0;
    for (const g of p.grams) if (freq.get(g) === 1) unique++;
    p.unique = unique;
    p.thin = p.size < floor || (group.length > 1 && unique < floor / 2);
    // Jaccard cannot exceed the proportion shared with ANY peer.
    if (p.grams.size && p.grams.size - unique >= threshold * p.grams.size) eligible.push(p);
  }
  for (let i = 0; i < eligible.length; i++) {
    const a = eligible[i];
    for (const b of eligible.slice(0, i)) {
      const [small, large] = a.grams.size < b.grams.size ? [a.grams,b.grams] : [b.grams,a.grams];
      if (small.size < threshold * large.size) continue;
      comparisons++;
      let common = 0;
      for (const g of small) if (large.has(g)) common++;
      const score = common / (small.size + large.size - common);
      if (score < threshold) continue;
      pairs.push({ a, b, score });
      a.similar = b.similar = true;
    }
  }
  for (const p of group) delete p.grams;
}
const stats = [];
for (const { key } of locales) {
  const normalize = normalizer(key);
  const rows = all.filter(p => p.lang === key);
  const articles = rows.filter(p => p.type === '指南');
  const floor = Math.max(80, Math.min(240, Math.round(median(articles.map(p => normalize(p.text).length)) * 0.15)));
  for (const type of new Set(rows.map(p => p.type))) {
    if (['目录','工具'].includes(type)) continue;
    const group = rows.filter(p => p.type === type);
    groups.set(`${key}/${type}`, group);
    compare(group, normalize, floor);
  }
  stats.push({ key, rows, floor });
}

const count = (rows, key) => rows.filter(p => p[key]).length;
const flagged = all.filter(p => p.thin || p.similar);
const pct = n => (100 * n).toFixed(1) + '%';
const lines = ['# 静态页面独立正文价值复核', '',
  `实际读取 ${sitemapFiles.length} 份 sitemap 的 ${all.length} 个静态页面，覆盖 ${stats.length} 种语言。${all.filter(p => p.text != null).length} 页参加正文比较，${all.filter(p => p.type === '工具').length} 个交互工具、${all.filter(p => p.type === '目录').length} 个聚合目录按功能单列。`, '',
  `高重复候选 ${pairs.length} 对，涉及 ${count(all,'similar')} 页；实质正文不足候选 ${count(all,'thin')} 页；两项合并去重 ${flagged.length} 页。以下是人工复核线索，不据此自动删除页面或设置 noindex。`, '',
  '## 按语言统计', '',
  '| 语言 | 全部 | 工具 | 目录 | 正文 | 长度线 | 高重复页 | 不足页 | 去重待查 |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
for (const { key, rows, floor } of stats) {
  const tools = rows.filter(p => p.type === '工具').length, hubs = rows.filter(p => p.type === '目录').length;
  lines.push(`| ${key} | ${rows.length} | ${tools} | ${hubs} | ${rows.length-tools-hubs} | ${floor} | ${count(rows,'similar')} | ${count(rows,'thin')} | ${rows.filter(p => p.thin || p.similar).length} |`);
}
lines.push('', '## 正文类型分布', '', '| 类型 | 页数 | 归一长度中位数 | 独有片段中位数 | 高重复对 | 高重复页 | 不足页 |', '|---|---:|---:|---:|---:|---:|---:|');
for (const type of new Set(all.filter(p => p.text != null).map(p => p.type))) {
  const rows = all.filter(p => p.type === type);
  lines.push(`| ${type} | ${rows.length} | ${median(rows.map(p=>p.size))} | ${median(rows.map(p=>p.unique))} | ${pairs.filter(pair=>pair.a.type===type).length} | ${count(rows,'similar')} | ${count(rows,'thin')} |`);
}
const markets = flagged.filter(p => p.type === '国别页');
if (markets.length) {
  lines.push('', '## 国别页复核清单', '',
    `待查页中有 ${markets.length} 个国别页，其中 ${markets.filter(p => !p.unique).length} 页没有独有七字片段。先复核这些页面是否仅复述相同步骤与 FAQ，再看短页是否已提供独立的目的地决策信息。可补充当地计费场景、配送限制或异常处理依据，勿仅替换国家名和币种。`, '',
    '下表将同一前缀下的待查目的地合并列出；实际路径为前缀加目的地及末尾斜杠。', '',
    '| 路径前缀 | 高重复 | 仅正文不足 |', '|---|---|---|');
  for (const {key,path} of locales) {
    const rows = markets.filter(p => p.lang === key);
    const slugs = list => list.map(p => p.route.split('/')[1]).join(', ') || '—';
    if (rows.length) lines.push(`| \`${path}coupons/\` | ${slugs(rows.filter(p=>p.similar))} | ${slugs(rows.filter(p=>!p.similar))} |`);
  }
}
lines.push('', '## 高重复样本', '', '每个命中组展示相似度最高的一对。路径对应站点根目录，斜杠结尾读取 index.html。摘录来自去模板后、归一前的正文开头。', '');
const excerpt = p => p.text.slice(0, 85).replaceAll('|','／').replaceAll('`','') + (p.text.length > 85 ? '…' : '');
for (const [name, group] of groups) {
  const matches = pairs.filter(pair => pair.a.lang === group[0].lang && pair.a.type === group[0].type).sort((x,y)=>y.score-x.score);
  if (!matches.length) continue;
  const {a,b,score} = matches[0];
  lines.push(`**${name}** · ${matches.length} 对，最高 ${pct(score)}`, '', ...[a,b].map(p=>`- \`${p.path}\`（长度 ${p.size}，独有 ${p.unique}）：${excerpt(p)}`), '');
}
lines.push('## 正文不足样本', '', '每组列独有片段最少的一页。长度足够但独有片段少，表示相同内容在同语同类页反复出现。', '', '| 组 | 命中/全组 | 样本 | 长度 | 独有片段 |', '|---|---:|---|---:|---:|');
for (const [name, group] of groups) {
  const thin = group.filter(p => p.thin).sort((a,b)=>a.unique-b.unique || a.size-b.size);
  if (!thin.length) continue;
  const p = thin[0];
  lines.push(`| ${name} | ${thin.length}/${group.length} | \`${p.path}\` | ${p.size} | ${p.unique} |`);
}
lines.push('', '## 口径与复跑', '',
  '- 从 main 取正文，有 article 时优先用它。排除导航、页脚、脚本、侧栏、标题、通用优惠码区、表单、推荐、来源列表和链接文字。正文保留步骤、FAQ、表格和实际数字。内联链接文字也会被扣除，短文需回看原页。',
  '- 依据站点目的地及各语言词表消除国家名称、别名、优惠码和币种差异，做 NFKC、大小写及标点空白归一。长度按归一后的 UTF-16 单元计；语言变格、地名等仍可能产生差异。',
  '- 只在同语言同类型内比较。指南含独立 .html，国别页与兑换、路线、排障等分开。正文每连续 7 字形成一个去重片段。只在本页出现的片段计为独有，共用说明不计入独有量。单页组只能判断长度。',
  `- 高重复：两页片段交集除以并集 ≥ ${pct(threshold)}。按独有片段比例、集合大小比两道上界剪枝，${possible} 个同组可能组合只实际求交 ${comparisons} 次。`,
  '- 不足：长度低于本语指南长度中位数的 15%（四舍五入后限制在 80–240），或独有片段少于该长度线的一半。两项可重叠。',
  '- 例外：工具路由须有输入及结果区；首页、专题和索引须至少有 3 个不同的站内相对链接。仅判断静态结构，不验证交互执行。',
  '- 复跑：`node tools/audit-index-value.mjs`，只更新本报告。', '');
writeFileSync(new URL('../reports/index-value.md', import.meta.url), lines.join('\n'));
console.log(lines.slice(0,5).join('\n'));
