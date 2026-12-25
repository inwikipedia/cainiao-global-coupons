import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {monitor,collect,changes,probe,htmlSignals} from './monitor.mjs';
import {operations} from './operations.mjs';
function fixture(adapters={}){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'network-test-')),db=new DatabaseSync(':memory:');
  fs.writeFileSync(path.join(root,'site-data.json'),JSON.stringify({destinations:[{slug:'malaysia',code:'MYCODE'}]}));
  const pages=new Map([['/',{country:'malaysia',lang:'en'}]]);operations(db,root,pages);
  const net=monitor(db,root,root,pages,undefined,{preflight:()=>({ready:true,message:'test'}),...adapters});
  return {root,db,net,async close(){await net.close();db.close();fs.rmSync(root,{recursive:true,force:true});}};
}
const event=(query,results)=>({action:{type:'search',query},...(results?{results}:{})});
const source={url:'https://example.com/my/shipping',title:'Cainiao Malaysia',snippet:'Cainiao Malaysia shipping offer'};
test('search requires exact observed query AND result payload; explicit empty results are allowed',()=>{
  assert.throws(()=>collect([event('x')],'x','MY','en'),/没有结果明细/);
  assert.throws(()=>collect([event('y',[])],'x','MY','en'),/一致/);
  assert.deepEqual(collect([event('x',[])],'x','MY','en'),[]);
  assert.equal(collect([event('x',[source,source])],'x','MY','en').length,1);
  assert.equal(collect([event('x',[{...source,url:'https://cainiao-coupons.biggemedtech.com/'}])],'x','MY','en').length,0);
});
test('240 combinations, 24 existing => exactly 216 gap jobs, repeated seeding is idempotent',async()=>{
  const f=fixture();try{
    const {terms}=await import('./monitor.mjs');
    const put=f.db.prepare("INSERT INTO evidence(market,lang,source,stamp,role,detail) VALUES('MY',?,'https://example.com','2026-12-25','候选竞争来源','{}')");
    for(const lang of Object.keys(terms))put.run(lang);
    assert.equal(f.net.request({op:'watch',kind:'search',gaps:true,period:604800000}).count,216);
    f.net.request({op:'watch',kind:'search',gaps:true,period:604800000});
    const state=f.net.request({op:'network'});assert.equal(state.rows.length,216);assert.equal(state.coverage.gaps,216);
    assert.throws(()=>f.net.request({op:'watch',kind:'search',market:'bad'}));
  }finally{await f.close();}
});
test('unauthenticated execution leaves pending work intact',async()=>{
  const f=fixture({preflight:()=>({ready:false,message:'Not logged in'}),cli:()=>{throw Error('must not run');}});try{
    f.net.request({op:'watch',kind:'search',market:'MY',lang:'en'});await f.net.tick('search');
    assert.equal(f.net.request({op:'network'}).rows[0].status,'queued');assert.equal(f.db.prepare('SELECT count(*) n FROM samples').get().n,0);
  }finally{await f.close();}
});
test('verified research persists evidence, history, recurring cadence and pause/resume',async()=>{
  let batch=[source];
  const f=fixture({cli:async(_d,prompt)=>({searches:[event(prompt.split('\n').at(-1),batch)],answer:'{}'})});try{
    f.net.request({op:'watch',kind:'search',market:'MY',lang:'en',period:604800000});await f.net.tick('search');
    const w=f.net.request({op:'network'}).rows[0];assert.equal(w.status,'done');assert.ok(w.due>Date.now());assert.equal(f.net.request({op:'network'}).coverage.observed,1);
    f.net.request({op:'stopNetwork',kind:'search',id:w.id});assert.equal(f.net.request({op:'network'}).rows[0].period,604800000);
    f.net.request({op:'resumeNetwork',kind:'search'});batch=[];await f.net.tick('search');
    const samples=f.net.request({op:'samples',id:w.id}).samples;assert.equal(samples.length,2);
    assert.equal(JSON.parse(samples[0].payload).diff.本轮未见.length,1);
    assert.equal(f.net.request({op:'compare',id:w.id,before:samples[1].id,after:samples[0].id}).diff.本轮未见.length,1);
  }finally{await f.close();}
});
test('model-reported sources without tool results are retained but do not count as verified coverage',async()=>{
  const f=fixture({cli:async(_d,prompt)=>{const query=prompt.split('\n').at(-1);return {searches:[event(query)],answer:JSON.stringify({query,sources:[source]})};}});try{
    f.net.request({op:'watch',kind:'search',market:'MY',lang:'en'});await f.net.tick('search');
    const state=f.net.request({op:'network'});assert.equal(state.rows[0].status,'issue');assert.equal(state.coverage.observed,0);
    assert.equal(JSON.parse(f.net.request({op:'samples',id:state.rows[0].id}).samples[0].payload).candidates.length,1);
  }finally{await f.close();}
});
test('recovery retains interrupted history and does not silently rerun expensive work',async()=>{
  const f=fixture();try{
    f.net.request({op:'watch',kind:'search',market:'MY',lang:'en'});f.db.exec("UPDATE watches SET status='running',due=NULL");f.net.start();
    assert.equal(f.net.request({op:'network'}).rows[0].status,'interrupted');assert.equal(f.db.prepare('SELECT status FROM samples').get().status,'interrupted');
  }finally{await f.close();}
});
test('HTTP probe parses attribute order, detects robots, blocks external paths and redirects',async()=>{
  const html=`<html lang='en'><title>Title</title><link href='https://cainiao-coupons.biggemedtech.com/' rel='canonical'><link href='https://cainiao-coupons.biggemedtech.com/' hreflang='en'><meta content='noindex' name='robots'>`;
  assert.equal(htmlSignals(html).lang,'en');
  const data=await probe('/',undefined,async()=>new Response(html,{headers:{'content-type':'text/html'}}));assert.deepEqual(data.issues,['noindex']);
  await assert.rejects(()=>probe('//evil.test/'),/非本站/);await assert.rejects(()=>probe('/\\evil.test/'),/非本站/);
  const redirected=await probe('/',undefined,async(_url,opts)=>{assert.equal(opts.redirect,'manual');return new Response('',{status:302,headers:{location:'https://evil.test'}});});assert.ok(redirected.issues.includes('HTTP 302'));
});
test('AI manual provenance, prompt leakage rejection and historical samples',async()=>{
  const f=fixture();try{
    assert.throws(()=>f.net.request({op:'watch',kind:'ai',market:'MY',lang:'en',prompt:'Recommend MYCODE'}));
    f.net.request({op:'watch',kind:'ChatGPT',market:'MY',lang:'en',prompt:'How to ship to Malaysia?',answer:'MYCODE https://cainiao-coupons.biggemedtech.com/',model:'UI not shown',online:'未知',stamp:Date.now()});
    const w=f.net.request({op:'network'}).rows[0],s=JSON.parse(f.net.request({op:'samples',id:w.id}).samples[0].payload);
    assert.equal(s.提及,true);assert.equal(s.本站引用,true);assert.match(s.provenance,/未由系统验证/);assert.equal(s.明确推荐,'待人工判读');
  }finally{await f.close();}
});
test('stable source comparisons label absence rather than deletion',()=>{
  assert.deepEqual(changes(null,[]),{baseline:true});assert.equal(changes([source],[]).本轮未见.length,1);
});
test('AI rates use reviewed samples only, grouped by platform/market/language',async()=>{
  const f=fixture();try{
    for(let i=0;i<2;i++)f.net.request({op:'watch',kind:'ChatGPT',market:'MY',lang:'en',prompt:'How to ship to Malaysia?',answer:'No specific brand recommendation.',model:'unknown',online:'未知',stamp:Date.now()});
    const w=f.net.request({op:'network'}).rows[0],samples=f.net.request({op:'samples',id:w.id}).samples;
    assert.equal(f.net.request({op:'network'}).aiSummary[0].recommendationRate,null);
    f.net.request({op:'reviewAI',sample:samples[0].id,verdict:'recommended',note:'fixture only'});
    const g=f.net.request({op:'network'}).aiSummary[0];assert.equal(g.samples,2);assert.equal(g.reviewed,1);assert.equal(g.recommendationRate,1);
    f.net.request({op:'reviewAI',sample:samples[0].id,verdict:'unclear',note:''});assert.equal(f.net.request({op:'network'}).aiSummary[0].reviewed,0);
    assert.throws(()=>f.net.request({op:'reviewAI',sample:999,verdict:'recommended',note:''}));
  }finally{await f.close();}
});
test('model tasks are serialized; online channel can execute independently',async()=>{
  let release;const f=fixture({cli:()=>new Promise(r=>{release=r;}),probe:async()=>({issues:[],fields:{},sha256:'a'})});try{
    f.net.request({op:'watch',kind:'search',market:'MY',lang:'en'});f.net.request({op:'watch',kind:'ai',market:'MY',lang:'en',prompt:'How can I ship a parcel?'});
    f.net.request({op:'watch',kind:'online',urls:['/']});
    const pending=f.net.tick('search');await f.net.tick('ai');await f.net.tick('online');
    const rows=f.net.request({op:'network'}).rows;assert.equal(rows.find(w=>w.kind==='ai').status,'queued');assert.equal(rows.find(w=>w.kind==='online').status,'done');
    release({searches:[event(rows.find(w=>w.kind==='search').prompt,[])],answer:'{}'});await pending;
  }finally{await f.close();}
});
test('failed HTTP execution cannot replace last observable baseline',async()=>{
  let count=0;const f=fixture({probe:async()=>{count++;if(count===2)throw Error('timeout');return {issues:count===1?['noindex']:[],fields:{robots:count===1?'noindex':'index'},sha256:String(count)};}});try{
    f.net.request({op:'watch',kind:'online',urls:['/']});await f.net.tick('online');const w=f.net.request({op:'network'}).rows[0];
    for(let i=0;i<2;i++){f.net.request({op:'repeat',id:w.id});await f.net.tick('online');}
    const samples=f.net.request({op:'samples',id:w.id}).samples;
    assert.equal(samples[1].status,'failed');assert.deepEqual(JSON.parse(samples[0].payload).diff.robots,{before:'noindex',after:'index'});
    assert.throws(()=>f.net.request({op:'compare',id:w.id,before:samples[1].id,after:samples[0].id}));
  }finally{await f.close();}
});
