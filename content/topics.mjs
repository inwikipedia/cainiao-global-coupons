// Match editorial content by topic URL, never by file order or destination alone.
import { readFileSync } from 'node:fs';
import { locales } from './language-menu.mjs';
import { traditional } from '../tools/traditional.mjs';

const english = new URL('./special-en.json', import.meta.url);
const read = url => JSON.parse(readFileSync(url,'utf8'));
const articleTags = /<\/?(?:h2|p|ol|ul|li|strong|code|table|thead|tbody|tr|td|th|span|dl|dt|dd|blockquote)(?: scope="col"| lang="ru")?>/g;
function check(row, source) {
  for (const field of ['html','title','description']) {
    if (typeof row[field] !== 'string' || !row[field].trim() || /\{\{|\uFFFD/.test(row[field])) throw Error(`Invalid ${field}: ${row.path}`);
  }
  if (row.html.replace(articleTags,'').includes('<')) throw Error(`Unknown tag in ${row.path}`);
  if (source) {
    if (JSON.stringify(row.html.match(articleTags)) !== JSON.stringify(source.html.match(articleTags))) throw Error(`Special markup mismatch: ${row.path}`);
    const codes = item => [...item.html.matchAll(/\b[A-Z][A-Z0-9]{5}\b/g)].map(m=>m[0]).sort().join(',');
    if (codes(row)!==codes(source)) throw Error(`Special codes mismatch: ${row.path}`);
  }
}
export function appendTopics(pages) {
  const cn = pages.filter(p=>p.lang==='zh-CN' && !p.landing && p.slug!=='shipping-calculator');
  const originals = new Map(cn.map(p=>[p.url,p]));
  const reference = new Map(read(english).map(p=>[p.path,p]));
  if (originals.size!==reference.size || cn.some(p=>!reference.has(p.url))) throw Error('English topic coverage does not match the source');
  for (const l of locales.slice(1)) {
    const file=new URL(`./special/${l.key}.json`,import.meta.url);
    let rows;
    if (l.key==='en') rows=[...reference.values()];
    else if (l.key==='zh-tw') rows=cn.map(p=>({path:p.url,title:traditional(p.title),description:traditional(p.description),html:traditional(p.html)}));
    else rows=read(file);
    if (rows.length!==originals.size) throw Error(`Incomplete country topics: ${l.key}`);
    const seen=new Set();
    for (const row of rows) {
      const source=originals.get(row.path);
      if (!source || seen.has(row.path)) throw Error(`Bad topic ${l.key}:${row.path}`);
      seen.add(row.path);
      try { check(row, l.key==='zh-tw'?null:reference.get(row.path)); }
      catch(error){throw Error(`${l.key}: ${error.message}`);}
      const {d,slug}=source;
      const landing=pages.find(p=>p.url===`${l.path}coupons/${d.slug}/`);
      const {lang,labels,heading}=landing;
      pages.push({slug,d,lang,labels,heading,url:l.path+row.path.slice(1),title:row.title,description:row.description,html:row.html});
    }
  }
  return pages;
}
