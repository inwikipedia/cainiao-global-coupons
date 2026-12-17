import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { english, assemble } from './segments.mjs';
export { english, assemble, units } from './segments.mjs';
import { locales } from './language-menu.mjs';
import { starterEditions, starterSlug } from './starters.mjs';

export const uiLibrary=JSON.parse(readFileSync(new URL('./library-ui.json',import.meta.url),'utf8'));
const originals = new Map(english.map(g=>[g.slug,g]));
const folder=new URL('./editions/',import.meta.url);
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
