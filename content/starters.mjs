import { otherLocales } from './global.mjs';
import { readFileSync } from 'node:fs';

// Other articles stay explicitly marked as unavailable until translated in full.
export const starterSlug = 'china-consolidation-shipping-guide';
export const starterEditions = otherLocales.filter(l=>l.key!=='zh-tw').map(l=>{
  const text=JSON.parse(readFileSync(new URL(`./start/${l.key}.json`,import.meta.url),'utf8'));
  if (!text.title || !text.h1 || !text.desc || !text.lead || text.takeaways.length!==3 ||
      text.sections.length!==5 || text.sections[1].ol.length!==6 || text.faq.length!==3 ||
      text.sections.some((s,i)=>!s.h || s.p.length!==[2,1,2,2,2][i]) || /\{\{|\*\*/.test(JSON.stringify(text))) {
    throw Error(`Incomplete getting-started guide: ${l.key}`);
  }
  return {...l,slug:starterSlug,text,url:`${l.path}guides/${starterSlug}/`};
});
