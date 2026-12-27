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
 const child=spawn(process.execPath,['tools/local-admin/server.mjs'],{cwd:root,env:{...process.env,CAINIAO_ADMIN_STATE:store,CAINIAO_ADMIN_PORT:'0'},windowsHide:true,stdio:['ignore','pipe','pipe']});
 const exit=once(child,'exit');let error='';child.stderr.on('data',b=>error+=b);
 try{
  const base=await new Promise((resolve,reject)=>{let output='';const timeout=setTimeout(()=>reject(Error('Startup timeout '+error)),45000);
   child.once('error',e=>{clearTimeout(timeout);reject(e);});child.once('exit',()=>{clearTimeout(timeout);reject(Error(error));});
   child.stdout.on('data',b=>{output+=b;const match=output.match(/Cainiao workbench: (http:\/\/127\.0\.0\.1:\d+)/);if(match){clearTimeout(timeout);resolve(match[1]);}});
  });
  const html=await(await fetch(base)).text();assert.match(html,/data-view="settings"/);assert.match(html,/id="providerForm"/);
  const state=await(await fetch(base+'/api/state')).json();assert.ok(state.token);
  const post=(data,token=state.token)=>fetch(base+'/api/library',{method:'POST',headers:{'Content-Type':'application/json','X-Workbench-Token':token},body:JSON.stringify(data)});
  assert.equal((await post({op:'provider'},'incorrect')).status,403);
  const articles=(data,token=state.token)=>fetch(base+'/api/articles',{method:'POST',headers:{'Content-Type':'application/json','X-Workbench-Token':token},body:JSON.stringify(data)});
  assert.equal((await articles({op:'list'},'bad')).status,403);
  const search=await(await articles({op:'list',query:'canada-customs-and-duties',lang:'zh'})).json();
  assert.equal(search.total,1);
  const {item}=await(await articles({op:'detail',url:search.items[0].url})).json();
  assert.equal(item.source,'content/zh-reverse.mjs');assert.equal(item.editions.length,24);
  const draft={slug:'test-local-only-ops',title:'运费试算',description:'费用核对',keyword:'运费',body:'按包裹核对费用。'};
  const save={op:'saveDraft',draft,revision:0};
  assert.equal((await articles({...save,draft:{...draft,slug:item.slug}})).status,400);
  assert.equal((await articles(save)).status,200);
  assert.equal((await articles(save)).status,400);
  assert.equal((await(await articles({op:'drafts'})).json()).drafts[0].revision,1);
  assert.equal((await(await articles({op:'list',query:draft.slug})).json()).total,0);
  assert.ok(!fs.existsSync(path.join(root,'guides',draft.slug)));
  const initial=await(await post({op:'provider'})).json();assert.equal(initial.enabled,false);assert.equal(initial.hasApiKey,false);
  const saved=await(await post({op:'providerSave',baseUrl:'http://127.0.0.1:1/v1',model:'http-fixture',apiKey:'private-http-key'})).json();
  assert.equal(saved.hasApiKey,true);assert.equal(saved.model,'http-fixture');assert.ok(!JSON.stringify(saved).includes('private-http-key'));
  const read=await(await post({op:'provider'})).json();assert.equal(read.enabled,false);assert.equal(read.remaining,0);
  assert.equal((await post({op:'providerSave',baseUrl:'http://remote.example'})).status,400);
  const list=await(await post({op:'list'})).json();assert.equal(list.model,'http-fixture');assert.ok(list.pages.length>0);
 }finally{
  child.kill();await exit;
  const resolved=path.resolve(store);assert.ok(resolved.startsWith(path.resolve(tmpdir())+path.sep)&&path.basename(resolved).startsWith('workbench-http-'));
  fs.rmSync(resolved,{recursive:true,force:true});
 }
});
