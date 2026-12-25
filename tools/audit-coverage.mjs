// node tools/audit-coverage.mjs [--strict | --phase=1 | --phase=2 | --full] — offline, no build or network access.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLocations, contentFile, helpPaths, standaloneGuidePaths, toolPaths, topicPaths } from './check-discovery.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(join(root, file), 'utf8');
const languages = JSON.parse(read('content/languages.json'));
const site = JSON.parse(read('site-data.json'));
const origin = new URL(site.site_url).origin;
const keys = languages.map(l => l.key);
const args = process.argv.slice(2);
if (args.some(arg=>!/^(--strict|--full|--phase=[123])$/.test(arg)) || args.length>1) {
  throw Error('Expected one option: --strict, --phase=1, --phase=2, --phase=3 or --full');
}
const phase = args[0]?.startsWith('--phase=') ? Number(args[0].slice(-1)) : null;

const prefixes = [...languages].sort((a,b) => b.path.length - a.path.length);
const errors = new Set();
const fail = (where, message) => errors.add(`${where} — ${message}`);
const unique = list => [...new Set(list)].sort();
const route = (language, relative) => language.path + relative.slice(1);
function split(path) {
  const language = prefixes.find(l => path.startsWith(l.path));
  return { language, relative: '/' + path.slice(language.path.length) };
}
function locale(tag) {
  const lower = tag.toLowerCase();
  const exact = languages.find(l => l.hreflang.toLowerCase() === lower || l.key === lower);
  if (exact) return exact.key;
  // Regional coupon pages use en-CA, ja-JP, ms-MY, etc. Keep Chinese scripts distinct.
  if (/^zh-(tw|hant|hk|mo)\b/.test(lower)) return 'zh-tw';
  const base = lower.split('-')[0];
  return languages.find(l => l.key === base)?.key ?? languages.find(l => l.key.startsWith(base+'-'))?.key;
}

// Use a baseline independent of the generated files: deleting a whole family of
// translations must not shrink the denominator. Paths include both slashes.
const destinations = site.destinations.map(d => `/coupons/${d.slug}/`);
const core = new Map([
  ['首页', ['/']], ['关于', ['/about/']], ['指南中心', ['/guides/']],
  ['工具中心', ['/tools/']], ['工具', toolPaths.filter(p => p.startsWith('/tools/') && p !== '/tools/')],
  ['帮助中心', ['/help/']], ['帮助', helpPaths.filter(p => p.startsWith('/help/') && p !== '/help/')],
  ['主题中心', topicPaths.filter(p => split(p).language.key === 'zh')],
  ['优惠', destinations], ['运费计算', destinations.map(p => p + 'shipping-calculator/')],
]);
const corePaths = [...core.values()].flat();
const guides = unique(Object.keys(JSON.parse(read('content/guide-dates.json')))
  .map(p => split(p).relative).filter(p => p.startsWith('/guides/') && p !== '/guides/'));
const specials = [];
function topics(countries, slugs) {
  for (const country of countries) for (const slug of slugs) specials.push(`/coupons/${country}/${slug}/`);
}
topics(['australia','canada','singapore','united-kingdom','united-states'], ['redemption','routes','troubleshooting']);
topics(['japan','russia','taiwan','thailand'], ['shipping-guide']);
topics(['malaysia'], ['tutorial','myonly','sea-freight','troubleshooting','december-2026']);
const layers = new Map([['核心',corePaths], ['长篇指南',guides], ['国家专题',specials.sort()], ['独立中文指南',standaloneGuidePaths]]);
const languagesForLayer = name => name === '独立中文指南' ? languages.filter(l => l.key === 'zh') : languages;
for (const [name, expected] of [['核心',39],['长篇指南',121],['国家专题',24],['独立中文指南',16]]) {
  if (new Set(layers.get(name)).size !== expected) fail(name, `基准路径数应为 ${expected}`);
}

const files = new Set();
const maps = new Set();
const standaloneFiles = new Set(standaloneGuidePaths.filter(path => path.endsWith('.html')).map(path => path.slice(1)));
function scan(dir = '') {
  for (const entry of readdirSync(join(root, dir), {withFileTypes:true})) {
    const file = dir + entry.name;
    if (entry.isDirectory() && !['.git','node_modules','reports'].includes(entry.name)) scan(file + '/');
    if (!entry.isFile()) continue;
    if (entry.name === 'index.html') files.add('/' + dir);
    if (standaloneFiles.has(file)) files.add('/' + file);
    if (/^sitemap.*\.xml$/i.test(entry.name)) maps.add(file);
  }
}
scan();

// Only <url><loc> in a reachable sitemap registers a page, never xhtml:link.
const registered = new Map();
const visited = new Set();
const decode = value => value.replaceAll('&amp;', '&');
function visit(file) {
  if (visited.has(file)) return;
  visited.add(file);
  if (!maps.has(file)) return fail(file, '缺少 sitemap 文件');
  const xml = read(file).replace(/<!--[\s\S]*?-->/g, '');
  const isIndex = /<sitemapindex\b/.test(xml);
  const entries = [...xml.matchAll(/<(sitemap|url)\b[^>]*>([\s\S]*?)<\/\1>/g)];
  if (!entries.length || (!isIndex && !/<urlset\b/.test(xml))) fail(file, '空或无效的 sitemap');
  const locations = [];
  for (const [, kind, block] of entries) {
    const loc = decode(block.match(/<loc\b[^>]*>([^<]+)<\/loc>/)?.[1]?.trim() ?? '');
    locations.push(loc);
    let url;
    try { url = new URL(loc); } catch { fail(file, `无效 loc: ${loc}`); continue; }
    if (url.origin !== origin || url.search || url.hash || isIndex !== (kind === 'sitemap')) {
      fail(file, `错误的 loc: ${loc}`); continue;
    }
    const path = url.pathname;
    if (isIndex) { visit(path.slice(1)); continue; }
    if (registered.has(path)) fail(path, `重复登记: ${registered.get(path)} / ${file}`);
    registered.set(path,file);
    if (!files.has(path)) fail(path, `${file} 已登记但本地缺页`);
  }
  if (file === 'sitemap.xml' || file === 'sitemap-topics.xml') {
    const issues = [];
    checkLocations(file, locations, origin, issues);
    for (const issue of issues) fail(file, issue);
  }
}
visit('sitemap.xml');
for (const file of maps) if (!visited.has(file)) fail(file, '未纳入 sitemap 索引');
for (const path of files) if (!registered.has(path)) fail(path, '本地孤立页：未登记到 sitemap');
const known = new Set([...layers.values()].flat());
const extra = unique([...files,...registered.keys()].map(p => split(p).relative).filter(p => !known.has(p)));
if (extra.length) layers.set('未分类',extra);
for (const path of extra) fail(path, '未列入页面分类基准的相对路径');

// The project emits static HTML with quoted attributes. Keep link checks separate
// from prose: destination tabs, hidden menus and script data are not translations.
function attr(tag, key) {
  const m = tag?.match(new RegExp(`\\s${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return decode(m?.[1] ?? m?.[2] ?? m?.[3] ?? '');
}
const text = html => html.replace(/<[^>]*>|&[#\w]+;/g,' ').replace(/\s+/gu,' ').trim();
const scripts = {
  zh:/\p{Script=Han}/u, 'zh-tw':/\p{Script=Han}/u, ja:/[ぁ-ヿ]/u, th:/\p{Script=Thai}/u,
  ru:/\p{Script=Cyrillic}/u, ko:/\p{Script=Hangul}/u, ta:/\p{Script=Tamil}/u,
  pa:/\p{Script=Gurmukhi}/u, ar:/\p{Script=Arabic}/u, ur:/\p{Script=Arabic}/u,
  bn:/\p{Script=Bengali}/u, hi:/\p{Script=Devanagari}/u, my:/\p{Script=Myanmar}/u, km:/\p{Script=Khmer}/u,
};
const pages = new Map();
const host = new URL(origin).hostname;
const fragments = [];
function links(path, html, language, relative, reject) {
  let canonical = false;
  for (const [tag] of html.matchAll(/<(?:a|link|option)\b[^>]*>/gi)) {
    const href = attr(tag,/^<option\b/i.test(tag) ? 'data-guide' : 'href');
    const rel = attr(tag,'rel').toLowerCase();
    const alternate = attr(tag,'hreflang');
    if (/^<link\b/i.test(tag) && rel !== 'canonical' && !alternate) continue;
    if (!href) { if (/\shref\s*=/i.test(tag)) fail(path,'空 href'); continue; }
    let url;
    try { url = new URL(href, origin + path); } catch { fail(path, `无效链接 ${href}`); continue; }
    if (rel === 'canonical') {
      if (canonical || url.href !== origin + path) reject(`canonical 错误或重复: ${href}`);
      canonical = true; continue;
    }
    if (url.origin !== origin) {
      if (alternate || url.hostname === host) fail(path, `站点链接域名或协议错误: ${href}`);
      continue;
    }
    let target = url.pathname.replace(/\/index\.html$/, '/');
    if (target.endsWith('.html')) {
      if (!standaloneFiles.has(target.slice(1))) {
        fail(path, `未登记的 HTML 链接: ${href}`);
        continue;
      }
    } else {
      if (/\/[^/]+\.[^/]+$/.test(target)) continue;
      if (!target.endsWith('/')) target += '/';
    }
    if (!files.has(target)) { fail(path, `本地链接缺页: ${href}`); continue; }
    if (url.hash.length > 1 && !url.hash.startsWith('#:~:')) fragments.push([path,target,url.hash.slice(1)]);
    const peer = split(target);
    const declared = alternate || attr(tag,'lang');
    if (declared && declared !== 'x-default' && locale(declared) !== peer.language.key) {
      fail(path, `链接语言 ${declared} 与目标不符: ${href}`);
    }
    if (alternate) {
      // A menu can link to a home or to the guide hub for untranslated articles.
      // Such links never participate in the coverage calculation.
      const menu = /\b(?:language-tab|locale-shortcut)\b/.test(attr(tag,'class'));
      const fallback = peer.relative === '/' || (relative.startsWith('/guides/') && peer.relative === '/guides/') ||
        (specials.includes(relative) && destinations.includes(peer.relative) && relative.startsWith(peer.relative));
      if (peer.relative !== relative && !(menu && fallback)) {
        fail(path, `非同主题的语言链接: ${href}`);
      }
    } else if (peer.language.key !== language.key) {
      const local = route(language,peer.relative);
      if (!declared || files.has(local)) {
        fail(path, `跨语言内部链接: ${href}（本地路径 ${local}）`);
      }
    }
  }
  if (!canonical) fail(path,'缺少 canonical');
}
for (const path of [...files].sort()) {
  const {language,relative} = split(path);
  const key = language.key;
  const html = read(contentFile(path)).replace(/<!--[\s\S]*?-->|<(script|style|svg|template|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const main = html.match(/<main\b([^>]*)>([\s\S]*?)<\/main>/i);
  const body = (main?.[2] ?? '').replace(/<(nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<a\b[^>]*\shreflang\s*=[^>]*>[\s\S]*?<\/a>/gi,' ');
  const heading = body.match(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/i);
  const prose = text(body.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi,' '));
  const title = text(heading?.[2] ?? '');
  const page = {prose,valid:true,ids:new Set([...html.matchAll(/\sid=["']([^"']+)["']/gi)].map(m=>m[1]))};
  pages.set(path,page);
  const reject = message => { page.valid = false; fail(path,message); };
  const letters = prose.match(/\p{L}/gu) ?? [];
  const lang = attr(html.match(/<html\b[^>]*>/i)?.[0],'lang');
  if (locale(lang) !== key) reject(`html lang=${lang || '缺失'}，路径要求 ${key}`);
  for (const tag of [main?.[1],heading?.[1],...(body.match(/<(?:article|section|form)\b[^>]*>/gi) ?? [])]) {
    const code = attr(tag,'lang');
    if (code && locale(code) !== key) reject(`主内容 lang=${code} 与 ${key} 不符`);
  }
  if (!title || letters.length < 20 || /<meta\b[^>]*http-equiv=["']?refresh/i.test(html)) {
    reject('缺少有效 main、h1 或正文，或页面自动跳转');
  }
  const script = scripts[key] ?? /\p{Script=Latin}/u;
  const nativeCount = letters.filter(c => script.test(c)).length;
  // Acronyms, units and the site name can be present even on a foreign-language page.
  if (nativeCount < 5 || nativeCount < letters.length * (key === 'ja' ? 0.03 : 0.12)) {
    reject('主内容与预期文字系统不符: ' + key);
  }
  if (key !== 'en' && (prose.match(/\b(?:the|your|you|and|with|before|from|this|that|which|for)\b/gi) ?? []).length > Math.max(6, letters.length / 65)) {
    reject('正文疑似大段英文回退');
  }
  const tool = relative.match(/^\/tools\/([^/]+)\/$/)?.[1];
  const widget = body.match(/\sdata-(?:basic|extra)=["']([^"']+)["']/)?.[1];
  if (tool && widget && tool !== widget) reject('工具与路径不一致: ' + widget);
  if ((tool || relative.endsWith('/shipping-calculator/')) && !/<input\b/i.test(body)) reject('缺少计算工具输入控件');
  const destination = site.destinations.find(d => relative.startsWith('/coupons/'+d.slug+'/'));
  if (destination && attr(body,'data-copy') !== destination.code) reject('目的地优惠码缺失或不匹配: '+destination.code);
  if (/\{(?:N|off|rate)\}|\[object Object\]|\bundefined\b/.test(title+' '+prose)) reject('正文含未替换的模板变量');
  links(path,html,language,relative,reject);
}
for (const [path,target,hash] of fragments) {
  let id;
  try { id = decodeURIComponent(hash); } catch { fail(path,`锚点编码错误: #${hash}`); continue; }
  if (!pages.get(target).ids.has(id)) fail(path,`无效锚点: ${target}#${hash}`);
}

// Detect copied fallback bodies even with a translated heading or changed lang.
for (const [name, paths] of layers) for (const relative of paths) {
  const seen = new Map();
  for (const language of languagesForLayer(name)) {
    const path = route(language,relative);
    const page = pages.get(path);
    if (!page?.valid) continue;
    if (seen.has(page.prose)) {
      page.valid = false;
      fail(path,`正文与 ${seen.get(page.prose)} 完全相同，疑似回退`);
    } else seen.set(page.prose,path);
  }
}
const covered = (l,p) => pages.get(route(l,p))?.valid === true;
for (const language of languages) for (const path of [...corePaths,...specials]) {
  if (!covered(language,path)) fail(route(language,path),'核心或国家专题缺失或正文无效');
}

const countKnown = (paths, scope) => scope.reduce((n,l)=>n+paths.filter(p=>covered(l,p)).length,0);
const layerStats = [...layers].map(([name, paths]) => {
  const scope = languagesForLayer(name);
  const total = paths.length * scope.length;
  const complete = countKnown(paths, scope);
  return {name, paths, scope, total, complete, missing:total-complete};
});
const missing = layerStats.reduce((sum,layer)=>sum+layer.missing,0);
const lines = ['# 静态页面语言覆盖矩阵','',
  `语言 ${keys.length} · 本地内容页 ${files.size} · sitemap 唯一路径 ${registered.size} · 一致性错误 ${errors.size} · 全量缺译 ${missing}`,'',
  ...layerStats.map(layer=>`- ${layer.name}：${layer.complete} / ${layer.total}，缺 ${layer.missing}。`),'',
  '覆盖 = 本地同路径有独立静态页，且通过语言、标题、正文与重复内容检查。语言入口、备用链接和 sitemap 声明不产生覆盖。',
  '按语言前缀归一化；根目录为简中。文字脚本和同主题正文查重为启发式检查，不能证明翻译质量。登记与链接问题另列，不改变正文覆盖数。',
  '表格为 **已覆盖 / 缺失**。长篇和国家专题按全部语言展示差距，独立中文指南仅按简体中文验收；未翻译的页面即使有语言菜单也计为缺失。strict 检查核心页、国家专题和一致性错误；--full 同时检查全部缺译。',''];
function row(...cells) { lines.push('| '+cells.map(s=>String(s).replaceAll('|','\\|').replace(/[\r\n]/g,' ')).join(' | ')+' |'); }
function header(...cells) { row(...cells); row(...cells.map(()=>'---')); }
function counts(language, paths) {
  const n = paths.filter(p=>covered(language,p)).length;
  return `${n} / ${paths.length-n}`;
}
const phases = [1,2,3].map(number=>{
  const group = languages.filter(l=>l.phase===number);
  const stats = layerStats.map(({paths,scope}) => {
    const phased = scope.filter(l=>l.phase===number);
    const total = paths.length * phased.length;
    const complete = countKnown(paths, phased);
    return {total,complete};
  });
  const total = stats.reduce((sum,item)=>sum+item.total,0);
  const complete = stats.reduce((sum,item)=>sum+item.complete,0);
  return {number,group,total,complete,missing:total-complete};
});
lines.push('## 分阶段验收','');
header('阶段','语言','已覆盖','应有','缺译');
for(const p of phases) row(p.number, p.group.map(l=>l.hreflang).join(', '), p.complete, p.total, p.missing);
lines.push('', '阶段验收包含此前所有阶段；任一阶段均检查全站链接、核心页面及国家专题。', '', '## 各语言覆盖','');
const groups = [...core,...layers];
header('语言',...groups.map(([name,paths])=>`${name} (${paths.length})`));
for (const l of languages) row(`${l.key} · ${l.label}`,...groups.map(([name,paths])=>languagesForLayer(name).includes(l) ? counts(l,paths) : '—'));
function list(selected) {
  if (!selected.length) return '—';
  if (selected.length === keys.length) return '全部';
  return selected.length > keys.length/2 ? '全部，除 '+keys.filter(k=>!selected.includes(k)).join(', ') : selected.join(', ');
}
for (const [name,paths] of layers) {
  const scope = languagesForLayer(name);
  const scopeKeys = scope.map(l=>l.key);
  lines.push('',`## ${name}（${paths.length}）`,'');
  header('相对路径','已覆盖 / 缺失','实际语言','缺失语言');
  for (const p of paths) {
    const present = scope.filter(l=>covered(l,p)).map(l=>l.key);
    const absent = scopeKeys.filter(k=>!present.includes(k));
    row('`'+p+'`',`${present.length} / ${absent.length}`,list(present),list(absent));
  }
}
lines.push('','## 一致性问题','');
if (!errors.size) lines.push('无');
for (const message of [...errors].sort()) lines.push('- `'+message.replaceAll('`','′')+'`');
mkdirSync(join(root,'reports'),{recursive:true});
const file = join(root,'reports/language-coverage.md');
const report = lines.join('\n')+'\n';
if (!existsSync(file) || readFileSync(file,'utf8').replaceAll('\r\n','\n') !== report) writeFileSync(file,report,'utf8');
console.log(`reports/language-coverage.md — ${lines[2]}`);
if (process.argv.includes('--full') && missing) { console.error(`${missing} missing editions`); process.exitCode=1; }
if (phase) {
  const target=phases.filter(p=>p.number<=phase);
  const total=target.reduce((sum,p)=>sum+p.total,0);
  const missingInScope=target.reduce((sum,p)=>sum+p.missing,0);
  console.log(`Through phase ${phase}: ${total-missingInScope}/${total}, missing ${missingInScope}`);
  if (missingInScope || target.some(p=>!p.group.length)) process.exitCode=1;
}
if (args.length && errors.size) {
  for (const message of errors) console.error(message);
  process.exitCode = 1;
}
