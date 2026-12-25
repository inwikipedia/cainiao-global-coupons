import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Tokenize generated HTML, skipping entire excluded subtrees (including nested divs).
export function inspectHtml(html) {
  const links = [], canonical = [], og = [], skip = [];
  const source = html.replace(/<!--[\s\S]*?-->|<(script|style|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  for (const [, closing, name, attrs] of source.matchAll(/<(\/?)(a|link|meta|footer|template|div|nav|details|section|aside|ul|span|header|menu)\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const tag = name.toLowerCase();
    if (closing) {
      if (skip.at(-1) === tag) skip.pop();
      continue;
    }
    if (skip.length) {
      if (tag === skip.at(-1)) skip.push(tag);
      continue;
    }
    const a = Object.create(null);
    for (const [, key, double, single, bare] of attrs.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      a[key.toLowerCase()] = (double ?? single ?? bare).replace(/&amp;/gi, '&');
    }
    if (tag === 'footer' || tag === 'template' || /(?:^|\s)(?:locale-menu|locale-shortcuts|language-menu|language-tabs)(?:\s|$)/.test(a.class)) {
      skip.push(tag);
    } else if (tag === 'a' && a.href && !/(?:^|\s)(?:language-tab|locale-shortcut)(?:\s|$)/.test(a.class)) {
      links.push(a.href.trim());
    } else if (tag === 'link' && a.rel?.toLowerCase().split(/\s+/).includes('canonical')) canonical.push(a.href);
    else if (tag === 'meta' && a.property === 'og:url') og.push(a.content);
  }
  return { links, canonical, og };
}

export function auditRoutes({ origin, homes, paths, read }) {
  const errors = [], warnings = [];
  const roots = [...homes].sort((a, b) => b.length - a.length);
  const rows = new Map(), variants = new Map();
  const host = new URL(origin).hostname;
  for (const path of paths) {
    if (rows.has(path)) errors.push(`重复 sitemap URL: ${path}`);
    const home = roots.find(root => path.startsWith(root));
    if (!home || !path.startsWith('/') || /\/index\.html$|\/\/|[?#]/i.test(path) || !/(?:\/|\.html)$/.test(path)) {
      errors.push(`非规范 sitemap 路径: ${path}`);
      continue;
    }
    rows.set(path, { path, home, links: new Set(), inbound: 0, depth: Infinity });
    variants.set(path.toLowerCase(), path);
  }
  for (const row of rows.values()) {
    const { path, home } = row;
    const expected = origin + path;
    let html;
    try { html = read(path); }
    catch (error) { errors.push(`${path} 读取失败: ${error.message}`); continue; }
    const { links, canonical, og } = inspectHtml(html);
    for (const [name, values] of [['canonical', canonical], ['og:url', og]]) {
      if (values.length !== 1 || values[0] !== expected) errors.push(`${path} ${name}: ${JSON.stringify(values)}，应为 ${expected}`);
    }
    for (const href of new Set(links)) {
      if (!href || href.startsWith('#')) continue;
      let url;
      try { url = new URL(href, expected); }
      catch { errors.push(`${path} 无效链接: ${href}`); continue; }
      if (!['http:', 'https:'].includes(url.protocol) || url.hostname !== host) continue;
      const raw = url.pathname;
      const clean = raw.replace(/\/{2,}/g, '/').replace(/\/index\.html$/i, '/').toLowerCase();
      const target = rows.has(raw) ? raw : variants.get(clean) ?? variants.get(clean + '/');
      if (!target && /\.[a-z0-9]+$/i.test(raw) && !/\.html?$/i.test(raw)) continue;
      if (!target) { errors.push(`${path} 未收录的站内路径: ${href}`); continue; }
      if (raw !== target || url.origin !== origin) errors.push(`${path} 非规范链接: ${href} → ${origin}${target}`);
      // tool-history.js uses ?to= to preselect a destination.
      if (url.search && !(/\/tools\/[^/]+\/$/.test(target) && /^\?to=[a-z-]+$/.test(url.search))) {
        warnings.push(`${path} 核对查询参数: ${href}`);
      }
      if (target !== path && rows.get(target).home === home) row.links.add(target);
    }
    for (const target of row.links) rows.get(target).inbound++;
  }
  for (const home of roots) {
    if (!rows.has(home)) { errors.push(`缺少语言首页: ${home}`); continue; }
    const queue = [rows.get(home)];
    queue[0].depth = 0;
    for (const row of queue) {
      for (const path of row.links) {
        const next = rows.get(path);
        if (next.depth !== Infinity) continue;
        next.depth = row.depth + 1;
        queue.push(next);
      }
    }
  }
  for (const { path, home, inbound, depth } of rows.values()) {
    if (path !== home && !inbound) errors.push(`${path} 无同语言入链，从 ${home} 不可达`);
    else if (depth === Infinity) errors.push(`${path} 从 ${home} 不可达`);
    else if (depth > 3) warnings.push(`${path} 从 ${home} 需 ${depth} 跳`);
  }
  return { rows, errors, warnings };
}

function report({ rows, errors, warnings }, homes) {
  const all = [...rows.values()];
  const reachable = all.filter(row => Number.isFinite(row.depth));
  const maxDepth = reachable.reduce((max, row) => Math.max(max, row.depth), 0);
  const lines = ['# 静态内链路由覆盖', '',
    `共 ${homes.length} 个语言首页、${all.length} 个页面。可达 ${reachable.length} 页（含首页），最深 ${maxDepth} 跳。阻断 ${errors.length} 项，提示 ${warnings.length} 项。`, '',
    '以六份 sitemap 为清单，逐页读取静态 HTML。只沿同语言的 a[href] 做广度优先搜索，首页为 0 跳；保留顶部导航和正文，排除语言菜单、页脚、脚本、模板、自链和跨语言捷径。入链按来源页面去重，首页免查无入链。', '',
    '阻断：缺页、无入链、不可达、未收录的页面链接、非规范路径或协议、canonical 或 og:url 缺失、重复或与 sitemap 不符。独立 .html 保留原路径。片段与计算器目的地参数 ?to= 不拆成新页面。超过 3 跳和其他查询参数仅提示。', '',
    '| 首页 | 页数 | 1 跳 | 2 跳 | 3 跳 | >3 跳 | 不可达 | 无入链 |', '|---|---:|---:|---:|---:|---:|---:|---:|'];
  for (const home of homes) {
    const group = all.filter(row => row.home === home);
    const counts = [1, 2, 3].map(n => group.filter(row => row.depth === n).length);
    counts.push(group.filter(row => row.depth > 3 && Number.isFinite(row.depth)).length,
      group.filter(row => row.depth === Infinity).length, group.filter(row => row.path !== home && !row.inbound).length);
    lines.push(`| \`${home}\` | ${group.length} | ${counts.join(' | ')} |`);
  }
  for (const [name, items] of [['阻断', errors], ['提示', warnings]]) {
    lines.push('', `## ${name}`, '', ...(items.length ? items.map(item => `- ${item}`) : ['无。']));
  }
  return [...lines, '', '复查：`node tools/audit-routes.mjs`。追加 `--report` 更新本报告。测试：`node --test tools/test-routes.mjs`。', ''].join('\n');
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const { sitemapFiles, contentFile } = await import('./check-discovery.mjs');
  const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  const { origin } = new URL(JSON.parse(read('site-data.json')).site_url);
  const homes = JSON.parse(read('content/languages.json')).map(l => l.path);
  const paths = sitemapFiles.flatMap(file => {
    const xml = read(file);
    const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
    if (!entries.length || entries.length !== xml.match(/<url\b/g)?.length) throw Error(`Invalid sitemap: ${file}`);
    return entries.map(([, loc]) => {
      const { pathname } = new URL(loc);
      if (loc !== origin + pathname) throw Error(`Invalid sitemap URL: ${loc}`);
      return pathname;
    });
  });
  const result = auditRoutes({ origin, homes, paths, read: path => read(contentFile(path)) });
  if (process.argv.includes('--report')) writeFileSync(new URL('../reports/route-coverage.md', import.meta.url), report(result, homes));
  console.log(`${result.rows.size} pages, ${result.errors.length} errors, ${result.warnings.length} warnings`);
  for (const message of result.warnings) console.warn('WARN', message);
  for (const message of result.errors) console.error('ERROR', message);
  if (result.errors.length) process.exitCode = 1;
}
