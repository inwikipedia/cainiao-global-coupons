import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inventory,issueRows,inspectionRows,summarize,reviewQueues} from './report-indexing.mjs';
const pages=inventory();
const [a,b]=pages.keys();
const result=(inspectionUrl,verdict,googleCanonical)=>({inspectionUrl,inspectionResult:{indexStatusResult:{verdict,googleCanonical}}});
test('indexing samples do not imply that other sitemap URLs are indexed',()=>{
  const {totals}=summarize(pages,issueRows(`\ufeffURL,Last crawled\n${a},2026-12-25`));
  assert.equal(totals.issueSample,1);assert.equal(totals.pass,0);assert.equal(totals.unreported,pages.size-1);
  assert.throws(()=>issueRows('Top pages,Clicks\nhttps://example.org/,1'));
});
test('requested URL stays separate from Google canonical and explicit status',()=>{
  const text=JSON.stringify([result(a,'PASS',a),result(b,'NEUTRAL',a)]);
  const {totals,findings}=summarize(pages,inspectionRows(text));
  assert.equal(totals.pass,1);assert.equal(totals.excluded,1);assert.equal(totals.canonicalMismatch,1);
  assert.equal(findings[0].url,b);assert.equal(findings[0].canonical,a);
});
test('JSONL, foreign property, duplicate entries and URLs outside sitemap',()=>{
  const records=inspectionRows([result(a,'FAIL'),result(b+'?ref=abc','VERDICT_UNSPECIFIED')].map(r=>JSON.stringify(r)).join('\n'));
  const {totals,findings}=summarize(pages,records);
  assert.equal(totals.fail,1);assert.equal(totals.reported,1);assert.equal(findings[1].status,'outsideSitemap');
  assert.throws(()=>summarize(pages,[...records,...records]),/Duplicate/);
  assert.throws(()=>summarize(pages,[{url:'https://example.org/',status:'pass'}]),/Wrong/);
  assert.throws(()=>inspectionRows('[{}]'),/inspectionUrl/);
});

test('pasted Search Console TSV preserves dates and flags publication after a crawl',()=>{
  const rows=issueRows(`URL\tLast crawled\n \n${a}\t2026/1/3\n \n这些 先分析`);
  assert.equal(rows[0].lastCrawl,'2026-01-03');
  const sample=new Map([[a,{language:'zh',family:'guides',published:'2026-01-04',modified:'2026-02-05'}]]);
  assert.equal(summarize(sample,rows).totals.publishedAfterCrawl,1);
  assert.throws(()=>issueRows(`URL\tLast crawled\n${a}\t2026/2/29`),/Invalid crawl date/);
  assert.equal(issueRows(`URL\tLast crawled\n${a}\t`)[0].lastCrawl,undefined);
});

test('review queues distinguish old crawls, missing dates and URLs absent from the sample',()=>{
  const c=[...pages.keys()][2];
  const old='2000-01-01', after=pages.get(b).modified;
  const absent=new URL('/some-removed-page/',a).href;
  const rows=[{url:a,status:'issueSample',lastCrawl:old},{url:b,status:'issueSample',lastCrawl:after},
    {url:c,status:'issueSample'},{url:absent,status:'issueSample',lastCrawl:old}];
  assert.deepEqual(reviewQueues(pages,rows),{revisionAfterCrawl:1,inspectReasonAndCanonical:1,noCrawlDate:1,outsideSitemap:1,unreported:pages.size-3});
});
