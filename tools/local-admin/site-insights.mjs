import {readFileSync} from 'node:fs';
import {Worker, isMainThread, parentPort,workerData} from 'node:worker_threads';
import {contentFile} from '../check-discovery.mjs';
import {sitemap} from './operations.mjs';
import {buildLinkGraph} from './link-graph.mjs';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../../',import.meta.url));
const read=file=>readFileSync(new URL('../../'+file,import.meta.url),'utf8');
const normalize=text=>text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
export function prose(html){
  const main=html.match(/<(article|main)\b[^>]*>([\s\S]*?)<\/\1>/i)?.[2]??'';
  return normalize(main.replace(/<(script|style|nav|footer|aside|header|template)\b[^>]*>[\s\S]*?<\/\1>/gi,' ')
    .replace(/<section class="(?:related|official-sources)"[^>]*>[\s\S]*?<\/section>/gi,' ').replace(/<[^>]+>/g,' '));
}
export function analyze({paths,origin,terms,readPage}){
  const segmenter=new Intl.Segmenter('zh',{granularity:'word'});
  const ignored=new Set(['怎么','如何','集运','什么','哪些','为什么','哪里','可以','还是','需要','确认','是否','应该','才能','有没有','寄往','怎样']);
  const phrases=terms.map(({term,url})=>{
    const words=[...new Set([...segmenter.segment(term)].filter(s=>s.isWordLike).map(s=>normalize(s.segment)).filter(s=>s.length>1&&!ignored.has(s)))];
    return {term,url,text:normalize(term),matches:[],words,found:[]};
  });
  const graph=buildLinkGraph({paths,origin,read:url=>{
    const html=readPage(url);
    if(/^\/(guides\/[^/]+\/|zh-guides\/[^/]+\.html)$/.test(url)){
      const text=prose(html);
      for(const entry of phrases){
        if(text.includes(entry.text))entry.matches.push(url);
        if(entry.url===url)entry.found=entry.words.filter(w=>text.includes(w));
      }
    }
    return html;
  }});
  const summary={pages:graph.size,edges:0,reciprocalPairs:0,broken:0,orphans:0,terms:phrases.length,matched:0};
  const broken=[],orphans=[];
  for(const [url,g] of graph){
    summary.edges+=g.outgoing.length;summary.reciprocalPairs+=g.reciprocal.length/2;
    if(g.broken.length){broken.push({url,targets:g.broken});summary.broken+=g.broken.length;}
    if(!g.allIncoming){orphans.push(url);summary.orphans++;}
  }
  summary.matched=phrases.filter(p=>p.matches.length).length;
  return {graph,summary,broken,orphans,phrases};
}
if(!isMainThread&&workerData?.kind==='content-audit'){
  const paths=[...sitemap(root).keys()];
  if(paths.some(u=>!/^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?$/.test(u)))throw Error('站点地图包含非法路径');
  parentPort.postMessage(analyze({paths,origin:JSON.parse(read('site-data.json')).site_url,terms:workerData.terms,readPage:u=>read(contentFile(u))}));
}

export function scanSite(terms){
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{kind:'content-audit',terms},execArgv:[]});
    worker.once('message',resolve);worker.once('error',reject);
    worker.once('exit',code=>{if(code)reject(Error(`分析中断：${code}`));});
  });
}

export function articleInsights(catalog,audit){
  const rows=[];
  for(let offset=0;;offset+=100){
    const {items,total}=catalog.request({op:'list',offset,limit:100});
    rows.push(...items);if(rows.length>=total)break;
  }
  const dates=(a,b)=>b.updated.localeCompare(a.updated)||Number(b.lang==='zh')-Number(a.lang==='zh')||b.published.localeCompare(a.published)||a.url.localeCompare(b.url);
  const articleUrls=new Set(rows.map(r=>r.url));
  const index=rows.map(row=>{
    const links=audit.graph.get(row.url);
    if(!links)throw Error('源稿与静态站点不一致，请重新构建并重启工作台。');
    const assigned=audit.phrases.filter(t=>t.url===row.url);
    return {...row,peerIn:links.incoming.filter(u=>articleUrls.has(u)).length,incoming:links.incoming.length,outgoing:links.outgoing.length,broken:links.broken.length,reciprocal:links.reciprocal.length,
      linkedTerms:assigned.length,exactTerms:assigned.filter(t=>t.matches.includes(row.url)).length};
  }).sort(dates);
  const summary={...audit.summary,articles:index.length,noPeerIn:index.filter(i=>!i.peerIn).length,noBodyIn:index.filter(i=>!i.incoming).length,noBodyOut:index.filter(i=>!i.outgoing).length};
  const byUrl=new Map(index.map(r=>[r.url,r]));
  const modes={all:()=>true,updated:r=>r.updated!==r.published,noPeer:r=>!r.peerIn,noIn:r=>!r.incoming,noOut:r=>!r.outgoing,broken:r=>r.broken>0,terms:r=>r.linkedTerms>0};
  function list({query='',lang='',offset=0,limit=20,filter='all',sort='recent'}){
    if(typeof query!=='string'||query.length>256||typeof lang!=='string'||!Object.hasOwn(modes,filter)||!['recent','oldest','published','incoming'].includes(sort)||!Number.isSafeInteger(offset)||offset<0||!Number.isInteger(limit)||limit<1||limit>100)throw Error('文章筛选参数无效');
    const q=query.toLowerCase().trim();
    const keywordHits=new Set(audit.phrases.filter(t=>t.term.toLowerCase().includes(q)).map(t=>t.url));
    const hits=index.filter(row=>(!lang||row.lang===lang)&&modes[filter](row)&&(keywordHits.has(row.url)||`${row.title} ${row.url} ${row.source}`.toLowerCase().includes(q)));
    if(sort==='oldest')hits.reverse();
    if(sort==='published')hits.sort((a,b)=>b.published.localeCompare(a.published)||dates(a,b));
    if(sort==='incoming')hits.sort((a,b)=>a.incoming-b.incoming||dates(a,b));
    return {items:hits.slice(offset,offset+limit),total:hits.length,summary};
  }
  function detail(url){
    const item=byUrl.get(url),links=audit.graph.get(url);
    if(!links)throw Error('未找到页面');
    const describe=u=>({url:u,title:byUrl.get(u)?.title??u,article:byUrl.has(u)});
    return {item,links:{...links,incoming:links.incoming.map(describe),outgoing:links.outgoing.map(describe),reciprocal:links.reciprocal.map(describe)},
      terms:audit.phrases.filter(t=>t.url===url||t.matches.includes(url)).map(({term,url:target,matches,words,found})=>({term,target,matches,words,found}))};
  }
  return {list,detail,summary,report:{summary,broken:audit.broken,orphans:audit.orphans,phrases:audit.phrases.map(({term,url,matches,words,found})=>({term,url,matches,words,found}))}};
}
