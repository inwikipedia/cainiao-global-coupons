const labels = {
  'zh-CN':['简体中文','复制','已复制','请手动复制','本站运营方已核验 · 长期有效。适用条件和实际优惠以结算页为准。','菜鸟集运服务信息','其他目的地优惠码'],
  en:['English','Copy','Copied','Copy manually','Verified by ShipSaver for long-term use. Check eligibility and savings at checkout.','Cainiao shipping information','All destinations'],
  'ms-MY':['Bahasa Melayu','Salin','Disalin','Salin secara manual','ShipSaver telah mengesahkan kod ini untuk kegunaan jangka panjang. Semak kelayakan dan diskaun semasa pembayaran.','Maklumat penghantaran Cainiao','Semua destinasi']
};

const text = p => p.labels ?? labels[p.lang] ?? labels[p.lang.split('-')[0]];

export const codeNote = page => text(page)[4];

// Translation sets must never mix a calculator, a tutorial and a landing page.
export function localizedLinks(page, pages) {
  if (!page.landing && page.slug !== 'shipping-calculator') return [];
  const group = pages.filter(p => p.d === page.d &&
    (page.landing ? p.landing : p.slug === 'shipping-calculator'));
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
  const label = labels[locale] ?? labels[locale.split('-')[0]];
  const store = d ? storefronts[d.slug] : 'us';
  const href = store === 'tw'
    ? url.replace('/us/app/cainiao-easier-consolidation/',`/tw/app/cainiao-${encodeURIComponent('讓集運更簡單')}/`)
    : url.replace('/us/app/',`/${store}/app/`);
  const name = store === 'tw' ? 'CAINIAO - 讓集運更簡單' : 'CAINIAO - Easier Consolidation';
  return `<a class="app-download" href="${esc(href)}" target="_blank" rel="noopener" referrerpolicy="origin"><span>App Store ↗</span>${esc(label)}</a><small class="app-name">${name}</small>`;
}

export function renderCoupon(page, pages, site, esc) {
  const {lang, d, url, title, description, html} = page;
  const [,copy,copied,failed,note,official,all] = text(page);
  const base = site.site_url.replace(/\/+$/, '');
  const canonical = base + url;
  const home = {'zh-CN':'/', 'zh-TW':'/', 'fr-CA':'/fr-ca/', 'ja-JP':'/ja/', 'ru-RU':'/ru/', 'th-TH':'/th/'}[lang] ?? '/en/';
  const en = lang.startsWith('en-');
  const zh = lang === 'zh-CN';
  const tool = page.slug === 'shipping-calculator';
  const root = pages.find(p => p.landing && p.d === d && p.lang === lang);
  const peers = pages.filter(p => p.d === d && (tool ? p.slug === page.slug : p.landing));
  const alternates = localizedLinks(page,pages).map(p => `<link rel="alternate" hreflang="${p.lang}" href="${base+p.url}">`).join('\n');
  const languages = peers.map(p => `<a hreflang="${p.lang}" lang="${p.lang}" href="${p.url}"${page === p ? ' aria-current="page"':''}>${text(p)[0]}</a>`).join('');
  const links = (items, otherMarkets=false) => items.map(p=>{
    const label = otherMarkets ? (en ? `${p.d.en} shipping codes` : `${p.d.zh}集运优惠码`) : p.title;
    return `<a href="${p.url}">${esc(label)}</a>`;
  }).join('');
  const related = pages.filter(p=>p.d === d && p.lang === lang && p !== page);
  const destinations = pages.filter(p=>p.landing && (zh ? p.lang===lang : p.lang.startsWith('en-')) && p.d!==d);
  const crumbs = [{url:home,title:'ShipSaver'}, ...(page.landing ? [] : [root]), page];
  const breadcrumb = { '@type':'BreadcrumbList', itemListElement:crumbs.map((p,i)=>({
    '@type':'ListItem', position:i+1, name:p.title, item:base+p.url
  }))};
  const sectionName = page.heading ?? (en ? `Shipping to ${d.en}` : `${d.zh}集运专题`);
  const schema = {
    '@context':'https://schema.org','@type':'WebPage','@id':canonical+'#page',name:title,
    url:canonical,inLanguage:lang,description:description+' '+note,breadcrumb,
    isPartOf:{'@type':'WebSite','@id':base+'/#website',name:'ShipSaver',url:base+'/'},
    publisher:{'@type':'Organization','@id':base+'/#shipsaver',name:'ShipSaver',url:base+'/'},
    about:{'@type':'Thing',name:`Cainiao · ${d.en} · ${d.code}`},
    ...(tool ? { mainEntity:{'@type':'WebApplication',name:title,url:canonical,applicationCategory:'UtilitiesApplication',operatingSystem:'Web',inLanguage:lang} } : {})
  };
  const about = zh ? '<a href="/about/">优惠码来源与纠错</a>' : '<a href="/en/about/" lang="en">Sources &amp; corrections</a>';
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | ShipSaver</title><meta name="description" content="${esc(schema.description)}">
<link rel="canonical" href="${canonical}">${alternates}
<link rel="alternate" type="application/rss+xml" title="ShipSaver · Cainiao" href="${base}/coupons.xml">
<link rel="describedby" type="application/json" href="${base}/coupon-directory.json">
<meta property="og:locale" content="${lang.replace('-','_')}"><meta property="og:site_name" content="ShipSaver">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(schema.description)}"><meta property="og:url" content="${canonical}">
<meta property="og:type" content="website"><meta property="og:image" content="${base}/assets/social-card.png">
<meta name="twitter:card" content="summary_large_image"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/style.css?v=20261216-app"><link rel="stylesheet" href="/assets/coupons.css?v=20261216b">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script><script defer src="/assets/app.js"></script></head>
<body data-copied="${copied}" data-copy-failed="${failed}"><main>
<nav><a class="brand" href="${home}">ShipSaver</a>${languages}</nav>
<div class="trail">${crumbs.map((p,i)=>i===crumbs.length-1 ? `<span aria-current="page">${esc(p.title)}</span>` : `<a href="${p.url}">${esc(p.title)}</a>`).join(' / ')}</div>
<header><b>${d.flag} &nbsp; ${esc(d.en)} · Cainiao</b><h1>${esc(title)}</h1><p>${esc(description)}</p>
<div class="coupon"><code>${esc(d.code)}</code><button class="copy" type="button" data-copy="${esc(d.code)}">${copy}</button><small>${note}</small></div>
${appDownload(site,lang,d,esc)}</header>
<article>${html}</article>
${related.length ? `<h2>${esc(sectionName)}</h2><div class="links">${links(related)}</div>`:''}
</main><footer class="directory-footer">
${zh||en?`<h2>${all}</h2><div class="links">${links(destinations,true)}</div>`:''}
<nav><a href="${home}#codes">← ${all}</a>${about}<a href="${esc(site.official_info_url)}">${official} ↗</a></nav>
</footer><div id="toast" class="toast" role="status"></div></body></html>\n`;
}
