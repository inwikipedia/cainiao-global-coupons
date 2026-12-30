import { modifiedAt } from './page-dates.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assemble, units, english } from '../content/segments.mjs';
import { locales } from '../content/language-menu.mjs';
import { articles } from '../content/art/recipes.mjs';
import { articleArt } from './article-art.mjs';
import { contentFile, sitemapFiles, standaloneGuidePaths } from './check-discovery.mjs';
const read = path => readFileSync(new URL('..'+path,import.meta.url),'utf8');
const site = JSON.parse(read('/site-data.json'));
const html = url => read('/'+contentFile(url));
const urls = file => [...read('/'+file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const generatedGuideUrls = () => urls('sitemap-guides.xml').filter(path=>!standaloneGuidePaths.includes(path));

test('translated guides keep the exact destination codes and do not reuse English passages',()=>{
  const source={slug:'sample',lead:'Use USONLY for a shipment going to the United States.',title:'Cainiao'};
  const {values,hash}=units(source);
  const translate=lead=>assemble(source,['Cainiao',lead],hash,'es');
  assert.equal(translate('Para envíos a Estados Unidos, usa USONLY.').title,'Cainiao');
  assert.throws(()=>translate('Para envíos a Estados Unidos, usa CAONLY.'),/Review es\/sample segment 2/);
  assert.throws(()=>translate(values[1]),/Untranslated English passage/);
});

test('V3 language groups, destinations, RTL, canonical and home alternates',()=>{
  const phases = ['zh-CN en ja th ru fr-CA zh-TW es ms','ta pa vi fil ar ko pt ur','pl ro bn hi id my km'];
  assert.equal(locales.length,24);
  phases.forEach((codes,i)=>assert.deepEqual(locales.filter(l=>l.phase===i+1).map(l=>l.hreflang),codes.split(' ')));
  assert.deepEqual(urls('sitemap-home.xml'), locales.map(l=>l.path));
  const xml=read('/sitemap-home.xml');
  for(const l of locales){
    const page=html(l.path);
    const rtl=['ar','ur'].includes(l.key);
    assert.ok(page.includes(`<html lang="${l.hreflang}"${rtl?' dir="rtl"':''}>`),l.key);
    const entry=xml.split('<url>').find(part=>part.includes(`<loc>${site.site_url+l.path}</loc>`));
    for(const peer of [...locales,{hreflang:'x-default',path:'/en/'}]){
      const url=site.site_url+peer.path;
      assert.ok(page.includes(`rel="alternate" hreflang="${peer.hreflang}" href="${url}"`));
      assert.ok(entry.includes(`hreflang="${peer.hreflang}" href="${url}"`));
    }
    const destinationSelect=page.match(/<select[^>]*>([\s\S]*?)<\/select>/)[1];
    const codes = [...destinationSelect.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(codes.sort(),site.destinations.map(d=>d.code).sort());
    assert.doesNotMatch(page,/\{(?:N|off|rate)\}|\uFFFD/);
  }
});

test('all public pages use their language homepage main navigation',()=>{
  const paths = sitemapFiles.flatMap(urls);
  const homeLinks = new Map();
  function navigation(path) {
    const page = html(path);
    const navs = [...page.matchAll(/<nav class="site-navigation">([\s\S]*?)<\/nav>/g)];
    assert.equal(navs.length, 1, path);
    assert.ok(navs[0].index < page.indexOf('<main'), path);
    const style = page.match(/<link rel="stylesheet" href="([^"]*site-navigation\.css)">/);
    assert.ok(style, path);
    assert.equal(new URL(style[1], site.site_url + path).pathname, '/assets/site-navigation.css', path);
    return [...navs[0][1].matchAll(/<a\b[^>]* href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .map(([,href,label]) => [new URL(href, site.site_url + path).href, label.replace(/<[^>]+>/g, '')]);
  }
  for (const { path } of locales) {
    const targets = ['', 'help/', 'tools/', '#codes', 'guides/', '#how'];
    const links = navigation(path);
    assert.deepEqual(links.map(([href]) => href), targets.map(target => site.site_url + path + target));
    for (const id of ['codes', 'how']) assert.ok(html(path).includes(`id="${id}"`), path + '#' + id);
    homeLinks.set(path, links);
  }
  for (const path of paths) {
    const prefix = locales.find(l => l.path !== '/' && path.startsWith(l.path))?.path ?? '/';
    assert.deepEqual(navigation(path), homeLinks.get(prefix), path);
  }
});

test('language navigation on all public pages uses real destinations and accurate language markers',()=>{
  const all = new Set(sitemapFiles.flatMap(urls));
  for(const path of all){
    const markup=html(path);
    const prefix=locales.find(l=>l.path!=='/' && path.startsWith(l.path))?.path ?? '/';
    const destinations=new Set([...markup.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(([,href])=>new URL(href,site.site_url+path).href));
    for(const slug of ['destinations','customs','promotions']) {
      assert.ok(destinations.has(site.site_url+prefix+slug+'/'),`${path} missing local ${slug} navigation`);
    }
    if(standaloneGuidePaths.includes(path)) {
      assert.match(markup,/<html lang="zh-CN">/,path);
      assert.equal([...markup.matchAll(/<a\b[^>]*class=(["'])language-tab\1/g)].length,0,path);
      const shortcuts=[...markup.matchAll(/<a\b[^>]*class=(["'])locale-shortcut\1[^>]*>/g)].map(([tag])=>tag);
      if(path==='/zh-guides/taiwan-tw8llq-realname-consolidation-guide.html') assert.equal(shortcuts.length,1,path);
      for(const tag of shortcuts) {
        const href=tag.match(/\bhref=(["'])(.*?)\1/)?.[2];
        const hreflang=tag.match(/\bhreflang=(["'])(.*?)\1/)?.[2];
        const lang=tag.match(/\blang=(["'])(.*?)\1/)?.[2];
        assert.ok(href && hreflang && lang,path);
        assert.equal(hreflang,lang,path);
        assert.ok(all.has(new URL(href,site.site_url+path).pathname),path);
      }
      continue;
    }
    const shortcuts=[...markup.matchAll(/<a class="locale-shortcut" href="([^"]+)"[^>]+>/g)];
    assert.ok(shortcuts.length>1 && shortcuts[0][0].includes('aria-current="page"'),path);
    assert.match(markup,/locale-flags\.css/);
    assert.match(markup,/locale-menu\.js/);
    const links=[...markup.matchAll(/<a class="language-tab" href="([^"]+)"[^>]+>/g)];
    assert.equal(links.length,24,path);
    const tags = links.map(([tag])=>tag.match(/hreflang="([^"]+)"/)?.[1]);
    assert.deepEqual(tags.sort(),locales.map(l=>l.hreflang).sort(),path);
    for(const [,href] of shortcuts) assert.ok(links.some(link=>link[1]===href),path);
    assert.equal(links.filter(([tag])=>tag.includes('aria-current="page"')).length,1,path);
    for(const [tag,href] of links){
      const target=new URL(href,site.site_url+path).pathname;
      assert.ok(all.has(target),target);
      if(tag.includes('aria-current="page"')) assert.equal(target,path);
    }
  }
});

test('every article and coupon has matching embedded art, with reuse only across translations and destination pages',()=>{
  const unique = new Set();
  const seen = new Set();
  for(const path of generatedGuideUrls().filter(path=>!path.endsWith('/guides/'))){
    const slug=path.split('/').at(-2);
    const art=articleArt(slug);
    assert.ok(html(path).includes(art),path);
    assert.ok(Buffer.byteLength(art)<8192,path);
    unique.add(art); seen.add(slug);
  }
  assert.deepEqual(seen,new Set(articles.keys()));
  assert.equal(unique.size,seen.size);
  assert.ok(new Set([...articles.values()].map(a=>a[0])).size>=30);
  for(const path of urls('sitemap-coupons.xml')){
    const slug=path.match(/\/coupons\/([^/]+)/)?.[1];
    if(slug) assert.ok(html(path).includes(articleArt(slug,'country')),path);
  }
  assert.match(articleArt('new-warehouse-tips'),/data:image\/svg\+xml;base64,/);
});

test('every language has a local inline flag',()=>{
  const css=read('/assets/locale-flags.css');
  for (const {hreflang} of locales) {
    const rule=css.split(`[hreflang="${hreflang}"]::before`)[1]?.split('}')[0];
    assert.match(rule,/data:image\/webp;base64,UklGR/);
  }
});

test('localized indexes include all same-language pages with exact destinations',()=>{
  const all=sitemapFiles.flatMap(urls);
  for(const {key,path,hreflang} of locales.slice(2)) {
    const index=JSON.parse(read(`/assets/search/${key}.js`).trim().slice('window.CainiaoLocalSearch='.length,-1));
    assert.deepEqual(index.pages.map(p=>p.href).sort(),all.filter(url=>url.startsWith(path)&&url!==path).sort(),key);
    assert.ok(index.pages.every(item=>item.title && item.locale===hreflang));
    for (const d of site.destinations) {
      const landing=path+'coupons/'+d.slug+'/';
      assert.equal(index.pages.find(p=>p.href===landing)?.code,d.code);
      const calculator=html(landing+'shipping-calculator/');
      assert.ok(calculator.includes(`value="${d.currency}"`));
      assert.ok(calculator.includes(`data-copy="${d.code}"`));
    }
  }
});

test('core pages, country topics and starter guide always switch to the same topic',()=>{
  const relative=urls('sitemap-tools.xml').concat(urls('sitemap-help.xml')).filter(p=>/^\/(tools|help)\//.test(p));
  relative.push('/','/destinations/','/customs/','/promotions/','/about/','/guides/','/guides/china-consolidation-shipping-guide/');
  for (const d of site.destinations) relative.push(`/coupons/${d.slug}/`,`/coupons/${d.slug}/shipping-calculator/`);
  relative.push(...urls('sitemap-coupons.xml').filter(p=>p.startsWith('/coupons/') && !relative.includes(p)));
  assert.equal(relative.length,64);
  for (const l of locales) for(const suffix of relative){
    const url=l.path+suffix.slice(1), page=html(url);
    const links=[...page.matchAll(/<a class="language-tab" href="([^"]+)" hreflang="([^"]+)"/g)];
    for(const [,link,tag] of links) {
      const target=locales.find(item=>item.hreflang===tag);
      assert.equal(new URL(link,site.site_url+url).pathname,target.path+suffix.slice(1),url+' '+tag);
    }
    if (['ar','ur'].includes(l.key)) assert.match(page,/<html lang="(ar|ur)" dir="rtl">/);
  }
});

test('every locale publishes all approved guide topics with no missing or extra entries',()=>{
  const expected = locales.flatMap(l=>english.map(g=>l.path+'guides/'+g.slug+'/'));
  const actual = generatedGuideUrls().filter(url=>!url.endsWith('/guides/'));
  assert.equal(expected.length,locales.length*JSON.parse(read('/content/guide-manifest.json')).translatedPairs);
  assert.deepEqual(actual.sort(),expected.sort());
});

test('all generated guide translations preserve article sections, questions, table rows and direct language peers',()=>{
  const all=generatedGuideUrls().filter(url=>!url.endsWith('/guides/'));
  const groups=new Map();
  for(const url of all){
    const slug=url.split('/').at(-2);
    if (!groups.has(slug)) groups.set(slug,new Set());
    groups.get(slug).add(url);
  }
  assert.equal(groups.size,english.length);
  function shape(markup) {
    const article=markup.match(/<article>([\s\S]*?)<\/article>/)?.[1] || '';
    const count=pattern => [...article.matchAll(pattern)].length;
    return [count(/<section aria-labelledby="s\d+"/g), count(/<details>/g),count(/<tbody>/g),count(/<tr>/g)];
  }
  for(const [slug,paths] of groups) {
    const source=html(`/en/guides/${slug}/`);
    const expected=shape(source);
    assert.ok(expected[0]>0 && expected[1]>=3,slug);
    for(const url of paths){
      const page=html(url);
      const actual=shape(page);
      assert.deepEqual(actual,expected,url);
      assert.doesNotMatch(page,/\{\{[^{}]+\}\}|\uFFFD/);
      const destination=site.destinations.find(d=>{
        const name=d.slug==='united-states'?'us':d.slug;
        return ['taobao-double-gst-refund','route-comparison','customs-and-duties','shopping-festival-calendar','shopping-holiday-calendar'].some(t=>slug===`${name}-${t}`) || slug===`taobao-shipping-to-${name}`;
      });
      assert.match(page,/<(?:section|aside) class="(?:code-strip|codebox|cta-panel)" id="codes"/,url);
      const expectedCodes=slug==='cainiao-promo-codes-explained'?site.destinations.map(d=>d.code):destination?[destination.code]:[];
      assert.deepEqual([...page.matchAll(/data-copy="([^"]+)"/g)].map(m=>m[1]),expectedCodes,url);
      if (destination) {
        const landing=url.split('guides/')[0]+'coupons/'+destination.slug+'/';
        assert.ok(page.includes(`href="${landing}"`),url);
        assert.ok(html(landing).includes(`href="${url}"`),landing);
      }
      for (const [,href,lang] of page.matchAll(/<a class="language-tab" href="([^"]+)" hreflang="([^"]+)"/g)) {
        const locale=locales.find(l=>l.hreflang===lang);
        const target=locale.path+'guides/'+slug+'/';
        assert.equal(new URL(href,site.site_url+url).pathname,target,url+' '+lang);
      }
    }
  }
});

test('22 localized guide hubs link to nine named, focusable categories in reading order',()=>{
  const local=locales.filter(l=>!['/','/en/'].includes(l.path));
  assert.equal(local.length,22);
  for(const {path,key,hreflang} of local){
    const hub=path+'guides/', page=html(hub);
    const rtl=['ar','ur'].includes(key);
    assert.ok(page.includes(`<html lang="${hreflang}"${rtl?' dir="rtl"':''}>`),hub);
    const title=page.match(/<h1>([^<]+)<\/h1>/)?.[1];
    const nav=page.match(/<nav class="hub-nav" aria-label="([^"]+)">([\s\S]*?)<\/nav>/);
    assert.ok(nav && title && nav[1]===title,hub);
    const links=[...nav[2].matchAll(/<a href="#([\w-]+)">([^<]+)<\/a>/g)].map(([,id,label])=>[id,label]);
    const sections=[...page.matchAll(/<section id="([\w-]+)" tabindex="-1" aria-labelledby="\1-title"><h2 id="\1-title">([^<]+)<\/h2><div class="local-library">/g)];
    assert.equal(sections.length,9,hub);
    assert.ok(nav.index<sections[0].index,hub);
    assert.deepEqual(links,sections.map(([,id,label])=>[id,label]),hub);
    for(const [id] of links){
      assert.equal(page.split(` id="${id}"`).length-1,1,hub+'#'+id);
      assert.equal(page.split(` id="${id}-title"`).length-1,1,hub+'#'+id+'-title');
    }
  }
});

test('guide hubs list each local article once and hub-grid dates preserve publication separately from sitemap revisions',()=>{
  const schedule=JSON.parse(read('/content/article-schedule.json'));
  const lastmod=new Map();
  for(const [,entry] of read('/sitemap-guides.xml').matchAll(/<url>([\s\S]*?)<\/url>/g)){
    const loc=entry.match(/<loc>([^<]+)<\/loc>/)[1];
    lastmod.set(new URL(loc).pathname,entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]);
  }
  for(const {path} of locales){
    const hub=path+'guides/';
    const expected=[...lastmod.keys()].filter(url=>url.startsWith(hub)&&url!==hub);
    assert.ok(expected.length,hub);
    const page=html(hub);
    assert.doesNotMatch(page,/class="guide-footer-note"/,hub);
    const links=[];
    if(hub!=='/guides/' && hub!=='/en/guides/'){
      for(const [,list] of page.matchAll(/<div class="local-library">([\s\S]*?)<\/div>/g)){
        for(const [,href] of list.matchAll(/<a href="([^"]+)"/g)) links.push(href);
      }
    }
    for(const [,grid] of page.matchAll(/<div\b[^>]*class="[^"]*\bhub-grid\b[^"]*"[^>]*>([\s\S]*?)<\/section>/g)){
      for(const [,href,card] of grid.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)){
        const url=new URL(href,site.site_url+hub).pathname;
        links.push(url);
        const date=schedule[contentFile(url)];
        assert.ok(date,`Missing schedule: ${url}`);
        const times=[...card.matchAll(/<time\b[^>]*>/g)];
        assert.equal(times.length,1,`Expected one time per card: ${url}`);
        const datetime=times[0][0].match(/\sdatetime="([^"]+)"/)?.[1];
        assert.equal(card.match(/<time\b[^>]*>([^<]+)<\/time>/)?.[1],date,`Visible date: ${url}`);
        assert.equal(datetime,date,`Card date differs from schedule: ${url}`);
        assert.equal(modifiedAt(url,date),lastmod.get(url),`Revision differs from sitemap: ${url}`);
      }
    }
    assert.deepEqual(links.sort(),expected.sort(),hub);
  }
});

test('every translated worked example links to its own locale and uses an embedded SVG',()=>{
  const articles=generatedGuideUrls().filter(url=>!url.endsWith('/guides/'));
  const examples=new Map();
  for (const url of articles) {
    const [prefix,slug]=url.split('guides/');
    const figure=html(url).match(/<figure class="guide-example">([\s\S]+?)<\/figure>/)?.[1];
    if(!examples.has(slug)) examples.set(slug,new Set());
    examples.get(slug).add(Boolean(figure));
    if(!figure) continue;
    const src=figure.match(/src="data:image\/svg\+xml;base64,([^"]+)"/)?.[1];
    assert.ok(src,url);
    const svg=Buffer.from(src,'base64').toString();
    assert.match(svg,/^<svg .*<\/svg>$/s,url);
    assert.doesNotMatch(svg,/undefined|<script|href=|<image|\uFFFD/,url);
    const href=figure.match(/href="([^"]+)"/)?.[1];
    const path=new URL(href,site.site_url+url).pathname;
    assert.ok(path.startsWith(prefix+'tools/')||path===prefix+'help/tracking/',url);
  }
  for(const [slug,states] of examples) assert.equal(states.size,1,slug);
});


test('regional shopping calendars preserve every date and English event name in its original row',()=>{
  const calendars=english.flatMap(g=>g.sections.filter(s=>s.table?.head[2]==='English name')
    .map(s=>({slug:g.slug,rows:s.table.rows})));
  assert.equal(calendars.length,9);
  const published=new Set(urls('sitemap-guides.xml'));
  for(const {slug,rows} of calendars) for(const {key,path} of locales.slice(2)) {
    const url=path+'guides/'+slug+'/';
    if(key==='zh-tw'||!published.has(url)) continue;
    const matches=[...html(url).matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td lang="en" dir="ltr">([^<]+)<\/td>/g)];
    assert.equal(matches.length,rows.length,url);
    matches.forEach(([,date,label,en],i)=>{
      const [originalDate,,originalName]=rows[i];
      const digits=s=>s.normalize('NFKC').match(/[0-9]+/g) || [];
      assert.deepEqual(digits(date.replaceAll('&#39;',"'")),digits(originalDate),url+' '+i);
      assert.equal(en.replaceAll('&#39;',"'").replaceAll('&amp;','&'),originalName,url+' '+i);
      if(key!=='ja') assert.doesNotMatch(label,/\p{Script=Han}/u,url+' '+i);
    });
  }
});

test('topic hubs connect local entry pages, tools, restrictions and calendar guides',()=>{
  const allTopics=urls('sitemap-topics.xml');
  const llms=read('/llms.txt');
  assert.equal(allTopics.length,72);
  for(const {path} of locales){
    const hubs=['destinations/','customs/','promotions/'].map(name=>path+name);
    const links=url=>new Set([...html(url).matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(([,href])=>new URL(href,site.site_url+url).pathname));
    for(const from of [path,path+'guides/',path+'tools/',path+'help/',path+'help/restrictions/',...hubs]){
      const targets=links(from);
      for(const hub of hubs) assert.ok(targets.has(hub),`${from} → ${hub}`);
    }
    for(const url of hubs){
      assert.ok(allTopics.includes(url) && llms.includes(`](${site.site_url+url})`),url);
      const page=html(url);
      const data=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      assert.equal(data['@type'],'CollectionPage');
      const items=data.mainEntity.itemListElement;
      assert.ok(items.length>=8,url);
      const targets=links(url);
      for(const [i,item] of items.entries()){
        assert.equal(item.position,i+1);
        assert.ok(targets.has(new URL(item.url).pathname),item.url);
      }
    }
    const markets=links(hubs[0]), tools=links(path+'tools/');
    for(const {slug} of site.destinations){
      const root=path+'coupons/'+slug+'/';
      assert.ok(markets.has(root) && markets.has(root+'shipping-calculator/') && tools.has(root+'shipping-calculator/'),root);
    }
    assert.ok(links(hubs[1]).has(path+'help/restrictions/'));
    assert.ok(links(path+'help/restrictions/').has(path+'guides/customs-documents/'));
    assert.ok(links(hubs[2]).has(path+'guides/verify-destination-promo-code/'));
  }
});

test('localized destination examples are distinct, traceable to their inputs and link to local tools',()=>{
  const profiles=JSON.parse(read('/content/market-profiles.json'));
  const values = new Set();
  for(const {key,path} of locales.slice(1)) {
    const examples=JSON.parse(read(`/content/market-copy/${key}.json`));
    for(const {slug} of site.destinations) {
      const url=`${path}coupons/${slug}/`,page=html(url);
      if(slug==='canada' && ['en','fr-ca','zh-tw'].includes(key)) {
        assert.match(page,/id="landed-cost"/);
        assert.doesNotMatch(page,/id="quote-example"/);
        continue;
      }
      const [heading,body]=examples[slug];
      assert.ok(heading.trim() && body.trim() && !values.has(body),url);
      values.add(body);
      const numbers=body.replace(/(\d)[, .\u00a0\u202f](?=\d{3}\b)/g,'$1').match(/\d+/g).map(Number);
      for(const n of profiles[slug].exampleNumbers) assert.ok(numbers.includes(n),`${url} missing ${n}`);
      const fragment=page.match(/<section id="quote-example">([\s\S]*?)<\/section>/)?.[1];
      assert.ok(fragment?.includes(`href="${url}shipping-calculator/"`),url);
      assert.ok(fragment.replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&').includes(body),url);
    }
  }
  assert.equal(values.size,227);
});

test('market decision profiles cover the live registry and point to real localized articles',async()=>{
  const {marketProfiles,validateMarkets}=await import('../content/market-profiles.mjs');
  validateMarkets(site);
  const inventory=new Set(generatedGuideUrls());
  for(const {path} of locales) for(const p of Object.values(marketProfiles)) {
    for(const slug of [p.guide,p.nextGuide]) assert.ok(inventory.has(`${path}guides/${slug}/`),`${path} ${slug}`);
  }
  for(const {path} of locales) for (const [slug,profile] of Object.entries(marketProfiles)) {
    const url=`${path}coupons/${slug}/`,page=html(url);
    assert.ok(page.includes(`data-scenario="${profile.scenario}"><a href="${path}guides/${profile.nextGuide}/"`),url);
    assert.equal([...page.matchAll(/id="(?:quote-example|landed-cost)"/g)].length,1,url);
  }
  const patch=change=>({...marketProfiles,canada:{...marketProfiles.canada,...change}});
  assert.throws(()=>validateMarkets(site,patch({scenario:marketProfiles.japan.scenario})),/duplicate scenario/);
  assert.throws(()=>validateMarkets(site,patch({exampleNumbers:[9999999]})),/missing example value/);
  assert.throws(()=>validateMarkets(site,patch({nextGuide:''})),/Incomplete market profile/);
});

test('240 destination-specific FAQ entries agree with the visible text and local language',()=>{
  const decode=text=>text.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&');
  for(const {key,path} of locales) {
    const entries=JSON.parse(read(`/content/market-faq/${key}.json`));
    assert.deepEqual(Object.keys(entries).sort(),site.destinations.map(d=>d.slug).sort());
    assert.equal(new Set(Object.values(entries).map(([q])=>q)).size,site.destinations.length,key);
    assert.equal(new Set(Object.values(entries).map(([,a])=>a)).size,site.destinations.length,key);
    for(const {slug} of site.destinations){
      const url=path+'coupons/'+slug+'/', markup=html(url);
      const schemas=[...markup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).filter(v=>v['@type']==='FAQPage');
      assert.equal(schemas.length,1,url);
      const [faq]=schemas;
      assert.equal(faq['@id'],site.site_url+url+'#destination-faq');
      assert.equal(faq.inLanguage,markup.match(/<html lang="([^"]+)"/)[1]);
      assert.equal(faq.mainEntity.length,1);
      const question=faq.mainEntity[0];
      const visible=markup.match(/id="destination-faq"[^>]*><h2[^>]*>[^<]+<\/h2><h3>([^<]+)<\/h3><p>([^<]+)<\/p>/);
      assert.ok(visible,url);
      assert.deepEqual(visible.slice(1).map(decode),entries[slug],url);
      assert.deepEqual([question.name,question.acceptedAnswer.text],entries[slug],url);
    }
  }
});

test('checkout examples link to their own tool and next guide in all three editions',async()=>{
  const {checkoutCases}=await import('../content/checkout-cases.mjs');
  assert.equal(Object.keys(checkoutCases).length,8);
  for(const [slug,study] of Object.entries(checkoutCases)) for(const prefix of ['/','/en/','/zh-tw/']) {
    const path=`${prefix}guides/${slug}/`,page=html(path);
    assert.equal(page.split('id="worked-case"').length,2,path);
    assert.ok(page.includes('href="#worked-case"'),path);
    const block=page.split('id="worked-case"')[1].split('</section>')[0];
    assert.ok(block.includes(`href="${prefix}tools/${study.tool}/"`),path);
    assert.ok(block.includes(`href="${prefix}guides/${study.guide}/"`),path);
    assert.ok(block.includes('<strong>'),path);
  }
});

test('Canadian decision cases: matching bilingual inputs, localized warehouse and cost links',()=>{
  const records=JSON.parse(read('/content/canada-guide-cases.json'));
  assert.equal(Object.keys(records).length,3);
  for (const [slug,{zh,en}] of Object.entries(records)) {
    const numbers=s=>s.match(/\d+/g).sort();
    assert.deepEqual(numbers(zh.example),numbers(en.example),slug);
    for(const prefix of ['/','/en/','/zh-tw/']){
      const url=prefix+'guides/'+slug+'/';
      const block=html(url).split('id="worked-case"')[1]?.split('</section>')[0];
      assert.ok(block,url);
      assert.deepEqual(numbers(block.split('</strong>')[1].split('</p>')[0]),numbers(zh.example),url);
      const route=slug.startsWith('taobao-')?'tools/consolidation-calculator/':'coupons/canada/shipping-calculator/';
      assert.ok(block.includes(`href="${prefix}${route}"`),url);
    }
  }
});

test('13 shipping cases keep both Chinese URLs, evidence, section anchors and local calculators',()=>{
  const cases=Object.entries(JSON.parse(read('/content/shipping-cases-zh.json')));
  assert.equal(cases.length,13);
  assert.equal(new Set(cases.map(([,item])=>item.heading)).size,13);
  for(const [slug,item] of cases){
    const path=`/guides/${slug}/`;
    for(const prefix of ['', '/zh-tw']){
      const page=html(prefix+path);
      assert.equal(page.match(/<h1>/g)?.length,1,slug);
      for(let i=1;i<=6;i++) assert.ok(page.includes(`id="s${i}"`),slug);
      assert.ok(page.split('id="s2"')[0].includes(`href="${prefix}/tools/${item.tool}/"`),slug);
      if(!prefix) for(const text of [item.h1,item.example,item.proof,item.packingFaq.q]) assert.ok(page.includes(text),slug+': '+text);
    }
    assert.ok(!html('/en'+path).includes(item.h1),slug);
  }
});

test('all 59 upgraded articles are linked from a task-matched tool or Canada page in the same language',()=>{
  const shipping=Object.keys(JSON.parse(read('/content/shipping-cases-zh.json')));
  const quote=['cainiao-promo-codes-explained','use-promo-code-at-checkout','verify-destination-promo-code','pay-shipping-fee','shipping-budget-worksheet','reduce-china-shipping-cost-promo-codes','volumetric-weight-calculation','weight-and-billing-rules'];
  const ca=['taobao-shipping-to-canada','canada-customs-and-duties','canada-route-comparison'];
  const tools=['shipping-calculator','discount-calculator','consolidation-calculator','repacking-calculator','volumetric-weight','chargeable-weight','cbm-calculator'].map(t=>`tools/${t}/`);
  const sources=[...tools,'coupons/canada/','coupons/canada/routes/'];
  let covered=0;
  for (const [prefix,slugs] of [['/',[...shipping,...quote,...ca]],['/zh-tw/',[...shipping,...quote,...ca]],['/en/',[...quote,...ca]]]){
    const found=sources.flatMap(src=>{
      const body=html(prefix+src).match(/<section class="reading-paths"[^>]*>([\s\S]*?)<\/section>/)?.[1]??'';
      return [...body.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    });
    assert.deepEqual(found.sort(),slugs.map(slug=>`${prefix}guides/${slug}/`).sort(),prefix);
    for(const href of found) assert.match(html(href),/<h1>/);
    covered+=found.length;
  }
  assert.equal(covered,59);
});

test('Canada mail assessment guidance names country sources in all four reviewed editions',()=>{
  for (const prefix of ['/','/en/','/zh-tw/','/fr-ca/']) {
    for (const suffix of ['','routes/','shipping-calculator/']) {
      const path=`${prefix}coupons/canada/${suffix}`;
      const section=html(path).match(/<section id="canada-import-check">([\s\S]*?)<\/section>/)?.[1];
      assert.ok(section,path);
      const fr=prefix==='/fr-ca/';
      assert.ok(section.includes(`/d5-1-1-${fr?'fra':'eng'}.html`),path);
      assert.ok(section.includes(`https://www.canada.ca/${fr?'fr':'en'}/`),path);
    }
  }
  for(const path of ['/coupons/japan/','/fr-ca/coupons/canada/troubleshooting/']) assert.ok(!html(path).includes('id="canada-import-check"'),path);
});

test('nine destination import decisions link to the correct jurisdiction and Thailand cites VAT terminology',()=>{
  const ids=['australia','united-states','japan','singapore','thailand','taiwan','malaysia','russia','united-kingdom'];
  const hosts=['www.agriculture.gov.au','www.fda.gov','www.customs.go.jp','www.iras.gov.sg','www.customs.go.th','web.customs.gov.tw','mylvg.customs.gov.my','eec.eaeunion.org','www.gov.uk'];
  for(const prefix of ['/','/en/','/zh-tw/']) for(let i=0;i<ids.length;i++){
    const path=`${prefix}coupons/${ids[i]}/`;
    const part=html(path).match(/<section id="import-decision">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(part?.includes(`href="https://${hosts[i]}/`),path);
  }
  for(const {path} of locales){
    const page=html(`${path}guides/thailand-route-comparison/`);
    assert.ok(page.includes('https://www.rd.go.th/english/6043.html'),path);
    assert.doesNotMatch(page, /\bGST\b/);
  }
});

test('destination calculators bind currencies and units to the right fields across 24 languages',()=>{
  const profiles=JSON.parse(read('/content/market-profiles.json'));
  for (const {key,path} of locales) for (const {slug,currency} of site.destinations){
    const root=`${path}coupons/${slug}/`;
    const page=html(`${root}shipping-calculator/`);
    const currencies=page.match(/<select name="currency">([\s\S]*?)<\/select>/)?.[1]??'';
    assert.deepEqual([...currencies.matchAll(/<option value="([A-Z]{3})">\1<\/option>/g)].map(m=>m[1]),['CNY',currency],root);
    const fields=new Map([...page.matchAll(/<label><span>((?:(?!<\/label>)[\s\S])+?)<\/span>\s*<input name="([AB][a-z]+)"[^>]*>/g)].map(m=>[m[2],m[1]]));
    for (const route of ['A','B']) {
      for(const name of ['weight','base','step']) assert.match(fields.get(route+name)??'',/\(kg\)/,`${root} ${route}${name}`);
      for(const name of ['fees','price','rate','limit','discount']) assert.match(fields.get(route+name)??'',/\(<span data-unit>CNY<\/span>\)/,`${root} ${route}${name}`);
      if(slug==='canada'){
        const tax=page.match(new RegExp(`<select name="${route}tax">([\\s\\S]*?)<\\/select>`))?.[1]??'';
        assert.deepEqual([...tax.matchAll(/<option value="([a-z]+)">/g)].map(m=>m[1]),['unknown','included','excluded'],root);
        for(const name of ['extra','broker']) assert.match(fields.get(route+name)??'',/<span data-unit>CNY<\/span>/,root);
      }
    }
    const landing=html(root);
    const canadaDetails=slug==='canada'&&['zh','en','zh-tw','fr-ca'].includes(key);
    const text=(canadaDetails?landing.match(/id="landed-cost">[^<]+<\/h2><p>([^<]+)<\/p>/)?.[1]:landing.match(/<section id="quote-example">([\s\S]*?)<\/section>/)?.[1])??'';
    const amounts=(text.replace(/<[^>]+>/g,'').replace(/(\d)[, .\u00a0\u202f](?=\d{3}\b)/g,'$1').match(/\d+/g)??[]).map(Number);
    for(const n of canadaDetails?[120,48,36,10,5,168,171,3]:profiles[slug].exampleNumbers) assert.ok(amounts.includes(n),`${root} missing ${n}`);
  }
});
