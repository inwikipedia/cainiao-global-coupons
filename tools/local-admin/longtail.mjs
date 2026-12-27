import {readFileSync} from 'node:fs';
import {articleOptions,inspectMeta} from './article-options.mjs';
const rows=JSON.parse(readFileSync(new URL('./longtail.json',import.meta.url),'utf8'));
const intents=['优惠码','运费','线路','清关','禁限寄','合箱','签收','选品'];
export function longtailLibrary(catalog,entries=rows){
  const {markets}=articleOptions(), byTerm=new Map();
  for(const {term,market,intent,guide} of entries){
    const url=`/guides/${guide}/`,row=catalog.lookup(url);
    if(!row||row.lang!=='zh'||row.slug!==guide||!intents.includes(intent)||typeof term!=='string'||term!==term.trim()||
       byTerm.has(term)||inspectMeta({market,keywords:[term]}).issues.length)throw Error(`无效长尾词或未登记的指南：${term}`);
    for(const d of markets)if(d.id!==market&&term.toUpperCase().includes(d.code))throw Error(`长尾词优惠码和市场不符：${term}`);
    byTerm.set(term,{term,market,intent,guide,title:row.title,url});
  }
  function selected(terms){
    if(!Array.isArray(terms)||terms.length>5||new Set(terms).size!==terms.length||terms.some(t=>!byTerm.has(t)))throw Error('请从词库选择至多 5 个不同的长尾词。');
    const picks=terms.map(t=>byTerm.get(t));
    if(new Set(picks.map(t=>t.market).filter(Boolean)).size>1)throw Error('单篇文章请聚焦同一目的地，可搭配通用词。');
    return picks;
  }
  return {rows:[...byTerm.values()],intents,markets,selected};
}
