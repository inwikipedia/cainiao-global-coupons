import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { SOURCES } from '../content/sources.mjs';
import { review, scan } from './audit-sources.mjs';
import { registry, campaignDay, campaignState } from './campaigns.mjs';
import { reviewDay, validateVerification } from './code-verification.mjs';

const read = name=>readFileSync(new URL('..'+name,import.meta.url),'utf8');
const days=(end,start)=>(Date.parse(end)-Date.parse(start))/86400000;
export function dailyQueue(site,entries,records,now){
  const today=reviewDay(now);
  const evidence=validateVerification(site,today);
  const sources=[...entries.values()].filter(r=>r.left<=7).sort((a,b)=>a.left-b.left||b.paths.size-a.paths.size||a.id.localeCompare(b.id));
  const coupons=Object.entries(evidence).filter(([,r])=>days(today,r.reviewedOn)>=7 || (r.expiresOn && days(r.expiresOn,today)<=7));
  const periods=records.map(r=>{
    const state=campaignState(r,now);
    if(state==='invalid') throw Error(`Invalid campaign ${r.id}`);
    return {id:r.id,state,endsOn:r.endsOn,timezone:r.timeZone,daysLeft:days(r.endsOn,campaignDay(now,r.timeZone))};
  });
  const markets=site.destinations.map(d=>d.slug);
  const focus=markets[Math.floor(Date.parse(today)/86400000)%markets.length];
  return {today,focus,sources,coupons,periods};
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const site=JSON.parse(read('/site-data.json'));
  const now=new Date();
  const entries=review(SOURCES,reviewDay(now),site.site_url);
  const count=scan(read,site.site_url,entries);
  const {today,focus,sources,coupons,periods}=dailyQueue(site,entries,registry,now);
  console.log(`${today} · ${count} pages · ${entries.size} sources · focus: ${focus}`);
  console.log('来源待查（先到期优先，同日优先影响页面多的来源）：',sources.length);
  for(const r of sources) console.log(`${r.due} ${r.id} (${r.paths.size} pages) ${r.url}`);
  console.log('优惠码待查（七天复核提醒，非有效期）：',coupons.length);
  for(const [slug,r] of coupons) console.log(slug,r.code,'reviewed',r.reviewedOn,'expires',r.expiresOn??'unknown');
  console.table(periods);
}
