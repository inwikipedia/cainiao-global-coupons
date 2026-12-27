import {previewDraft} from './article-preview.mjs';
import {inspectMeta} from './article-options.mjs';

export function checkArticleDraft(draft,articles){
    const {meta,code,issues}=inspectMeta(draft?.meta);
    const result=previewDraft(draft,slug=>{
      const url=`/guides/${slug}/`;
      const row=articles.lookup(url);
      return row?{title:row.title,url}:null;
    });
    const paragraphs=result.article.sections.flatMap(section=>section.p).join('\n')
      .replace(/\{\{guide:[a-z0-9-]+\}\}/g,'').replaceAll('**','').toLowerCase();
    for(const word of meta.keywords){
      if(word.toLowerCase()===result.article.keyword.toLowerCase())issues.push('长尾关键词不能与主关键词重复。');
      if(!paragraphs.includes(word.toLowerCase()))issues.push(`正文未提及长尾关键词「${word}」。`);
    }
    return {...result,meta,code,issues:[...result.issues,...issues]};
}
