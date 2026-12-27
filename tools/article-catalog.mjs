// Source-level inventory: do not infer authorship or language from rendered page slugs.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import guides,{guideFiles} from '../content/index.mjs';
import {translated,populate} from '../content/editions.mjs';
import {starterSlug} from '../content/starters.mjs';
import {caseFor} from '../content/checkout-cases.mjs';
import {scheduledArticles,loadArticleSchedule} from './article-schedule.mjs';
import {standaloneGuidePaths,contentFile} from './check-discovery.mjs';
import {pageDates} from './page-dates.mjs';
import {traditional} from './traditional.mjs';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const json=file=>JSON.parse(read(file));
const site=json('site-data.json');
const keywords=json('content/guide-keywords-zh.json');
const originals=new Map(guides.map(g=>[`${g.lang}:${g.slug}`,g]));
const toTraditional=value=>JSON.parse(JSON.stringify(value),(_,v)=>typeof v==='string'?traditional(v):v);

function describe({lang,slug}) {
  const primary=lang==='zh-tw'?'zh':lang;
  const id=`${primary}:${slug}`;
  const base=originals.get(id);
  const dependencies=[];
  if(!base) {
    const {text}=translated.get(id);
    const starter=slug===starterSlug;
    const source=starter?`content/start/${lang}.json`:`content/editions/${lang}/${slug}.json`;
    if(!starter){
      const original=guideFiles.get('en:'+slug);
      dependencies.push(original,'content/segments.mjs');
      if(original.startsWith('content/articles/')) dependencies.push(`content/articles/${slug}/article.json`);
    }
    return {kind:starter?'独立译稿':'分段译稿',source,dependencies,title:populate({title:text.title},site,lang).title,
      content:()=>populate(text,site,lang)};
  }
  let source=guideFiles.get(id);
  const directory=source.startsWith('content/articles/');
  if(directory) dependencies.push(`content/articles/${slug}/article.json`);
  if(base.shippingTool){
    dependencies.push(source,'content/shipping-guide.mjs');
    source='content/shipping-cases-zh.json';
  }
  const study=caseFor(base);
  if(study) dependencies.push('content/checkout-cases.mjs');
  if(study?.market==='canada') dependencies.push('content/canada-guide-cases.json');
  if(base.sources.length) dependencies.push('content/sources.mjs');
  if(primary==='zh'&&!base.keyword) dependencies.push('content/guide-keywords-zh.json');
  const tw=lang==='zh-tw';
  if(tw) dependencies.push('tools/traditional.mjs');
  return {kind:tw?'简转繁':base.shippingTool?'商品案例':directory?'独立目录':'结构化原稿',source,dependencies,
    title:tw?traditional(base.title):base.title,content:()=>{
      const data={...base,lang,keyword:base.keyword??keywords[slug],...(study?{study}:{})};
      return tw?toTraditional(data):data;
    }};
}

export function articleCatalog(){
  const schedule=loadArticleSchedule(), records=new Map(), peers=new Map();
  function add(article,info){
    const {url,slug,lang,file}=article;
    if(records.has(url)||!info.source||info.dependencies.some(d=>!d)||!info.title) throw Error(`Invalid article inventory: ${url}`);
    const {published,updated}=pageDates(url,schedule[file]);
    const row={url,slug,lang,title:info.title,source:info.source,kind:info.kind,published,updated};
    records.set(url,{row,file,info,search:`${url} ${info.title} ${info.source}`.toLowerCase()});
    if(!peers.has(slug)) peers.set(slug,[]);
    peers.get(slug).push({lang,url});
  }
  for(const article of scheduledArticles) add(article,describe(article));
  for(const url of standaloneGuidePaths.filter(u=>u.endsWith('.html'))){
    const file=contentFile(url), slug=url.split('/').at(-1).slice(0,-5);
    const title=read(file).match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]*>/g,'').trim();
    add({url,slug,lang:'zh',file},{title,source:file,kind:'独立 HTML',dependencies:['tools/check-discovery.mjs'],content:()=>read(file)});
  }
  function request({op,url,query='',lang='',offset=0,limit=20}){
    if(op==='detail'){
      const record=records.get(url);
      if(!record)throw Error('未找到已登记的文章。');
      const {row,info,file}=record;
      return {item:{...row,file,dependencies:info.dependencies,editions:peers.get(row.slug),content:info.content()}};
    }
    if(op!=='list'||typeof query!=='string'||query.length>256||typeof lang!=='string'||lang.length>20||
       !Number.isSafeInteger(offset)||offset<0||!Number.isInteger(limit)||limit<1||limit>100) throw Error('文章查询参数无效。');
    const q=query.trim().toLowerCase(), language=lang.trim().toLowerCase();
    const items=[];let total=0;
    for(const {row,search} of records.values()){
      if((language&&row.lang!==language)||!search.includes(q)) continue;
      if(total++>=offset&&items.length<limit)items.push(row);
    }
    return {total,items};
  }
  return {request,lookup:url=>records.get(url)?.row,hasSlug:slug=>peers.has(slug)};
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const [query='',lang='']=process.argv.slice(2);
  const catalog=articleCatalog();
  const result=catalog.request(query.startsWith('/')?{op:'detail',url:query}:{op:'list',query,lang});
  console.log(JSON.stringify(result,null,2));
}
