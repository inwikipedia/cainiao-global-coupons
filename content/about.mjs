// Public methodology pages: never infer verification from a build date or click.
export function aboutPages(site) {
  const issues = 'https://github.com/inwikipedia/cainiao-global-coupons/issues';
  return [
    {url:'/about/',lang:'zh-CN',title:'关于 ShipSaver：优惠码来源、核验与纠错',
      description:'了解本站如何区分用户投稿和已核验优惠，如何在菜鸟集运结算时核对实付金额，以及如何提交纠错。',
      html:`<h2>谁在发布这些内容？</h2><p>ShipSaver 编辑组维护这份独立的菜鸟集运指南。本站不是菜鸟的服务入口，不代收包裹、处理订单或收款。<a href="${site.official_info_url}">菜鸟集运服务页</a>是查询服务的入口，不是本目录中各个优惠码有效的证明。</p>
<h2>优惠码来自哪里？</h2><p>本目录收录用户提交的目的地代码。当前没有足以确认折扣比例、有效期和所有账户适用范围的凭证。页面更新、代码复制和浏览次数都不代表兑换成功。若账户内的活动说明与本站不同，请以账户内的说明及最终账单为准。</p>
<h2>如何判断一次抵扣？</h2><ol><li>固定收件地区、包裹、计费重量、线路和币种，记录应用前的应付金额以及已有优惠。</li><li>在国际运费结算页尝试代码，核对是否替换了已有券，再记录应付金额。两次金额之差才是这次操作带来的净节省。</li><li>一笔订单成功只能说明那次尝试有效。运费计算器按填写的报价在浏览器中计算，不查询菜鸟账户，也不能验证代码。</li></ol>
<h2>如何报告错误？</h2><p>可在<a href="${issues}">公开的 GitHub Issues</a> 提供页面网址、目的地、用码日期、线路、币种、抵扣前后金额和提示文字。请勿上传完整订单、姓名、电话、详细地址、运单号、账号或支付截图。发现冲突时，编辑需区分个别账户结果与公开活动条款，无法确认的折扣不作为确定优惠发布。</p>`},
    {url:'/en/about/',lang:'en',title:'About ShipSaver: code sources, verification and corrections',
      description:'How ShipSaver distinguishes reader submissions from confirmed savings, compares shipping totals and handles corrections.',
      html:`<h2>Who publishes these guides?</h2><p>ShipSaver Editorial maintains this independent guide. We do not operate Cainiao, handle parcels, accept orders or collect payments. The <a href="${site.official_info_url}">Cainiao service portal</a> is a place to check services, not evidence that any particular code works.</p>
<h2>Where do the codes come from?</h2><p>Readers submitted the destination codes. We do not have evidence confirming a discount rate, expiry or eligibility across accounts. Publication dates, copies and visits are not successful redemptions. Follow the terms in your account and the total at checkout.</p>
<h2>What counts as a saving?</h2><ol><li>Keep the destination, parcels, billed weight, route and currency fixed. Record the total and any existing vouchers.</li><li>Try the code at international shipping checkout. Check whether it replaces a voucher. Subtract the new amount due from the original amount to see the net saving.</li><li>A successful order is evidence for that order only. Our calculators use your inputs locally in the browser. They cannot access your account or validate a code.</li></ol>
<h2>How do I report an error?</h2><p>Use our <a href="${issues}">public GitHub Issues</a> to share the page URL, destination, date, route, currency, totals and message shown. Do not post order records, names, addresses, phone numbers, tracking IDs, account details or payment screenshots. Editors should distinguish account-specific results from public terms and avoid presenting uncertain discounts as confirmed offers.</p>`}
  ];
}

export function renderAbout(page, pages, base, esc) {
  const en = page.lang === 'en';
  const home = en ? '/en/' : '/';
  const url = base + page.url;
  const alt = pages.find(p=>p!==page);
  const schema = {'@context':'https://schema.org','@type':'AboutPage',url,name:page.title,inLanguage:page.lang,description:page.description,
    mainEntity:{'@type':'Organization','@id':base+'/#shipsaver',name:'ShipSaver',url:base+'/',logo:base+'/assets/favicon.svg'}};
  return `<!doctype html>
<html lang="${page.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">${pages.map(p=>`<link rel="alternate" hreflang="${p.lang}" href="${base+p.url}">`).join('')}
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:image" content="${base}/assets/social-card.png"><meta property="og:type" content="website">
<link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/coupons.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><main>
<nav><a class="brand" href="${home}">ShipSaver</a><a lang="${alt.lang}" href="${alt.url}">${en?'简体中文':'English'}</a></nav>
<header><h1>${esc(page.title)}</h1><p>${esc(page.description)}</p></header><article>${page.html}<p><a href="/coupon-directory.json" type="application/json">${en?'Code directory with verification status (JSON)':'优惠码与核验状态目录（JSON）'}</a></p></article>
<nav><a href="${home}#codes">${en?'Destination codes':'目的地优惠码'}</a><a href="${home}guides/">${en?'Shipping guides':'集运指南'}</a></nav></main></body></html>\n`;
}
