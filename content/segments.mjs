import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import guides from './index.mjs';

export const english = guides.filter(g=>g.lang==='en');
const site=JSON.parse(readFileSync(new URL('../site-data.json',import.meta.url),'utf8'));
const codes=site.destinations.map(d=>d.code);
const fields=['title','h1','desc','lead','takeaways','sections','faq','howto','cta'];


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
function tokens(value) {
  const placeholders=value.match(/\{\{[^{}]*\}\}/g) ?? [];
  // Keep counts in destination order: swapping USONLY for CAONLY must fail.
  return JSON.stringify([placeholders.sort(),codes.map(code=>value.split(code).length-1)]);
}
// Number tokens may move in a translation, and decimal punctuation can change.
// Unit/brand abbreviations and internal template references are checked separately.
const numbers = value => (value.normalize('NFKC').replace(/\{\{[^{}]+\}\}/g,'').match(/[0-9]+/g)||[]).sort().join('|');
export function assemble(source, translations, hash, key) {
  const {values,shape,hash:expected}=units(source);
  const id=key+'/'+source.slug;
  if (hash!==expected || translations.length!==values.length) throw Error(`Stale or incomplete translation ${id}: ${translations.length}/${values.length}`);
  for (let i=0;i<values.length;i++) {
    const t=translations[i];
    // Brand names and short table labels can legitimately match the source.
    if(t===values[i] && (t.replace(/\{\{[^{}]+\}\}/g,'').match(/[a-z]+/gi) ?? []).length>=8) {
      throw Error(`Untranslated English passage: ${id} segment ${i+1}`);
    }
    if(typeof t==='string' && numbers(t)!==numbers(values[i])) throw Error(`Review numbers: ${id} segment ${i+1} (${numbers(t)} vs ${numbers(values[i])})`);
    if(typeof t!=='string'||!t.trim()||t.split('**').length!==values[i].split('**').length||/[\uFFFD]|<\/?[a-z]+\b[^>]*>/i.test(t)||tokens(t)!==tokens(values[i])) throw Error(`Review ${id} segment ${i+1}: ${t}`);
  }
  return JSON.parse(JSON.stringify(shape),(_,v)=>Number.isInteger(v?.index) ? translations[v.index] : v);
}
