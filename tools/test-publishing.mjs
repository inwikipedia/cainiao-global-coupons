import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditMappings, checkPublisher } from './audit-publishing.mjs';

// Mutate generated artifacts in memory only; no build or fixture writes.
const read = file => readFileSync(new URL('../'+file, import.meta.url),'utf8');
const site = JSON.parse(read('site-data.json'));
const org = { '@type':'Organization', '@id':site.site_url+'/#organization', name:site.site_name };
const script = value => `<script type="application/ld+json">${JSON.stringify(value)}</script>`;
for (const [path,type,field] of [
  ['/en/','WebSite','publisher'], ['/about/','AboutPage','mainEntity'],
  ['/guides/example/','Article','publisher'], ['/tools/example/','WebApplication','publisher'],
  ['/guides/','CollectionPage','publisher'], ['/coupons/japan/','WebPage','publisher']
]) {
  test(`${type}.${field} must identify the site organization on the primary node`, () => {
    const check = value => checkPublisher(script({'@graph':[
      {'@type':'FAQPage',publisher:org,mainEntity:org},
      {'@type':type,name:site.site_name,[field==='publisher'?'mainEntity':'publisher']:org,[field]:value}
    ]}),path,site,type==='WebSite');
    assert.equal(check(org),undefined);
    for (const wrong of [undefined,{...org,name:'Other'}, {...org,'@id':site.site_url+'/#other'}, {...org,'@type':'Person'}])
      assert.match(check(wrong),new RegExp(`${type}\\.${field}`));
  });
}

test('published mappings agree in every locale', () => assert.deepEqual(auditMappings(),[]));

test('each directory entry must carry the verified long-term 20% offer', () => {
  const errors = auditMappings(file => {
    const text = read(file);
    if (file !== 'coupon-directory.json') return text;
    const directory = JSON.parse(text);
    Object.assign(directory.entries.find(e=>e.destination==='canada'), {
      status:'reference', validity:'checkout_determined', discountPercent:80
    });
    return JSON.stringify(directory);
  });
  for (const field of ['status','validity','discountPercent'])
    assert.ok(errors.some(e=>e.startsWith(`directory canada ${field}:`)),field);
});

test('even synchronized source and verification swaps are rejected', () => {
  const errors = auditMappings(file => file === 'site-data.json'
    ? read(file).replaceAll(/AUONLY|USONLY/g, c=>c==='AUONLY'?'USONLY':'AUONLY') : read(file));
  assert.ok(errors.some(e=>e.includes('australia code USONLY')));
  assert.ok(errors.some(e=>e.includes('united-states code AUONLY')));
});

test('right code elsewhere cannot hide a wrong field, destination or publisher', () => {
  const edits = {
    'index.html': [
      ['data-copy="AUONLY"','data-copy="USONLY"','australia copy'],
      ['>CAONLY</code>','>CAONLY JPONLY</code>','canada visible'],
      ['href="/coupons/japan/"','href="/coupons/russia/"','japan link'],
      ['美国 · USONLY','美国 · CAONLY','united-states ItemList']
    ],
    'coupons/australia/index.html': [
      ['data-copy="AUONLY"','data-copy="AUFAKE"','/coupons/australia/ copy'],
      ['</main>',' USONLY</main>','/coupons/australia/ mixed codes']
    ],
    'coupon-directory.json': [
      [site.site_name,'Other','directory publisher'],
      ['AUONLY','USONLY','directory australia'],
      ['/coupons/australia/shipping-calculator/','/coupons/japan/shipping-calculator/','directory calculator /en/coupons/australia/']
    ],
    'coupons.xml': [
      ['AUONLY</title>','AUONLY USONLY</title>','RSS /coupons/australia/ title'],
      ['Australia</category>','Canada</category>','RSS /coupons/australia/ category'],
      ['australia/</guid>','japan/</guid>','RSS /coupons/australia/ guid']
    ],
    'llms.txt': [
      ['Australia: AUONLY','Australia: CAONLY','llms.txt australia summary'],
      ['AUONLY](https','USONLY](https','llms.txt /coupons/australia/ title'],
      ['是什么？AUONLY','是什么？USONLY','llms.txt australia FAQ']
    ],
    'assets/search-index.js': [['"code":"AUONLY"','"code":"USONLY"','search-index.js /coupons/australia/ code']],
    'assets/search/ja.js': [['· AUONLY"','· AUONLY USONLY"','ja.js /ja/coupons/australia/ words']]
  };
  const errors = auditMappings(file => {
    let text = read(file);
    for (const [from,to] of edits[file] ?? []) {
      assert.ok(text.includes(from),`${file}: missing fixture ${from}`);
      text = text.replace(from,to);
    }
    return text;
  });
  for (const [,,expected] of Object.values(edits).flat())
    assert.ok(errors.some(e=>e.includes(expected)),`undetected: ${expected}`);
});

test('duplicate rows do not compensate for missing destinations', () => {
  const errors = auditMappings(file => file === 'assets/search-index.js'
    ? read(file).replace('"path":"/coupons/australia/"','"path":"/coupons/japan/"') : read(file));
  assert.ok(errors.some(e=>e.includes('duplicate /coupons/japan/')));
  assert.ok(errors.some(e=>e.includes('missing /coupons/australia/')));
});

test('inventory grows by one URL per language and refuses missing editions or substituted legacy topics',async()=>{
  const {expectedInventory}=await import('./expected-inventory.mjs');
  const languages=JSON.parse(read('content/languages.json'));
  const manifest=JSON.parse(read('content/guide-manifest.json'));
  const schedule=JSON.parse(read('content/article-schedule.json'));
  const baseline=expectedInventory(read).paths;
  const readFixture=file=>file==='content/guide-manifest.json'?JSON.stringify(manifest):
    file==='content/article-schedule.json'?JSON.stringify(schedule):read(file);
  const path=(l,slug)=>`${l.path.slice(1)}guides/${slug}/index.html`;
  for(const l of languages) schedule[path(l,'ops-canary')]='2026-01-01';
  assert.throws(()=>expectedInventory(readFixture),/主题数量/);
  manifest.translatedPairs++;manifest.languages.zh++;manifest.languages.en++;manifest.total+=2;
  const expanded=expectedInventory(readFixture).paths;
  assert.equal(expanded.size,baseline.size+languages.length);
  for(const l of languages) assert.ok(expanded.has(`${l.path}guides/ops-canary/`));
  const missing=path(languages.find(l=>l.key==='ja'),'ops-canary');
  delete schedule[missing];assert.throws(()=>expectedInventory(readFixture),/缺少语言/);
  schedule[missing]='2026-01-01';
  for(const l of languages){
    const old=path(l,'what-is-consolidated-shipping');
    schedule[path(l,'removed-by-mistake')]=schedule[old];delete schedule[old];
  }
  assert.throws(()=>expectedInventory(readFixture),/历史指南丢失/);
});
