import {readFileSync} from 'node:fs';
import {campaignState, registry} from './campaigns.mjs';
import {modifiedAt} from './page-dates.mjs';
import {reviewDay} from './code-verification.mjs';

const labels = JSON.parse(readFileSync(new URL('../content/campaign-labels.json',import.meta.url),'utf8'));
const buildTime = new Date();
export function campaignIndex(records,now) {
  const byPath=new Map(), ids=new Set();
  for(const record of records) {
    const state=campaignState(record,now);
    if(state==='invalid' || !record.id || ids.has(record.id) || byPath.has(record.path) ||
      !/^\/coupons\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(record.path) || record.path.split('/')[2]!==record.country) throw Error(`Invalid campaign: ${record.id}`);
    ids.add(record.id);
    const visible=['active','archived','calendar'].includes(state) || (state==='upcoming' && record.kind==='campaign');
    // A calendar is not an offer and never goes in the active list.
    const change=state==='archived' ? new Date(Date.parse(record.endsOn+'T00:00:00Z')+86400000).toISOString().slice(0,10)
      : state==='withdrawn' ? record.withdrawnOn : state==='upcoming' ? record.verifiedOn : visible ? record.startsOn : null;
    byPath.set(record.path,{record,state,visible,change:change && change<=reviewDay(new Date(now))?change:null});
  }
  return byPath;
}
const index=campaignIndex(registry,buildTime);
export function campaignModified(url,items=index) {
  let day=modifiedAt(url);
  for(const [path,item] of items) if((url.endsWith('/promotions/') || url.endsWith(path)) && item.change>day) day=item.change;
  return day;
}
function period(r) {
  return `<bdi>${r.startsOn} – ${r.endsOn}</bdi>`;
}
export function campaignNotice(url,key,prefix,esc) {
  const item=index.get('/'+url.slice(prefix.length));
  if (!item?.visible) return '';
  const {state,record}=item;
  return `<p data-period="${state}"><a href="${prefix}promotions/">${esc(labels[key][state==='archived'?'archive':state])}</a> · ${period(record)}</p>`;
}
export function campaignList(key,prefix,coupons,esc,items=index) {
  const t=labels[key];
  const groups={active:[],upcoming:[],calendar:[],archived:[]};
  for(const {record,state,visible} of items.values()) {
    if(!visible) continue;
    const url=prefix+record.path.slice(1);
    const page=coupons.find(p=>p.url===url);
    if(!page) throw Error(`Missing localized campaign page: ${url}`);
    const source=record.kind==='campaign' ? ` · <a href="${esc(record.source)}" rel="noopener">${esc(new URL(record.source).hostname)}</a>` : '';
    groups[state].push(`<li><a href="${url}">${esc(page.title)}</a> · ${period(record)}${source}</li>`);
  }
  return Object.entries(groups).map(([state,rows])=>{
    if(!rows.length && state!=='active') return '';
    return `<section data-campaigns="${state}"><h2>${esc(t[state==='archived'?'archive':state])}</h2>${rows.length?`<ul>${rows.join('')}</ul>`:`<p>${esc(t.empty)}</p>`}</section>`;
  }).join('');
}
