import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inventory } from './report-indexing.mjs';
import { compareSnapshots, makeSnapshot, run } from './gsc-tracking.mjs';

// Synthetic fixtures only. No network requests or saved observations in the checkout.
const pages = inventory();
const [a, b, c, d, e] = pages.keys();
const result = (inspectionUrl, verdict, extra = {}) => ({
  inspectionUrl, inspectionResult: {indexStatusResult: {verdict, ...extra}, privateField: 'omit-me'}
});
const snapshot = (date, urls, rows) => makeSnapshot(date, urls.join('\n'), JSON.stringify(rows), pages);
const first = '2025-03-01', second = '2025-03-08';

test('compare by requested URL, retaining canonical, reason and crawl changes even without a verdict change', () => {
  const old = snapshot(first, [a,b], [result(a,'NEUTRAL'),result(b,'PASS',{
    googleCanonical:a, userCanonical:b, coverageState:'old', lastCrawlTime:'2025-02-25T00:00:00Z'
  })]);
  const next = snapshot(second, [b,a], [result(b,'PASS',{
    googleCanonical:b, userCanonical:a, coverageState:'new', lastCrawlTime:'2025-03-07T00:00:00Z'
  }),result(a,'FAIL')]);
  const {rows,totals} = compareSnapshots(old,next);
  assert.equal(totals.comparable,2);
  assert.equal(totals.statusChanged,1);
  assert.equal(rows[0].before.status,'excluded');
  assert.equal(rows[0].after.status,'fail');
  assert.deepEqual(rows[1].changes,['reason','canonical','declaredCanonical','lastCrawl']);
  assert.equal(rows[1].before.canonical,a);
  assert.equal(rows[1].after.canonical,b);
  assert.equal(rows[1].before.declaredCanonical,b);
  assert.equal(rows[1].sitemapRevision.after,pages.get(b).modified);
});

test('partial samples and priority changes never imply a status transition', () => {
  const old = snapshot(first,[a,b,c,d],[result(a,'PARTIAL'),result(d,'PASS')]);
  const next = snapshot(second,[a,b,c,e],[result(b,'VERDICT_UNSPECIFIED'),result(e,'FAIL')]);
  const {rows,totals} = compareSnapshots(old,next);
  assert.deepEqual(totals,{comparable:0,statusChanged:0,added:1,removed:1,incomplete:3});
  assert.equal(rows[0].before.status,'partial');
  assert.equal(rows[0].after,null);
  assert.equal(rows[1].after.status,'unknown');
  assert.equal(rows[2].before,null);
  assert.equal(rows[2].after,null);
  assert.ok(rows.every(r=>!r.changes.length));
});

test('reject invalid dates, issue tables, invalid priorities and unsafe inspection sets', () => {
  const row = result(a,'PASS');
  assert.throws(()=>snapshot('2025-02-29',[a],[row]),/date/);
  assert.throws(()=>makeSnapshot(first,a,'URL,Last crawled\n'+a+',2025-03-01',pages));
  for (const urls of [[],[a,a],[a+'?ref=test']]) assert.throws(()=>snapshot(first,urls,[row]),/priority/i);
  assert.throws(()=>snapshot(first,[a],[row,result(b,'FAIL'),result(b,'PASS')]),/Duplicate/);
  assert.throws(()=>snapshot(first,[a],[row,result('https://example.org/','PASS')]),/Wrong/);
  assert.throws(()=>snapshot(first,[b],[row]),/No inspection/);
  assert.throws(()=>snapshot(first,[a],[{}]),/inspectionUrl/);
});

test('reject stale ordering and malformed persisted snapshots without consulting current coverage', () => {
  const old = snapshot(first,[a],[result(a,'PASS')]);
  const next = snapshot(second,[a],[result(a,'PASS')]);
  assert.throws(()=>compareSnapshots(next,old),/chronological/);
  assert.throws(()=>compareSnapshots(old,old),/chronological/);
  for (const patch of [{version:2},{property:'https://example.org'}, {rows:[...next.rows,...next.rows]},
    {rows:[{url:b,status:'pass'}]}, {rows:[{url:a,status:'issueSample'}]}]) {
    assert.throws(()=>compareSnapshots(old,{...next,...patch}));
  }
});

test('save and compare private snapshots from disk; never overwrite or retain unrelated data', t => {
  const dir = mkdtempSync(join(tmpdir(),'gsc-tracking-'));
  t.after(()=>{
    for (const name of readdirSync(dir)) unlinkSync(join(dir,name));
    rmdirSync(dir);
  });
  const [list,source,one,two] = ['priority.txt','results.jsonl','one.json','two.json'].map(f=>join(dir,f));
  writeFileSync(list,'\uFEFF'+a+'\r\n'+b+'\r\n');
  writeFileSync(source,[result(a,'FAIL'),result(c,'PASS')].map(r=>JSON.stringify(r)).join('\n'));
  const save = ['save',first,list,source,one];
  assert.deepEqual(run(save),{date:first,priority:2,reported:1,unreported:1});
  const saved = readFileSync(one,'utf8');
  assert.ok(!saved.includes('omit-me'));
  assert.deepEqual(JSON.parse(saved).rows,[{url:a,status:'fail'}]);
  writeFileSync(source,JSON.stringify([result(a,'PASS')]));
  assert.throws(()=>run(save),{code:'EEXIST'});
  assert.equal(readFileSync(one,'utf8'),saved);
  run(['save',second,list,source,two]);
  unlinkSync(source);
  unlinkSync(list);
  const diff = run(['compare',one,two]);
  assert.deepEqual(diff.rows[0].changes,['status']);
  assert.equal(diff.totals.statusChanged,1);
  assert.equal(diff.totals.incomplete,1);
  const inside = fileURLToPath(import.meta.url);
  assert.throws(()=>run(['save',first,list,source,inside]),/outside the checkout/);
  assert.throws(()=>run(['compare',inside,two]),/outside the checkout/);
});
