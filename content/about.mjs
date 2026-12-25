import { topicLinks } from '../tools/topic-links.mjs';
import { modifiedAt } from '../tools/page-dates.mjs';
import { localAbout, copyFor, direction } from './global.mjs';
import { localeFor } from './language-menu.mjs';
import { languageMenu } from './language-menu.mjs';
import { fontHead } from './fonts.mjs';
// Public methodology pages: never infer verification from a build date or click.
export function aboutPages(site) {
  const issues = 'https://github.com/inwikipedia/cainiao-global-coupons/issues';
  return [
    ...localAbout(site,issues),
    {url:'/about/',lang:'zh-CN',title:'关于 cainiao集运：优惠码整理、使用与纠错',
      description:'了解本站如何按目的地整理优惠码、在菜鸟集运结算时核对实际权益，以及如何提交纠错。',
      html:`<h2>谁在发布这些内容？</h2><p>cainiao集运编辑组按目的地整理运费信息与使用步骤。本站不代收包裹、处理订单或收款；请通过<a href="${site.official_info_url}">菜鸟集运官方服务页</a>查询服务并办理交易。</p>
<h2>优惠码如何整理？</h2><p>本站整理 ${site.destinations.length} 个目的地的优惠码，用户可按目的地选择，并在菜鸟结算页尝试。可用性、适用账户、线路、门槛、折扣、叠加规则及实际权益，以结算页和菜鸟当期规则为准。</p>
<h2>如何判断一次抵扣？</h2><ol><li>固定收件地区、包裹、计费重量、线路和币种，记录应用前的应付金额以及已有优惠。</li><li>在国际运费结算页尝试代码，核对是否替换了已有券，再记录应付金额。两次金额之差才是这次操作带来的净节省。</li><li>一笔订单成功只能说明那次尝试有效。运费计算器按填写的报价在浏览器中计算，不查询菜鸟账户，也不能验证代码。</li></ol>
<h2>资料更新与引用</h2><p>国家指南引用对应海关、税务和检验机构资料。费用算例列出输入条件，实际运费按订单报价核对。下方日期表示复核了目的地和代码的对应关系，不代表某笔订单已经抵扣。文章内容有实质变更时才更新修改日期。</p>
<h2>如何报告错误？</h2><p>可在<a href="${issues}">公开的 GitHub Issues</a> 提供页面网址、目的地、用码日期、线路、币种、抵扣前后金额和提示文字。请勿上传完整订单、姓名、电话、详细地址、运单号、账号或支付截图。如发现代码失效，可通过上述入口反馈；纠错信息用于更新页面整理内容，具体订单的可用性与实际优惠以结算页和菜鸟当期规则为准。</p>`},
    {url:'/en/about/',lang:'en',title:'About cainiao集运: code collection, use and corrections',
      description:'How cainiao集运 collects codes by destination, compares checkout totals and handles corrections.',
      html:`<h2>Who publishes these guides?</h2><p>The cainiao集运 editorial team organizes shipping information and checkout instructions by destination. We do not handle parcels, accept orders or collect payments. Use the <a href="${site.official_info_url}">Cainiao official service portal</a> to check services and complete transactions.</p>
<h2>How are the codes collected?</h2><p>This site collects codes for ${site.destinations.length} destinations. Choose your destination and try the code at Cainiao checkout. Availability, account eligibility, routes, minimum spend, discounts, stacking rules and actual benefits depend on the checkout page and Cainiao's current rules.</p>
<h2>What counts as a saving?</h2><ol><li>Keep the destination, parcels, billed weight, route and currency fixed. Record the total and any existing vouchers.</li><li>Try the code at international shipping checkout. Check whether it replaces a voucher. Subtract the new amount due from the original amount to see the net saving.</li><li>A successful order is evidence for that order only. Our calculators use your inputs locally in the browser. They cannot access your account or validate a code.</li></ol>
<h2>Sources and revisions</h2><p>Country guides link to customs, tax and inspection authorities. Worked examples state their inputs; use the actual quote for your order. The dates below record reviews of the code and destination, not successful redemptions. Article modification dates reflect substantive edits.</p>
<h2>How do I report an error?</h2><p>Use our <a href="${issues}">public GitHub Issues</a> to share the page URL, destination, date, route, currency, totals and message shown. Do not post order records, names, addresses, phone numbers, tracking IDs, account details or payment screenshots. If a code no longer works, report it through the same link. Corrections help us update the collection; availability and actual savings for each order depend on the checkout page and Cainiao's current rules.</p>`}
  ];
}

const reviewLabels = {
  zh:'优惠码资料复核日期', en:'Code information reviewed on', ja:'クーポン情報の確認日', th:'วันที่ตรวจสอบข้อมูลรหัสส่วนลด',
  ru:'Дата проверки сведений о промокодах', 'fr-ca':'Date de révision des renseignements sur les codes', 'zh-tw':'優惠碼資料複核日期',
  es:'Fecha de revisión de la información de los códigos', ms:'Tarikh semakan maklumat kod', ta:'குறியீட்டுத் தகவல் சரிபார்க்கப்பட்ட தேதி',
  pa:'ਕੋਡ ਦੀ ਜਾਣਕਾਰੀ ਦੀ ਸਮੀਖਿਆ ਦੀ ਮਿਤੀ', vi:'Ngày rà soát thông tin mã', fil:'Petsa ng pagsusuri ng impormasyon sa code',
  ar:'تاريخ مراجعة معلومات الرموز', ko:'할인 코드 정보 검토일', pt:'Data de revisão das informações dos códigos',
  ur:'کوڈ کی معلومات پر نظرثانی کی تاریخ', pl:'Data przeglądu informacji o kodach', ro:'Data revizuirii informațiilor despre coduri',
  bn:'কোডের তথ্য পর্যালোচনার তারিখ', hi:'कोड की जानकारी की समीक्षा की तारीख', id:'Tanggal peninjauan informasi kode',
  my:'ကုဒ်အချက်အလက် ပြန်လည်စစ်ဆေးသည့်ရက်', km:'កាលបរិច្ឆេទពិនិត្យព័ត៌មានកូដ'
};
export function renderAbout(page, pages, site, base, esc) {
  const en = page.lang === 'en';
  const {path:home,key} = localeFor(page.lang);
  const rows=site.destinations.map(d=>{
    const {reviewedOn}=site.code_verification[d.slug];
    return `<li><a href="${home}coupons/${d.slug}/">${esc(d[key])} · <bdi>${esc(d.code)}</bdi></a> · <time datetime="${reviewedOn}" dir="ltr">${reviewedOn}</time></li>`;
  }).join('');
  const u = copyFor(page.lang)?.ui;
  const url = base + page.url;
  const brand = site.site_name;
  const schema = {'@context':'https://schema.org','@type':'AboutPage',dateModified:modifiedAt(page.url),url,name:page.title,inLanguage:page.lang,description:page.description,
    mainEntity:{'@type':'Organization','@id':base+'/#organization',name:brand,url:base+'/',logo:base+site.logo}};
  return `<!doctype html>
<html lang="${page.lang}"${direction(page.lang)}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="alternate" type="application/rss+xml" title="${esc(site.site_name)} · Cainiao" href="${base}/coupons.xml">
<link rel="canonical" href="${url}">${pages.map(p=>`<link rel="alternate" hreflang="${p.lang}" href="${base+p.url}">`).join('')}<link rel="alternate" hreflang="x-default" href="${base}/en/about/">
<meta name="theme-color" content="#046efe"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:image" content="${base}/assets/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(brand)} — ${esc(page.title)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(brand)}"><meta property="og:locale" content="${u?page.lang.replace('-','_'):en?'en_US':'zh_CN'}"><meta property="og:locale:alternate" content="${en?'zh_CN':'en_US'}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${base}/assets/social-card.png"><meta name="twitter:image:alt" content="${esc(brand)} — ${esc(page.title)}">
<link rel="icon" href="${site.icon}" type="image/x-icon" sizes="32x32"><link rel="apple-touch-icon" href="${site.logo}">${fontHead(page.lang)}
<link rel="stylesheet" href="/assets/locale-flags.css"><link rel="stylesheet" href="/assets/style.css?v=20261217-v4"><link rel="stylesheet" href="/assets/coupons.css?v=20261217-v4">
<script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><main>
<nav><a class="brand" href="${home}"><img class="brand-logo" src="${site.logo}" width="32" height="32" alt="">${esc(brand)}</a></nav>
${languageMenu(page.lang,pages,esc)}
<header><h1>${esc(page.title)}</h1><p>${esc(page.description)}</p></header><article>${page.html}<h2 id="code-reviews">${esc(reviewLabels[key])}</h2><ul>${rows}</ul><p><a href="/coupon-directory.json" type="application/json">${u ? u.codes+' (JSON)' : en?'Destination code directory (JSON)':'目的地优惠码目录（JSON）'}</a></p></article>
<nav class="links">${topicLinks(key,home,esc)}</nav>
<nav><a href="${home}#codes">${u ? u.codes : en?'Destination codes':'目的地优惠码'}</a><a href="${home}guides/">${u ? u.guides : en?'Shipping guides':'集运指南'}</a></nav></main></body></html>\n`;
}
