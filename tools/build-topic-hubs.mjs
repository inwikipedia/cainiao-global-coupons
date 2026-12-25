import {campaignList,campaignModified} from './campaign-display.mjs';
import { hubs, topicLinks, topicSlugs, publisher } from './topic-links.mjs';
import { locales, languageMenu } from '../content/language-menu.mjs';
import { copyFor, versions } from '../content/global.mjs';
import { appDownload } from './render-coupon.mjs';
import { illustration, searchAssetsFor } from './illustrations.mjs';
import { helpText } from './local-help.mjs';
import { toolText } from './local-tools.mjs';

const hero = { destinations:'tracking', customs:'restrictions', promotions:'discount-calculator' };
const primary = {
  customs: ['customs-duties-basics','customs-documents','landed-cost-calculation','prohibited-items-china-shipping'],
  promotions: ['verify-destination-promo-code','use-promo-code-at-checkout','avoid-fake-discounts','china-shopping-sale-calendar']
};
const secondary = {
  customs: ['canada','us','australia','japan'].map(country=>country+'-customs-and-duties'),
  promotions: ['global-shopping-festival-calendar','us-shopping-holiday-calendar',
    ...['canada','australia','japan','singapore','thailand','malaysia','taiwan','russia'].map(country=>country+'-shopping-festival-calendar')]
};
const labels = {
  zh:{home:'首页',codes:'优惠码',guides:'集运指南',tools:'集运工具',help:'帮助中心',about:'关于本站',shipping:'运费计算器',choose:'选择收货目的地',restrictions:'禁运与限寄物品',discount:'优惠试算'},
  en:{home:'Home',codes:'Promo codes',guides:'Shipping guides',tools:'Tools',help:'Help',about:'About',shipping:'Shipping calculator',choose:'Choose a destination',restrictions:'Shipping restrictions',discount:'Discount calculator'}
};

export function buildTopicHubs({site, coupons, base, head, esc, jsonLd, guideFor, write}) {
  const xml=[];
  for (const {key,path:prefix,hreflang:lang} of locales) {
    const ui=labels[key] ?? copyFor(lang).ui;
    const link=(route,title)=>`<a href="${prefix}${route}">${esc(title)}</a>`;
    for (const slug of topicSlugs) {
      const {title,desc}=hubs[key][slug];
      const url=prefix+slug+'/', canonical=base+url;
      const peers=versions(slug+'/');
      const alternates=peers.map(p=>({hreflang:p.lang,href:base+p.url}));
      alternates.push({hreflang:'x-default',href:base+'/en/'+slug+'/'});
      const items=[];
      function register(route,name) {
        items.push({'@type':'ListItem',position:items.length+1,name,url:base+prefix+route});
      }
      function guide(id,summary) {
        const g=guideFor(key,id), route=`guides/${id}/`;
        register(route,g.title);
        return `<a class="topic-story" href="${prefix}${route}"><strong>${esc(g.title)}</strong>${summary?`<span>${esc(g.desc)}</span>`:''}</a>`;
      }
      let body;
      if (slug==='destinations') {
        const markets=site.destinations.map(d=>{
          const route=`coupons/${d.slug}/`;
          register(route,d[key]);
          return `<section class="topic-market" id="${d.slug}"><h3><span aria-hidden="true">${d.flag}</span> ${esc(d[key])}</h3><a href="${prefix}${route}">${esc(ui.codes)} · <bdi>${esc(d.code)}</bdi></a>${link(route+'shipping-calculator/',ui.shipping)}</section>`;
        }).join('');
        body=`<h2>${esc(ui.choose)}</h2><div class="topic-grid">${markets}</div>`;
      } else {
        const action=slug==='customs' ? link('help/restrictions/',labels[key]?.restrictions??helpText(key).restrictions.title) : link('tools/discount-calculator/',labels[key]?.discount??toolText(key)['discount-calculator'].title);
        body=`<div class="hub-nav">${action}${link('#codes',ui.codes)}</div>
<h2>${esc(ui.guides)}</h2><div class="topic-list">${primary[slug].map(id=>guide(id,true)).join('')}</div>
<h2>${esc(hubs[key].destinations.title)}</h2><div class="topic-list">${secondary[slug].map(id=>guide(id,false)).join('')}</div>`;
      }
      if(slug==='promotions') body=campaignList(key,prefix,coupons,esc)+body;
      const revised=campaignModified(url);
      const extraLd=jsonLd({'@context':'https://schema.org','@type':'CollectionPage','@id':canonical+'#page',publisher:publisher(site),url:canonical,name:title,description:desc,inLanguage:lang,dateModified:revised,mainEntity:{'@type':'ItemList',itemListElement:items}});
      const extraHead=searchAssetsFor(key)+'<link rel="stylesheet" href="/assets/tools.css"><link rel="stylesheet" href="/assets/topic-hubs.css">';
      const html=`${head({lang,title,desc,canonical,ogType:'website',from:url,alternates,extraLd,extraHead})}
<body class="guide-page"><div class="topline"></div>
<header class="wrap"><nav class="tools-top"><a class="brand" href="${prefix}"><img src="${site.logo}" alt="" width="36" height="36">${esc(site.site_name)}</a>${link('#codes',ui.codes)}${link('tools/',ui.tools)}${link('guides/',ui.guides)}${link('help/',ui.help)}</nav>${languageMenu(lang,peers,esc)}</header>
<main><div class="tools-intro"><div class="wrap intro-layout"><div>${link('',ui.home)}<h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${illustration(hero[slug])}</div></div>
<div class="wrap topic-body"><nav class="hub-nav" aria-label="${esc(ui.guides)}">${topicLinks(key,prefix,esc,slug)}</nav>${body}<div data-site-search></div></div></main>
<footer class="wrap tools-end">${link('about/',ui.about)}<div>${appDownload(site,lang,null,esc)}</div></footer></body></html>\n`;
      write(url+'index.html',html);
      const links=alternates.map(a=>`<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}"/>`).join('');
      xml.push(`<url><loc>${esc(canonical)}</loc><lastmod>${revised}</lastmod>${links}</url>`);
    }
  }
  write('sitemap-topics.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xml.join('\n')}\n</urlset>\n`);
}
