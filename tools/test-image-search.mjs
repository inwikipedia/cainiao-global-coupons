import test from 'node:test';
import assert from 'node:assert/strict';
import {readImagePages,imageReport} from './report-image-search.mjs';
const url='https://cainiao-coupons.biggemedtech.com/coupons/canada/';
const header='Top pages,Clicks,Impressions,CTR,Position\n';
test('image pages: exact URL, BOM, quoted thousands and period comparison',()=>{
  const old=readImagePages(header+`${url},2,100,2%,8`);
  const current=readImagePages(`\ufeff热门网页,点击次数,展示次数,点击率,排名\n${url},25,"1,250",2%,6.5`);
  const rows=imageReport(current,old),ca=rows.find(r=>r.code==='CAONLY');
  assert.equal(ca.ctr,'2.00%'); assert.equal(ca.deltaClicks,23);assert.equal(ca.deltaImpressions,1150);
  assert.equal(rows.filter(r=>r.impressions===null).length,9);
});
test('zero and missing are distinct; reports reject the wrong export, duplicate or malformed counts',()=>{
  const row=`${url},0,0,0%,0`;
  const zero=readImagePages(header+row).get(url);
  assert.equal(zero.impressions,0);assert.equal(zero.position,null);assert.equal(zero.ctr,null);
  for(const csv of [header.replace('pages','queries')+row,header+row+'\n'+row,header+row.replace(',0,',',bad,'),header+row.replace('biggemedtech','other')]) assert.throws(()=>readImagePages(csv));
});
