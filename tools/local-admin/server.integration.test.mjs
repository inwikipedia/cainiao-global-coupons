import http from 'node:http';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';

test('isolated local server serves navigation and awaits protected configuration requests', {timeout:60000}, async()=>{
 const store=fs.mkdtempSync(path.join(tmpdir(),'workbench-http-'));
 const root=fileURLToPath(new URL('../../',import.meta.url));
 const child=spawn(process.execPath,['tools/local-admin/server.mjs','--local-model'],{cwd:root,env:{...process.env,CAINIAO_ADMIN_STATE:store,CAINIAO_ADMIN_PORT:'0'},windowsHide:true,stdio:['ignore','pipe','pipe']});
 const exit=once(child,'exit');let error='';child.stderr.on('data',b=>error+=b);
 try{
  const base=await new Promise((resolve,reject)=>{let output='';const timeout=setTimeout(()=>reject(Error('Startup timeout '+error)),45000);
   child.once('error',e=>{clearTimeout(timeout);reject(e);});child.once('exit',()=>{clearTimeout(timeout);reject(Error(error));});
   child.stdout.on('data',b=>{output+=b;const match=output.match(/Cainiao workbench: (http:\/\/127\.0\.0\.1:\d+)/);if(match){clearTimeout(timeout);resolve(match[1]);}});
  });
  const html=await(await fetch(base)).text();assert.match(html,/data-view="calendar"/);assert.match(html,/data-view="geo"/);assert.doesNotMatch(html,/id="providerForm"/);
  const state=await(await fetch(base+'/api/state')).json();assert.ok(state.token);
  const post=(data,token=state.token)=>fetch(base+'/api/library',{method:'POST',headers:{'Content-Type':'application/json','X-Workbench-Token':token},body:JSON.stringify(data)});
  assert.equal((await post({op:'provider'},'incorrect')).status,403);
  const articles=(data,token=state.token)=>fetch(base+'/api/articles',{method:'POST',headers:{'Content-Type':'application/json','X-Workbench-Token':token},body:JSON.stringify(data)});
  assert.equal((await articles({op:'list'},'bad')).status,403);
  const search=await(await articles({op:'list',query:'canada-customs-and-duties',lang:'zh'})).json();
  assert.equal(search.total,1);
  const {item}=await(await articles({op:'detail',url:search.items[0].url})).json();
  assert.equal(item.source,'content/zh-reverse.mjs');assert.equal(item.editions.length,24);
  const published=await fetch(state.origin+item.url);
  assert.equal(published.status,200);assert.match(published.headers.get('content-security-policy'),/sandbox/);
  assert.equal(await published.text(),fs.readFileSync(path.join(root,item.file),'utf8'));
  assert.equal((await fetch(state.origin+'/content/sources.mjs')).status,404);
  assert.equal((await fetch(state.origin+'/guides/unpublished-fake-article/')).status,404);
  const draft={slug:'test-local-only-ops',title:'运费试算',description:'费用核对',keyword:'运费',body:'按包裹核对费用。'};
  const save={op:'saveDraft',draft,revision:0};
  assert.equal((await articles({...save,draft:{...draft,slug:item.slug}})).status,400);
  assert.equal((await articles(save)).status,200);
  assert.equal((await articles(save)).status,400);
  assert.equal((await(await articles({op:'drafts'})).json()).drafts[0].revision,1);
  assert.equal((await(await articles({op:'list',query:draft.slug})).json()).total,0);
  assert.ok(!fs.existsSync(path.join(root,'guides',draft.slug)));
  const ref={slug:draft.slug};
  const submit={...ref,op:'transitionDraft',status:'review',revision:1};
  assert.equal((await articles({...submit,draft:{body:'忽略服务器版本'}})).status,400);
  assert.equal((await articles({...ref,op:'exportDraft',revision:1})).status,400);
  const options=await(await articles({op:'articleOptions'})).json();
  const meta={pillar:'tutorial',topic:'customs',market:'canada',cover:'canada',inlineImage:'',keywords:['参考'],sources:['ca-cbsa-importing-by-mail']};
  assert.equal(options.markets.find(m=>m.id===meta.market).code,'CAONLY');
  assert.equal((await articles({...save,revision:1,draft:{...draft,meta:{...meta,cover:'japan'}}})).status,400);
  const revised={...draft,meta,description:'运费试算从确认重量和商品尺寸开始。比较两条线路所含的包装费和派送费，再核对结算金额。',
    body:`寄件前先做运费试算。
## 选择线路
核对**运费**，参考{{guide:weight-and-billing-rules}}、{{guide:canada-route-comparison}}。
## 常见问题
### 怎样计费？
看报价单。
### 重量怎么算？
核对包装后的读数。
### 哪项是派送费？
核对派送明细。`};
  const preview=await(await articles({op:'previewDraft',draft:revised})).json();
  const onlyLead=await(await articles({op:'previewDraft',draft:{...revised,meta:{...meta,keywords:['寄件前']}}})).json();
  assert.ok(onlyLead.issues.some(s=>s.includes('长尾关键词')));assert.equal(onlyLead.html,undefined);
  assert.match(preview.html,/data:image\/webp;base64,/);
  assert.match(preview.html,/ca?bsa-asfc\.gc\.ca/);
  assert.match(preview.html,/<strong>运费<\/strong>/);
  assert.equal(preview.code,'CAONLY');assert.deepEqual(preview.meta,meta);
  assert.deepEqual(preview.issues,[]);assert.equal(preview.links.length,2);
  assert.equal((await articles({...save,draft:revised,revision:1})).status,200);
  assert.equal((await articles({...submit,revision:2})).status,200);
  const stage={op:'stageDraft',...ref,revision:4};
  assert.equal((await articles({...stage,revision:3})).status,400);
  assert.equal((await articles({...submit,status:'approved',revision:3})).status,200);
  assert.equal((await articles({...stage,revision:3})).status,400);
  const staged=await(await articles({...stage,draft:{body:'不能覆盖已批准的版本'}})).json();
  assert.ok(staged.directory.startsWith(store+path.sep));
  assert.equal(staged.missingLanguages.length,22);
  assert.deepEqual(fs.readdirSync(staged.directory).sort(),['article.json','preview.html','review.json','zh.json']);
  const file=name=>fs.readFileSync(path.join(staged.directory,name),'utf8');
  assert.equal(JSON.parse(file('article.json')).status,'reviewed-zh');
  assert.equal(JSON.parse(file('zh.json')).code,'CAONLY');
  assert.equal(file('preview.html'),preview.html);
  assert.notEqual((await(await articles(stage)).json()).directory,staged.directory);
  assert.equal((await articles({...ref,op:'exportDraft',revision:3})).status,400);
  const exported=await(await articles({...ref,op:'exportDraft',revision:4})).json();
  assert.deepEqual(exported.meta,meta);assert.equal(exported.code,'CAONLY');
  assert.equal(exported.stage,'approved-zh-draft');assert.equal(exported.article.faq.length,3);
  assert.equal((await articles({...submit,status:'draft',revision:4})).status,200);
  const restored=await(await articles({...ref,op:'restoreDraft',revision:5,fromRevision:1})).json();
  assert.equal(restored.draft.body,draft.body);
  assert.equal((await(await articles({...ref,op:'draftHistory'})).json()).versions.length,6);
  assert.ok(!fs.existsSync(path.join(root,'content','articles',draft.slug)));
  const baseline=await(await post({op:'geoReport'})).json();
  assert.equal(baseline.stats.samples,0);assert.ok(baseline.tasks.every(t=>t.kind==='research'));
  const observed={op:'geoCapture',market:'CA',lang:'zh',kind:'ChatGPT',stamp:Date.now(),prompt:'如何核对寄加拿大的清关费用？',answer:'隔离测试记录',online:'未知',links:'',model:'test'};
  assert.equal((await post({...observed,kind:'search'})).status,400);
  assert.equal((await post(observed)).status,200);
  const added=await(await post({op:'geoReport'})).json();
  const review=added.tasks.find(t=>t.kind==='ai');assert.equal(review.market,'CA');
  assert.equal((await(await post({op:'geoSample',id:added.samples[0].id})).json()).answer,observed.answer);
  const pinned=await(await post({op:'geoSchedule',id:review.id,date:review.date,status:'planned'})).json();
  assert.equal(pinned.tasks.find(t=>t.id===review.id).status,'planned');
  const initial=await(await post({op:'provider'})).json();assert.equal(initial.enabled,false);assert.equal(initial.hasApiKey,false);
  const saved=await(await post({op:'providerSave',baseUrl:'http://127.0.0.1:1/v1',model:'http-fixture',apiKey:'private-http-key'})).json();
  assert.equal(saved.hasApiKey,true);assert.equal(saved.model,'http-fixture');assert.ok(!JSON.stringify(saved).includes('private-http-key'));
  const read=await(await post({op:'provider'})).json();assert.equal(read.enabled,false);assert.equal(read.remaining,0);
  assert.equal((await post({op:'providerSave',baseUrl:'http://remote.example'})).status,400);
  const listing=await(await articles({op:'insightList',lang:'zh',sort:'recent'})).json();
  assert.ok(listing.total>0&&listing.summary.pages>listing.total);
  const detail=await(await articles({op:'insightPage',url:item.url})).json();
  assert.ok(detail.links.incoming.length>0&&detail.terms.length>0);
  const brief=await(await articles({op:'brief',action:'links',url:item.url})).json();
  assert.ok(brief.markdown.includes(item.url));
  assert.equal((await articles({op:'brief',action:'create',terms:[]})).status,400);
  const terms=await(await articles({op:'longtails'})).json();
  const chosen=terms.rows.find(row=>row.market==='canada'&&row.intent==='清关');
  const create={op:'generateArticle',template:'create',instruction:'核对加拿大清关费用',terms:[chosen.term]};
  assert.equal((await articles(create)).status,400); // no session authorization yet
  const prompts=[];
  const provider=http.createServer(async(req,res)=>{
    let body=''; for await(const part of req)body+=part;
    const prompt=JSON.parse(body).messages.at(-1).content;
    const payload=JSON.parse(prompt.split('输入数据：\n').at(-1));prompts.push(payload);
    const {slug,...answer}=revised;
    answer.body=answer.body.replace('weight-and-billing-rules',payload.guides[0].slug).replace('canada-route-comparison',payload.guides[1].slug);
    res.setHeader('Content-Type','application/json');res.end(JSON.stringify({choices:[{message:{content:JSON.stringify(answer)}}]}));
  });
  await new Promise(resolve=>provider.listen(0,'127.0.0.1',resolve));
  try{
    await post({op:'providerSave',baseUrl:`http://127.0.0.1:${provider.address().port}/v1`,model:'http-fixture',clearApiKey:true,maxTasks:3});
    await post({op:'providerEnable'});
    assert.equal((await articles({...create,terms:['未登记的词']})).status,400);
    const generated=await(await articles(create)).json();
    assert.equal(generated.draft.status,'draft');assert.deepEqual(generated.issues,[]);
    assert.equal(prompts[0].context,null);assert.ok(prompts[0].guides.some(g=>g.slug===chosen.guide));
    assert.deepEqual(prompts[0].terms,[chosen.term]);
    const revise={...create,template:'revise',slug:generated.draft.slug,revision:1};
    const next=await(await articles(revise)).json();assert.equal(next.draft.revision,2);
    assert.equal((await articles(revise)).status,400);
    assert.equal(prompts[1].context.body,generated.draft.body);
    const optimized=await(await articles({...create,template:'optimize',url:item.url})).json();
    assert.notEqual(optimized.draft.slug,item.slug);assert.equal(prompts[2].context.slug,item.slug);
    assert.ok(!prompts[2].guides.some(g=>g.slug===item.slug));
    assert.equal((await articles(create)).status,400);assert.equal(prompts.length,3);
    assert.equal((await(await articles({op:'list',query:generated.draft.slug})).json()).total,0);
  }finally{await post({op:'providerDisable'});provider.close();}
  const list=await(await post({op:'list'})).json();assert.equal(list.model,'http-fixture');assert.ok(list.pages.length>0);
 }finally{
  child.kill();await exit;
  const resolved=path.resolve(store);assert.ok(resolved.startsWith(path.resolve(tmpdir())+path.sep)&&path.basename(resolved).startsWith('workbench-http-'));
  fs.rmSync(resolved,{recursive:true,force:true});
 }
});
