import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {fileURLToPath} from 'node:url';
import {operations} from './operations.mjs';
import {monitor} from './monitor.mjs';
import {geoCalendar} from './geo-calendar.mjs';

const site='https://cainiao-coupons.biggemedtech.com';
function fixture(t,root='unused-geo-fixture'){
  const db=new DatabaseSync(':memory:'),pages=new Map();
  operations(db,root,pages);
  const net=monitor(db,root,root,pages);
  t.after(async()=>{await net.close();db.close();});
  const {request}=geoCalendar(db);
  const report=()=>request({op:'geoReport'});
  function gap(title,source='https://example.org/a',target=site+'/en/coupons/malaysia/',date='2026-12-01'){
    db.prepare(`INSERT INTO evidence(market,lang,source,stamp,role,detail) VALUES('MY','en',?,?,'候选竞争来源',?)`)
      .run(source,date,JSON.stringify({本站缺口:title,主要网址:source,对应本站网址及影响范围:target}));
  }
  function sample(kind,question,stamp,extra={},status='done'){
    db.prepare(`INSERT OR IGNORE INTO watches(kind,market,lang,prompt) VALUES(?,'MY','en',?)`).run(kind,question);
    const payload=JSON.stringify({answer:'observed',提及:false,本站引用:false,links:[],...extra});
    return db.prepare('INSERT INTO samples(watch,stamp,status,payload) SELECT id,?,?,? FROM watches WHERE kind=? AND prompt=?')
      .run(stamp,status,payload,kind,question).lastInsertRowid;
  }
  const review=(sample,verdict,note='')=>net.request({op:'reviewAI',sample,verdict,note});
  return {db,request,report,gap,sample,review};
}

test('real 03 import produces distinct local review candidates, not AI observations',t=>{
  const {report}=fixture(t,fileURLToPath(new URL('../../',import.meta.url)));
  const {tasks,findings,stats,samples}=report();
  assert.deepEqual(samples,[]);
  assert.deepEqual(stats,{samples:0,mentions:0,citations:0,reviewed:0,recommended:0,findings:findings.length});
  assert.ok(findings.some(f=>f.title.includes('空海运')&&f.target==='/en/coupons/australia/'&&f.source.startsWith('https://cainiaohelp.com/')));
  assert.equal(findings.filter(f=>f.lang==='fr-ca'&&f.title==='拆分长期码和当期活动').length,1);
  assert.ok(!findings.some(f=>/沿用现有优惠页|另一来源码|区分多组码/.test(f.title)));
  assert.ok(tasks.every(x=>x.kind==='research'&&x.priority==='P2'&&x.title.includes('复核')));
});

test('latest valid observation per watch; reviews never leak across samples or platforms',t=>{
  const {sample,review,report,db}=fixture(t);
  const q='Compare air and sea?';
  const old=sample('ai',q,100);
  review(old,'recommended');
  const fresh=sample('ai',q,300,{platform:'Codex CLI',提及:true,links:['javascript:bad','https://example.org/air']});
  sample('ai',q,200,{},'manual');
  sample('ai',q,400,{},'failed');
  sample('ai',q,500,{answer:'  '});
  db.exec("INSERT INTO samples(watch,stamp,status,payload) VALUES(1,600,'done','{')");
  for(const kind of ['online','search'])sample(kind,q,700);
  const other=sample('Claude',q,250,{本站引用:true,links:[site+'/en/']},'manual');
  review(other,'not_recommended','缺少同重量报价');
  const unclear=sample('Gemini','Delivery?',800,{本站引用:true},'manual');
  review(unclear,'unclear');
  const result=report();
  assert.deepEqual(result.stats,{samples:3,mentions:1,citations:2,reviewed:1,recommended:0,findings:0});
  assert.deepEqual(result.samples.map(s=>s.id),[unclear,fresh,other]);
  assert.equal(result.samples[1].verdict,'');
  assert.equal(result.tasks.length,2);
  const first=result.tasks[0];
  assert.equal(first.priority,'P1');
  assert.match(first.reason,/Claude.*未推荐.*缺少同重量报价/);
  assert.equal(first.target,'/en/');
  review(other,'recommended');
  const changed=report().tasks[0];
  assert.equal(changed.id,first.id);
  assert.equal(changed.date,first.date);
  assert.match(changed.reason,/Codex CLI.*未引用/);
  assert.equal(changed.source,'https://example.org/air');
  const next=sample('ai',q,900,{本站引用:true});
  review(next,'recommended');
  assert.equal(report().stats.recommended,2);
  assert.deepEqual(report().tasks.map(x=>x.priority),['P2']);
});

test('local dates carry over across month and process boundaries; only new intents get new slots',t=>{
  t.mock.timers.enable({apis:['Date'],now:new Date(2028,1,29,23,45).getTime()});
  const {gap,report,db}=fixture(t);
  gap('补空运计重');
  const initial=report();
  assert.equal(initial.today,'2028-02-29');
  assert.equal(initial.tasks[0].date,initial.today);
  t.mock.timers.tick(3600000);
  gap('补空运计重。','https://example.org/b','/en/new/','2026-12-02');
  gap('补海运报价','https://example.org/c','//other.example/path');
  gap('忽略错误来源','javascript:alert(1)');
  const refreshed=geoCalendar(db).request({op:'geoReport'});
  assert.equal(refreshed.today,'2028-03-01');
  assert.deepEqual(refreshed.tasks.map(x=>x.date),['2028-02-29','2028-03-01']);
  assert.equal(refreshed.tasks[0].id,initial.tasks[0].id);
  assert.equal(refreshed.tasks[0].target,'/en/new/');
  assert.equal(refreshed.tasks[1].target,'');
  assert.deepEqual(report(),refreshed);
});

test('explicit schedules survive fresh observations and invalid edits are atomic',t=>{
  const {sample,review,report,request,db}=fixture(t);
  const sampleId=sample('ai','Pickup?',100);
  const {id}=report().tasks[0];
  const edit={op:'geoSchedule',id,date:'2029-03-02',status:'planned'};
  for(const status of ['planned','skipped','done']){
    const updated=request({...edit,status});
    assert.equal(updated.tasks[0].status,status);
    assert.equal(updated.tasks[0].date,edit.date);
    assert.deepEqual(geoCalendar(db).request({op:'geoReport'}),updated);
  }
  review(sampleId,'not_recommended','核对自提点');
  assert.match(report().tasks[0].reason,/核对自提点/);
  sample('ai','Pickup?',200,{本站引用:true});
  const saved=report();
  assert.equal(saved.tasks[0].status,'done');
  assert.equal(saved.stats.reviewed,0);
  for(const bad of [{op:'publish'},{id:'missing'},{id:1},{status:'publish'},{date:'2029-02-29'},{date:'2029-3-1'},{date:null}]){
    assert.throws(()=>request({...edit,...bad}));
  }
  assert.deepEqual(report(),saved);
});

test('research limits do not hide findings or delay fresh AI reviews',t=>{
  const {gap,report,sample}=fixture(t);
  for(const title of ['补空运计重','核对海运时效','比较自提价格'])gap(title);
  const initial=report();
  assert.equal(initial.stats.findings,3);
  assert.equal(initial.tasks.length,2);
  sample('ai','How much is pickup?',100);
  const next=report();
  assert.equal(next.tasks[0].kind,'ai');
  assert.equal(next.tasks[0].date,next.today);
  assert.deepEqual(next.tasks.slice(1),initial.tasks);
});
