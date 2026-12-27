import {readFileSync} from 'node:fs';

// Only approved entries are loaded. Unregistered folders are never auto-published.
const read=path=>JSON.parse(readFileSync(new URL(`./articles/${path}`,import.meta.url),'utf8'));
export function loadArticlePairs(slugs,load=read){
  if(!Array.isArray(slugs)||new Set(slugs).size!==slugs.length) throw Error('Invalid or duplicate article registry entries');
  return slugs.map(slug=>{
    if(typeof slug!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Invalid article slug');
    const meta=load(`${slug}/article.json`);
    if(meta.slug!==slug||meta.status!=='published'||!['tutorial','cost','compare','reverse','unboxing'].includes(meta.pillar))
      throw Error(`Invalid or unapproved article: ${slug}`);
    const edition=lang=>{
      const copy=load(`${slug}/${lang}.json`);
      if(!copy||Array.isArray(copy)||typeof copy!=='object'||['slug','lang','pillar','status','publishedAt','modifiedAt'].some(key=>Object.hasOwn(copy,key)))
        throw Error(`Invalid article edition: ${slug}/${lang}`);
      return {slug,lang,pillar:meta.pillar,...copy};
    };
    return {zh:edition('zh'),en:edition('en')};
  });
}
export const articlePairs=loadArticlePairs(read('registry.json'));
