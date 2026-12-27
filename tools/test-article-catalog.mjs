import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {articleCatalog} from './article-catalog.mjs';

const {request,hasSlug}=articleCatalog();
const detail=url=>request({op:'detail',url}).item;
const root=new URL('../',import.meta.url);
test('article catalog resolves every published article without including the guide hubs',()=>{
  const sitemap=readFileSync(new URL('sitemap-guides.xml',root),'utf8');
  const expected=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
    .filter(u=>!u.endsWith('/guides/')&&!u.endsWith('/zh-guides/'));
  const urls=[];
  for(let offset=0;offset<expected.length;offset+=100){
    const {total,items}=request({op:'list',offset,limit:100});
    assert.equal(total,expected.length);
    for(const r of items){
      urls.push(r.url);
      assert.ok(hasSlug(r.slug)&&r.published<=r.updated,r.url);
      assert.ok(existsSync(new URL(r.source,root)),r.source);
    }
  }
  assert.deepEqual(urls.sort(),expected.sort());
});
test('details distinguish cases, source pairs, independent and segmented translations, HTML and conversions',()=>{
  const slug='canada-customs-and-duties',url=`/guides/${slug}/`;
  const zh=detail(url);
  assert.equal(zh.source,'content/zh-reverse.mjs');
  assert.ok(zh.content.study.example&&zh.dependencies.includes('content/canada-guide-cases.json'));
  assert.equal(zh.editions.length,24);
  assert.equal(detail('/zh-tw'+url).content.lang,'zh-tw');
  assert.equal(detail('/fr-ca'+url).source,`content/editions/fr-ca/${slug}.json`);
  assert.equal(detail('/ja/guides/china-consolidation-shipping-guide/').source,'content/start/ja.json');
  assert.equal(detail('/guides/hanfu-unboxing-vlog/').source,'content/shipping-cases-zh.json');
  assert.equal(detail('/en/guides/canada-shopping-festival-calendar/').source,'content/festivals/canada.mjs');
  const html=detail('/zh-guides/canada-caonly-winter-clothing-guide.html');
  assert.equal(html.source,html.file);assert.match(html.content,/<h1>/);
  assert.equal(request({op:'list',query:slug,lang:'zh'}).total,1);
  assert.throws(()=>detail('/../../.git/config'));
  assert.throws(()=>request({op:'list',limit:10000}));
});

test('folder pilot resolves both primary editions and never loads unapproved content',async()=>{
  const {loadArticlePairs}=await import('../content/article-folders.mjs');
  for(const prefix of ['/','/en/']){
    const row=detail(`${prefix}guides/what-is-consolidated-shipping/`);
    assert.equal(row.source,`content/articles/${row.slug}/${row.lang}.json`);
    assert.ok(row.dependencies.includes(`content/articles/${row.slug}/article.json`));
  }
  const fixture={'topic/article.json':{slug:'topic',status:'published',pillar:'tutorial'},'topic/zh.json':{title:'测试'},'topic/en.json':{title:'Test'}};
  const load=slugs=>loadArticlePairs(slugs,file=>fixture[file]);
  assert.equal(load(['topic'])[0].zh.lang,'zh');
  assert.deepEqual(load([]),[]);
  assert.throws(()=>load(['topic','topic']),/duplicate/);
  assert.throws(()=>load(['../topic']),/slug/);
  fixture['topic/en.json'].slug='other';assert.throws(()=>load(['topic']),/edition/);
  delete fixture['topic/en.json'];assert.throws(()=>load(['topic']),/edition/);
  fixture['topic/article.json'].status='draft';assert.throws(()=>load(['topic']),/unapproved/);
});
