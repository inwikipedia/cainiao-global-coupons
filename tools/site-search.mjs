import { hubs, topicSlugs } from './topic-links.mjs';
import { editions } from '../content/editions.mjs';
import { traditional } from './traditional.mjs';
import { otherLocales, copyFor } from '../content/global.mjs';
import { toolText } from './local-tools.mjs';
import { helpText } from './local-help.mjs';
import { helpKeywords } from './help-content.mjs';
import { catalog, helpCatalog } from './build-tools.mjs';

const aliases = {
  'shipping-calculator': '运费计算器 首重 续重 报价 quote rates fees',
  'discount-calculator': '折扣 coupon savings',
  'consolidation-calculator': '合箱 合并 拆单 combined separate parcels',
  'repacking-calculator': '换箱 减重 缩箱 repack',
  'volumetric-weight': '材积重 抛重 泡重 dimensional weight divisor',
  'chargeable-weight': '实重 进位 actual billable weight rounding',
  'cbm-calculator': '立方米 方数 cubic metres meters volume sea freight',
  'unit-converter': '厘米 英寸 公斤 磅 cm inches kg lbs conversion',
  'help': 'help center 常见问题 FAQ support',
  'tracking': '物流状态解析 包裹追踪 tracking statuses 查件 查单 查物流 物流跟踪 运单号 快递单号 轨迹 签收 track shipment status number delivery',
  'problems': '集运异常 仓库 清关 派送 warehouse customs delivery 问题处理 丢件 丢失 破损 延误 未入库 退货 退款 赔偿 客服 lost missing damaged delayed refund returns claims support',
  'restrictions': '敏感品筛查 restricted items 禁寄 违禁品 禁运品 限运 敏感货 能寄 电池 液体 食品 prohibited restricted banned items batteries liquids food',
};

export function buildSearch(site, guides, write, coupons) {
  const entries = topicSlugs.map(slug=>({type:'guides',path:`/${slug}/`,
    zh:hubs.zh[slug].title,en:hubs.en[slug].title,keywords:`${hubs.zh[slug].desc} ${hubs.en[slug].desc}`}));
  for (const [type, pages] of [['tools', catalog], ['help', helpCatalog]]) {
    for (const [slug, zh, en] of pages) {
      const keywords = aliases[slug || type] || '';
      entries.push({ type, path: `/${type}/${slug ? slug + '/' : ''}`, zh, en, keywords: type==='help' ? [keywords, helpKeywords(slug)].join(' ') : keywords });
    }
  }
  for (const { slug, zh, en, code, synonyms, currency } of site.destinations) {
    entries.push({ type: 'coupons', path: `/coupons/${slug}/`, zh, en, code, keywords: [synonyms, currency].join(' ') });
  }

  // Match localized quotes and destination-specific guides without inventing translations.
  const topics = new Map();
  for (const page of coupons) {
    if (page.landing || !/^\/(en\/)?coupons\//.test(page.url)) continue;
    const path = page.url.replace(/^\/en\//,'/');
    const topic = topics.get(path) || {type: 'coupons', path, keywords: ''};
    topic[page.url.startsWith('/en/') ? 'en' : 'zh'] = page.title;
    topic.keywords += ` ${page.d.zh} ${page.d.en} ${page.slug==='shipping-calculator' ? '运费计算器 shipping calculator' : ''}`;
    topics.set(path,topic);
  }
  entries.push(...topics.values());
  entries.push({type:'guides',path:'/about/',zh:'关于本站与来源',en:'About and sources'});
  // Only set a language key when that translation actually exists.
  entries.push({ type: 'guides', path: '/guides/', zh: '攻略中心 · 指南库', en: 'Shipping guides' });
  const articles = new Map();
  for (const { slug, lang, title, h1, desc, code } of guides) {
    if (!articles.has(slug)) {
      articles.set(slug, { type: 'guides', path: `/guides/${slug}/`, keywords: [] });
    }
    const article = articles.get(slug);
    article[lang] = title;
    article.keywords.push(h1 !== title ? h1 : '', desc, code);
  }
  for (const article of articles.values()) {
    entries.push({ ...article, keywords: article.keywords.filter(Boolean).join(' ') });
  }
  write('assets/search-index.js', `window.CainiaoSearchIndex=${JSON.stringify(entries)};\n`);
  // One compact index per locale; do not load 23 unrelated dictionaries.
  for (const {key, path, hreflang} of otherLocales) {
    const {ui} = copyFor(hreflang);
    const pages=[];
    function add(category,relative,title,words='',code='') {
      pages.push({category,href:path+relative,title,words,code,locale:hreflang});
    }
    for (const [type,labels] of [['tools',toolText(key)],['help',helpText(key)]]) {
      for (const [slug,entry] of Object.entries(labels)) {
        add(ui[type],type+'/'+(slug?slug+'/':''),entry.title,[entry.desc,aliases[slug],type==='help'?helpKeywords(slug):''].join(' '));
      }
    }
    for (const p of coupons.filter(p=>p.url.startsWith(path+'coupons/'))) {
      add(ui.codes,p.url.slice(path.length),p.landing?p.d[key]:p.title,
        [p.d.en,p.d[key],p.d.synonyms,p.d.currency,p.title].join(' '),p.landing?p.d.code:'');
    }
    for(const article of editions.filter(g=>g.key===key)) add(ui.guides,`guides/${article.slug}/`,article.text.title,article.text.desc);
    if(key==='zh-tw') for(const g of guides.filter(g=>g.lang==='zh')) add(ui.guides,`guides/${g.slug}/`,traditional(g.title),traditional(g.desc));
    for (const slug of topicSlugs) add(ui.guides,slug+'/',hubs[key][slug].title,hubs[key][slug].desc);
    add(ui.about,'about/',ui.about,ui.method);
    add(ui.guides,'guides/',ui.guides,[ui.steps,ui.step1,ui.step2,ui.step3,ui.step4].join(' '));
    const data={pages,search:ui.search,noResults:ui.noResults,placeholder:[ui.codes,ui.tools,ui.guides,ui.help].join(' · ')};
    write(`assets/search/${key}.js`, `window.CainiaoLocalSearch=${JSON.stringify(data)};\n`);
  }
}
