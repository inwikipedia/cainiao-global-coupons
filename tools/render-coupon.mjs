import { malaysiaRates } from '../content/malaysia-rates.mjs';
import { siteNavigation, siteNavigationStyles } from './site-navigation.mjs';
import { marketImportDecision } from './market-import-decision.mjs';
import { canadaImportCheck } from './canada-import-check.mjs';
import { canadaReadingPaths } from './reading-paths.mjs';
import {marketFaq} from '../content/market-faq.mjs';
import {marketSources} from '../content/market-sources.mjs';
import {marketProfiles} from '../content/market-profiles.mjs';
import {marketExample} from '../content/market-examples.mjs';
import {checkoutImage,checkoutFigure} from './checkout-image.mjs';
import { campaignModified as modifiedAt, campaignNotice } from './campaign-display.mjs';
import { topicLinks } from './topic-links.mjs';
import { canadaPanel } from '../content/canada-market.mjs';
import { copyFor, direction } from '../content/global.mjs';
import { localeFor } from '../content/language-menu.mjs';
import { languageMenu } from '../content/language-menu.mjs';
import { articleArt } from './article-art.mjs';
import { fontHead } from '../content/fonts.mjs';
const labels = {
  'zh-CN':['简体中文','复制','已复制','请手动复制','','菜鸟集运服务信息','其他目的地优惠码'],
  en:['English','Copy','Copied','Copy manually','','Cainiao shipping information','All destinations'],
  'ms-MY':['Bahasa Melayu','Salin','Disalin','Salin secara manual','','Maklumat penghantaran Cainiao','Semua destinasi']
};

const text = p => p.labels ?? labels[p.lang] ?? labels[p.lang.split('-')[0]];

export function shippingDiscount(site, lang) {
  const labels = site.shippingDiscountLabels;
  return (labels[lang] ?? labels[lang.split('-')[0]] ?? copyFor(lang)?.discount ?? labels.en)
    .replace('{off}',site.discountPercent).replace('{rate}',(100-site.discountPercent)/10);
}

const validity = lang => lang === 'zh-CN' ? '官方优惠码 · 长期有效' : lang.startsWith('en') ? 'Official code · Long-term validity' : copyFor(lang).status;
export const codeNote = (page, site) => shippingDiscount(site, page.lang)+' · '+validity(page.lang);

// Translation sets must never mix a calculator, a tutorial and a landing page.
export function localizedLinks(page, pages) {
  const group = pages.filter(p => p.d === page.d &&
    (page.landing ? p.landing : !p.landing && p.slug===page.slug));
  const links = group.map(({lang,url}) => ({lang,url}));
  const english = group.find(p=>p.lang.startsWith('en-'));
  if (!english) throw new Error(`Missing English fallback for ${page.url}`);
  for (const {lang,url} of group) {
    const generic = lang.split('-')[0];
    if (generic !== 'zh' && !links.some(link=>link.lang===generic)) links.push({lang:generic,url});
  }
  links.push({lang:'x-default',url:english.url});
  return links;
}

// Pass only the referring origin when the browser permits it. No invented
// provider or campaign tokens: those come from the app publisher.
export function appDownload(site,lang,d,esc) {
  const {url,storefronts,labels} = site.app_store;
  const locale = lang.toLowerCase();
  const label = labels[locale] ?? labels[locale.split('-')[0]] ?? copyFor(lang).app;
  const store = d ? storefronts[d.slug] : 'us';
  const href = store === 'tw'
    ? url.replace('/us/app/cainiao-easier-consolidation/',`/tw/app/cainiao-${encodeURIComponent('讓集運更簡單')}/`)
    : url.replace('/us/app/',`/${store}/app/`);
  const name = store === 'tw' ? 'CAINIAO - 讓集運更簡單' : 'CAINIAO - Easier Consolidation';
  return `<a class="app-download" href="${esc(href)}" target="_blank" rel="noopener" referrerpolicy="origin"><span>App Store ↗</span>${esc(label)}</a><small class="app-name">${name}</small>`;
}

export function renderCoupon(page, pages, site, esc, reading='', guideFor) {
  const {lang, d, url, title, description, html} = page;
  const [,copy,copied,failed,,official,all] = text(page);
  const base = site.site_url.replace(/\/+$/, '');
  const brand = site.site_name;
  const canonical = base + url;
  const {path:home,key} = localeFor(lang);
  const local = copyFor(lang);
  const ui=local?.ui;
  const en = lang.startsWith('en-');
  const zh = lang === 'zh-CN';
  const faq = marketFaq(page, esc, canonical);
  const tool = page.slug === 'shipping-calculator';
  const root = pages.find(p => p.landing && p.d === d && p.lang === lang);
  const peers = pages.filter(p=>p.d===d && (page.landing ? p.landing : !p.landing && p.slug===page.slug));
  const alternates = localizedLinks(page,pages).map(p => `<link rel="alternate" hreflang="${p.lang}" href="${base+p.url}">`).join('\n');
  const links = (items, otherMarkets=false) => items.map(p=>{
    const label = otherMarkets ? (ui ? p.d[key] : en ? `${p.d.en} shipping codes` : `${p.d.zh}集运优惠码`) : p.title;
    return `<a href="${p.url}">${esc(label)}</a>`;
  }).join('');
  const related = pages.filter(p=>p.d === d && p.lang === lang && p !== page);
  const destinations = pages.filter(p=>p.landing && localeFor(p.lang).key===key && p.d!==d);
  const crumbs = [{url:home,title:brand}, ...(page.landing ? [] : [root]), page];
  const breadcrumb = { '@type':'BreadcrumbList', itemListElement:crumbs.map((p,i)=>({
    '@type':'ListItem', position:i+1, name:p.title, item:base+p.url
  }))};
  const sectionName = page.heading ?? (en ? `Shipping to ${d.en}` : `${d.zh}集运专题`);
  let body=html;
  if (page.landing) {
    const {nextGuide,scenario}=marketProfiles[d.slug];
    const guide=guideFor(key,nextGuide);
    const next=`<p data-scenario="${scenario}"><a href="${home}guides/${nextGuide}/">${esc(guide.title)} →</a></p>`;
    const example=marketExample(page,esc);
    body=example ? (zh || en ? html+example+next : example+next+html) : html;
    body+=canadaPanel(page,esc);
    if(!example) body+=next;
  } else body+=canadaPanel(page,esc);
  const rates=malaysiaRates(page,key);
  if (rates) {
    const calculator=pages.find(p=>p.d===d && p.lang===lang && p.slug==='shipping-calculator');
    const label={zh:'试算我的运费',ms:'Kira kos penghantaran saya',en:'Calculate my shipping cost'}[key];
    body+=rates+`<p><button class="copy" type="button" data-copy="${esc(d.code)}">${copy} ${esc(d.code)}</button> · <a href="${esc(calculator.url)}">${label}</a></p>`;
  }
  body+=canadaImportCheck(page,key,esc);
  body+=marketImportDecision(page,key,esc);
  if (d.slug==='canada') body+=canadaReadingPaths(page.landing?'':page.slug,key,home,guideFor,esc);
  const references=marketSources(page,esc);
  if (references) body+=references.html;
  const image=checkoutImage(page);
  const preview=base+'/assets/social-card.png';
  const imageAlt=esc(`${brand} — ${title}`);
  const schema = {
    ...(references ? {citation:references.urls} : {}),
    ...(image?{hasPart:{'@type':'ImageObject',contentUrl:base+image.src,url:base+image.src,width:1280,height:720,caption:image.alt}}:{}),
    '@context':'https://schema.org','@type':'WebPage','@id':canonical+'#page',name:title,
    dateModified:modifiedAt(url),
    url:canonical,inLanguage:lang,description:description+' '+codeNote(page, site),breadcrumb,
    isPartOf:{'@type':'WebSite','@id':base+'/#website',name:brand,url:base+'/'},
    publisher:{'@type':'Organization','@id':base+'/#organization',name:brand,url:base+'/',logo:base+site.logo},
    about:{'@type':'Thing',name:`Cainiao · ${d.en} · ${d.code}`},
    ...(tool ? { mainEntity:{'@type':'WebApplication',name:title,url:canonical,applicationCategory:'UtilitiesApplication',operatingSystem:'Web',inLanguage:lang} } : {})
  };
  const about = ui ? `<a href="${home}about/">${ui.about}</a><a href="${home}guides/">${ui.guides}</a>` : zh ? '<a href="/about/">优惠码来源与纠错</a>' : '<a href="/en/about/" lang="en">Sources &amp; corrections</a>';
  return `<!doctype html>
<html lang="${lang}"${direction(lang)}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | ${esc(brand)}</title><meta name="description" content="${esc(schema.description)}">
<meta name="theme-color" content="#046efe">
<link rel="canonical" href="${canonical}">${alternates}
<link rel="alternate" type="application/rss+xml" title="${esc(brand)} · Cainiao" href="${base}/coupons.xml">
<link rel="describedby" type="application/json" href="${base}/coupon-directory.json">
<meta property="og:locale" content="${lang.replace('-','_')}"><meta property="og:site_name" content="${esc(brand)}">
<meta property="og:title" content="${esc(title)} | ${esc(brand)}"><meta property="og:description" content="${esc(schema.description)}"><meta property="og:url" content="${canonical}">
<meta property="og:type" content="website"><meta property="og:image" content="${preview}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)} | ${esc(brand)}"><meta name="twitter:description" content="${esc(schema.description)}"><meta name="twitter:image" content="${preview}"><meta name="twitter:image:alt" content="${imageAlt}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="icon" href="${site.icon}" type="image/x-icon" sizes="32x32"><link rel="apple-touch-icon" href="${site.logo}">
${fontHead(lang)}
<link rel="stylesheet" href="/assets/locale-flags.css"><link rel="stylesheet" href="/assets/style.css?v=20261217-v4"><link rel="stylesheet" href="/assets/coupons.css?v=20261225-v2">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><script defer src="/assets/app.js"></script>${faq.schema}${siteNavigationStyles(url)}</head>
<body data-copied="${copied}" data-copy-failed="${failed}"><div class="site-navigation-header">${siteNavigation(url, lang)}</div><main>
${languageMenu(lang, [page,...peers.filter(p=>p.lang!==lang)], esc)}
<div class="trail">${crumbs.map((p,i)=>i===crumbs.length-1 ? `<span aria-current="page">${esc(p.title)}</span>` : `<a href="${p.url}">${esc(p.title)}</a>`).join(' / ')}</div>
<header>${articleArt(d.slug,'country')}<b>${d.flag} &nbsp; ${esc(d[key])} · Cainiao</b><h1>${esc(title)}</h1><p>${esc(description)}</p>
<div class="coupon"><code>${esc(d.code)}</code><button class="copy" type="button" data-copy="${esc(d.code)}">${copy}</button><small><strong class="shipping-discount">${esc(shippingDiscount(site, lang))}</strong> · ${esc(validity(lang))}</small></div>
${appDownload(site,lang,d,esc)}</header>
<article>${checkoutFigure(page,image,esc)}${campaignNotice(url,key,home,esc)}${body}${faq.html}</article>
${related.length ? `<h2>${esc(sectionName)}</h2><div class="links">${links(related)}</div>`:''}
${reading}<nav class="links" aria-label="${esc(ui?.guides ?? (en?'Topics':'集运专题'))}">${topicLinks(key,home,esc)}</nav></main><footer class="directory-footer">
${destinations.length?`<h2>${all}</h2><div class="links">${links(destinations,true)}</div>`:''}
<nav><a href="${home}#codes">← ${all}</a>${about}<a href="${esc(site.official_info_url)}">${official} ↗</a></nav>
<p class="independent-note">${esc(local?.footer ?? (zh ? '在菜鸟集运结算页输入优惠码并完成支付。' : 'Apply your code at Cainiao shipping checkout.'))}</p>
</footer><div id="toast" class="toast" role="status"></div></body></html>\n`;
}
