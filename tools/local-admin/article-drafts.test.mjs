import assert from 'node:assert/strict';
import {mkdtempSync, readdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import test from 'node:test';
import {articleDrafts} from './article-drafts.mjs';

const draft = {slug: '618-shipping', title: '集运', description: '', keyword: '', body: '先称重。\n\n包裹 2 kg，运费打 8 折。'};
const save = (fields = {}, revision = 0) => ({op: 'saveDraft', draft: {...draft, ...fields}, revision});
const list = {op: 'drafts'};
const history = {op: 'draftHistory', slug: draft.slug};
const transition = (revision, status) => ({op: 'transitionDraft', slug: draft.slug, revision, status});
const restore = (revision, fromRevision) => ({op: 'restoreDraft', slug: draft.slug, revision, fromRevision});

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
  assert.deepEqual(first, {...draft, status: 'draft', revision: 1, updatedAt: first.updatedAt});
  const edit = {description: '运费计算', keyword: '重量', body: '修改后的正文。'};
  const second = request(save(edit, 1)).draft;
  assert.deepEqual(second, {...draft, ...edit, status: 'draft', revision: 2, updatedAt: second.updatedAt});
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

test('review and approval lock text and record every transition without publishing', t => {
  const {open, closeAll} = fixture(t);
  const request = open();
  assert.deepEqual(request(history), {versions: []});
  const versions = [request(save()).draft];
  for (const status of ['review', 'draft', 'review', 'approved', 'draft']) {
    const current = versions[0];
    const allowed = current.status === 'review' ? ['draft', 'approved'] :
      current.status === 'draft' ? ['review'] : ['draft'];
    for (const target of ['draft', 'review', 'approved', 'published', null]) {
      if (!allowed.includes(target)) assert.throws(() => request(transition(current.revision, target)), /状态/);
    }
    if (current.status !== 'draft') {
      assert.throws(() => request(save({}, current.revision)), /状态/);
      assert.throws(() => request(restore(current.revision, 1)), /状态/);
    }
    const next = request(transition(current.revision, status)).draft;
    assert.ok(next.updatedAt >= current.updatedAt);
    assert.deepEqual(next, {...draft, status, revision: current.revision + 1, updatedAt: next.updatedAt});
    assert.deepEqual(request(list), {drafts: [next]});
    versions.unshift(next);
  }
  closeAll();
  assert.deepEqual(open()(history), {versions});
});

test('restore copies only historical text and guards stale and conflicting writes', t => {
  const {open, published} = fixture(t);
  const a = open(), b = open();
  const first = a(save()).draft;
  const review = b(transition(1, 'review')).draft;
  const returned = a(transition(2, 'draft')).draft;
  const edit = {title: '新标题', description: '费用', keyword: '称重', body: '新正文。'};
  const edited = b(save(edit, 3)).draft;
  a(save({slug: 'another'}));
  assert.throws(() => a(restore(3, 1)), /版本冲突/);
  assert.throws(() => a(transition(3, 'review')), /版本冲突/);
  for (const from of [0, -1, 1.5, '1', undefined, 4, 5]) {
    assert.throws(() => a(restore(4, from)), /历史版本/);
  }
  published.add(draft.slug);
  assert.throws(() => a(transition(4, 'review')), /已发布/);
  assert.throws(() => a(restore(4, 2)), /已发布/);
  published.clear();
  const restored = a(restore(4, 2)).draft;
  assert.deepEqual(restored, {...draft, status: 'draft', revision: 5, updatedAt: restored.updatedAt});
  assert.throws(() => b(save(edit, 4)), /版本冲突/);
  assert.deepEqual(b(history), {versions: [restored, edited, returned, review, first]});
});

test('migrates legacy rows at their actual revision and preserves history on reopen', t => {
  const {store, open, closeAll} = fixture(t);
  const db = new DatabaseSync(join(store, 'article-drafts.sqlite'));
  try {
    db.exec(`CREATE TABLE drafts (
      slug TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL,
      keyword TEXT NOT NULL, body TEXT NOT NULL, revision INTEGER NOT NULL, updatedAt INTEGER NOT NULL
    ) STRICT`);
    db.prepare('INSERT INTO drafts VALUES (?,?,?,?,?,7,123)').run(
      draft.slug, draft.title, draft.description, draft.keyword, draft.body);
  } finally {
    db.close();
  }
  const original = {...draft, revision: 7, updatedAt: 123, status: 'draft'};
  const request = open();
  assert.deepEqual(request(list), {drafts: [original]});
  assert.deepEqual(request(history), {versions: [original]});
  assert.throws(() => request(restore(7, 6)), /不存在/);
  const edited = request(save({body: '修改。'}, 7)).draft;
  closeAll();
  const reopened = open();
  const restored = reopened(restore(8, 7)).draft;
  assert.deepEqual(restored, {...original, revision: 9, updatedAt: restored.updatedAt});
  assert.deepEqual(reopened(history), {versions: [restored, edited, original]});
});
