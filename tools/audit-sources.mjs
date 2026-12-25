import { reviewDay } from './code-verification.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { SOURCES } from '../content/sources.mjs';

const DAY = 86400000;
const NOTICE = 7;
const iso = time => new Date(time).toISOString().slice(0, 10);

const countries = { gb: '英国', ru: '俄罗斯', us: '美国', au: '澳大利亚', ca: '加拿大', jp: '日本', sg: '新加坡',
  th: '泰国', tw: '中国台湾', my: '马来西亚' };
// Editorial policy, not a claim about how often publishers change their rules.
const policies = [
  ['集运服务', 60, 'cainiao-consolidation'],
  ['物流查询', 60, 'cainiao-tracking'],
  ['计费重量', 90, 'dhl-volumetric-weight'],
  ['邮政地址', 90, 'upu-addressing-solutions'],
  ['航空危险品', 30, 'iata-batteries'],
  ['进口与清关', 30, 'th-customs-post ru-eec-personal us-cbp-internet-purchases us-cbp-ecommerce au-abf-importing ca-cbsa-importing-by-mail sg-customs-import-overview th-customs-postal-import tw-customs-consignee-authentication my-customs-portal'],
  ['关税与进口税', 30, 'gb-hmrc-parcels my-rmcd-lvg sg-iras-lvg ca-cbsa-mail-courier-duty ca-cra-import-tax jp-customs-low-value-imports sg-customs-dutiable-goods th-revenue-vat'],
  ['禁限运与产品监管', 30, 'us-fda-personal-importation ca-cbsa-restricted-goods jp-customs-prohibited-goods sg-customs-controlled-prohibited sg-hsa-cosmetic-products th-customs-restricted-prohibited'],
  ['食品与检疫', 30, 'au-daff-post au-daff-timber us-fda-food-imports ca-cfia-personal-food ca-cfia-food-imports jp-mhlw-imported-food jp-maff-animal-products sg-sfa-food-import-requirements sg-sfa-private-food']
];
const rules = new Map();
for (const [topic, days, ids] of policies) {
  for (const id of ids.split(' ')) {
    const prefix = id.split('-')[0];
    const country = prefix.length === 2 ? countries[prefix] : '全球';
    if (rules.has(id) || !country || !topic || !Number.isSafeInteger(days) || days <= NOTICE)
      throw new Error(`复核策略无效或重复：${id}`);
    rules.set(id, { topic, country, days });
  }
}

function date(value, label, limit) {
  const time = Date.parse(`${value}T00:00:00Z`);
  if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(time) || iso(time) !== value)
    throw new Error(`${label} 日期非法：${value}，需要 YYYY-MM-DD`);
  if (value > limit) throw new Error(`${label} 日期在未来：${value} > ${limit}`);
  return time;
}

function key(url) {
  url.hash = '';
  return url.href;
}

export function review(sources, asOf, origin) {
  const current = date(asOf, '--as-of', reviewDay());
  const entries = new Map();
  for (const [id, source] of Object.entries(sources)) {
    const rule = rules.get(id);
    if (!rule) throw new Error(`${id} 缺少主题、国家或复核周期`);
    for (const [field, value] of Object.entries({ publisher: source?.publisher, 'title.zh': source?.title?.zh, 'title.en': source?.title?.en })) {
      if (typeof value !== 'string' || !value.trim()) throw new Error(`${id} 缺少 ${field}`);
    }
    let url;
    try { url = new URL(source.url); } catch { throw new Error(`${id} URL 非法`); }
    if (!/^https:\/\/[^/\s]+[^\s]*$/.test(source.url) || url.username || url.password || url.origin === origin)
      throw new Error(`${id} 需要外部 HTTPS URL`);
    const href = key(url);
    if (entries.has(href)) throw new Error(`${id} 与 ${entries.get(href).id} URL 重复`);
    const checked = date(source.checked, `${id}.checked`, asOf);
    const due = checked + rule.days * DAY;
    const left = (due - current) / DAY;
    const status = left < 0 ? '已过期' : left === 0 ? '今日到期' : left <= NOTICE ? '临期' : '正常';
    entries.set(href, { ...source, ...rule, id, due: iso(due), left, status, paths: new Set() });
  }
  if (!entries.size) throw new Error('SOURCES 为空');
  return entries;
}

const decode = s => s.replace(/&(?:amp|#38|#x26);/gi, '&');
// Only the site's generated sitemapindex/urlset and HTML anchor formats are needed.
export function scan(read, origin, entries) {
  const maps = new Set(), pages = new Set();
  function visit(path) {
    if (maps.has(path)) return;
    maps.add(path);
    const xml = read(path);
    const index = /<sitemapindex\b/.test(xml);
    const locations = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)];
    if ((!index && !/<urlset\b/.test(xml)) || !locations.length) throw new Error(`无效站点地图：${path}`);
    for (const [, loc] of locations) {
      const url = new URL(decode(loc));
      if (url.origin !== origin || url.search || url.hash || !(index ? /\.xml$/ : /(?:\/|\.html)$/).test(url.pathname))
        throw new Error(`无效站点路径：${loc}`);
      if (index) visit(url.pathname);
      else pages.add(url.pathname);
    }
  }
  visit('/sitemap.xml');
  if (!pages.size) throw new Error('站点地图没有页面');
  for (const path of pages) {
    const html = read(path.endsWith('/') ? path + 'index.html' : path)
      .replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
    for (const [tag] of html.matchAll(/<a\s(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
      const attr = tag.match(/^<a(?:[^"'<>]|"[^"]*"|'[^']*')*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      if (!attr) continue;
      const href = decode(attr[1] ?? attr[2] ?? attr[3]).trim();
      if (!/^(?:https?:)?\/\//i.test(href)) continue;
      entries.get(key(new URL(href, origin)))?.paths.add(path);
    }
  }
  return pages.size;
}

export function render(entries, asOf, count) {
  const rows = [...entries.values()].sort((a, b) => a.left - b.left || (a.id < b.id ? -1 : 1));
  const summary = ['已过期', '今日到期', '临期', '正常'].map(s => `${s} ${rows.filter(r => r.status === s).length}`).join('，');
  const lines = ['# 来源复核队列', '', `基准日：${asOf}（Asia/Shanghai）｜扫描 ${count} 页｜登记 ${rows.length} 项｜${summary}｜未引用 ${rows.filter(r => !r.paths.size).length} 项`, '',
    `到期日 = checked + 表列周期（自然日）。提前 ${NOTICE} 天提醒，到期次日算过期。过期只警告。`, '',
    '按到期日、来源 ID 排序。离线读取 sitemap 所列 HTML 的外链，保留查询参数、忽略片段；同页同来源只计一次，包含公共入口。', '',
    '| 状态 | 国家/地区 | 主题 | 来源 ID | 上次复核 | 周期（天） | 到期日 | 剩余天数 | 引用页数 |',
    '| --- | --- | --- | --- | --- | ---: | --- | ---: | ---: |'];
  for (const r of rows) lines.push(`| ${r.status} | ${r.country} | ${r.topic} | ${r.id} | ${r.checked} | ${r.days} | ${r.due} | ${r.left} | ${r.paths.size} |`);
  lines.push('', '## 受影响路径', '');
  for (const r of rows) {
    lines.push(`### ${r.id}`, '', `${r.publisher} · [${r.title.zh}](<${r.url}>)`, '', r.title.en, '');
    if (!r.paths.size) lines.push('未引用', '');
    else lines.push('<details>', `<summary>引用页面：${r.paths.size}</summary>`, '', '```text', ...[...r.paths].sort(), '```', '', '</details>', '');
  }
  return lines.join('\n');
}

function main(args) {
  if (args.length > 1 || (args.length && !args[0].startsWith('--as-of=')))
    throw new Error('用法：node tools/audit-sources.mjs [--as-of=YYYY-MM-DD]');
  const asOf = args.length ? args[0].slice(8) : reviewDay();
  const read = path => readFileSync(new URL('..' + path, import.meta.url), 'utf8');
  const origin = new URL(JSON.parse(read('/site-data.json')).site_url).origin;
  const entries = review(SOURCES, asOf, origin);
  const count = scan(read, origin, entries);
  const report = render(entries, asOf, count);
  writeFileSync(new URL('../reports/source-review.md', import.meta.url), report);
  console.log('reports/source-review.md', report.split('\n')[2]);
  for (const r of entries.values()) {
    if (r.left <= NOTICE) console.warn(`警告：${r.id} ${r.status}（${r.due}），影响 ${r.paths.size} 页`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
