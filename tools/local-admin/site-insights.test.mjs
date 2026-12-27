import test from 'node:test';
import assert from 'node:assert/strict';
import {analyze,articleInsights} from './site-insights.mjs';
const a='/guides/a/',b='/guides/b/',hub='/guides/';
const pages={
  [hub]:`<main><a href="${a}">A</a></main>`,
  [a]:`<article><p>加拿大集运费用</p><a href="${b}">B</a><footer>禁止计入导航词</footer></article>`,
  [b]:`<article><p>集运费用</p><a href="/missing/">坏链接</a></article>`
};
const items=[{url:a,title:'A',source:'a',lang:'zh',published:'2026-01-02',updated:'2026-01-03'},
  {url:b,title:'B',source:'b',lang:'zh',published:'2026-01-01',updated:'2026-01-01'}];
const audit=analyze({paths:Object.keys(pages),origin:'https://example.test',readPage:u=>pages[u],terms:[{url:a,term:'加拿大集运费用'},{url:b,term:'禁止计入导航词'}]});
const api=articleInsights({request:()=>({items,total:items.length})},audit);
test('separates hub coverage, article-only incoming links, broken URLs and phrase evidence',()=>{
  assert.equal(api.summary.noPeerIn,1);assert.equal(api.summary.noBodyIn,0);
  assert.equal(api.list({filter:'noPeer'}).items[0].url,a);
  assert.equal(api.list({filter:'broken'}).items[0].url,b);
  assert.equal(api.list({query:'加拿大'}).items[0].url,a);
  assert.deepEqual(api.detail(a).terms[0].matches,[a]);assert.equal(api.summary.matched,1);
  assert.equal(api.detail(b).links.incoming[0].article,true);assert.equal(api.detail(a).links.incoming[0].article,false);
  assert.equal(api.detail(b).links.broken[0],'/missing/');
});
test('sort and filter on real editorial dates, not file mtimes',()=>{
  assert.equal(api.list({}).items[0].url,a);assert.equal(api.list({sort:'oldest'}).items[0].url,b);
  assert.equal(api.list({filter:'updated'}).total,1);
  assert.throws(()=>api.list({filter:'constructor'}));assert.throws(()=>api.detail('/missing/'));
});
