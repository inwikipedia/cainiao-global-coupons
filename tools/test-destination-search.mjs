import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const {destinations} = JSON.parse(read('site-data.json'));
const app = read('assets/app.js');
for (const {path,key} of JSON.parse(read('content/languages.json'))) {
  const locale=path.slice(1);
  test(`destination lookup on /${locale}`,()=>{
    const html = read(locale+'index.html');
    const cards = [...html.matchAll(/<article class="country-card" id="([^"]+)" data-search="([^"]+)">[\s\S]*?<code class="code">([^<]+)<\/code>/g)]
      .map(([,id,search,code])=>({id,dataset:{search},querySelector:()=>({textContent:code})}));
    assert.equal(cards.length,destinations.length);
    const localized=[...html.matchAll(/<h3 class="dest">([^<]+)<\/h3>/g)].map(m=>m[1]);
    const empty={style:{}};
    const input={value:'',addEventListener(name,fn){this[name]=fn;}};
    runInNewContext(app,{document:{
      getElementById:id=>({'country-search':input,'no-results':empty})[id],
      querySelectorAll:sel=>sel==='.country-card'?cards:[]
    }});
    const search = q=>{input.value=q;input.input();return cards.filter(c=>!c.hidden).map(c=>c.id)};
    localized.forEach((name,i)=>assert.deepEqual(search(name),[cards[i].id],key+name));
    for (const d of destinations) for (const query of [d.code.toLowerCase(),d.currency,d.zh,d.ja,d.ru,d.th,d['fr-ca'],`Cainiao ${d.en} promo code`, `菜鸟集运${d.zh}优惠码`]) {
      assert.deepEqual(search(query),[d.slug],query);
    }
    for (const query of ['ＭＹＯＮＬＹ','Kod promo Cainiao Malaysia','淘宝寄西马运费','馬來西亞集運','MYONLY优惠码失效']) assert.deepEqual(search(query),['malaysia']);
    assert.deepEqual(search('my shipping code for Australia'),['australia']);
    assert.deepEqual(search('cainiao uk promo code'),['united-kingdom']);
    assert.deepEqual(search('US'),['united-states']);
    assert.deepEqual(search('SG5'),['singapore']);
    assert.deepEqual(search('unsupported place'),[]);
    assert.equal(empty.style.display,'block');
    assert.equal(search('').length,destinations.length);
    assert.equal(empty.style.display,'none');
  });
}
