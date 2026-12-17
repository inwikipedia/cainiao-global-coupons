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
  const entries = [];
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
}
