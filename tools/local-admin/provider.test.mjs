import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {provider} from './provider.mjs';
const ok=content=>new Response(JSON.stringify(content),{status:200,headers:{'Content-Type':'application/json'}});
async function fixture(fn){const dir=fs.mkdtempSync(path.join(tmpdir(),'provider-test-'));try{await fn(dir);}finally{fs.rmSync(dir,{recursive:true,force:true});}}
const settings={op:'providerSave',baseUrl:'https://model.example/v1',model:'test-model',apiKey:'secret-token',searchUrl:'http://127.0.0.1:8080',searchKey:'search-secret',maxTasks:2,maxSteps:3};

test('local config masks secrets, validates endpoints, preserves and clears credentials; restart disables execution',()=>fixture(async dir=>{
 const p=provider(dir);assert.equal(p.ready().ready,false);
 const c=await p.request(settings);assert.equal(c.hasApiKey,true);assert.ok(!JSON.stringify(c).includes('secret-token'));assert.equal(c.enabled,false);
 await p.request({op:'providerEnable'});assert.equal(p.ready('search').ready,true);
 const fresh=provider(dir);assert.equal(fresh.ready().ready,false);assert.equal((await fresh.request({op:'provider'})).hasApiKey,true);
 await fresh.request({...settings,apiKey:'',searchKey:''});assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'provider.json'))).apiKey,'secret-token');
 await fresh.request({op:'providerSave',clearApiKey:true,clearSearchKey:true});assert.equal((await fresh.request({op:'provider'})).hasApiKey,false);
 for(const baseUrl of ['http://remote.example','https://user:password@model.example','https://model.example?key=secret','file:///tmp/a'])await assert.rejects(p.request({...settings,baseUrl}));
}));

test('agent executes bounded real search tools; stores provenance without credentials; session task budget enforced',()=>fixture(async dir=>{
 const calls=[];let modelCalls=0;
 const p=provider(dir,async(url,options)=>{calls.push({url:String(url),options});if(String(url).includes('/search?'))return ok({results:[{url:'https://evidence.example/my',title:'Cainiao Malaysia',content:'Observed snippet'}]});
 modelCalls++;return ok({choices:[{message:modelCalls===1?{content:null,tool_calls:[{id:'call-1',type:'function',function:{name:'web_search',arguments:'{"query":"extra source"}'}}]}:{content:'Completed from real sources'}}]});});
 await p.request(settings);await p.request({op:'providerEnable'});
 const result=await p.run(path.join(dir,'run'),'Research\nCainiao Malaysia',null,undefined,true);
 assert.equal(result.searches.length,2);assert.equal(result.searches[0].action.query,'Cainiao Malaysia');assert.equal(result.model,'test-model');assert.equal(result.platform,'Model API · model.example');
 const api=calls.filter(c=>c.url.endsWith('/chat/completions'));assert.equal(api[0].options.headers.Authorization,'Bearer secret-token');assert.equal(api[0].options.redirect,'error');
 assert.ok(JSON.parse(api[1].options.body).messages.some(m=>m.role==='tool'));
 for(const file of fs.readdirSync(path.join(dir,'run')))assert.ok(!fs.readFileSync(path.join(dir,'run',file),'utf8').includes('secret-token'));
 await p.run(path.join(dir,'run2'),'Analysis');assert.equal(p.publicConfig().remaining,0);await assert.rejects(p.run(path.join(dir,'run3'),'Analysis'),/额度/);
}));

test('no search configuration blocks research but not model-only analysis',()=>fixture(async dir=>{
 const p=provider(dir,async()=>ok({choices:[{message:{content:'Analysis'}}]}));await p.request({...settings,searchUrl:''});await p.request({op:'providerEnable'});
 assert.equal(p.ready('search').ready,false);assert.equal(p.ready('ai').ready,true);await assert.rejects(p.run(path.join(dir,'run'),'Research',null,undefined,true),/搜索/);
 const r=await p.run(path.join(dir,'answer'),'Analyze');assert.deepEqual(r.searches,[]);
}));

test('provider failure disables execution without leaking response bodies or credentials',()=>fixture(async dir=>{
 const p=provider(dir,async()=>new Response('secret-token response',{status:401}));await p.request(settings);await p.request({op:'providerEnable'});
 await assert.rejects(p.run(path.join(dir,'run'),'Analyze'),/^Error: API HTTP 401$/);assert.equal(p.publicConfig().enabled,false);assert.ok(!p.publicConfig().lastError.includes('secret-token'));
}));

test('unsupported tool, malformed search, or exhausted tool loop cannot create completed output',()=>fixture(async dir=>{
 for(const mode of ['tool','search','loop']){
  const p=provider(path.join(dir,mode),async url=>String(url).includes('/search?')?ok(mode==='search'?{}:{results:[]}):ok({choices:[{message:{content:null,tool_calls:[{id:'1',type:'function',function:{name:mode==='tool'?'shell':'web_search',arguments:'{"query":"next"}'}}]}}]}));
  await p.request({...settings,maxSteps:1});await p.request({op:'providerEnable'});
  await assert.rejects(p.run(path.join(dir,mode,'output'),'Research\nCainiao Malaysia',null,undefined,true));assert.equal(p.publicConfig().enabled,false);assert.equal(fs.existsSync(path.join(dir,mode,'output','answer.txt')),false);
 }
}));

test('abort stops in-flight model call and prevents configuration races',()=>fixture(async dir=>{
 let started;const start=new Promise(r=>started=r);
 const p=provider(dir,async(_url,{signal})=>{started();return new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error('aborted')),{once:true}));});
 await p.request(settings);await p.request({op:'providerEnable'});
 const run=p.run(path.join(dir,'run'),'Analyze');await start;
 await assert.rejects(p.request(settings),/执行结束/);await assert.rejects(p.request({op:'providerEnable'}),/当前任务/);
 await p.request({op:'providerDisable'});await assert.rejects(run,/取消/);assert.equal(p.busy,false);
}));

test('connection test validates model and search without enabling queued tasks',()=>fixture(async dir=>{
 const p=provider(dir,async url=>String(url).includes('/search?')?ok({results:[]}):ok({choices:[{message:{content:'OK'}}]}));await p.request(settings);
 assert.match((await p.request({op:'providerTest'})).message,/不启动队列/);assert.equal(p.publicConfig().remaining,0);assert.equal(p.ready().ready,false);
}));

test('template preserves unique UI targets and exposes only the three editorial workspaces; no embedded script or external assets',()=>{
 const html=fs.readFileSync(new URL('./index.template',import.meta.url),'utf8'),js=fs.readFileSync(new URL('./ui.js',import.meta.url),'utf8');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
 for(const m of (js+'\n'+fs.readFileSync(new URL('./articles.js',import.meta.url),'utf8')).matchAll(/\$\('([^']+)'\)/g))assert.ok(ids.includes(m[1]),'missing '+m[1]);
 const views=[...html.matchAll(/data-view="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(views.sort(),['articles','calendar','geo'].sort());
 assert.deepEqual([...html.matchAll(/data-route="([^"]+)"/g)].map(m=>m[1]),['articles','calendar','geo']);
 assert.equal((html.match(/<section\b/g)||[]).length,(html.match(/<\/section>/g)||[]).length);
 assert.equal((html.match(/<div\b/g)||[]).length,(html.match(/<\/div>/g)||[]).length);
 assert.ok(!/src="https?:\/\//.test(html));assert.ok(!html.includes('id="engine">Codex'));
});
