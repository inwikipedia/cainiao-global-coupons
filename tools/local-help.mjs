import { readFileSync } from 'node:fs';
import { SOURCES } from '../content/sources.mjs';

const languages = JSON.parse(readFileSync(new URL('../content/languages.json', import.meta.url), 'utf8'));
const locales = new Map();

function locale(lang) {
  if (!locales.has(lang)) {
    const language = languages.find(({ key }) => key === lang);
    if (!language || lang === 'zh' || lang === 'en') throw new RangeError(`Unsupported local help language: ${lang}`);
    const file = new URL(`../content/local-help/${language.key}.json`, import.meta.url);
    locales.set(lang, { ...JSON.parse(readFileSync(file, 'utf8')), language });
  }
  return locales.get(lang);
}

export function helpText(lang) {
  return locale(lang).pages;
}

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function renderLocalHelp(slug, lang) {
  const { language, pages, items, track, portal, search, clear } = locale(lang);
  if (!Object.hasOwn(items, slug)) throw new RangeError(`Unknown local help topic: ${slug}`);
  const links = Object.entries(pages).filter(([id]) => id !== slug).map(([id, page]) => {
    const path = `${language.path}help/${id ? `${id}/` : ''}`;
    return `<a href="${escape(path)}">${escape(page.title)}</a>`;
  });
  const entries = items[slug].map(([label, advice]) => `
      <details>
        <summary><span>${escape(label)}</span></summary>
        <div><p>${escape(advice)}</p></div>
      </details>`);
  return `<div class="help-center" data-local-help lang="${escape(language.hreflang)}" dir="${['ar', 'ur'].includes(lang) ? 'rtl' : 'ltr'}">
    <div class="hc-official">
      <div class="hc-links">
        <a href="${escape(SOURCES['cainiao-tracking'].url)}">${escape(track)}</a>
        <a href="${escape(SOURCES['cainiao-consolidation'].url)}">${escape(portal)}</a>
      </div>
    </div>
    <div class="hc-list">
      <div class="hc-search" hidden>
        <label for="lh-${slug}">${escape(search)}</label>
        <div><input id="lh-${slug}" type="search" autocomplete="off"><button type="button">${escape(clear)}</button></div>
        <p role="status" aria-live="polite"></p>
      </div>${entries.join('')}
    </div>
    <nav class="hc-links" aria-label="${escape(pages[''].title)}">${links.join('\n      ')}</nav>
  </div>
  <script src="/assets/local-help.js" defer></script>`;
}
