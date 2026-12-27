import assert from 'node:assert/strict';
import {mkdtempSync, readdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {articleDrafts} from './article-drafts.mjs';

const draft = {slug: '618-shipping', title: '集运', description: '', keyword: '', body: '先称重。\n\n包裹 2 kg，运费打 8 折。'};
const save = (fields = {}, revision = 0) => ({op: 'saveDraft', draft: {...draft, ...fields}, revision});
const list = {op: 'drafts'};

function fixture(t) {
  const store = mkdtempSync(join(tmpdir(), 'article-drafts-'));
  const published = new Set();
  const handles = new Set();
  function closeAll() {
    for (const handle of handles) handle.close();
    handles.clear();
  }
  t.after(() => {
    closeAll();
    rmSync(store, {recursive: true, force: true});
  });
  function open() {
    const handle = articleDrafts(store, slug => published.has(slug));
    handles.add(handle);
    return handle.request;
  }
  return {store, published, open, closeAll};
}

test('round trips short Chinese drafts in a separate database', t => {
  const {open, closeAll, store} = fixture(t);
  const request = open();
  assert.deepEqual(request(list), {drafts: []});
  const first = request(save()).draft;
  assert.ok(Number.isSafeInteger(first.updatedAt));
  assert.deepEqual(first, {...draft, revision: 1, updatedAt: first.updatedAt});
  const edit = {description: '运费计算', keyword: '重量', body: '修改后的正文。'};
  const second = request(save(edit, 1)).draft;
  assert.deepEqual(second, {...draft, ...edit, revision: 2, updatedAt: second.updatedAt});
  assert.ok(second.updatedAt >= first.updatedAt);
  closeAll();
  assert.deepEqual(readdirSync(store), ['article-drafts.sqlite']);
  assert.deepEqual(open()(list), {drafts: [second]});
});

test('rejects stale writes across connections and rechecks published slugs', t => {
  const {open, published} = fixture(t);
  const a = open(), b = open();
  published.add('published');
  assert.throws(() => a(save({slug: 'published'})), /已发布/);
  assert.throws(() => b(save({}, 1)), /版本冲突/);
  a(save());
  assert.throws(() => b(save()), /版本冲突/);
  const latest = a(save({title: '新标题'}, 1)).draft;
  assert.throws(() => b(save({}, 1)), /版本冲突/);
  published.add(draft.slug);
  assert.throws(() => a(save({}, 2)), /已发布/);
  assert.deepEqual(b(list), {drafts: [latest]});
  assert.equal(b(save({slug: 'another'})).draft.revision, 1);
  assert.equal(a(list).drafts.length, 2);
});

test('invalid inputs never create rows', t => {
  const request = fixture(t).open();
  for (const slug of ['', '../x', 'a/b', 'a\\b', 'A', 'a--b', '-a', 'a-', 'con', 'a'.repeat(97), null]) {
    assert.throws(() => request(save({slug})));
  }
  for (const revision of [undefined, null, '0', -1, 0.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => request({...save(), revision}));
  }
  for (const fields of [
    {title: ' '}, {title: '标题\n换行'}, {description: 1}, {keyword: null}, {body: 'English only'},
    {body: '正文\0'}, {keyword: '\u202e'}, {description: '<script>'}, {title: '&lt;img&gt;'},
    {body: '[链接](javascript:alert(1))'}, {body: '正文<img src=x>'}, {html: '<b>'},
    {title: '字'.repeat(161)}, {description: '字'.repeat(501)}, {keyword: '字'.repeat(101)}, {body: '字'.repeat(30001)}
  ]) assert.throws(() => request(save(fields)));
  assert.throws(() => request({op: 'publish'}));
  assert.deepEqual(request(list), {drafts: []});
});
