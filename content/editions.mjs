import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { english, assemble } from './segments.mjs';
export { english, assemble, units } from './segments.mjs';
import { locales } from './language-menu.mjs';
import { starterEditions, starterSlug } from './starters.mjs';

export const uiLibrary=JSON.parse(readFileSync(new URL('./library-ui.json',import.meta.url),'utf8'));
const originals = new Map(english.map(g=>[g.slug,g]));
const folder=new URL('./editions/',import.meta.url);
// Festival tables have distinct local and English name columns. Translation
// units deduplicate identical labels and skip Chinese-only cells, so restore
// each column's role from the original row without changing edition hashes.
function localizeCalendar(source, text) {
  const normalize = s => s.normalize('NFKC').replaceAll('’', "'").trim();
  source.sections.forEach(({table}, index) => {
    if (table?.head[2] !== 'English name') return;
    const target = text.sections[index].table;
    target.englishColumn = 2;
    table.rows.forEach(([, name, englishName], i) => {
      const row = target.rows[i];
      const label = /\p{Script=Han}/u.test(name) ? row[2] : row[1];
      // Existing editions use both “local (English)” and “English (local)”.
      const pair = label.match(/^(.+?)\s*[(（]([^()（）]+)[)）]$/u);
      row[1] = pair && normalize(pair[2]) === normalize(englishName) ? pair[1].trim()
        : pair && normalize(pair[1]) === normalize(englishName) ? pair[2].trim() : label;
      row[2] = englishName;
    });
  });
}

export function readEditions() {
  const result=[...starterEditions];
  if (!existsSync(folder)) return result;
  for(const lang of readdirSync(folder,{withFileTypes:true})) {
    if(!lang.isDirectory()) continue;
    const l=locales.slice(2).find(x=>x.key===lang.name && x.key!=='zh-tw');
    if (!l) throw Error(`Invalid edition directory ${lang.name}`);
    for(const file of readdirSync(new URL(l.key+'/',folder)).sort()) {
      if(!file.endsWith('.json')) continue;
      const slug=file.slice(0,-5);
      const original=originals.get(slug);
      if(!original||slug===starterSlug) throw Error(`Unexpected article ${file}`);
      const {hash,lines}=JSON.parse(readFileSync(new URL(`${l.key}/${file}`,folder),'utf8'));
      const text=assemble(original,lines,hash,l.key);
      localizeCalendar(original,text);
      result.push({...l,slug,text,url:l.path+'guides/'+slug+'/'});
    }
  }
  return result;
}
export const editions=readEditions();
export const translated = new Map(editions.map(g=>[`${g.key}:${g.slug}`,g]));
export const hasArticle = (key,slug) => ['zh','en','zh-tw'].includes(key)||translated.has(`${key}:${slug}`);
export const articlePeers = slug => locales.filter(l=>hasArticle(l.key,slug)).map(l=>({lang:l.hreflang,url:`${l.path}guides/${slug}/`}));
export function populate(g,site,key) {
  const d=site.destinations, names=d.map(item=>item[key]).join(', '), codes=d.map(item=>`${item[key]} ${item.code}`).join(', ');
  return JSON.parse(JSON.stringify(g),(_,v)=>typeof v!=='string'?v:v.replaceAll('{{dest_count}}',String(d.length)).replaceAll('{{names:en}}',names).replaceAll('{{codes:en}}',codes).replaceAll('{{code_for:en}}',codes).replaceAll('{{code_prefixes}}',d.map(item=>item.code.slice(0,2)).join(', ')));
}
