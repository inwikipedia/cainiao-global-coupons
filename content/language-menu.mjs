import { readFileSync } from 'node:fs';
export const locales = JSON.parse(readFileSync(new URL('./languages.json',import.meta.url),'utf8'));

// Regional pages use the matching base language. Prefer the translated peer,
// otherwise link to a real landing page, never to a fabricated translation.
function localeFor(tag) {
  return locales.find(l=>l.hreflang===tag) ?? locales.find(l=>l.key===tag.split('-')[0]);
}
export function languageMenu(language, peers, esc, relative = path=>path) {
  const current = localeFor(language);
  const targets = new Map(peers.map(({lang,url})=>[localeFor(lang).key,url]));
  const links = locales.map(l => {
    const target = relative(targets.get(l.key) ?? l.path);
    return `<a class="language-tab" href="${esc(target)}" hreflang="${l.hreflang}" lang="${l.hreflang}"${l===current?' aria-current="page"':''}>${esc(l.label)}</a>`;
  });
  return `<details class="locale-menu"><summary><span aria-hidden="true">◎</span> ${esc(current.label)} · ${locales.length}</summary><nav class="language-tabs" aria-label="Language / 语言">${links.join('')}</nav></details>`;
}
