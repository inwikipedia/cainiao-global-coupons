import { readFileSync } from 'node:fs';
import { toolText } from './local-tools.mjs';
import { helpText } from './local-help.mjs';

const zhKeywords = JSON.parse(readFileSync(new URL('../content/guide-keywords-zh.json', import.meta.url), 'utf8'));
export const directoryGuide = 'cainiao-promo-codes-explained';
const overview = '/zh-guides/cainiao-coupon-codes-all-destinations.html';

// A checkout example may use one country's code without being a guide to that country.
export function guideMarket(g, destinations) {
  if (!g.code || !/(-taobao-double-gst-refund|-route-comparison|-customs-and-duties|-shopping-festival-calendar|-shopping-holiday-calendar)$|^taobao-shipping-to-/.test(g.slug)) return null;
  const market = destinations.find(d => d.code === g.code);
  const id = market?.slug === 'united-states' ? 'us' : market?.slug;
  if (!market || !(g.slug.startsWith(id+'-') || g.slug === 'taobao-shipping-to-'+id)) throw Error(`Destination mismatch: ${g.slug}`);
  return market;
}

export function articleKeywords(g, market, key = g.lang, localizedTopic) {
  const primary = key === 'zh' ? (g.keyword || zhKeywords[g.slug]) : key === 'en' ? g.keyword : localizedTopic;
  if (!primary) throw Error(`Missing article topic for ${key}:${g.slug}`);
  // Reuse a short, complete localized heading phrase; never truncate words or add English SEO copy.
  const phrase = localizedTopic && g.h1.split(/[:：؟?？]| [–—] /u)[0].trim();
  return [...new Set([primary, ...(g.keywords || []), phrase && phrase.length <= 65 ? phrase : null, market?.[key], market?.code].filter(Boolean))];
}

// Section numbers refer to the shared editorial outline, not translated words.
const actions = {
  'cainiao-vs-yanwen':[3,'shipping-calculator'], 'black-friday-shopping-guide':[3,'discount-calculator'],
  'black-friday-shipping-budget': [2,'volumetric-weight'], 'customs-documents': [4,'restrictions'],
  'sensitive-goods-channels': [4,'restrictions'], 'customs-duties-basics': [1,'restrictions'],
  'australia-customs-and-duties':[2,'restrictions'], 'canada-customs-and-duties':[4,'restrictions'],
  'us-customs-and-duties':[4,'restrictions'], 'japan-customs-and-duties':[3,'restrictions'],
  'combine-parcels': [2,'consolidation-calculator'], 'split-shipment-strategy': [2,'consolidation-calculator'],
  'remove-shoe-boxes-and-extra-weight': [3,'repacking-calculator'], 'weight-and-billing-rules': [1,'chargeable-weight'],
  'volumetric-weight-calculation': [1,'volumetric-weight'], 'volumetric-weight-explained': [1,'volumetric-weight'],
  'weight-based-vs-volume-based': [1,'chargeable-weight'], 'packing-hacks-volumetric-weight': [1,'repacking-calculator'],
  'use-promo-code-at-checkout': [2,'discount-calculator'], 'pay-shipping-fee': [3,'discount-calculator'],
  'shipping-budget-worksheet': [1,'shipping-calculator'], 'landed-cost-calculation': [1,'shipping-calculator'],
  'prohibited-items-list': [1,'restrictions'], 'prohibited-items-china-shipping': [1,'restrictions'],
  'declare-sensitive-goods': [1,'restrictions'], 'track-international-parcel': [1,'tracking'],
};
const labels = {
  'cbm-calculator':['海运体积计算器','CBM calculator'],
  'consolidation-calculator':['合箱计算器','Consolidation calculator'], 'repacking-calculator':['重新包装计算器','Repacking calculator'],
  'chargeable-weight':['计费重计算器','Chargeable weight calculator'], 'volumetric-weight':['体积重计算器','Volumetric weight calculator'],
  'discount-calculator':['运费优惠计算器','Shipping discount calculator'], 'shipping-calculator':['运费计算器','Shipping calculator'],
  restrictions:['禁运与限制物品','Restricted items'], tracking:['物流查询','Parcel tracking']
};
const references = {
  'canada-customs-and-duties': {1:'ca-cbsa-mail-courier-duty',2:'ca-cbsa-importing-by-mail',4:'ca-cbsa-restricted-goods'},
  'canada-route-comparison': {3:'ca-cbsa-mail-courier-duty'},
  'taobao-shipping-to-canada': {2:'ca-cbsa-importing-by-mail',3:'ca-cbsa-mail-courier-duty',4:'upu-addressing-solutions'},
  'volumetric-weight-explained': {1:'dhl-volumetric-weight'}
};

export function sectionLinks({g, key, prefix, market, sources, resolveGuide, esc, codes, related}) {
  const local = key !== 'zh' && key !== 'en';
  const links = new Map();
  function add(section, href, text, lang='') {
    if (!g.sections[section-1] || !href || !text) throw Error(`Invalid reading link ${key}:${g.slug} #${section}`);
    if (!links.has(section)) links.set(section, []);
    links.get(section).push(`<a href="${esc(href)}"${href===overview?' lang="zh-CN"':''}>${lang ? `<span lang="${lang}">${esc(text)}</span>` : esc(text)}</a>`);
  }
  function label(id, help=false) {
    return local ? (help ? helpText(key) : toolText(key))[id].title : labels[id][key==='en'?1:0];
  }
  if (market) {
    const root = `${prefix}coupons/${market.slug}/`;
    const section = g.slug.includes('calendar') ? 4 : 2;
    add(section,root+'shipping-calculator/',`${market[key]} · ${label('shipping-calculator')}`);
    add(g.sections.length,root,`${market[key]} · ${codes}`);
  }
  if (g.shippingTool) add(1,`${prefix}tools/${g.shippingTool}/`,label(g.shippingTool));
  if (actions[g.slug]) {
    const [section,id]=actions[g.slug];
    const help = id==='restrictions' || id==='tracking';
    const href=`${prefix}${help?'help':'tools'}/${id}/`;
    if (!JSON.stringify(g.sections).includes(href)) add(section,href,label(id,help));
  }
  const followUp = {
    'prohibited-items-list':[4,'returns-and-refunds'],
    'declare-sensitive-goods':[5,'split-shipment-strategy'],
    'customs-documents':[3,'track-international-parcel']
  }[g.slug];
  if (followUp) {
    const [section,slug]=followUp;
    const target=resolveGuide(slug);
    add(section,target.href,target.title);
  }
  if (key==='zh' && g.slug===directoryGuide) add(2,overview,'10 个目的地优惠码对照与选码指南（简体中文）');
  if (!JSON.stringify(g.sections).includes('{{guide:')) {
    const target=resolveGuide(g.related[0]);
    add(g.sections.length-1,target.href,`${related} · ${target.title}`);
  }
  for (const [section,id] of Object.entries(references[g.slug] || {})) {
    const source=sources.find(s=>s.id===id);
    if (!source) throw Error(`Missing reference ${id} on ${g.slug}`);
    add(Number(section),`#source-${id}`,source.publisher+' · '+source.title[key==='zh'?'zh':'en'],local?'en':'');
  }
  return section => links.has(section) ? `<p class="reading-links">${links.get(section).join(' · ')}</p>` : '';
}

// A local decision aid is additional to the shared translated section outline.
export function caseStudy(g, study, esc, resolveTitle) {
  if (!study) return '';
  const {heading,decision,example,proof,tool,guide}=study;
  const en=g.lang==='en';
  const prefix=en?'/en/':'/';
  if(!heading || !decision || !example || !proof || !labels[tool] || !guide || guide===g.slug) throw Error(`Incomplete case for ${g.slug}`);
  const regional=study.market && tool==='shipping-calculator';
  const toolPath=regional?`coupons/${study.market}/shipping-calculator`:`tools/${tool}`;
  const toolLabel=regional?(en?'Canada shipping calculator':'加拿大运费计算器'):labels[tool][en?1:0];
  return `<section class="callout tip" aria-labelledby="worked-case"><h2 id="worked-case">${esc(heading)}</h2>
<p>${esc(decision)}</p><p><strong>${en?'Worked example: ':'计算示例：'}</strong>${esc(example)}</p>
<p>${esc(proof)}</p><p><a href="${prefix}${toolPath}/">${esc(toolLabel)}</a> · <a href="${prefix}guides/${guide}/">${esc(resolveTitle(guide))}</a></p></section>`;
}
