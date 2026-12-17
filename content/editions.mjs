import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import guides from './index.mjs';
import { locales } from './language-menu.mjs';
import { starterEditions, starterSlug } from './starters.mjs';

export const english = guides.filter(g=>g.lang==='en');
export const uiLibrary=JSON.parse(readFileSync(new URL('./library-ui.json',import.meta.url),'utf8'));
const originals = new Map(english.map(g=>[g.slug,g]));
const fields=['title','h1','desc','lead','takeaways','sections','faq','howto','cta'];
const folder=new URL('./editions/',import.meta.url);

// Retain source structure, article IDs, links, codes, note types and references.
// Each file contains only the translated text units, not a copy of the template.
export function units(source) {
  const values=[];
  const positions=new Map();
  function walk(value, name) {
    if (Array.isArray(value)) return value.map(x=>walk(x,name));
    if (value && typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,walk(v,k)]));
    if (typeof value !== 'string' || name==='type' || !/[a-z]/i.test(value) || /^\{\{[^{}]+\}\}$/.test(value)) return value;
    if (!positions.has(value)) { positions.set(value,values.length); values.push(value); }
    return {index:positions.get(value)};
  }
  const shape=walk(Object.fromEntries(fields.filter(f=>source[f]).map(f=>[f,source[f]])));
  const hash=createHash('sha256').update(JSON.stringify(values)).digest('hex').slice(0,16);
  return {values,shape,hash};
}
const tokens = value => (value.match(/\{\{[^{}]*\}\}|\b(?:AUONLY|USONLY|CAONLY|JPONLY|SG5BSE|THONLY|TW8LLQ|MYONLY|RUONLY|GBWX4G)\b/g)||[]).sort().join('|');
export function assemble(source, translations, hash, key) {
  const {values,shape,hash:expected}=units(source);
  const id=key+'/'+source.slug;
  if (hash!==expected || translations.length!==values.length) throw Error(`Stale or incomplete translation ${id}: ${translations.length}/${values.length}`);
  for (let i=0;i<values.length;i++) {
    const t=translations[i];
    if(typeof t!=='string'||!t.trim()||/[\uFFFD]|<\/?[a-z]+\b[^>]*>/i.test(t)||tokens(t)!==tokens(values[i])) throw Error(`Review ${id} segment ${i+1}: ${t}`);
  }
  return JSON.parse(JSON.stringify(shape),(_,v)=>Number.isInteger(v?.index) ? translations[v.index] : v);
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
