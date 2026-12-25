import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { localeFor, locales } from '../content/language-menu.mjs';

const site = JSON.parse(readFileSync(new URL('../site-data.json', import.meta.url), 'utf8'));
const labels = JSON.parse(readFileSync(new URL('../content/global-ui.json', import.meta.url), 'utf8'));
const homeLabels = {
  zh: { help: '帮助', tools: '集运工具', codes: '查看优惠码', guides: '指南库', how: '使用步骤' },
  en: { help: 'Help', tools: 'Tools', codes: 'Promo codes', guides: 'Guides', how: 'How to use' },
};
const sections = [
  ['help', 'help/'],
  ['tools', 'tools/'],
  ['codes', '#codes'],
  ['guides', 'guides/'],
  ['how', '#how'],
];
export const siteNavigationBlock = /<nav class="site-navigation">[\s\S]*?<\/nav>/;
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => value.replace(/[&<>"']/g, char => entities[char]);

function href(from, to) {
  const [pathname, fragment] = to.split('#');
  const relative = posix.relative(posix.dirname(from.endsWith('/') ? from + 'index.html' : from), pathname);
  const target = pathname.endsWith('/') ? (relative || '.') + '/' : relative;
  return escape(target + (fragment ? '#' + fragment : ''));
}

export function siteNavigationStyles(from) {
  return `<link rel="stylesheet" href="${href(from, '/assets/site-navigation.css')}">`;
}

export function siteNavigation(from, language) {
  const { key, path } = localeFor(language);
  const ui = homeLabels[key] ?? labels[key];
  const links = sections.map(([section, suffix]) => {
    const target = path + suffix;
    const current = from === target ? ' aria-current="page"' : '';
    return `<li><a href="${href(from, target)}"${current}>${escape(ui[section])}</a></li>`;
  }).join('');
  return `<nav class="site-navigation">
<a class="site-navigation-brand" href="${href(from, path)}"${from === path ? ' aria-current="page"' : ''}><img src="${href(from, site.logo)}" width="38" height="38" alt=""><span>${escape(site.site_name)}<small lang="en">CAINIAO SHIPPING GUIDE</small></span></a>
<ul class="site-navigation-links">${links}</ul>
</nav>`;
}

// The Python homepage builder reads the same component in a single Node invocation.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const result = Object.fromEntries(locales.map(({ key, path }) => [key, {
    markup: siteNavigation(path, key),
    styles: siteNavigationStyles(path),
  }]));
  process.stdout.write(JSON.stringify(result));
}
