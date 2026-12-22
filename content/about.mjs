import { localAbout, copyFor, direction } from './global.mjs';
import { localeFor } from './language-menu.mjs';
import { languageMenu } from './language-menu.mjs';
import { fontHead } from './fonts.mjs';
// Public methodology pages: never infer verification from a build date or click.
export function aboutPages(site) {
  const issues = 'https://github.com/inwikipedia/cainiao-global-coupons/issues';
  return [
    ...localAbout(site,issues),
    {url:'/about/',lang:'zh-CN',title:'关于 cainiao集运：优惠码来源、核验与纠错',
      description:'了解本站长期有效优惠码的核验来源，如何在菜鸟集运结算时核对实付金额，以及如何提交纠错。',
      html:`<h2>谁在发布这些内容？</h2><p>cainiao集运编辑组独立运营这份非官方指南。本站不代收包裹、处理订单或收款；请通过<a href="${site.official_info_url}">菜鸟集运官方服务页</a>查询服务并办理交易。</p>
<h2>优惠码来自哪里？</h2><p>${site.code_verification.confirmedOn}，cainiao集运运营方确认：本站收录的 ${site.destinations.length} 个目的地优惠码均已核验，长期有效。“长期有效”指优惠码不限于某次节日活动；具体订单的适用账户、线路、门槛、叠加规则及实际金额，以菜鸟结算页为准。</p>
<h2>如何判断一次抵扣？</h2><ol><li>固定收件地区、包裹、计费重量、线路和币种，记录应用前的应付金额以及已有优惠。</li><li>在国际运费结算页尝试代码，核对是否替换了已有券，再记录应付金额。两次金额之差才是这次操作带来的净节省。</li><li>一笔订单成功只能说明那次尝试有效。运费计算器按填写的报价在浏览器中计算，不查询菜鸟账户，也不能验证代码。</li></ol>
<h2>如何报告错误？</h2><p>可在<a href="${issues}">公开的 GitHub Issues</a> 提供页面网址、目的地、用码日期、线路、币种、抵扣前后金额和提示文字。请勿上传完整订单、姓名、电话、详细地址、运单号、账号或支付截图。纠错信息用于核对订单条件；已确认的长期有效状态保持不变，具体订单优惠以结算页为准。</p>`},
    {url:'/en/about/',lang:'en',title:'About cainiao集运: code sources, verification and corrections',
      description:'How cainiao集运 verifies long-term codes, compares shipping totals and handles corrections.',
      html:`<h2>Who publishes these guides?</h2><p>The cainiao集运 editorial team independently operates this unofficial guide. We do not handle parcels, accept orders or collect payments. Use the <a href="${site.official_info_url}">Cainiao official service portal</a> to check services and complete transactions.</p>
<h2>Where do the codes come from?</h2><p>On ${site.code_verification.confirmedOn}, the cainiao集运 site operator confirmed that all ${site.destinations.length} destination codes were verified for long-term use. These codes are not limited to one shopping festival. Order eligibility, routes, minimum spend, stacking rules and actual savings are shown at Cainiao checkout.</p>
<h2>What counts as a saving?</h2><ol><li>Keep the destination, parcels, billed weight, route and currency fixed. Record the total and any existing vouchers.</li><li>Try the code at international shipping checkout. Check whether it replaces a voucher. Subtract the new amount due from the original amount to see the net saving.</li><li>A successful order is evidence for that order only. Our calculators use your inputs locally in the browser. They cannot access your account or validate a code.</li></ol>
<h2>How do I report an error?</h2><p>Use our <a href="${issues}">public GitHub Issues</a> to share the page URL, destination, date, route, currency, totals and message shown. Do not post order records, names, addresses, phone numbers, tracking IDs, account details or payment screenshots. Corrections help clarify order conditions; the confirmed long-term validity remains unchanged, and checkout shows the discount for each order.</p>`}
  ];
}

export function renderAbout(page, pages, site, base, esc) {
  const en = page.lang === 'en';
  const home = localeFor(page.lang).path;
  const u = copyFor(page.lang)?.ui;
  const url = base + page.url;
  const brand = site.site_name;
  const schema = {'@context':'https://schema.org','@type':'AboutPage',url,name:page.title,inLanguage:page.lang,description:page.description,
    mainEntity:{'@type':'Organization','@id':base+'/#organization',name:brand,url:base+'/',logo:base+site.logo}};
  return `<!doctype html>
<html lang="${page.lang}"${direction(page.lang)}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${url}">${pages.map(p=>`<link rel="alternate" hreflang="${p.lang}" href="${base+p.url}">`).join('')}<link rel="alternate" hreflang="x-default" href="${base}/en/about/">
<meta name="theme-color" content="#046efe"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:image" content="${base}/assets/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(brand)} — ${esc(page.title)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(brand)}"><meta property="og:locale" content="${u?page.lang.replace('-','_'):en?'en_US':'zh_CN'}"><meta property="og:locale:alternate" content="${en?'zh_CN':'en_US'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${base}/assets/social-card.png"><meta name="twitter:image:alt" content="${esc(brand)} — ${esc(page.title)}">
<link rel="icon" href="${site.icon}" type="image/x-icon" sizes="32x32"><link rel="apple-touch-icon" href="${site.logo}">${fontHead(page.lang)}
<link rel="stylesheet" href="/assets/locale-flags.css"><link rel="stylesheet" href="/assets/style.css?v=20261217-v4"><link rel="stylesheet" href="/assets/coupons.css?v=20261217-v4">
<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><main>
<nav><a class="brand" href="${home}"><img class="brand-logo" src="${site.logo}" width="32" height="32" alt="">${esc(brand)}</a></nav>
${languageMenu(page.lang,pages,esc)}
<header><h1>${esc(page.title)}</h1><p>${esc(page.description)}</p></header><article>${page.html}<p><a href="/coupon-directory.json" type="application/json">${u ? u.codes+' (JSON)' : en?'Code directory with verification status (JSON)':'优惠码与核验状态目录（JSON）'}</a></p></article>
<nav><a href="${home}#codes">${u ? u.codes : en?'Destination codes':'目的地优惠码'}</a><a href="${home}guides/">${u ? u.guides : en?'Shipping guides':'集运指南'}</a></nav></main></body></html>\n`;
}
