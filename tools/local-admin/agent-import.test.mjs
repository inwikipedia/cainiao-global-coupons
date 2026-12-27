import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync,realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {importDraft} from './agent-import.mjs';
import {articleDrafts} from './article-drafts.mjs';

const catalog={lookup:url=>({url,title:'指南'}),hasSlug:slug=>slug==='already-live'};
const draft={slug:'offline-sample',title:'入库指南',description:'本地检查草稿'.repeat(8),keyword:'入库',body:`先查物流。
## 选择包裹
**入库**后核对 {{guide:weigh}} 和 {{guide:pay}}。
## 常见问题
### 问一
答一
### 问二
答二
### 问三
答三`};
test('offline import writes a private HTML draft, never approves or overwrites without the matching revision',t=>{
  const store=realpathSync(mkdtempSync(join(tmpdir(),'offline-agent-test-')));
  t.after(()=>rmSync(store,{recursive:true,force:true}));
  assert.throws(()=>importDraft({draft},catalog,import.meta.dirname),/仓库外/);
  assert.throws(()=>importDraft({draft:{...draft,slug:'already-live'}},catalog,store),/冲突/);
  assert.throws(()=>importDraft({draft:{...draft,body:'不完整'}},catalog,store),/导语|标题/);
  const result=importDraft({draft},catalog,store);
  assert.equal(result.status,'draft');assert.equal(result.revision,1);
  assert.ok(result.previewFile.startsWith(store));assert.match(readFileSync(result.previewFile,'utf8'),/<strong>入库<\/strong>/);
  assert.throws(()=>importDraft({draft},catalog,store),/冲突/);
  const second=importDraft({draft:{...draft,title:'更新后的入库指南'},revision:1},catalog,store);
  assert.notEqual(second.previewFile,result.previewFile);
  const db=articleDrafts(store,()=>false);
  try{assert.equal(db.request({op:'drafts'}).drafts[0].revision,2);}finally{db.close();}
});
