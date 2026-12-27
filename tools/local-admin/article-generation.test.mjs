import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {generateArticle, generationTemplates} from './article-generation.mjs';
import {articleOptions, inspectMeta} from './article-options.mjs';
import {previewDraft} from './article-preview.mjs';

const options = articleOptions();
const guides = [{slug: 'weigh', title: '称重'}, {slug: 'checkout', title: '结算'}];
const article = {
  title: '集运前如何核对重量',
  description: '集运包裹入库后，如何核对重量和费用？从查看入库记录到确认结算明细，逐步说明如何发现重量差异并处理。',
  keyword: '集运',
  body: `合包前先查看入库记录。
## 核对重量
集运时先核对**包裹重量**，参照{{guide:weigh}}，再按{{guide:checkout}}确认费用。
## 常见问题
### 何时查看？
入库后。
### 在哪里查看？
查看入库记录。
### 发现差异怎么办？
联系仓库核实。`,
  meta: {...inspectMeta().meta, keywords: ['包裹重量'], sources: [options.sources[0].id]}
};

function fixture(t) {
  const store = realpathSync(mkdtempSync(join(tmpdir(), 'article-generation-test-')));
  t.after(() => rmSync(store, {recursive: true, force: true}));
  const calls = [];
  const agent = {async run(dir, prompt, model, signal) {
    calls.push({dir, prompt, model, signal});
    assert.equal(dirname(dir), store);
    writeFileSync(join(dir, 'prompt.txt'), prompt);
    return {answer: JSON.stringify(article), model: 'mock-model'};
  }};
  const generate = overrides => generateArticle({agent, store, template: 'create', terms: ['包裹重量'],
    instruction: '解释入库记录', context: null, guides, options, ...overrides});
  return {generate, calls, store};
}

test('templates expose the local Markdown and its title', () => {
  const templates = generationTemplates();
  for (const id of ['create', 'optimize', 'geo']) {
    const {label, text} = templates.find(item => item.id === id);
    assert.equal(text, readFileSync(new URL(`./prompts/${id}.md`, import.meta.url), 'utf8').trim());
    assert.ok(label && text.startsWith(`# ${label}`));
  }
});

test('one provider call produces a Chinese draft without writing a draft or leaving private files', async t => {
  const {generate, calls, store} = fixture(t);
  const {model, draft} = await generate();
  assert.equal(model, 'mock-model');
  assert.match(draft.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(draft.slug.length <= 96);
  assert.deepEqual(draft, {...article, slug: draft.slug});
  assert.deepEqual(previewDraft(draft, slug => guides.find(item => item.slug === slug)).issues, []);
  assert.equal(calls.length, 1);
  const call = calls[0];
  assert.equal(call.model, null);
  assert.ok(call.signal instanceof AbortSignal);
  for (const text of ['解释入库记录', '包裹重量', '## 常见问题', '###', '{{guide:slug}}', 'HTML',
    JSON.stringify(guides), JSON.stringify(options), generationTemplates()[0].text]) assert.ok(call.prompt.includes(text));
  assert.deepEqual(readdirSync(store), []);
});

test('optimization uses original evidence and never reuses a source slug or run directory', async t => {
  const {generate, calls} = fixture(t);
  const context = {title: '旧文章', slug: 'weigh', lang: 'zh', content: {lead: '原始凭据：重 2 kg'}};
  const first = await generate({template: 'optimize', context});
  const second = await generate({template: 'optimize', context: first.draft});
  const third = await generate({template: 'geo', context: first.draft});
  assert.equal(new Set([context.slug, first.draft.slug, second.draft.slug, third.draft.slug]).size, 4);
  assert.equal(new Set(calls.map(call => call.dir)).size, 3);
  assert.ok(calls[0].prompt.includes(JSON.stringify(context)));
  assert.ok(calls[1].prompt.includes(JSON.stringify(first.draft)));
  assert.ok(calls[2].prompt.includes(generationTemplates().find(item => item.id === 'geo').text));
});

test('invalid requests never spend quota', async t => {
  const {generate, calls} = fixture(t);
  for (const input of [{template: '../create'}, {template: 'optimize'}, {context: {lang: 'en', content: 'Hello'}},
    {terms: [1]}, {instruction: {}}, {store: import.meta.dirname}]) await assert.rejects(generate(input));
  assert.equal(calls.length, 0);
});

test('rejects malformed, unsafe, wrong-language or off-schema answers and invalid options', async t => {
  const {generate, store} = fixture(t);
  const invalid = [
    {slug: 'weigh'}, {status: 'approved'}, {title: undefined}, {title: 'English'}, {keyword: 1},
    {description: '字'.repeat(501)}, {body: '字'.repeat(30001)}, {body: 'English only'},
    {body: '正文<script>'}, {body: '正文\u202e'}, {keyword: '关键词\n'}, {title: '&lt;img&gt;'},
    {body: '正文[链接](javascript:a)'}, {body: '结构缺失'}, {body: article.body + '{{guide:missing}}'}, {meta: null}, {meta: {}},
    ...[{market: 'unknown'}, {extra: 1}, {keywords: ''}, {sources: ['missing']}, {topic: 'cost'}]
      .map(fields => ({meta: {...article.meta, ...fields}}))
  ];
  for (const answer of [null, '', 'null', '[]', '{', '```json\n{}\n```', JSON.stringify(article) + ' trailing',
    ...invalid.map(fields => JSON.stringify({...article, ...fields}))]) {
    await assert.rejects(generate({agent: {async run() { return {model: 'mock', answer}; }}}), /模型/);
  }
  assert.deepEqual(readdirSync(store), []);
});

test('propagates quota failure without retries and cleans up the provider directory', async t => {
  const {generate, store} = fixture(t);
  let count = 0;
  await assert.rejects(generate({agent: {async run(dir) {
    count++;
    writeFileSync(join(dir, 'failure.json'), '{}');
    throw Error('quota exhausted');
  }}}), /quota exhausted/);
  assert.equal(count, 1);
  assert.deepEqual(readdirSync(store), []);
});
