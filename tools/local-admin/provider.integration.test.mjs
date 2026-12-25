import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {tmpdir} from 'node:os';
import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {getProvider} from './provider.mjs';
import {monitor} from './monitor.mjs';
import {operations} from './operations.mjs';

test('configured HTTP provider integrates with persistent research, AI identity, source evidence and history',async()=>{
 const root=fs.mkdtempSync(path.join(tmpdir(),'api-integration-')),db=new DatabaseSync(':memory:');
 const server=http.createServer(async(req,res)=>{res.setHeader('Content-Type','application/json');
  if(req.url.startsWith('/search?')){res.end(JSON.stringify({results:[{url:'https://competitor.example/malaysia',title:'Cainiao Malaysia',content:'Cainiao Malaysia shipping observation'}]}));return;}
  let body='';for await(const chunk of req)body+=chunk;const data=JSON.parse(body);
  assert.equal(data.model,'fixture-model');assert.equal(req.headers.authorization,'Bearer fixture-key');
  res.end(JSON.stringify({choices:[{message:{content:'Observed API answer with https://competitor.example/malaysia'}}]}));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const pages=new Map();operations(db,root,pages);const agent=getProvider(root),net=monitor(db,root,root,pages);
 try{
  await agent.request({op:'providerSave',baseUrl:base+'/v1',model:'fixture-model',apiKey:'fixture-key',searchUrl:base,maxTasks:3});
  net.request({op:'watch',kind:'search',market:'MY',lang:'en',period:0});
  await net.tick('search');assert.equal(net.request({op:'network'}).coverage.observed,0);
  await agent.request({op:'providerEnable'});await net.tick('search');
  const state=net.request({op:'network'});assert.equal(state.coverage.observed,1);
  const watch=state.rows.find(w=>w.kind==='search');const sample=JSON.parse(net.request({op:'samples',id:watch.id}).samples[0].payload);
  assert.equal(sample.model,'fixture-model');assert.match(sample.platform,/Model API/);assert.equal(sample.found.length,1);
  assert.match(db.prepare('SELECT detail FROM evidence').get().detail,/Model API/);
  net.request({op:'watch',kind:'ai',market:'MY',lang:'en',prompt:'How can I lower my shipping cost?',period:0});await net.tick('ai');
  const ai=net.request({op:'network'}).rows.find(w=>w.kind==='ai');const answer=JSON.parse(net.request({op:'samples',id:ai.id}).samples[0].payload);
  assert.match(answer.platform,/Model API/);assert.equal(answer.model,'fixture-model');assert.equal(answer.online,'未证实检索');
  net.request({op:'repeat',id:watch.id,period:0});await net.tick('search');
  assert.equal(net.request({op:'samples',id:watch.id}).samples.length,2);assert.equal(agent.publicConfig().remaining,0);
 }finally{await net.close();db.close();await new Promise(r=>server.close(r));fs.rmSync(root,{recursive:true,force:true});}
});

import {library} from './library.mjs';
import {sitemapFiles} from '../check-discovery.mjs';
test('page editor uses API and creates reviewable draft without writing page', {timeout:15000},async()=>{
 const root=fs.mkdtempSync(path.join(tmpdir(),'page-agent-'));
 fs.mkdirSync(path.join(root,'content'));fs.writeFileSync(path.join(root,'SKILL.md'),'Preserve facts.');
 for(const name of sitemapFiles)fs.writeFileSync(path.join(root,name),'<loc>https://example.org/</loc>');
 const original='<html lang="en"><title>Example</title><p>Original paragraph with enough words to edit safely.</p></html>';
 fs.writeFileSync(path.join(root,'index.html'),original);
 const server=http.createServer(async(req,res)=>{for await(const _chunk of req){}res.setHeader('Content-Type','application/json');res.end(JSON.stringify({choices:[{message:{content:JSON.stringify({summary:'Improve wording only',index:0,after:'Updated paragraph with enough words to edit safely.'})}}]}));});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const agent=getProvider(root),lib=library(root,root,root,()=>false);
 try{
  await agent.request({op:'providerSave',baseUrl:'http://127.0.0.1:'+server.address().port+'/v1',model:'page-model'});
  lib.start();const id=lib.request({op:'submit',mode:'edit',urls:['/'],due:Date.now()}).ids[0];
  await new Promise(r=>setTimeout(r,1700));assert.equal(lib.request({op:'detail',id}).status,'queued');
  await agent.request({op:'providerEnable'});
  let job;
  for(let n=0;n<50;n++){job=lib.request({op:'detail',id});if(!['queued','running'].includes(job.status))break;await new Promise(r=>setTimeout(r,100));}
  assert.equal(job.status,'draft',job.result);assert.equal(job.model,'page-model');assert.equal(fs.readFileSync(path.join(root,'index.html'),'utf8'),original);
  assert.match(lib.revision('/',job.base,id),/Updated paragraph/);
 }finally{await lib.close();await new Promise(r=>server.close(r));fs.rmSync(root,{recursive:true,force:true});}
});
