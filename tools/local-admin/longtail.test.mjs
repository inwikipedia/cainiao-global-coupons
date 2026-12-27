import test from 'node:test';
import assert from 'node:assert/strict';
import {longtailLibrary} from './longtail.mjs';
import {articleCatalog} from '../article-catalog.mjs';
const catalog=articleCatalog();
const lib=longtailLibrary(catalog);
test('curated long tails cover each market, all intents and existing Chinese guides',()=>{
  assert.equal(lib.markets.length,10);assert.equal(lib.intents.length,8);
  for(const market of ['',...lib.markets.map(d=>d.id)]){
    const group=lib.rows.filter(d=>d.market===market);
    assert.ok(group.length>=(market?12:24));
    assert.deepEqual(new Set(group.map(d=>d.intent)),new Set(lib.intents));
  }
  assert.equal(new Set(lib.rows.map(r=>r.term)).size,lib.rows.length);
});
test('selected terms reject unlisted phrases, mixed markets, duplicates, invalid codes and missing targets',()=>{
  const get=market=>lib.rows.find(t=>t.market===market).term;
  assert.equal(lib.selected([get('canada'),get('')]).length,2);
  for(const bad of [[get('canada'),get('japan')],['zzz'],[get(''),get('')],lib.rows.slice(0,6).map(t=>t.term)])assert.throws(()=>lib.selected(bad));
  for(const patch of [{market:'not-listed'},{intent:'xyz'},{term:'美国集运 CAONLY',market:'united-states'},{guide:'missing-zzz'}])assert.throws(()=>longtailLibrary(catalog,[{...lib.rows[0],...patch}]));
});
