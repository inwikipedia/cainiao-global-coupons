import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {library} from './library.mjs';
import {sitemapFiles} from '../check-discovery.mjs';
import {edit,replay} from '../editorial.mjs';

test('schedule, cancel, review, persist, reject stale and unsafe edits',()=>{
  const root=mkdtempSync(join(tmpdir(),'cainiao-test-'));
  const file=join(root,'index.html'),html='<p>Original paragraph</p>';
  mkdirSync(join(root,'content'));
  for(const f of sitemapFiles)writeFileSync(join(root,f),'<loc>https://example.org/</loc>');
  writeFileSync(file,html);
  const lib=library(root,root,root,()=>false);
  const db=new DatabaseSync(join(root,'pages.sqlite'));
  try{
    lib.scan();
    const submit=()=>lib.request({op:'submit',mode:'edit',urls:['/'],due:Date.now()+60000}).ids[0];
    const first=submit();
    lib.request({op:'cancel',id:first});
    assert.equal(lib.request({op:'detail',id:first}).status,'cancelled');
    const id=submit(),other=submit(),patch={before:html,after:'Updated & reviewed'};
    db.prepare("UPDATE jobs SET status='draft',patch=?,base=1 WHERE status='queued'").run(JSON.stringify(patch));
    const expected='<p>Updated &amp; reviewed</p>';
    assert.equal(lib.revision('/',1,id),expected);
    assert.equal(readFileSync(file,'utf8'),html);
    lib.request({op:'apply',id});
    assert.throws(()=>lib.request({op:'apply',id:other}));
    assert.equal(lib.revision('/',1),html);
    assert.equal(readFileSync(file,'utf8'),expected);
    writeFileSync(file,html);
    replay(root);
    assert.equal(readFileSync(file,'utf8'),expected);
    assert.throws(()=>edit(html,{before:html,after:'<script>'}));
  }finally{
    db.close();lib.close();rmSync(root,{recursive:true,force:true});
  }
});

import {operations} from './operations.mjs';
test('scheduled checks persist failures, next run, recovery, stop and source snapshots',()=>{
  const root=mkdtempSync(join(tmpdir(),'ops-test-'));
  const db=new DatabaseSync(':memory:');
  try{
    const page={lang:'ms',country:'malaysia'};
    const ops=operations(db,root,new Map([['/',page]]));
    for(const file of sitemapFiles)writeFileSync(join(root,file),'<url><loc>https://example.org/</loc></url>');
    const record={op:'record',market:'MY',lang:'ms',source:'https://example.org/',stamp:'2026-12-25',note:'test observation'};
    ops.request(record);ops.request(record);
    assert.equal(ops.request({op:'evidence'}).items.length,1);
    ops.pin(1,ops.context(page));
    ops.request({...record,note:'second observation'});
    assert.equal(ops.refs(1).length,1);
    assert.throws(()=>ops.request({...record,source:'javascript:alert(1)'}));
    const {id}=ops.request({op:'schedule',urls:['/'],title:'test',owner:'test',period:86400000,due:Date.now()-100});
    ops.tick();ops.tick();
    const p=ops.request({op:'calendar'}).plans[0];
    assert.equal(p.failed,1);assert.ok(p.next>Date.now());
    writeFileSync(join(root,'index.html'),'<html lang="ms"><title>Test</title><link rel="canonical" href="https://example.org/">');
    assert.equal(ops.request({op:'test',id}).errors.length,0);
    assert.equal(ops.request({op:'report',id}).runs.length,2);
    ops.request({op:'stop',id});
    assert.equal(ops.request({op:'calendar'}).plans[0].next,null);
  }finally{db.close();rmSync(root,{recursive:true,force:true});}
});
