import test from 'node:test';
import assert from 'node:assert/strict';
import {dailyQueue} from './daily-review.mjs';
const site={discountPercent:20,destinations:[{slug:'canada',code:'CAONLY'},{slug:'japan',code:'JPONLY'}],code_verification:{}};
for(const d of site.destinations)site.code_verification[d.slug]={code:d.code,source:'site_operator',status:'verified',validity:'long_term',reviewedOn:'2026-12-24',redemption:null,expiresOn:null};
const now=new Date('2026-12-30T16:00:00Z');
test('daily queue uses local days, orders sources by deadline and impact, rotates without editing evidence',()=>{
  const original=structuredClone(site);
  const rows=[[7,2],[2,8],[7,5],[8,6]].map(([left,size])=>({left,paths:{size}}));
  const a=dailyQueue(site,rows,[],now);
  assert.equal(a.today,'2026-12-31');assert.equal(a.coupons.length,2);
  assert.deepEqual(a.sources.map(r=>r.paths.size),[8,5,2]);
  const yesterday=dailyQueue(site,[],[],new Date(+now-1));
  assert.equal(yesterday.coupons.length,0);assert.notEqual(yesterday.focus,a.focus);
  assert.deepEqual(site,original);
});
test('expired codes stop daily review; calendar changes at market midnight',()=>{
  const calendar={id:'december',kind:'calendar',startsOn:'2026-12-01',endsOn:'2026-12-31',timeZone:'Asia/Kuala_Lumpur'};
  const after=new Date(+now+86400000);
  assert.equal(dailyQueue(site,[],[calendar],now).periods[0].daysLeft,0);
  assert.equal(dailyQueue(site,[],[calendar],after).periods[0].state,'archived');
  const changed=structuredClone(site);changed.code_verification.canada.expiresOn=calendar.endsOn;
  assert.throws(()=>dailyQueue(changed,[],[],after),/expired/);
});
