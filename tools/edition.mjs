// Read/write UTF-8 translations without changing markup or retyping field names.
import { english, units, assemble } from '../content/editions.mjs';
import { locales } from '../content/language-menu.mjs';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { starterSlug } from '../content/starters.mjs';
const [op,id,key,file]=process.argv.slice(2);
const g=english[id] ?? english.find(x=>x.slug===id);
if (op==='list') {
  english.forEach((article,i)=>console.log(`${i}\t${article.slug}\t${units(article).values.length}`));
} else if (g && op==='read') {
  console.log(units(g).values.join('\n'));
} else if(g && op==='write' && g.slug!==starterSlug && locales.slice(2).some(l=>l.key===key&&key!=='zh-tw')) {
  const {hash}=units(g);
  const lines=readFileSync(file||0,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).map(s=>s.trim());
  assemble(g,lines,hash,key);
  const dir=new URL(`../content/editions/${key}/`,import.meta.url);
  mkdirSync(dir,{recursive:true});
  writeFileSync(new URL(g.slug+'.json',dir),JSON.stringify({hash,lines},null,2)+'\n');
  console.log(key,g.slug,lines.length);
} else throw Error('Usage: node tools/edition.mjs list | read ID | write ID KEY [file]');
