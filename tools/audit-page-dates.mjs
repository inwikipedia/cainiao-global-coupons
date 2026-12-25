import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { reviewDay } from './code-verification.mjs';

function checkDay(value, field) {
  if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value) ||
      !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
    throw Error(`${field}: invalid or missing calendar date (${value})`);
  }
}

function attr(tag, name) {
  return tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2];
}

function hasType(node, type) {
  return [node?.['@type']].flat().includes(type);
}

function mainNode(html, loc, home) {
  const nodes = [];
  for (const [, tag, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (attr(tag, 'type') !== 'application/ld+json') continue;
    let data;
    try { data = JSON.parse(body); }
    catch (error) { throw Error(`Invalid JSON-LD: ${error.message}`); }
    // Only document roots and graph members, never embedded lists or related pages.
    for (const root of [data].flat()) nodes.push(...[root?.['@graph'] ?? root].flat());
  }
  const types = home ? ['CollectionPage'] : ['Article', 'WebApplication', 'AboutPage', 'CollectionPage', 'WebPage'];
  for (const type of types) {
    const matches = nodes.filter(node => hasType(node, type) &&
      (!node.url || node.url === loc) && (!node['@id'] || !/^https?:/.test(node['@id']) || node['@id'].split('#')[0] === loc));
    if (matches.length > 1) throw Error(`Ambiguous main JSON-LD ${type}`);
    if (matches.length) return matches[0];
  }
  throw Error(`Missing main JSON-LD (${types.join('/')})`);
}

export function checkPageDates({ html, loc, lastmod, today = reviewDay(), home = false }) {
  checkDay(lastmod, 'lastmod');
  if (lastmod > today) throw Error(`lastmod ${lastmod} exceeds reviewDay ${today}`);
  const node = mainNode(html, loc, home);
  const { dateModified, datePublished } = node;
  checkDay(dateModified, 'dateModified');
  if (dateModified !== lastmod) throw Error(`dateModified ${dateModified} != lastmod ${lastmod}`);
  if (!hasType(node, 'Article')) return;

  checkDay(datePublished, 'datePublished');
  if (datePublished > dateModified) throw Error(`datePublished ${datePublished} exceeds dateModified ${dateModified}`);
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const [property, expected] of [['article:published_time', datePublished], ['article:modified_time', dateModified]]) {
    const values = tags.filter(tag => attr(tag, 'property') === property).map(tag => attr(tag, 'content'));
    if (values.length !== 1 || values[0] !== expected) {
      throw Error(`${property}: expected ${expected}, got ${JSON.stringify(values)}`);
    }
  }
}

export function auditPageDates(files, read, today = reviewDay()) {
  const issues = [];
  let pages = 0;
  for (const file of files) {
    try {
      const xml = read(file);
      const entries = [...xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/g)];
      if (!entries.length || entries.length !== xml.match(/<url\b/g)?.length) throw Error('Empty or malformed sitemap');
      for (const [, entry] of entries) {
        pages++;
        const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1].trim();
        try {
          const path = new URL(loc).pathname;
          const dates = [...entry.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)];
          if (dates.length !== 1) throw Error('Expected one lastmod');
          const html = read(path.slice(1) + (path.endsWith('/') ? 'index.html' : ''));
          checkPageDates({ html, loc, lastmod: dates[0][1].trim(), today, home: file === 'sitemap-home.xml' });
        } catch (error) {
          issues.push(`${file} ${loc ?? '(missing loc)'}: ${error.message}`);
        }
      }
    } catch (error) {
      issues.push(`${file}: ${error.message}`);
    }
  }
  return { today, pages, issues };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const { sitemapFiles } = await import('./check-discovery.mjs');
  const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  const { today, pages, issues } = auditPageDates(sitemapFiles, read);
  console.log(`Page dates: ${sitemapFiles.length} sitemaps, ${pages} pages, reviewDay ${today}, ${issues.length} issues`);
  if (issues.length) {
    console.error(issues.join('\n'));
    process.exitCode = 1;
  }
}
