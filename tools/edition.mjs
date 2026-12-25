// Read/write UTF-8 translations without changing markup or retyping field names.
import { english, units, assemble } from '../content/segments.mjs';
import { locales } from '../content/language-menu.mjs';
import { readFileSync, mkdirSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { starterSlug } from '../content/starters.mjs';
const [op,id,key,file]=process.argv.slice(2);
const g=english[id] ?? english.find(x=>x.slug===id);
if (op==='sync') {
  const sourceBySlug=new Map(english.map(article=>[article.slug,article]));
  const updates=[];
  for(const {key} of locales.slice(2)) {
    if(key==='zh-tw') continue;
    const dir=new URL(`../content/editions/${key}/`,import.meta.url);
    if(!existsSync(dir)) continue;
    for(const name of readdirSync(dir).filter(name=>name.endsWith('.json'))) {
      const slug=name.slice(0,-5);
      const source=sourceBySlug.get(slug);
      if(!source||slug===starterSlug) throw Error(`Unexpected article ${key}/${name}`);
      const file=new URL(name,dir);
      const data=JSON.parse(readFileSync(file,'utf8'));
      const {hash}=units(source);
      assemble(source,data.lines,hash,key);
      if(data.hash!==hash) updates.push({file,data:{...data,hash}});
    }
  }
  for(const {file,data} of updates) writeFileSync(file,JSON.stringify(data,null,2)+'\n');
  console.log(`Synchronized ${updates.length} edition source hashes`);
} else if (op==='list') {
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
} else throw Error('Usage: node tools/edition.mjs list | read ID | write ID KEY [file] | sync');
