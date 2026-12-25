import { readFileSync } from 'node:fs';
import { SOURCES } from './sources.mjs';
import { marketProfiles } from './market-profiles.mjs';
import { localeFor } from './language-menu.mjs';

const labels=JSON.parse(readFileSync(new URL('./market-source-labels.json', import.meta.url),'utf8'));

// Only customs/import facts belong here. Coupon eligibility is checked separately.
export function marketSources(page,esc) {
  if (!page.landing && page.slug!=='shipping-calculator') return null;
  const {key}=localeFor(page.lang);
  const t=labels[key], slug=page.d.slug;
  const ids=marketProfiles[slug].sources;
  if (!ids?.length || new Set(ids).size!==ids.length) throw Error(`Invalid sources: ${slug}`);
  const sources=ids.map(id=>{
    const record=SOURCES[id];
    if(!record || !id.startsWith(marketProfiles[slug].sourceRegion+'-'))
      throw Error(`Mismatched source: ${slug} / ${id}`);
    return record;
  });
  const lang=key==='zh'?'zh':'en';
  const links=sources.map(s=>`<li><a href="${esc(s.url)}" lang="${lang==='zh'?'zh-CN':'en'}" dir="ltr">${esc(s.publisher)} · ${esc(s.title[lang])}</a> <small>${esc(t.checked)} <time datetime="${s.checked}" dir="ltr">${s.checked}</time></small></li>`).join('');
  return {
    html:`<section class="official-sources" aria-labelledby="import-info"><h2 id="import-info">${esc(t.heading)}</h2><p>${esc(t.intro)}</p><ul id="${slug}-sources">${links}</ul></section>`,
    urls:sources.map(s=>s.url)
  };
}
