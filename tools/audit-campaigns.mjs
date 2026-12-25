import {readFileSync} from 'node:fs';
import {locales} from '../content/language-menu.mjs';
import {registry, campaignDay} from './campaigns.mjs';
import {campaignIndex,campaignModified} from './campaign-display.mjs';

const read=path=>readFileSync(new URL('..'+path+'index.html',import.meta.url),'utf8');
const now=new Date();
const index=campaignIndex(registry,now);
const issues=[];
for (const {record:r,state} of index.values()) {
  const today=campaignDay(now,r.timeZone);
  const days=(Date.parse(r.endsOn)-Date.parse(today))/86400000;
  console.log(`${r.id}: ${state} (${today} ${r.timeZone}; ${r.startsOn} – ${r.endsOn})`);
  if(days>=0 && days<=7) console.warn(`到期提醒：${r.id} 还有 ${days} 天到截止日，次日需重建并发布归档。`);
}
for(const {path} of locales) {
  const hub=path+'promotions/';
  const html=read(hub);
  const sections=[...html.matchAll(/<section data-campaigns="([a-z]+)">([\s\S]*?)<\/section>/g)];
  const actual=sections.flatMap(([,group,body])=>[...body.matchAll(/<a href="(\/[^"]+)">/g)].map(([,href])=>`${group}:${href}`));
  const expected=[];
  for(const {record,state,visible} of index.values()) {
    const url=path+record.path.slice(1);
    if(visible)expected.push(`${state}:${url}`);
    const detail=read(url);
    const marker=detail.match(/data-period="(\w+)"/)?.[1];
    if(marker!==(visible?state:undefined))issues.push(`${url} expected ${state}`);
    if(visible && !detail.includes(`${record.startsOn} – ${record.endsOn}`))issues.push(`${url} period`);
  }
  if(!sections.some(([,group])=>group==='active') || actual.sort().join()!==expected.sort().join() ||
    !html.includes(`"dateModified":"${campaignModified(hub)}"`))issues.push(`${hub} stale campaign list`);
}
if(issues.length)throw Error(`Rebuild required:\n${issues.join('\n')}`);
console.log(`Campaigns: ${locales.length} locales, ${index.size} records, no stale pages`);
