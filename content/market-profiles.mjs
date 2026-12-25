import {readFileSync} from 'node:fs';
import {locales} from './language-menu.mjs';
import {exampleFor} from './market-examples.mjs';

// Profiles contain editorial decisions, not a second source of coupon codes or live rates.
export const marketProfiles=JSON.parse(readFileSync(new URL('./market-profiles.json',import.meta.url),'utf8'));

export function validateMarkets(site, profiles=marketProfiles) {
  const scenarios=new Set();
  if(Object.keys(profiles).length!==site.destinations.length) throw Error('Unexpected market profile count');
  for(const {slug} of site.destinations) {
    const record=profiles[slug];
    if(!record?.scenario || scenarios.has(record.scenario)) throw Error(`Missing or duplicate scenario: ${slug}`);
    scenarios.add(record.scenario);
    if(!record.zh?.question || !record.zh.advice || !record.guide || !record.nextGuide || record.nextGuide===record.guide)
      throw Error(`Incomplete market profile: ${slug}`);
    if(!Array.isArray(record.exampleNumbers) || !record.exampleNumbers.length || !record.exampleNumbers.every(Number.isFinite))
      throw Error(`Invalid worked example: ${slug}`);
    for(const {key} of locales) {
      if(key==='zh') continue;
      if(slug==='canada' && ['en','fr-ca','zh-tw'].includes(key)) continue;
      const row=exampleFor(key,slug);
      if(!Array.isArray(row) || row.length!==2 || row.some(x=>typeof x!=='string'||!x.trim()))
        throw Error(`Missing market copy: ${key}/${slug}`);
      const numbers=(row[1].replace(/(\d)[, .\u00a0\u202f](?=\d{3}\b)/g,'$1').match(/\d+/g)??[]).map(Number);
      for(const n of record.exampleNumbers) if(!numbers.includes(n)) throw Error(`${key}/${slug}: missing example value ${n}`);
    }
  }
}
