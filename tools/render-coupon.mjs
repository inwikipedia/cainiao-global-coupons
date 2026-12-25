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
  'zh-CN':['简体中文','复制','已复制','请手动复制','参考码，可在结算时尝试。适用条件和实际优惠以菜鸟结算页为准。','菜鸟集运服务信息','其他目的地优惠码'],
  en:['English','Copy','Copied','Copy manually','Reference code to try at checkout. Eligibility and actual savings are determined on Cainiao’s checkout page.','Cainiao shipping information','All destinations'],
  'ms-MY':['Bahasa Melayu','Salin','Disalin','Salin secara manual','Kod rujukan untuk dicuba semasa pembayaran. Kelayakan dan diskaun sebenar ditentukan pada halaman pembayaran Cainiao.','Maklumat penghantaran Cainiao','Semua destinasi']
};

const identityNotes = {
  'zh-CN':'在菜鸟集运结算页核对费用并完成支付。',
  'zh-TW':'獨立營運的非官方指南；交易均在菜鳥官方服務內完成。',
  en:'Check your shipping total and pay through Cainiao.',
  ja:'独立して運営する非公式ガイド。取引はCainiao公式サービス内で行われます。',
  th:'คู่มืออิสระที่ไม่เป็นทางการ ธุรกรรมเกิดขึ้นในบริการทางการของ Cainiao',
  ru:'Независимый неофициальный справочник; операции проходят в официальном сервисе Cainiao.',
  'fr-CA':'Guide indépendant non officiel; les transactions ont lieu dans le service officiel Cainiao.',
  'ms-MY':'Panduan bebas yang tidak rasmi; semua transaksi berlaku dalam perkhidmatan rasmi Cainiao.'
};
const identityNote = lang => identityNotes[lang] ?? identityNotes[lang.split('-')[0]] ?? identityNotes.en;

const text = p => p.labels ?? labels[p.lang] ?? labels[p.lang.split('-')[0]];

export function shippingDiscount(site, lang) {
  const labels = site.shippingNoteLabels;
  return labels[lang] ?? labels[lang.split('-')[0]] ?? copyFor(lang)?.discount ?? labels.en;
}

export const codeNote = (page, site) => `${shippingDiscount(site, page.lang)} · ${text(page)[4]}`;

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

// Preserve the published country FAQs when rebuilding the destination pages.
function countryFaq(d, esc, lastUpdated) {
  const jsonText = value => JSON.stringify(value).slice(1, -1).replaceAll('<', '\\u003c');
  return {
    schema: `<script type="application/ld+json">{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "菜鸟集运${jsonText(d.zh)}优惠码是什么？", "acceptedAnswer": {"@type": "Answer", "text": "寄往${jsonText(d.zh)}的菜鸟集运优惠码是 ${jsonText(d.code)}。包裹入库合包后，在菜鸟集运 App 或小程序支付国际运费时，在优惠码输入框粘贴 ${jsonText(d.code)} 并应用，付款前确认优惠已生效；实际优惠以菜鸟结算页为准。"}}, {"@type": "Question", "name": "${jsonText(d.code)} 在哪里填写？", "acceptedAnswer": {"@type": "Answer", "text": "不在淘宝下单页填写。先把包裹寄到菜鸟集运仓、完成合包，进入国际运费结算页后找到“优惠码 / Promo Code”输入框，粘贴 ${jsonText(d.code)}。"}}, {"@type": "Question", "name": "${jsonText(d.code)} 能和优惠券叠加吗？", "acceptedAnswer": {"@type": "Answer", "text": "是否可与优惠券叠加取决于当次订单的适用规则。建议先填优惠码再选优惠券，对比实付金额后付款。"}}, {"@type": "Question", "name": "${jsonText(d.code)} 失效或用不了怎么办？", "acceptedAnswer": {"@type": "Answer", "text": "先确认收货目的地是${jsonText(d.zh)}、代码原样复制无空格、结算页提供优惠码栏。若仍无优惠，可能是线路或账户不适用，以结算页显示为准，不要为了用码改错目的地。"}}]}</script>`,
    html: `<section class="geo-faq" aria-label="常见问题"><h2>菜鸟集运${esc(d.zh)}优惠码是什么？</h2><p>寄往${esc(d.zh)}的菜鸟集运优惠码是 <strong>${esc(d.code)}</strong>，在国际运费结算时填写，实际优惠以菜鸟结算页为准。</p><h3>${esc(d.code)} 在哪里填写？</h3><p>不在淘宝下单页填写。先把包裹寄到菜鸟集运仓、完成合包，进入国际运费结算页后找到“优惠码 / Promo Code”输入框，粘贴 ${esc(d.code)}。</p><h3>${esc(d.code)} 能和优惠券叠加吗？</h3><p>是否可与优惠券叠加取决于当次订单的适用规则。建议先填优惠码再选优惠券，对比实付金额后付款。</p><h3>${esc(d.code)} 失效或用不了怎么办？</h3><p>先确认收货目的地是${esc(d.zh)}、代码原样复制无空格、结算页提供优惠码栏。若仍无优惠，可能是线路或账户不适用，以结算页显示为准，不要为了用码改错目的地。</p><p>页面更新：${esc(lastUpdated)}。</p></section>`
  };
}

export function renderCoupon(page, pages, site, esc, reading='', guideFor) {
  const {lang, d, url, title, description, html} = page;
  const [,copy,copied,failed,note,official,all] = text(page);
  const base = site.site_url.replace(/\/+$/, '');
  const brand = site.site_name;
  const canonical = base + url;
  const {path:home,key} = localeFor(lang);
  const local = copyFor(lang);
  const ui=local?.ui;
  const en = lang.startsWith('en-');
  const zh = lang === 'zh-CN';
  const faq = zh && page.landing ? countryFaq(d, esc, modifiedAt(url)) : {schema:'',html:''};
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
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><script defer src="/assets/app.js"></script>${faq.schema}</head>
<body data-copied="${copied}" data-copy-failed="${failed}"><main>
<nav><a class="brand" href="${home}"><img class="brand-logo" src="${site.logo}" width="32" height="32" alt="">${esc(brand)}</a></nav>
${languageMenu(lang, [page,...peers.filter(p=>p.lang!==lang)], esc)}
<div class="trail">${crumbs.map((p,i)=>i===crumbs.length-1 ? `<span aria-current="page">${esc(p.title)}</span>` : `<a href="${p.url}">${esc(p.title)}</a>`).join(' / ')}</div>
<header>${articleArt(d.slug,'country')}<b>${d.flag} &nbsp; ${esc(d[key])} · Cainiao</b><h1>${esc(title)}</h1><p>${esc(description)}</p>
<div class="coupon"><code>${esc(d.code)}</code><button class="copy" type="button" data-copy="${esc(d.code)}">${copy}</button><small><strong class="shipping-discount">${esc(shippingDiscount(site, lang))}</strong> · ${note}</small></div>
${appDownload(site,lang,d,esc)}</header>
<article>${checkoutFigure(page,image,esc)}${campaignNotice(url,key,home,esc)}${body}</article>
${related.length ? `<h2>${esc(sectionName)}</h2><div class="links">${links(related)}</div>`:''}
${reading}${faq.html}<nav class="links" aria-label="${esc(ui?.guides ?? (en?'Topics':'集运专题'))}">${topicLinks(key,home,esc)}</nav></main><footer class="directory-footer">
${destinations.length?`<h2>${all}</h2><div class="links">${links(destinations,true)}</div>`:''}
<nav><a href="${home}#codes">← ${all}</a>${about}<a href="${esc(site.official_info_url)}">${official} ↗</a></nav>
<p class="independent-note">${esc(local?.footer ?? identityNote(lang))}</p>
</footer><div id="toast" class="toast" role="status"></div></body></html>\n`;
}
