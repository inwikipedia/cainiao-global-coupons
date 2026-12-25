import { modifiedAt } from './page-dates.mjs';
import { topicLinks, publisher } from './topic-links.mjs';
import { locales } from '../content/language-menu.mjs';
import { copyFor, direction, versions } from '../content/global.mjs';
import { toolText, renderLocalTool } from './local-tools.mjs';
import { helpText, renderLocalHelp } from './local-help.mjs';
import { languageMenu } from '../content/language-menu.mjs';
import { renderHelp } from './help-content.mjs';
import { illustration, searchAssetsFor } from './illustrations.mjs';
import { calculatorFor } from '../content/my-calculator.mjs';
import { appDownload } from './render-coupon.mjs';
import { renderExtra } from './extra-tools.mjs';

// The order also defines the two task groups in the directory.
export const catalog = [
  ['', '集运工具中心', 'Shipping tools', '从测量包裹到比较报价，按需要选择工具。所有计算都在本机完成。', 'Measure a parcel, compare quotes or check savings. Calculations stay in your browser.'],
  ['shipping-calculator', '国际运费比价', 'Shipping calculator', '输入两条线路的首重、续重和附加费，比较优惠后的总运费。', 'Compare two quotes including first weight, additional weight, fees and discounts.'],
  ['discount-calculator', '优惠码省钱计算器', 'Promo code calculator', '按收货地查找参考码，以假设减免 20%（即 8 折）试算符合条件的运费；这不是任何参考码承诺的固定优惠，实际优惠、适用条件和资格以 Cainiao 结算页为准。', 'Find the reference code for your destination and run a hypothetical calculation assuming 20% off eligible shipping fees. This is not a fixed discount promised by any reference code; the actual discount, applicable conditions and eligibility are subject to the Cainiao checkout page.'],
  ['consolidation-calculator', '合包与分包比价', 'Consolidation savings', '比较分开发货与合并寄送的总费用，判断合包是否划算。', 'Compare separate shipments with the cost of sending one combined parcel.'],
  ['repacking-calculator', '重新包装计算器', 'Repacking calculator', '比较更换外箱前后的计费重量，判断缩小包装能否减重。', 'Check whether a smaller box would reduce the weight used for billing.'],
  ['volumetric-weight', '体积重计算器', 'Volumetric weight', '输入外箱尺寸和线路除数，将包裹占用的空间换算成公斤。', 'Convert the outside dimensions of a box to kilograms using the route divisor.'],
  ['chargeable-weight', '计费重量计算器', 'Chargeable weight', '比较实重与体积重，再按线路的重量档位向上进位。', 'Take the higher of actual and volumetric weight and round up to the billing increment.'],
  ['cbm-calculator', '海运体积计算器', 'CBM calculator', '根据外箱长、宽、高及件数计算海运总体积（立方米）。', 'Calculate total cubic metres for one or more identical cartons.'],
  ['unit-converter', '国际单位换算', 'Unit converter', '在厘米与英寸、公斤与磅之间换算包裹尺寸和重量。', 'Convert parcel measurements between centimetres and inches, or kilograms and pounds.']
];
export const helpCatalog = [
  ['', '集运帮助中心', 'Shipping help', '寄件前核对物品，发货后读懂物流状态，遇到异常时找到下一步。', 'Check items before shipping, interpret tracking updates and find out who to contact.'],
  ['tracking', '物流查询与状态解析', 'Parcel tracking', '前往官方渠道查件，或输入中英文物流状态查看含义和下一步。', 'Track a parcel on the official site or look up a status in English or Chinese.'],
  ['problems', '包裹异常处理', 'Shipping problems', '按仓库、清关和派送阶段查找问题，准备联系相关方所需的资料。', 'Find next steps and supporting documents for warehouse, customs and delivery issues.'],
  ['restrictions', '禁运与限寄物品', 'Shipping restrictions', '按商品类别查找寄送前需要确认的条件。最终以目的地和所选线路的要求为准。', 'Look up an item category and check the requirements for your route and destination.']
];
const home = lang => lang === 'zh' ? '/' : `/${lang}/`;

function basicForm(slug, lang, site, esc, t) {
  const field = (name, label, hint, value='', min='0.001', step='any') =>
    `<label>${label}<input required type="number" inputmode="decimal" name="${name}" min="${min}" max="${name==='amount' ? 9999999 : 10000}" step="${step}" value="${value}" placeholder="${hint}"></label>`;
  const result = (key, label) => `<span>${label}<strong data-result="${key}">—</strong></span>`;
  if (slug === 'discount-calculator') {
    const options = site.destinations.map(d => `<option value="${esc(d.code)}" data-guide="${home(lang)}coupons/${d.slug}/">${esc(d[lang])}</option>`).join('');
    return `<div class="fields"><label>${t('收货地','Destination')}<select name="destination">${options}</select></label>
      ${field('amount',t('可优惠运费（元）','Eligible fee (CNY)'),'500.00','','0.01','0.01')}</div>
      <div class="results" aria-live="polite">${result('total',t('折后运费','After discount'))}${result('saved',t('预计节省','You save'))}</div>
      <p>${t('这是假设符合条件的运费减免 20%（即 8 折）的数学试算示例，并非任何参考码承诺的固定优惠；不含附加费，实际优惠、优惠上限、适用条件和资格以 Cainiao 结算页为准。','This mathematical example assumes 20% off eligible charges; it is not a fixed discount promised by any reference code. Surcharges are excluded. The actual discount, limits, applicable conditions and eligibility are subject to the Cainiao checkout page.')}</p>
      <div class="offer"><code></code><button type="button" class="copy" data-copy="">${t('复制优惠码','Copy code')}</button><a data-guide-link>${t('查看用券步骤','How to redeem')} →</a></div>`;
  }
  const billable = slug === 'chargeable-weight';
  return `<div class="fields">${field('length',t('长','Length')+' (cm)','40')}${field('width',t('宽','Width')+' (cm)','30')}
    ${field('height',t('高','Height')+' (cm)','25')}${field('divisor',t('材积除数','Divisor')+' (cm³/kg)','','6000','1')}
    ${billable ? `${field('kg',t('实际重量','Actual weight')+' (kg)','3')}<label>${t('向上进位','Round up to')}<select name="step"><option value="0">${t('不进位','No rounding')}</option>${[0.1,0.5,1].map(n=>`<option value="${n}">${n} kg</option>`).join('')}</select></label>` : ''}</div>
    <div class="results" aria-live="polite">${result('volume',t('体积重','Volumetric weight'))}${billable ? result('chargeable',t('计费重量','Billable weight')) : ''}</div>
    <p>${t('体积重 = 长 × 宽 × 高 ÷ 材积除数。例：40 × 30 × 25 ÷ 6000 = 5 kg。请按线路报价调整示例参数。','Volumetric weight = length × width × height ÷ divisor. Example: 40 × 30 × 25 ÷ 6000 = 5 kg. Use the divisor specified by your carrier.')}</p>`;
}

const restrictionGuides = [
  'prohibited-items-list', 'declare-sensitive-goods', 'food-shipping-options',
  'cosmetics-shipping-options', 'sensitive-goods-channels', 'customs-documents'
];

function calculatorLinks(lang, destinations, local, esc) {
  const heading = local ? local.ui.shipping : lang === 'zh' ? '按目的地计算运费' : 'Shipping calculators by destination';
  const links = destinations.map(d => {
    const country = local ? local.countries[d.slug] : d[lang];
    return `<a href="${home(lang)}coupons/${esc(d.slug)}/shipping-calculator/">${esc(country)} <bdi>${esc(d.currency)}</bdi></a>`;
  });
  return `<section class="tool-links" id="destination-calculators"><h2>${esc(heading)}</h2><div class="tool-countries">${links.join('\n')}</div></section>`;
}

function restrictionLinks(lang, heading, guideFor, esc) {
  const links = restrictionGuides.map(slug => {
    const {title} = guideFor(lang, slug);
    if (!title) throw Error(`Missing guide title: ${lang}/${slug}`);
    return `<a href="${home(lang)}guides/${slug}/">${esc(title)}</a>`;
  });
  return `<section class="tool-links" id="restriction-guides"><h2>${esc(heading)}</h2><div class="tool-reading">${links.join('\n')}</div></section>`;
}

export function buildTools(site, esc, write, guideFor) {
  buildDirectory('tools', catalog, site, esc, write, guideFor);
  buildDirectory('help', helpCatalog, site, esc, write, guideFor);
}

function buildDirectory(section, pages, site, esc, write, guideFor) {
  const help = section === 'help';
  const url = (lang, slug='') => `${home(lang)}${section}/${slug ? slug+'/' : ''}`;
  const peers = slug => [...locales.map(l=>[l.hreflang,url(l.key,slug)]),['x-default',url('en',slug)]];
  const base = site.site_url.replace(/\/$/,'');
  const entries = [];
  for (const {key:lang,hreflang:locale,label} of locales) {
    const t = (zh,en) => lang==='zh' ? zh : en;
    const local = copyFor(locale);
    const u = local?.ui;
    const localized = local && (help ? helpText(lang) : toolText(lang));
    const history = u && Object.fromEntries(['save','history','restore','remove','local','saved','clear','storage','choose'].map(k=>[k,u[k]]));
    const list = pages.map(([slug,zh,en,cnDesc,enDesc]) => {
      const rawTitle = localized ? localized[slug].title : t(zh,en);
      const rawDesc = localized ? localized[slug].desc : t(cnDesc,enDesc);
      return {slug,title:esc(rawTitle),desc:esc(rawDesc),rawTitle,rawDesc,path:url(lang,slug)};
    });
    const hub = list[0];
    for (const page of list) {
      const {slug,title,desc,path} = page;
      const alternatives = peers(slug);
      const links = (tag, end) => alternatives.map(([code,link]) => `<${tag} rel="alternate" hreflang="${code}" href="${base+link}"${end}`).join('\n');
      entries.push(`<url><loc>${base+path}</loc><lastmod>${modifiedAt(path)}</lastmod>${links('xhtml:link','/>')}</url>`);
      const fullTitle = `${title}${local?' · '+esc(label):''} | ${esc(site.site_name)}`;
      const image = base+'/assets/social-card.png';
      const schema = !slug ? {
        '@context':'https://schema.org','@type':'CollectionPage',name:page.rawTitle,description:page.rawDesc,url:base+path,inLanguage:locale,
        mainEntity:{'@type':'ItemList',numberOfItems:list.length-1,itemListElement:list.slice(1).map((item,index)=>({
          '@type':'ListItem',position:index+1,name:item.rawTitle,url:base+item.path
        }))}
      } : help ? {
        '@context':'https://schema.org','@type':'WebPage',name:page.rawTitle,description:page.rawDesc,url:base+path,inLanguage:locale,
        breadcrumb:{'@type':'BreadcrumbList',itemListElement:[hub,page].map((item,index)=>({
          '@type':'ListItem',position:index+1,name:item.rawTitle,item:base+item.path
        }))}
      } : {
        '@context':'https://schema.org','@type':'WebApplication',name:page.rawTitle,description:page.rawDesc,url:base+path,inLanguage:locale,
        applicationCategory:'UtilitiesApplication',operatingSystem:'Web',browserRequirements:'Requires JavaScript',isAccessibleForFree:true,
        isPartOf:{'@type':'CollectionPage',name:hub.rawTitle,url:base+hub.path}
      };
      schema.publisher=publisher(site);
      schema.dateModified=modifiedAt(path);
      const ld = JSON.stringify(schema).replaceAll('<','\\u003c');
      const group = (heading,items) => `<section><h2>${heading}</h2>${items.map(item=>`<a class="tool-row" href="${item.path}"><strong>${item.title}</strong><span>${item.desc}</span></a>`).join('\n')}</section>`;
      let body;
      if (help) {
        body = slug ? (local ? renderLocalHelp(slug,lang) : renderHelp(slug,lang)) : `<div class="help-list">${group(u?.help ?? t('按问题查找','Find help by topic'),list.slice(1))}</div>`;
      } else if (!slug) {
        body = local ? `<div class="directory">${group(u.compare,list.slice(1,5))}${group(u.tools,list.slice(5))}</div>` : `<div class="directory">${group(t('运费与省钱','Rates and savings'),list.slice(1,5))}${group(t('尺寸与重量','Size and weight'),list.slice(5))}</div>`;
      } else {
        const shipping = slug === 'shipping-calculator';
        const extra = !local && renderExtra(slug,lang);
        const form = shipping ? calculatorFor(locale) : local ? renderLocalTool(slug,lang,site,esc) : extra ?
          `${extra}<script defer src="/assets/extra-tools.js"></script>` :
          `<div class="tool-form" data-basic="${slug}">${basicForm(slug,lang,site,esc,t)}<p role="status" class="tool-error"></p></div><script defer src="/assets/basic-tools.js"></script>`;
        body = `<div class="workspace"><div>${form}${!shipping && !local ? `<noscript>${t('请启用 JavaScript 进行本地计算。','Enable JavaScript to calculate locally.')}</noscript>` : ''}</div>
          <nav aria-label="${hub.title}"><a href="${hub.path}">${hub.title}</a>${list.slice(1).map(item=>`<a href="${item.path}"${item===page?' aria-current="page"':''}>${item.title}</a>`).join('')}</nav></div>`;
      }
      if (!help && !slug) {
        body += calculatorLinks(lang, site.destinations, local, esc);
      } else if (help && slug === 'restrictions') {
        body += restrictionLinks(lang, u?.guides ?? t('相关指南','Related guides'), guideFor, esc);
      }
      body += `<nav class="tool-topics" aria-label="${esc(u?.guides ?? t('指南库','Guides'))}">${topicLinks(lang, home(lang), esc)}</nav>`;
      write(path+'index.html',`<!doctype html>
<html lang="${locale}"${direction(locale)}><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${fullTitle}</title><meta name="description" content="${desc}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="alternate" type="application/rss+xml" title="${esc(site.site_name)} · Cainiao" href="${base}/coupons.xml">
<link rel="canonical" href="${base+path}">
${links('link','>')}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(site.site_name)}"><meta property="og:url" content="${base+path}">
<meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${desc}"><meta property="og:locale" content="${locale.replace('-','_')}">
<meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.site_name)} — ${title}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${fullTitle}"><meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${esc(site.site_name)} — ${title}">
<link rel="icon" href="${site.icon}"><link rel="stylesheet" href="/assets/locale-flags.css"><link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/tools.css">
${!slug ? searchAssetsFor(lang) : ''}
${help && local ? '<link rel="stylesheet" href="/assets/help-center.css">' : help ? '<link rel="stylesheet" href="/assets/help-center.css"><script defer src="/assets/help-center.js"></script>' : '<script defer src="/assets/shipping-math.js"></script><script defer src="/assets/app.js"></script>'}
${!help && slug ? '<link rel="stylesheet" href="/assets/tool-history.css"><script defer src="/assets/tool-history.js"></script>' : ''}<script type="application/ld+json">${ld}</script></head>
<body data-copied="${local?esc(local.copied):t('已复制：','Copied:')}" data-copy-failed="${local?esc(local.copy_failed):t('请手动复制：','Copy manually:')}"${history && !help && slug ? ` data-history="${esc(JSON.stringify(history))}"` : ''}>
<div class="topline"></div><header class="wrap"><nav class="tools-top"><a class="brand" href="${home(lang)}"><img src="${site.logo}" width="36" height="36" alt="">${site.site_name}</a>
<a href="${home(lang)}${help?'tools':'help'}/">${help?(u?.tools ?? t('工具','Tools')):(u?.help ?? t('帮助','Help'))}</a><a href="${home(lang)}#codes">${u?.codes ?? t('优惠码','Codes')}</a><a href="${home(lang)}guides/">${u?.guides ?? t('指南库','Guides')}</a></nav>${languageMenu(locale, versions(path.slice(home(lang).length)),esc)}</header>
<main><div class="tools-intro"><div class="wrap intro-layout"><div><a href="${slug?hub.path:home(lang)}">← ${slug?hub.title:(u?.home ?? t('首页','Home'))}</a>
<h1>${title}</h1><p>${desc}</p></div>${illustration(slug || section)}</div></div><div class="wrap">${!slug ? '<div data-site-search></div>' : ''}${body}</div></main>
<footer class="wrap tools-end"><div>${local?.footer ?? t('使用报价试算，付款前请核对结算明细。','Independent guide. Confirm rates and discounts at checkout.')}</div><div>${appDownload(site,locale,null,esc)}</div></footer>
<div class="toast" id="toast" role="status"></div></body></html>\n`);
    }
  }
  write(`sitemap-${section}.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`);
}
