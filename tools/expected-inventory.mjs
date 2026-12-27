import {helpPaths,standaloneGuidePaths,toolPaths,topicPaths} from './check-discovery.mjs';

// Independent of generated HTML, feeds and sitemaps. Count approved topics, not output files.
export function approvedGuidePaths(read,languages){
  const manifest=JSON.parse(read('content/guide-manifest.json'));
  const schedule=JSON.parse(read('content/article-schedule.json'));
  const guides=Object.keys(schedule).filter(file=>/^guides\/[a-z0-9-]+\/index\.html$/.test(file))
    .map(file=>'/'+file.slice(0,-'index.html'.length)).sort();
  if(!guides.length||guides.length!==manifest.translatedPairs||guides.length!==manifest.languages.zh||guides.length!==manifest.languages.en)
    throw Error('文章清单和首发登记的主题数量不一致');
  const expected=new Set(languages.flatMap(l=>guides.map(relative=>l.path.slice(1)+relative.slice(1)+'index.html')));
  for(const file of expected) if(!Object.hasOwn(schedule,file)) throw Error(`缺少语言首发登记：${file}`);
  for(const file of Object.keys(schedule)) if(!expected.has(file)) throw Error(`未登记的语言或主题：${file}`);
  // Historical paths remain protected even if a replacement article keeps the same count.
  for(const url of Object.keys(JSON.parse(read('content/guide-dates.json')))){
    if(/^\/(?:[a-z-]+\/)?guides\/[^/]+\/$/.test(url)&&!expected.has(url.slice(1)+'index.html')) throw Error(`历史指南丢失：${url}`);
  }
  return guides;
}

export function expectedInventory(read){
  const site=JSON.parse(read('site-data.json'));
  const languages=JSON.parse(read('content/languages.json'));
  const destinations = site.destinations.map(d => `/coupons/${d.slug}/`);
  const core = new Map([
    ['首页', ['/']], ['关于', ['/about/']], ['指南中心', ['/guides/']],
    ['工具中心', ['/tools/']], ['工具', toolPaths.filter(p => p.startsWith('/tools/') && p !== '/tools/')],
    ['帮助中心', ['/help/']], ['帮助', helpPaths.filter(p => p.startsWith('/help/') && p !== '/help/')],
    ['主题中心', topicPaths.filter(p => !languages.some(l=>l.path!=='/'&&p.startsWith(l.path)))],
    ['优惠', destinations], ['运费计算', destinations.map(p => p + 'shipping-calculator/')],
  ]);
  const corePaths = [...core.values()].flat();
  const guides = approvedGuidePaths(read, languages);
  const specials = [];
  function topics(countries, slugs) {
    for (const country of countries) for (const slug of slugs) specials.push(`/coupons/${country}/${slug}/`);
  }
  topics(['australia','canada','singapore','united-kingdom','united-states'], ['redemption','routes','troubleshooting']);
  topics(['japan','russia','taiwan','thailand'], ['shipping-guide']);
  topics(['malaysia'], ['tutorial','myonly','sea-freight','troubleshooting','december-2026']);
  const layers = new Map([['核心',corePaths], ['长篇指南',guides], ['国家专题',specials.sort()], ['独立中文指南',standaloneGuidePaths]]);
  const localized=[...corePaths,...guides,...specials];
  const paths=new Set([...standaloneGuidePaths,...languages.flatMap(l=>localized.map(p=>l.path+p.slice(1)))]);
  if(paths.size!==standaloneGuidePaths.length+localized.length*languages.length) throw Error('重复的公开页面路径');
  return {core,corePaths,layers,specials,destinations,paths};
}
