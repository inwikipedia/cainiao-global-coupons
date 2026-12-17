// One registry for public paths; keep extended regional tags on existing country pages.
import { readFileSync } from 'node:fs';
import { locales, localeFor } from './language-menu.mjs';
const read = name => JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'));
export const otherLocales = locales.filter(l=>!['en','zh'].includes(l.key));
const labels = read('./global-ui.json');
const prices = read('./quick-savings.json');
const translations = new Map(otherLocales.map(l=>[l.key, {
  ...read(`./locales/${l.key}.json`), ui:labels[l.key], prices:prices[l.key]
}]));
export const copyFor = tag => translations.get(localeFor(tag)?.key);
export const direction = tag => /^(ar|ur|fa)\b|\bArab\b/.test(tag) ? ' dir="rtl"' : '';
export const versions = path => locales.map(({path:root,hreflang:lang})=>({lang,url:root+path}));
export function localizedSite(site) {
  for (const l of otherLocales) {
    const copy = copyFor(l.hreflang);
    if (!copy.ui) throw Error('Missing UI: '+l.key);
    for (const d of site.destinations) {
      if (!copy.countries[d.slug]) throw Error(`Missing ${l.key} destination ${d.slug}`);
      d[l.key] ??= copy.countries[d.slug];
    }
  }
  return site;
}

export function localAbout(site,issues) {
  return otherLocales.map(({hreflang:lang,path})=>{
    const {ui,footer} = copyFor(lang);
    return {lang,url:path+'about/',title:`${ui.about} · ${site.site_name}`,description:`${ui.method} ${ui.privacy}`,
      html:`<h2>${ui.codes}</h2><p>${site.code_verification.confirmedOn} · ${ui.method}</p><p>${footer}</p>
      <h2>${ui.tools}</h2><p>${ui.privacy}</p><p><a href="${path}tools/">${ui.tools}</a> · <a href="${site.official_info_url}">${ui.official}</a></p>
      <h2>${ui.report}</h2><p>${ui.corrections}</p><a href="${issues}">${ui.report} ↗</a>`};
  });
}
