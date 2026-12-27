import {generateArticle} from './article-generation.mjs';
import {articleOptions} from './article-options.mjs';

// Rank locally; only pass a short list of registered Chinese titles to the configured provider.
function candidates(articles,selected,context,instruction){
  const favored=new Set([...selected.map(row=>row.guide),...(context?.content?.related??[])]);
  const text=[instruction,context?.title,...selected.map(row=>row.term)].join(' ').toLowerCase();
  const fragments=new Set([...text.matchAll(/(?=([\p{Script=Han}]{2}))/gu)].map(m=>m[1]));
  const rows=[];
  for(let offset=0;;offset+=100){
    const {items,total}=articles.request({op:'list',lang:'zh',offset,limit:100});
    for(const row of items){
      if(!row.url.startsWith('/guides/')||row.slug===context?.slug)continue;
      let rank=favored.has(row.slug)?10000:0;
      for(const term of fragments)if(row.title.includes(term))rank++;
      rows.push({slug:row.slug,title:row.title,rank});
    }
    if(offset+items.length>=total)break;
  }
  return rows.sort((a,b)=>b.rank-a.rank).slice(0,18).map(({slug,title})=>({slug,title}));
}

export async function writeFromPrompt({data,articles,drafts,longtails,agent,store,preview}){
  const {template,instruction,terms=[]}=data;
  if(typeof instruction!=='string'||instruction.length>3000||(!terms.length&&!instruction.trim()))throw Error('请先选择长尾词或输入写作要求。');
  const picks=longtails.selected(terms);
  let context=null;
  if(template==='revise'){
    const [current]=drafts.request({op:'draftHistory',slug:data.slug}).versions;
    if(!current||current.revision!==data.revision||current.status!=='draft')throw Error('请先保存最新草稿，或退回编辑。');
    context=current;
  }else if(template!=='create'){
    const {item}=articles.request({op:'detail',url:data.url});
    if(item.lang!=='zh')throw Error('当前仅支持简体中文文章，其他语言可预览。');
    const {slug,title,lang}=item;
    const content=typeof item.content==='string'?item.content.replace(/<(script|style|nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,20000):item.content;
    context={slug,title,lang,content};
  }
  const options=articleOptions(),market=picks.find(row=>row.market)?.market;
  if(market)options.markets=options.markets.filter(m=>m.id===market);
  const guides=candidates(articles,picks,context,instruction);
  const {draft,model}=await generateArticle({agent,store,template,instruction,terms,context,options,guides});
  if(market&&draft.meta.market!==market)throw Error('模型返回的目的地与选词不符，未保存。');
  const previous=template==='revise'?context:null;
  if(previous)draft.slug=previous.slug;
  const result=preview(draft);
  // The store compares the exact previous revision after the asynchronous model call.
  const saved=drafts.request({op:'saveDraft',draft,revision:previous?.revision??0});
  return {...saved,model,issues:result.issues,unused:terms.filter(term=>!draft.body.includes(term))};
}
