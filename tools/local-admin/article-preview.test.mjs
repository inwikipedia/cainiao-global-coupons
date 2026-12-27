import test from 'node:test';
import assert from 'node:assert/strict';
import {previewDraft} from './article-preview.mjs';

const draft = Object.freeze({
  slug: 'shipping', title: '集运流程', keyword: '合包', description: '说明'.repeat(20),
  body: `先了解运费。
## 入库
### 查看包裹
确认**合包**，参考{{guide:fees}}。

## 发货
查看{{guide:track-it}}和{{guide:fees}}。
## 常见问题
### 何时付款？
确认后付款。
请核对金额。
### 如何查询？
查看订单。
### 哪里领券？
前往领券页。`
});
const guides = {
  fees: {title: '费用', url: '/guides/fees/'},
  'track-it': {title: '追踪', url: '/guides/track-it/'}
};
const resolve = slug => guides[slug] ?? null;
const preview = changes => previewDraft({...draft, ...changes}, resolve);

test('produces Chinese source, not HTML, and ordered distinct link records', () => {
  const calls = [];
  const result = previewDraft({...draft, body: draft.body.replaceAll('\n', '\r\n')}, slug => {
    calls.push(slug);
    return {...resolve(slug), extra: true};
  });
  assert.deepEqual(calls, ['fees', 'track-it']);
  assert.deepEqual(result, {
    article: {
      slug: 'shipping', lang: 'zh', title: '集运流程', h1: '集运流程', desc: draft.description,
      keyword: '合包', lead: '先了解运费。',
      sections: [
        {h: '入库', p: ['**查看包裹**', '确认**合包**，参考{{guide:fees}}。']},
        {h: '发货', p: ['查看{{guide:track-it}}和{{guide:fees}}。']}
      ],
      faq: [
        {q: '何时付款？', a: '确认后付款。 请核对金额。'},
        {q: '如何查询？', a: '查看订单。'},
        {q: '哪里领券？', a: '前往领券页。'}
      ]
    },
    issues: [], links: [{slug: 'fees', ...guides.fees}, {slug: 'track-it', ...guides['track-it']}]
  });
});

test('empty fields and missing structure yield actionable issues', () => {
  const {article, issues} = previewDraft({}, resolve);
  assert.deepEqual(article.sections, []);
  assert.deepEqual(article.faq, []);
  assert.equal(article.lead, '');
  for (const term of ['文章标题', '关键词', '描述', '导语', '二级标题', '加粗', '常见问题', '指南链接']) {
    assert.ok(issues.some(issue => issue.includes(term)), term);
  }
});

test('description limits are inclusive and keyword must occur outside tokens', () => {
  for (const length of [39, 40, 100, 101]) {
    const {issues} = preview({description: '字'.repeat(length)});
    assert.equal(issues.some(issue => issue.includes('描述')), length < 40 || length > 100);
  }
  assert.match(preview({keyword: 'fees'}).issues.join(), /正文未包含关键词/);
});

test('self, missing, repeated, lead and FAQ links cannot inflate contextual count', () => {
  const body = `参考{{guide:track-it}}。
## 操作
{{guide:fees}}{{guide:fees}}{{guide:shipping}}{{guide:unknown}}
## 常见问题
### 怎么查？
{{guide:track-it}}`;
  const {issues, links} = preview({body});
  assert.deepEqual(links.map(link => link.slug), ['track-it', 'fees']);
  for (const pattern of [/自身.*shipping/, /不存在.*unknown/, /2 个不同/]) assert.match(issues.join(), pattern);
});

test('reports broken markup and omits HTML without losing later sections', () => {
  const {article, issues, links} = preview({title: '<b>标题</b>', body: `### 无章节
##缺空格
#### 太深
<script>脚本</script>
## 步骤
**未闭合
{{guide:bad_slug}} {{guide:fees} {{{guide:fees}}}
[链接](url)
## 结束
完成`});
  assert.doesNotMatch(JSON.stringify(article), /[<>]/);
  assert.deepEqual(article.sections.at(-1), {h: '结束', p: ['完成']});
  assert.deepEqual(links, []);
  for (const term of ['三级标题', '不支持此格式', 'HTML', '加粗格式', '链接格式']) {
    assert.ok(issues.some(issue => issue.includes(term)), term);
  }
});

test('FAQ does not substitute for a section and only complete pairs count', () => {
  const {issues} = preview({body: '## 常见问题\n孤立答案\n### 一\n答\n### 二\n答\n### 三'});
  for (const pattern of [/导语/, /二级标题/, /答案前/, /三.*缺少答案/, /3 组/]) assert.match(issues.join(), pattern);
});

test('a heading or FAQ cannot stand in for a keyword or emphasis in body paragraphs',()=>{
  const {issues}=preview({body:draft.body.replace('确认**合包**','确认商品').replace('## 入库','## **合包**')});
  assert.match(issues.join(),/正文未包含关键词/);
  assert.match(issues.join(),/加粗/);
  assert.match(preview({body:draft.body.replace('何时付款？','如何查询？')}).issues.join(),/重复/);
  assert.throws(()=>preview({body:'字'.repeat(30001)}));
  assert.throws(()=>preview({body:42}));
});
