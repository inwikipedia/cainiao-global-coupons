import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inventory,issueRows,inspectionRows,summarize} from './report-indexing.mjs';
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
