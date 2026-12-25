import { readFileSync } from 'node:fs';
export const locales = JSON.parse(readFileSync(new URL('./languages.json',import.meta.url),'utf8'));

// Regional pages use the matching base language. Prefer the translated peer,
// otherwise link to a real landing page, never to a fabricated translation.
export function localeFor(tag) {
  const normalized=tag.toLowerCase();
  return locales.find(l=>l.hreflang.toLowerCase()===normalized || l.key===normalized) ?? locales.find(l=>l.key===normalized.split('-')[0]);
}
export function languageMenu(language, peers, esc, relative = path=>path) {
  const current = localeFor(language);
  const targets = new Map(peers.map(({lang,url})=>[localeFor(lang).key,url]));
  const links = locales.map(l => {
    const target = relative(targets.get(l.key) ?? l.path);
    return `<a class="language-tab" href="${esc(target)}" hreflang="${l.hreflang}" lang="${l.hreflang}"${l===current?' aria-current="page"':''}>${esc(l.label)}</a>`;
  });
  const first = locales.indexOf(current);
  const shortcuts = [links[first], ...links.filter((_,i)=>i!==first)].slice(0,12)
    .map(link=>link.replace('class="language-tab"','class="locale-shortcut"')).join('');
  const rssLabel = { zh:'RSS订阅', 'zh-tw':'RSS訂閱', en:'Subscribe via RSS' }[current.key] ?? 'RSS';
  return `<div class="locale-menu"><a class="rss-subscribe" href="/coupons.xml">${rssLabel}</a><div class="locale-shortcuts">${shortcuts}</div>
<details><summary aria-label="${esc(current.menu)} (${locales.length})"><span class="locale-globe" aria-hidden="true"></span><span class="locale-label">${esc(current.menu)}</span>${locales.length}</summary>
<nav class="language-tabs" aria-label="${esc(current.menu)}">${links.join('')}</nav></details></div>
<script defer src="${relative('/assets/locale-menu.js')}"></script>`;
}
