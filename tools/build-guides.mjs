#!/usr/bin/env node
import {feedLabel,writeArticleFeeds} from './article-feeds.mjs';
import {checkoutImage} from './checkout-image.mjs';
import { validateVerification, directoryEvidence } from './code-verification.mjs';
import { starterSlug } from '../content/starters.mjs';
import { articlePeers, editions, translated, populate, uiLibrary } from '../content/editions.mjs';
import { articleKeywords, guideMarket, directoryGuide, sectionLinks } from './article-semantics.mjs';
import { renderArticleBody } from './article-body.mjs';
import { traditionalArticle, traditional } from './traditional.mjs';
import { copyFor, otherLocales, versions, direction } from '../content/global.mjs';
import { toolText } from './local-tools.mjs';
import { helpText } from './local-help.mjs';
/**
 * Static guide generator.
 *
 * Authoring only: the published site is plain HTML/CSS/JS.
 * Run: node tools/build-guides.mjs
 *
 * Reads content/*.mjs plus site-data.json and writes:
 *   guides/<slug>/index.html
 *   en/guides/<slug>/index.html
 *   guides/index.html
 *   en/guides/index.html
 *   sitemap-guides.xml
 *   llms.txt  (regenerated with the full guide library)
 *   sitemap-coupons.xml (destination pages, calculators and editorial policy)
 */
import { fontHead } from '../content/fonts.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import GUIDES, { EN_TRANSLATIONS, EN_ORIGINALS } from '../content/index.mjs';
import { SOURCES } from '../content/sources.mjs';
import { aboutPages, renderAbout } from '../content/about.mjs';
import { campaignModified } from './campaign-display.mjs';
import { modifiedAt, pageDates } from './page-dates.mjs';
import { couponPages } from '../content/coupons.mjs';
import { appDownload, renderCoupon, localizedLinks, codeNote, shippingDiscount } from './render-coupon.mjs';
import { buildSearch } from './site-search.mjs';
import { illustration, searchAssets, searchAssetsFor } from './illustrations.mjs';
import { locales as LOCALES, languageMenu } from '../content/language-menu.mjs';
import { articleArt } from './article-art.mjs';
import { diagram } from './guide-diagram.mjs';
import { hubs, topicLinks, topicSlugs, publisher } from './topic-links.mjs';
import { buildTopicHubs } from './build-topic-hubs.mjs';
import { buildTools } from './build-tools.mjs';
import { validateSource } from './validate-guides.mjs';
import { standaloneGuides } from './check-discovery.mjs';
import { loadArticleSchedule, scheduledDate, syncStandaloneGuideDates } from './article-schedule.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-data.json'), 'utf8'));
// Reference codes are scoped to exact destination/code pairs; checkout decides eligibility.
const verification = validateVerification(SITE_DATA);
const about = aboutPages(SITE_DATA);
const coupons = couponPages(SITE_DATA);
const BASE = SITE_DATA.site_url.replace(/\/+$/, '');
const SITE_NAME = SITE_DATA.site_name;
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/guide-manifest.json'), 'utf8'));
const GUIDE_DIRECTORY_MODIFIED = modifiedAt('/guides/');
const ARTICLE_COUNT = GUIDES.length + MANIFEST.languages.zh + editions.length;
const ARTICLE_SCHEDULE = loadArticleSchedule();
function articleDates(g) {
  const published = scheduledDate(urlFor(g), ARTICLE_SCHEDULE);
  return pageDates(urlFor(g),published);
}
// Bump whenever assets/*.css changes so Cloudflare/browser caches fetch the new file.
const ASSET_VER = '20261225-v1';

// Write only when rendered content actually changes, so routine rebuilds keep
// the git diff and merge-conflict surface limited to genuinely changed files.
const writeStats = { written: 0, unchanged: 0 };
function writeFileIfChanged(file, content) {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8').replaceAll('\r\n', '\n') === content.replaceAll('\r\n', '\n')) {
    writeStats.unchanged += 1;
    return false;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
  writeStats.written += 1;
  return true;
}



const PILLARS = {
  unboxing: {
    zh: '好物开箱', en: 'Unboxing',
    zhDesc: '可直接照着拍的开箱 VLOG 脚本、选品清单与打包细节。',
    enDesc: 'Unboxing scripts, product lists and packing notes.'
  },
  compare: {
    zh: '集运对比', en: 'Comparisons',
    zhDesc: '按线路、时效、计费方式和服务边界做横向比较的方法与结论。',
    enDesc: 'How to compare carriers, routes, billing and service limits.'
  },
  reverse: {
    zh: '反向海淘', en: 'Reverse Shopping',
    zhDesc: '从国内平台下单、支付、合单到清关收货的完整攻略，并附9个市场年度节日促销日历。',
    enDesc: 'Buying from Chinese platforms and getting parcels delivered abroad, plus annual holiday and sale calendars for nine markets.'
  },
  tutorial: {
    zh: '集运教程', en: 'Tutorials',
    zhDesc: '从注册、入库预报、合单打包到理赔的逐步操作说明。',
    enDesc: 'Step-by-step consolidation operations, from warehouse address to claims.'
  },
  cost: {
    zh: '运费优化', en: 'Shipping Costs',
    zhDesc: '计费重、合单策略与目的地优惠码的成本优化方法。',
    enDesc: 'Billing weight, consolidation strategy and destination promo codes.'
  }
};

/* ------------------------------------------------------------------ utils */
const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function urlFor(g) {
  return g.lang === 'en' ? `/en/guides/${g.slug}/` : `/guides/${g.slug}/`;
}
function fileFor(g) {
  return path.join(ROOT, urlFor(g).replace(/^\//, ''), 'index.html');
}
function relLink(fromUrl, toUrl) {
  const fromDir = fromUrl.endsWith('/') ? fromUrl : fromUrl.replace(/[^/]*$/, '');
  let rel = path.posix.relative(fromDir, toUrl);
  if (!rel) rel = '.';
  if (toUrl.endsWith('/') && !rel.endsWith('/')) rel += '/';
  return rel;
}

const guideKey = (lang, slug) => `${lang}:${slug}`;
const byKey = new Map();
const bySlug = new Map();
for (const g of GUIDES) {
  const key = guideKey(g.lang, g.slug);
  if (byKey.has(key)) throw new Error(`Duplicate ${key}`);
  byKey.set(key, g);
  if (!bySlug.has(g.slug)) bySlug.set(g.slug, {});
  bySlug.get(g.slug)[g.lang] = g;
}

function guideFor(key,slug) {
  const original=bySlug.get(slug);
  if (key==='zh' || key==='en') return original[key];
  if (key==='zh-tw') return {title:traditional(original.zh.title),desc:traditional(original.zh.desc)};
  return translated.get(`${key}:${slug}`).text;
}

function translationFor(g) {
  const pair = bySlug.get(g.slug);
  const otherLang = g.lang === 'en' ? 'zh' : 'en';
  return pair?.[otherLang] || null;
}

function alternatesFor(g) {
  return [
    ...articlePeers(g.slug).map(({lang,url})=>({hreflang:lang,href:BASE+url})),
    {hreflang:'x-default',href:BASE+urlFor(bySlug.get(g.slug).en)}
  ];
}

function feedHead(key,prefix) {
  return `<link rel="alternate" type="application/rss+xml" title="${esc(feedLabel(key))} · RSS" href="${BASE}${prefix}feed.xml">`;
}
function feedLink(key,prefix) {
  return `<a class="rss-subscribe" href="${prefix}feed.xml">${esc(feedLabel(key))} · RSS</a>`;
}

function hubAlternates() {
  return [...LOCALES.map(({hreflang,path})=>({hreflang,href:BASE+path+'guides/'})),
    {hreflang:'x-default',href:BASE+'/en/guides/'}];
}

function minutesFor(g) {
  if (g.minutes) return g.minutes;
  const tableText = (g.sections || []).flatMap(s => s.table ? [s.table.caption || '', ...s.table.head, ...s.table.rows.flat()] : []);
  const faqText = (g.faq || []).flatMap(x => [x.q, x.a]);
  const text = [
    g.lead, ...(g.takeaways || []),
    ...(g.sections || []).flatMap(s => [...(s.p || []), ...(s.ul || []), ...(s.ol || [])]),
    ...tableText, ...faqText
  ].join(' ');
  if (g.lang === 'zh') return Math.max(3, Math.round(text.replace(/\s/g, '').length / 300));
  return Math.max(3, Math.round(text.split(/\s+/).length / 200));
}

function inline(s, g) {
  let out = esc(s);
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\{\{guide:([a-z0-9-]+)\}\}/g, (_, slug) => {
    const target = byKey.get(guideKey(g.lang, slug));
    if (!target) throw new Error(`Unknown ${g.lang} guide "${slug}" referenced by ${g.lang}:${g.slug}`);
    return `<a href="${relLink(urlFor(g), urlFor(target))}">${esc(target.title)}</a>`;
  });
  return out;
}

function jsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

/* --------------------------------------------------------------- fragments */
function head({ lang, title, desc, canonical, ogType, published, modified, extraLd, from, alternates = [], extraHead = '' }) {
  const root = relLink(from, '/');
  const css = relLink(from, '/assets/style.css') + '?v=' + ASSET_VER;
  const guideCss = relLink(from, '/assets/guide.css') + '?v=' + ASSET_VER;
  const icon = relLink(from, SITE_DATA.icon);
  const logo = relLink(from, SITE_DATA.logo);
  const img = BASE + '/assets/social-card.png';
  const alternateHtml = alternates.map(a => `<link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}">`).join('\n');
  const otherLocale = lang === 'en'
    ? alternates.some(a => a.hreflang === 'zh-CN') ? '<meta property="og:locale:alternate" content="zh_CN">' : ''
    : alternates.some(a => a.hreflang === 'en') ? '<meta property="og:locale:alternate" content="en_US">' : '';
  return `<!doctype html>
<html lang="${lang}"${direction(lang)}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#046efe">
<title>${esc(title)} | ${esc(SITE_NAME)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${esc(canonical)}">
<link rel="alternate" type="application/rss+xml" title="${esc(SITE_NAME)} · Cainiao" href="${BASE}/coupons.xml">
${alternateHtml}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(SITE_NAME)}">
<meta property="og:title" content="${esc(title)} | ${esc(SITE_NAME)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : lang.replace('-','_')}">
${otherLocale}
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(SITE_NAME)} — ${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)} | ${esc(SITE_NAME)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(img)}">
<meta name="twitter:image:alt" content="${esc(SITE_NAME)} — ${esc(title)}">
${published ? `<meta property="article:published_time" content="${published}">\n<meta property="article:modified_time" content="${modified}">\n` : ''}<link rel="icon" href="${esc(icon)}" type="image/x-icon" sizes="32x32">
<link rel="apple-touch-icon" href="${esc(logo)}">
${fontHead(lang)}
<link rel="stylesheet" href="${esc(css)}"><link rel="stylesheet" href="${esc(relLink(from, '/assets/locale-flags.css'))}">
<link rel="stylesheet" href="${esc(guideCss)}">
${extraHead}<script type="application/ld+json">${extraLd}</script>
<script src="${esc(relLink(from, '/assets/app.js'))}" defer></script>
</head>`;
}

function languageTabs(from, lang, peerUrl = null) {
  const other = lang === 'en' ? 'zh' : 'en';
  const fallback = other === 'zh' ? '/guides/' : '/en/guides/';
  const peers = [...versions('guides/'),{lang,url:from},{lang:other,url:peerUrl || fallback}];
  const slug=from.match(/\/guides\/([^/]+)\/$/)?.[1];
  if (slug) peers.push(...articlePeers(slug));
  return languageMenu(lang, peers,esc,target=>relLink(from,target));
}

function nav(from, lang, otherGuide = null) {
  const home = relLink(from, lang === 'en' ? '/en/' : '/');
  const codes = relLink(from, lang === 'en' ? '/en/' : '/') + '#codes';
  const hub = relLink(from, lang === 'en' ? '/en/guides/' : '/guides/');
  const peerUrl = otherGuide
    ? urlFor(otherGuide)
    : from === '/guides/' ? '/en/guides/' : from === '/en/guides/' ? '/guides/' : null;
  const label = lang === 'en'
    ? { codes: 'Promo codes', guides: 'Guides', how: 'How it works' }
    : { codes: '优惠码', guides: '指南库', how: '使用步骤' };
  return `<div class="topline"></div>
<header class="wrap"><nav class="nav" aria-label="${lang === 'en' ? 'Main navigation' : '主导航'}">
<a class="brand" href="${home}"><img class="brand-logo" src="${esc(relLink(from, SITE_DATA.logo))}" width="38" height="38" alt=""><span class="brand-name">${esc(SITE_NAME)}<small>CAINIAO SHIPPING GUIDE</small></span></a>
<div class="nav-right"><a class="nav-link" href="${codes}">${label.codes}</a><a class="nav-link is-active" href="${hub}">${label.guides}</a><a class="nav-link" href="${home}#how">${label.how}</a></div></nav>
${languageTabs(from, lang, peerUrl)}</header>`;
}

function footer(from, lang) {
  const official = SITE_DATA.official_info_url;
  const text = lang === 'en'
    ? 'Check the shipping quote and complete your order in Cainiao.'
    : '请在菜鸟集运结算页核对运费并完成支付。';
  const link = lang === 'en' ? 'Official Cainiao service' : '菜鸟官方服务';
  const hub = relLink(from, lang === 'en' ? '/en/guides/' : '/guides/');
  const hubLabel = lang === 'en' ? 'All guides' : '全部指南';
  return `<footer class="footer"><div class="wrap"><div><strong>${esc(SITE_NAME)} · Cainiao Shipping Guide</strong><p>${esc(text)}</p></div><div class="footer-links"><a href="${lang==='en'?'/en/about/':'/about/'}">${lang==='en'?'Sources &amp; corrections':'来源与纠错'}</a><a href="${esc(hub)}">${esc(hubLabel)} →</a><a href="${esc(official)}" target="_blank" rel="noopener noreferrer">${esc(link)} ↗</a></div></div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

function codebox(g) {
  if (!guideMarket(g, SITE_DATA.destinations)) return '';
  const dest = SITE_DATA.destinations.find(d => d.code === g.code);
  if (!dest) throw new Error(`Unknown code ${g.code} on ${g.slug}`);
  const lang = g.lang;
  const label = lang === 'en' ? 'Destination code' : '目的地优惠码';
  const note = lang === 'en'
    ? 'Reference code to try at checkout. Eligibility and actual savings are determined on Cainiao’s checkout page.'
    : '参考码，可在结算时尝试。适用条件、资格和实际优惠以菜鸟结算页为准。';
  const copy = lang === 'en' ? 'Copy' : '复制';
  return `<aside class="codebox" id="codes">
<div><p class="cb-label">${label}</p><p class="cb-dest"><a href="${lang === 'en' ? '/en' : ''}/coupons/${dest.slug}/">${esc(dest.flag)} ${esc(dest[lang])}</a></p><code>${esc(dest.code)}</code><p class="cb-note"><strong>${esc(shippingDiscount(SITE_DATA, lang))}</strong> · ${esc(note)}</p></div>
<button type="button" class="copy" data-copy="${esc(dest.code)}" aria-label="${esc(copy + ' ' + dest.code)}"><span class="copy-text">${esc(copy)}</span></button>
</aside>`;
}

function codeStrip(lang, from) {
  const isEn = lang === 'en';
  const title = isEn ? `${DEST_COUNT} destination promo codes` : `${DEST_COUNT} 个目的地优惠码`;
  const note = isEn
    ? 'Independent reference-code directory. Try the matching code at checkout; eligibility and actual savings are determined by Cainiao.'
    : '按收件目的地选择参考码，在结算时尝试对应代码，适用条件、资格和实际优惠以菜鸟结算页为准。';
  const copy = isEn ? 'Copy' : '复制';
  const items = SITE_DATA.destinations.map(d => {
    return `<div class="cs-item">
<span class="cs-flag" aria-hidden="true">${esc(d.flag)}</span>
<a class="cs-name" href="${isEn ? '/en' : ''}/coupons/${d.slug}/">${esc(isEn ? d.en : d.zh)}</a>
<code class="cs-code">${esc(d.code)}</code>
<button type="button" class="copy cs-copy" data-copy="${esc(d.code)}" aria-label="${esc(copy + ' ' + d.code)}"><span class="copy-text">${esc(copy)}</span></button>
</div>`;
  }).join('\n');
  return `<section class="code-strip" id="codes" aria-label="${esc(title)}"><div class="wrap">
<div class="cs-head"><div><p class="cs-kicker">${isEn ? 'Save on shipping' : '优惠码目录'}</p><h2>${esc(title)}</h2><p class="cs-note"><strong>${esc(shippingDiscount(SITE_DATA, lang))}</strong> · ${esc(note)}</p></div><a class="cs-all" href="${relLink(from, isEn ? '/en/' : '/')}#codes">${isEn ? 'Full code page' : '完整优惠码页'} <span aria-hidden="true">→</span></a></div>
<div class="cs-grid">${items}</div>
${appDownload(SITE_DATA,lang,null,esc)}
</div></section>`;
}

function tableHtml(t, g) {
  const head = `<tr>${t.head.map(c => `<th scope="col">${inline(c, g)}</th>`).join('')}</tr>`;
  const rows = t.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${inline(c, g)}</th>` : `<td>${inline(c, g)}</td>`).join('')}</tr>`).join('\n');
  return `<div class="data-table-wrap"><table class="data-table">${t.caption ? `<caption>${inline(t.caption, g)}</caption>` : ''}<thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}

// A codeTable section renders the full destination/code list from site-data.json,
// so newly added destinations appear in the article without manual row edits.
function codeTableData(t, g) {
  const isEn = g.lang === 'en';
  return {
    caption: t.caption,
    head: t.head || (isEn ? ['Destination', 'Code'] : ['目的地', '代码']),
    rows: SITE_DATA.destinations.map(d => [isEn ? d.en : d.zh, d.code])
  };
}

function sectionsHtml(g, links) {
  return g.sections.map((s, i) => {
    const id = `s${i + 1}`;
    let body = `<h2 id="${id}">${inline(s.h, g)}</h2>`;
    if (s.p) body += s.p.map(p => `<p>${inline(p, g)}</p>`).join('\n');
    if (s.ul) body += `<ul>${s.ul.map(li => `<li>${inline(li, g)}</li>`).join('')}</ul>`;
    if (s.ol) body += `<ol>${s.ol.map(li => `<li>${inline(li, g)}</li>`).join('')}</ol>`;
    if (s.table) body += tableHtml(s.table, g);
    if (s.codeTable) body += tableHtml(codeTableData(s.codeTable, g), g);
    if (s.note) body += `<div class="callout ${s.note.type || ''}">${inline(s.note.text, g)}</div>`;
    return `<section aria-labelledby="${id}">${body}${links(i+1)}</section>`;
  }).join('\n');
}

function tocHtml(g) {
  const lang = g.lang;
  return `<aside class="toc" aria-label="${lang === 'en' ? 'On this page' : '本页目录'}">
<p class="toc-title">${lang === 'en' ? 'On this page' : '本页目录'}</p>
<ol>${g.sections.map((s, i) => `<li><a href="#s${i + 1}">${esc(s.h)}</a></li>`).join('')}</ol>
<div class="toc-cta"><a href="${relLink(urlFor(g), lang === 'en' ? '/en/' : '/')}#codes">${lang === 'en' ? 'See all destination codes →' : '查看全部目的地优惠码 →'}</a></div>
</aside>`;
}

function relatedHtml(g) {
  const list = (g.related || []).map(slug => {
    const t = byKey.get(guideKey(g.lang, slug));
    if (!t) throw new Error(`Unknown ${g.lang} related guide "${slug}" on ${g.lang}:${g.slug}`);
    return t;
  });
  if (!list.length) return '';
  return `<section class="related"><h2>${g.lang === 'en' ? 'Keep reading' : '继续阅读'}</h2><div class="related-grid">${list.map(t => `<a class="related-card" href="${relLink(urlFor(g), urlFor(t))}"><span class="rc-pillar">${esc(PILLARS[t.pillar][t.lang])}</span><strong>${esc(t.title)}</strong><small>${minutesFor(t)} ${g.lang === 'en' ? 'min read' : '分钟阅读'}</small></a>`).join('')}</div></section>`;
}

function sourceObjects(g) {
  return (g.sources || []).map(id => {
    const source = SOURCES[id];
    if (!source) throw new Error(`Unknown source "${id}" on ${g.lang}:${g.slug}`);
    return { id, ...source };
  });
}

function sourcesHtml(g) {
  const sources = sourceObjects(g);
  if (!sources.length) return '';
  const isEn = g.lang === 'en';
  const items = sources.map(source => `<li id="source-${source.id}"><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title[g.lang])}</a><span>${esc(source.publisher)} · ${isEn ? 'checked' : '核查于'} ${esc(source.checked)}</span></li>`).join('');
  return `<section class="official-sources" aria-labelledby="sources"><h2 id="sources">${isEn ? 'Official references' : '官方参考资料'}</h2><ul>${items}</ul></section>`;
}

/* ------------------------------------------------------------------- page */
function renderGuide(g) {
  const url = urlFor(g);
  const canonical = BASE + url;
  const lang = g.lang === 'en' ? 'en' : 'zh-CN';
  const hubUrl = g.lang === 'en' ? '/en/guides/' : '/guides/';
  const homeUrl = g.lang === 'en' ? '/en/' : '/';
  const {published, updated} = articleDates(g);
  const translation = translationFor(g);
  const alternates = alternatesFor(g);
  const sources = sourceObjects(g);
  const mins = minutesFor(g);
  const market = guideMarket(g,SITE_DATA.destinations);
  const links = sectionLinks({g, key:g.lang, prefix:homeUrl, market, sources, esc,
    codes:g.lang==='en'?'Shipping promo code':'集运优惠码', related:g.lang==='en'?'See also':'延伸阅读',
    resolveGuide:slug=>({href:homeUrl+'guides/'+slug+'/',title:bySlug.get(slug)[g.lang].title})});

  const crumbs = `<nav class="crumbs" aria-label="${g.lang === 'en' ? 'Breadcrumb' : '面包屑'}">
<a href="${relLink(url, homeUrl)}">${g.lang === 'en' ? 'Home' : '首页'}</a><span aria-hidden="true">/</span>
<a href="${relLink(url, hubUrl)}">${g.lang === 'en' ? 'Guides' : '指南库'}</a><span aria-hidden="true">/</span>
<a href="${relLink(url, hubUrl)}#${g.pillar}">${esc(PILLARS[g.pillar][g.lang])}</a><span aria-hidden="true">/</span>
<span>${esc(g.h1.length > 42 ? g.h1.slice(0, 42) + '…' : g.h1)}</span></nav>`;

  const takeaways = (g.takeaways || []).length ? `<div class="takeaways"><h2>${g.lang === 'en' ? 'Key takeaways' : '本文要点'}</h2><ul>${g.takeaways.map((t,i) => `<li>${i===0 && !t.includes('**') ? `<strong>${inline(t,g)}</strong>` : inline(t,g)}</li>`).join('')}</ul></div>` : '';

  const faq = (g.faq || []).length ? `<section class="faq-block" aria-labelledby="faq"><h2 id="faq">${g.lang === 'en' ? 'Frequently asked questions' : '常见问题'}</h2><div class="faq-list">${g.faq.map(({ q, a }) => `<details><summary>${esc(q)}</summary><p>${inline(a, g)}</p></details>`).join('')}</div></section>` : '';

  const cta = `<aside class="cta-panel"${!market && g.slug!==directoryGuide ? ' id="codes"' : ''}><div><h2>${esc(g.cta?.h || (g.lang === 'en' ? 'Check the current destination codes' : '查看当前目的地优惠码'))}</h2><p>${esc(g.cta?.p || (g.lang === 'en' ? `${DEST_COUNT} destination-specific codes with one-click copy, plus the exact steps to apply them at checkout.` : `${DEST_COUNT} 个目的地专属代码，一键复制，并附结算页应用步骤。`))}</p></div><a class="btn btn-primary" href="${relLink(url, g.lang === 'en' ? '/en/' : '/')}#codes">${g.lang === 'en' ? 'Browse codes' : '查看优惠码'} <span aria-hidden="true">→</span></a></aside>`;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonical}#article`,
    url: canonical,
    headline: g.h1,
    description: g.desc,
    inLanguage: lang,
    datePublished: published,
    dateModified: updated,
    articleSection: PILLARS[g.pillar][g.lang],
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    author: { '@type': 'Organization', name: 'cainiao集运 Editorial', url: BASE + (g.lang === 'en' ? '/en/about/' : '/about/') },
    publisher: {
      '@type': 'Organization',
      name: 'cainiao集运', '@id': BASE + '/#organization', url: BASE + '/',
      logo: { '@type': 'ImageObject', url: BASE + SITE_DATA.logo }
    },
    image: BASE + '/assets/social-card.png'
  };
  const kw = articleKeywords(g,market);
  if (kw.length) articleLd.keywords = kw;
  if (sources.length) articleLd.citation = sources.map(source => source.url);
  if (translation) {
    const translationId = BASE + urlFor(translation) + '#article';
    if ((g.lang === 'en') !== EN_ORIGINALS.some(o=>o.slug===g.slug)) articleLd.translationOf = { '@id': translationId };
    else articleLd.workTranslation = { '@id': translationId };
  }
  const graph = [articleLd, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: g.lang === 'en' ? 'Home' : '首页', item: BASE + homeUrl },
      { '@type': 'ListItem', position: 2, name: g.lang === 'en' ? 'Guides' : '指南库', item: BASE + hubUrl },
      { '@type': 'ListItem', position: 3, name: g.h1, item: canonical }
    ]
  }];
  if ((g.faq || []).length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: g.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    });
  }
  if (g.howto) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: g.howto.name,
      description: g.howto.description,
      inLanguage: lang,
      step: g.howto.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text }))
    });
  }
  const ld = jsonLd(graph.length === 1 ? graph[0] : { '@context': 'https://schema.org', '@graph': graph.map(x => { const y = { ...x }; delete y['@context']; return y; }) });

  const html = `${head({
    lang,
    title: g.title,
    desc: g.desc,
    canonical,
    ogType: 'article',
    published,
    modified: updated,
    extraLd: ld,
    from: url,
    alternates
  })}
<body class="guide-page" data-copied="${g.lang === 'en' ? 'Copied:' : '已复制：'}" data-copy-failed="${g.lang === 'en' ? 'Copy manually:' : '请手动复制：'}">
${nav(url, g.lang, translation)}
<main>
<article>
<div class="guide-hero"><div class="wrap">
${crumbs}
${articleArt(g.slug)}<span class="pillar-badge">${esc(PILLARS[g.pillar][g.lang])}</span>
<h1>${esc(g.h1)}</h1>
<p class="guide-lead">${inline(g.lead, g)}</p>
<div class="guide-meta"><span>${g.lang === 'en' ? 'Updated' : '更新'} ${updated}</span><span class="dot" aria-hidden="true"></span><span>${mins} ${g.lang === 'en' ? 'min read' : '分钟阅读'}</span><span class="dot" aria-hidden="true"></span><span>${g.lang === 'en' ? 'cainiao集运 Editorial' : 'cainiao集运 编辑组'}</span></div>
${translation ? `<a class="translation-link" href="${relLink(url, urlFor(translation))}" hreflang="${translation.lang === 'en' ? 'en' : 'zh-CN'}" lang="${translation.lang === 'en' ? 'en' : 'zh-CN'}">${g.lang === 'en' ? '阅读本文中文版' : 'Read this guide in English'} <span aria-hidden="true">→</span></a>` : ''}
</div></div>
<div class="wrap guide-layout">
${tocHtml(g)}
<div class="guide-body">
${g.pillar === 'unboxing' ? `<p><strong>${g.lang === 'en' ? 'Filming template' : '拍摄脚本'}</strong> · ${g.lang === 'en' ? 'This planning example is not a purchase, delivery or product test by cainiao集运.' : '本文为拍摄与选品规划示例，不代表本站已购买、收货或实测。'}</p>` : ''}
${takeaways}
${diagram(g)}
<div class="prose">
${sectionsHtml(g, links)}
${codebox(g)}
</div>
${sourcesHtml(g)}
${faq}
${cta}
${relatedHtml(g)}
<nav class="hub-nav" aria-label="${g.lang==='en'?'Topics':'集运专题'}">${topicLinks(g.lang,homeUrl,esc)}</nav>
</div></div>
</article>
${g.slug===directoryGuide ? codeStrip(g.lang,url) : `<div class="wrap">${appDownload(SITE_DATA,lang,market,esc)}</div>`}
</main>
${footer(url, g.lang)}
</body></html>
`;
  writeFileIfChanged(fileFor(g), html);
  if (g.lang === 'zh') {
    const tw = '/zh-tw'+url;
    const menu=languageMenu('zh-TW',[...versions('guides/'),...articlePeers(g.slug)],esc,target=>relLink(tw,target));
    writeFileIfChanged(path.join(ROOT,tw,'index.html'),traditionalArticle(html,g.slug,BASE,menu,pageDates(tw,scheduledDate(tw,ARTICLE_SCHEDULE))));
  }
  return fileFor(g);
}

/* -------------------------------------------------------------------- hub */
function topic(g) {
  if (g.pillar==='unboxing') return 'unboxing';
  if (/calendar|black-friday|festival|double-11|^618/.test(g.slug)) return 'events';
  if (/customs|sensitive|prohibited|food-shipping|cosmetics/.test(g.slug)) return 'customs';
  if (/track-|delivery|insurance|claim|return/.test(g.slug)) return 'delivery';
  if (/combine-parcels|packaging|parcel-arrival|split-shipment|storage|remove-shoe/.test(g.slug)) return 'warehouse';
  if (/first-consolidation|beginners|register-|get-warehouse|what-is-consolidated|shipping-address|taobao-order/.test(g.slug)) return 'tutorial';
  if (/weight|billing|budget|promo-code|pay-shipping/.test(g.slug)) return 'cost';
  return g.pillar;
}

function renderHub(lang) {
  const list = GUIDES.filter(g => g.lang === lang);
  const url = lang === 'en' ? '/en/guides/' : '/guides/';
  const canonical = BASE + url;
  // Keep old section IDs for existing links, but group by the task at hand.
  const topics = {
    tutorial: ['新手入门', 'Getting started', '第一次集运，从下单到选择仓库地址。', 'From your first purchase to setting a warehouse address.'],
    cost: ['运费与省钱', 'Costs and savings', '估算费用、核对计费重、使用优惠码。', 'Estimate charges, check billable weight and use a code.'],
    compare: ['线路与目的地', 'Routes and destinations', '按收货地、时效和运输方式比较线路。', 'Compare routes, destinations and transit options.'],
    warehouse: ['仓库与合包', 'Warehouse and packing', '入库、合箱、拆包与仓储管理。', 'Manage arrivals, storage, consolidation and repacking.'],
    customs: ['限寄与清关', 'Restrictions and customs', '寄送前检查商品、申报资料和清关要求。', 'Check items, documents and import requirements.'],
    delivery: ['物流与售后', 'Tracking and support', '追踪包裹、签收验货和处理异常。', 'Follow shipments, inspect deliveries and handle problems.'],
    reverse: ['购物平台与选品', 'Shopping from China', '国内平台购物、付款与选品经验。', 'Shopping platforms, payments and product choices.'],
    events: ['购物节与日历', 'Shopping calendars', '按节日安排下单与发货。', 'Plan purchases and shipping around sales.'],
    unboxing: [PILLARS.unboxing.zh,PILLARS.unboxing.en,PILLARS.unboxing.zhDesc,PILLARS.unboxing.enDesc]
  };
  const pillars = Object.keys(topics).filter(p => list.some(g=>topic(g)===p));
  const first = ['what-is-consolidated-shipping','first-consolidation-step-by-step','get-warehouse-address'];
  const priority = g => first.includes(g.slug) ? first.indexOf(g.slug) : first.length;
  list.sort((a,b)=>pillars.indexOf(topic(a))-pillars.indexOf(topic(b)) || priority(a)-priority(b));
  const isEn = lang === 'en';
  const title = isEn
    ? 'China Shipping Guides: Consolidation, Promo Codes & Costs'
    : '菜鸟集运指南库｜反向海淘、集运教程、开箱脚本与线路对比';
  const desc = isEn
    ? 'Practical Taobao, 1688 and Pinduoduo international shipping guides covering parcel consolidation, volumetric weight, customs, landed cost, Black Friday, global holiday sales calendars, unboxing scripts and destination promo codes.'
    : `整理反向海淘、集运使用教程、集运公司对比、好物开箱脚本与全球节日促销日历，覆盖${SITE_DATA.destinations.map(d => d.zh).join('、')}等 ${DEST_COUNT} 条线路的实操细节。`;
  const ld = jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', publisher:publisher(SITE_DATA), dateModified:modifiedAt(url), name: title, description: desc, url: canonical, inLanguage: isEn ? 'en' : 'zh-CN',
        isPartOf: { '@type': 'WebSite', name: 'cainiao集运', url: BASE + '/' }
      },
      {
        '@type': 'ItemList', name: title,
        itemListElement: list.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.title, url: BASE + urlFor(g) }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : '首页', item: BASE + (isEn ? '/en/' : '/') },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Guides' : '指南库', item: canonical }
        ]
      }
    ]
  });

  const sections = pillars.map(p => {
    const items = list.filter(g => topic(g) === p);
    if (!items.length) return '';
    return `<section class="hub-section" id="${p}">
<div class="hub-section-head">${articleArt(p,'topic')}<h2>${esc(topics[p][isEn ? 1 : 0])}</h2><p>${esc(topics[p][isEn ? 3 : 2])}</p></div>
<div class="hub-grid">${items.map(g => {
    const { published } = articleDates(g);
    return `<a class="hub-card" href="${relLink(url, urlFor(g))}">
<div class="hc-top"><span class="hc-kind">${esc(topics[p][isEn ? 1 : 0])}</span><time class="hc-time" datetime="${published}">${published}</time></div>
<h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></a>`;
  }).join('')}</div>
</section>`;
  }).join('\n');

  const html = `${head({
    lang: isEn ? 'en' : 'zh-CN',
    title,
    desc,
    canonical,
    ogType: 'website',
    extraLd: ld,
    from: url,
    alternates: hubAlternates(), extraHead: feedHead(lang,isEn?'/en/':'/')+searchAssets
  })}
<body class="guide-page">
${nav(url, lang)}
<main>
<section class="hub-hero"><div class="wrap">
<nav class="crumbs" aria-label="${isEn ? 'Breadcrumb' : '面包屑'}"><a href="${relLink(url, isEn ? '/en/' : '/')}">${isEn ? 'Home' : '首页'}</a><span aria-hidden="true">/</span><span>${isEn ? 'Guides' : '指南库'}</span></nav>
${illustration('guides')}<span class="pillar-badge">${isEn ? 'Guide library' : '集运知识库'}</span>
<h1>${isEn ? 'Buy from China.<br><span>Ship it smarter.</span>' : '从中国下单，<br><span>把运费花在刀刃上</span>'}</h1>
<p class="lead">${esc(desc)}</p>
<div class="hub-stats"><div class="hub-stat"><strong>${MANIFEST.translatedPairs}</strong><span>${isEn ? 'bilingual guide pairs' : '中英对照指南'}</span></div><div class="hub-stat"><strong>${list.length}</strong><span>${isEn ? 'in-depth guides' : '篇实操指南'}</span></div><div class="hub-stat"><strong>${DEST_COUNT}</strong><span>${isEn ? 'destinations' : '个目的国家'}</span></div><div class="hub-stat"><strong>0</strong><span>${isEn ? 'sign-ups required' : '注册门槛'}</span></div></div>
</div></section>
<div class="wrap"><div data-site-search></div>
<nav class="hub-nav">${topicLinks(lang,isEn?'/en/':'/',esc)}${feedLink(lang,isEn?'/en/':'/')}</nav>
<nav class="guide-actions"><a href="${isEn?'/en':''}/tools/">${isEn?'Shipping tools':'集运工具'} →</a><a href="${isEn?'/en':''}/help/">${isEn?'Shipping help':'集运帮助'} →</a>${isEn?'':'<a href="/zh-guides/">中文专题指南 →</a>'}</nav>
<nav class="hub-nav" aria-label="${isEn ? 'Jump to section' : '跳转到分类'}" style="margin-top:34px">${pillars.map(p => `<a href="#${p}">${esc(topics[p][isEn ? 1 : 0])}</a>`).join('')}<a href="#codes">${isEn ? 'Promo codes' : '优惠码速查'}</a></nav>
${sections}
<div class="hub-note"><strong>${isEn ? 'How to use this library.' : '怎么用这个指南库。'}</strong> ${isEn
    ? 'Start with the cost or comparison section if you are choosing a shipping method, then use Getting started while you set up your first consolidation. Try the matching code at shipping checkout and compare the total before paying.'
    : '如果你还在选运输方式，先看“线路与目的地”和“运费与省钱”；第一次寄件，按“新手入门”的顺序操作。结算时可尝试目的地优惠码，付款前核对优惠明细与实付金额。'}</div>
</div>
${codeStrip(lang, url)}
</main>
${footer(url, lang)}
</body></html>
`;
  const target = path.join(ROOT, url.replace(/^\//, ''), 'index.html');
  writeFileIfChanged(target, html);
  return target;
}

/* --------------------------------------------------------------- outputs */
// Preserve the translated body, table structure, topic links and source attribution.
function renderEdition({key,path:prefix,hreflang:lang,slug,url,text:g}) {
  const t=copyFor(lang), u=t.ui;
  const canonical=BASE+url;
  const original=bySlug.get(slug).en;
  const library=uiLibrary[key];
  const references=sourceObjects(original);
  const market=guideMarket(original,SITE_DATA.destinations);
  const keywords=articleKeywords(g,market,key,library.topics[topic(original)]);
  const id=BASE+urlFor(original)+'#article';
  const {published,updated}=pageDates(url,scheduledDate(url,ARTICLE_SCHEDULE));
  const ld=jsonLd({'@context':'https://schema.org','@graph':[
    {'@type':'Article','@id':canonical+'#article',publisher:publisher(SITE_DATA),url:canonical,inLanguage:lang,headline:g.h1,description:g.desc,
      keywords,translationOf:{'@id':id},citation:references.map(s=>s.url),datePublished:published,dateModified:updated},
    {'@type':'FAQPage',inLanguage:lang,mainEntity:g.faq.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},
    ...(g.howto?[{'@type':'HowTo',inLanguage:lang,name:g.howto.name,description:g.howto.description,
      step:g.howto.steps.map((step,i)=>({'@type':'HowToStep',position:i+1,...step}))}]:[])
  ]});
  function resolveGuide(target) {
    const edition=translated.get(`${key}:${target}`);
    if(edition) return {href:edition.url,title:edition.text.title};
    const fallback=bySlug.get(target).en;
    return {href:urlFor(fallback),title:fallback.title+' (EN)',lang:'en'};
  }
  const related=original.related.map(resolveGuide).map(item=>`<a href="${item.href}"${item.lang?' lang="en"':''}>${esc(item.title)}</a>`).join('');
  const sources=references.length?`<section class="official-sources"><h2>${esc(library.sources)}</h2><ul>${references.map(s=>`<li id="source-${s.id}"><a href="${esc(s.url)}">${esc(s.publisher)} · ${esc(s.title.en)} ↗</a></li>`).join('')}</ul></section>`:'';
  const after=`${sources}<section class="faq-block"><h2>${esc(t.faq_title)}</h2><div class="faq-list">${g.faq.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>
<h2>${esc(library.related)}</h2><div class="local-markets">${related}</div>`;
  const codeRows=SITE_DATA.destinations.map(d=>[d[key],d.code]);
  const links=sectionLinks({g:{...g,slug,related:original.related},key,prefix,market,sources:references,resolveGuide,esc,codes:u.codes,related:library.related});
  const body=renderArticleBody({...g,slug},key,{...u,...library,codeRows},esc,resolveGuide,after,diagram({slug,lang:key}),links);
  const codes=(slug===directoryGuide ? SITE_DATA.destinations : market ? [market] : []).map(d=>`<div class="cs-item"><a class="cs-name" href="${prefix}coupons/${d.slug}/">${esc(d[key])}</a><code class="cs-code" dir="ltr">${d.code}</code><button type="button" class="copy cs-copy" data-copy="${d.code}">${esc(t.copy)}</button></div>`).join('');
  const html=`${head({lang,title:g.title,desc:g.desc,canonical,ogType:'article',published,modified:updated,from:url,alternates:alternatesFor(original),extraLd:ld,extraHead:'<link rel="stylesheet" href="/assets/tools.css">'})}
<body class="guide-page" data-copied="${esc(t.copied)}" data-copy-failed="${esc(t.copy_failed)}"><div class="topline"></div>
<header class="wrap"><nav class="tools-top"><a class="brand" href="${prefix}"><img src="${SITE_DATA.logo}" alt="" width="36" height="36">${SITE_NAME}</a><a href="${prefix}tools/">${esc(u.tools)}</a><a href="${prefix}help/">${esc(u.help)}</a><a href="${prefix}guides/">${esc(u.guides)}</a></nav>${languageMenu(lang,[...versions('guides/'),...articlePeers(slug)],esc)}</header>
<main><article><div class="guide-hero"><div class="wrap"><a href="${prefix}guides/">${esc(u.guides)}</a>${articleArt(slug)}<h1>${esc(g.h1)}</h1><p class="guide-lead">${esc(g.lead)}</p><div class="guide-meta"><span>${esc(library.updated)} <time datetime="${updated}" dir="ltr">${updated}</time></span></div></div></div>
${body}</article>
<div class="wrap"><nav class="hub-nav" aria-label="${esc(u.guides)}">${topicLinks(key,prefix,esc)}</nav></div>
<section class="code-strip" id="codes"><div class="wrap"><h2><a href="${prefix}#codes">${esc(u.codes)} →</a></h2>${codes?`<p class="cs-note">${esc(u.method)}</p><div class="cs-grid">${codes}</div>`:''}</div></section></main>
<footer class="wrap tools-end"><a href="${prefix}about/">${esc(u.about)}</a><div>${appDownload(SITE_DATA,lang,market,esc)}</div></footer><div class="toast" id="toast" role="status"></div></body></html>\n`;
  writeFileIfChanged(path.join(ROOT,url,'index.html'),html);
}

function renderLocalHub({key,path:rootPath,hreflang:lang}) {
  const t=copyFor(lang), u=t.ui;
  const start=translated.get(`${key}:${starterSlug}`)?.text ?? {title:traditional(bySlug.get(starterSlug).zh.title),lead:traditional(bySlug.get(starterSlug).zh.lead)};
  const url=rootPath+'guides/', canonical=BASE+url;
  const title = u.guides+' · Cainiao';
  const desc = `${u.step1} ${u.step2}`;
  const tools=toolText(key), help=helpText(key);
  const steps = [
    [u.step1,'help/restrictions/',help.restrictions.title,'warehouse'],
    [u.step2,'tools/consolidation-calculator/',tools['consolidation-calculator'].title,'cost'],
    [u.step3,'tools/discount-calculator/',tools['discount-calculator'].title,'compare'],
    [u.step4,'help/tracking/',help.tracking.title,'delivery']
  ];
  const cards = steps.map(([body,link,label,image],i)=>`<li>${articleArt(image,'topic')}<strong>0${i+1}</strong><p>${esc(body)}</p><a href="${rootPath+link}">${esc(label)} →</a></li>`).join('');
  const markets=SITE_DATA.destinations.map(d=>`<a href="${rootPath}coupons/${d.slug}/">${esc(d[key])} · <bdi>${d.code}</bdi></a>`).join('');
  const localEntries=key==='zh-tw' ? GUIDES.filter(g=>g.lang==='zh').map(g=>({slug:g.slug,title:traditional(g.title),url:rootPath+'guides/'+g.slug+'/'})) :
    editions.filter(e=>e.key===key).map(e=>({slug:e.slug,title:e.text.title,url:e.url}));
  const categories=Object.entries(uiLibrary[key].topics).map(([id,label])=>({
    id,label:esc(label),rows:localEntries.filter(entry=>topic(bySlug.get(entry.slug).en)===id)
  })).filter(({rows})=>rows.length);
  const shortcuts=categories.map(({id,label})=>`<a href="#${id}">${label}</a>`).join('');
  const library=categories.map(({id,label,rows})=>`<section id="${id}" tabindex="-1" aria-labelledby="${id}-title"><h2 id="${id}-title">${label}</h2><div class="local-library">${rows.map(e=>`<a href="${e.url}">${esc(e.title)}</a>`).join('')}</div></section>`).join('');
  const ld=jsonLd({'@context':'https://schema.org','@type':'CollectionPage',publisher:publisher(SITE_DATA),dateModified:modifiedAt(url),name:title,description:desc,url:canonical,inLanguage:lang,mainEntity:{'@type':'ItemList',itemListElement:localEntries.map((e,i)=>({'@type':'ListItem',position:i+1,name:e.title,url:BASE+e.url}))}});
  const html=`${head({lang,title,desc,canonical,ogType:'website',from:url,alternates:hubAlternates(),extraLd:ld,extraHead:feedHead(key,rootPath)+searchAssetsFor(key)+'<link rel="stylesheet" href="/assets/tools.css">'})}
<body class="guide-page"><div class="topline"></div><header class="wrap"><nav class="tools-top"><a class="brand" href="${rootPath}"><img alt="" width="36" height="36" src="${SITE_DATA.logo}">${SITE_NAME}</a><a href="${rootPath}tools/">${esc(u.tools)}</a><a href="${rootPath}help/">${esc(u.help)}</a><a href="${rootPath}#codes">${esc(u.codes)}</a></nav>${languageMenu(lang,versions('guides/'),esc)}</header>
<main><div class="tools-intro"><div class="wrap intro-layout"><div><a href="${rootPath}">${esc(u.home)}</a><h1>${esc(u.guides)}</h1><p>${esc(start.lead)}</p><a class="start-link" href="${url+starterSlug}/">${esc(start.title)} →</a></div>${illustration('guides')}</div></div>
<div class="wrap local-guide"><div data-site-search></div>
<nav class="hub-nav" aria-label="${esc(u.guides)}">${shortcuts}</nav>
<nav class="guide-actions" style="flex-wrap:wrap">${topicLinks(key,rootPath,esc)}${feedLink(key,rootPath)}</nav>
<h2>${esc(u.steps)}</h2><ol>${cards}</ol>
<h2>${esc(u.choose)}</h2><div class="local-markets">${markets}</div>
${library}
</div></main><footer class="wrap tools-end"><a href="${rootPath}about/">${esc(u.about)}</a><div>${appDownload(SITE_DATA,lang,null,esc)}</div></footer></body></html>\n`;
  writeFileIfChanged(path.join(ROOT,url,'index.html'),html);
}

function writeSitemap() {
  const urls = [
    ...LOCALES.map(l=>({loc:BASE+l.path+'guides/',mod:modifiedAt(l.path+'guides/'),alternates:hubAlternates()})),
    ...editions.map(g=>({loc:BASE+g.url,mod:modifiedAt(g.url,scheduledDate(g.url,ARTICLE_SCHEDULE)),alternates:alternatesFor(g)})),
    ...GUIDES.filter(g=>g.lang==='zh').map(g=>{const url='/zh-tw'+urlFor(g);return {loc:BASE+url,mod:modifiedAt(url,scheduledDate(url,ARTICLE_SCHEDULE)),alternates:alternatesFor(g)};}),
    ...GUIDES.map(g => ({ loc: BASE + urlFor(g), mod: articleDates(g).updated, alternates: alternatesFor(g) })),
    ...standaloneGuides()
  ];
  const body = urls.map(u => {
    const links = u.alternates.map(a => `<xhtml:link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}"/>`).join('');
    return `<url><loc>${esc(u.loc)}</loc><lastmod>${u.mod}</lastmod>${links}</url>`;
  }).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  writeFileIfChanged(path.join(ROOT, 'sitemap-guides.xml'), sitemap);
}

const independentArticles = standaloneGuides().filter(g=>g.url.endsWith('.html'));
function marketReading(page) {
  if (!page.landing) return '';
  const {key,path:prefix} = LOCALES.find(l=>l.path+'coupons/'+page.d.slug+'/'===page.url);
  const links = GUIDES.filter(g=>g.lang==='en' && guideMarket(g,SITE_DATA.destinations)?.slug===page.d.slug).map(g=>{
    const {title}=guideFor(key,g.slug);
    return `<a href="${prefix}guides/${g.slug}/">${esc(title)}</a>`;
  });
  if (key==='zh') {
    for (const {url} of independentArticles) {
      if (!url.includes(`-${page.d.code.toLowerCase()}-`)) continue;
      const title = fs.readFileSync(path.join(ROOT,url),'utf8').match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
      if (!title) throw Error(`Missing title on ${url}`);
      links.push(`<a href="${url}">${esc(title)}</a>`);
    }
  }
  if (!links.length) return '';
  const label = key==='en'?'Guides':key==='zh'?'相关指南':key==='zh-tw'?'相關指南':copyFor(page.lang).ui.guides;
  return `<h2 id="market-guides">${esc(label)}</h2><div class="links">${links.join('')}</div>`;
}

function writeCoupons() {
  for (const page of coupons) {
    writeFileIfChanged(path.join(ROOT, page.url, 'index.html'), renderCoupon(page, coupons, SITE_DATA, esc, marketReading(page),guideFor));
  }
  for (const page of about) {
    writeFileIfChanged(path.join(ROOT, page.url, 'index.html'), renderAbout(page, about, SITE_DATA, BASE, esc));
  }
  const urls = [...coupons,...about].map(p => {
    const alternates = p.d ? localizedLinks(p,coupons) : [...about,{lang:'x-default',url:'/en/about/'}];
    const tags = alternates.map(({lang,url}) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${esc(BASE+url)}"/>`).join('');
    const image=checkoutImage(p);
    const media=image?`<image:image><image:loc>${esc(BASE+image.src)}</image:loc></image:image>`:'';
    return `<url><loc>${esc(BASE+p.url)}</loc><lastmod>${campaignModified(p.url)}</lastmod>${tags}${media}</url>`;
  }).join('\n');
  writeFileIfChanged(path.join(ROOT, 'sitemap-coupons.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);
}

// RSS is an additional discovery format, not an offer feed. There is no
// invented publication, verification or expiration timestamp on a code.
function writeFeed() {
  const items = coupons.filter(p=>p.landing).map(p=>{
    const url = esc(BASE+p.url);
    return `  <item xml:lang="${p.lang}">
    <title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid>
    <category>${esc(p.d.en)}</category>
    <description>${esc(p.description+' '+codeNote(p, SITE_DATA))}</description>
  </item>`;
  });
  writeFileIfChanged(path.join(ROOT,'coupons.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>cainiao集运 · Cainiao shipping codes / 菜鸟集运优惠码</title>
  <link>${esc(BASE)}/</link>
  <description>Independent reference-code directory. Try codes at checkout; eligibility and actual savings are determined on Cainiao’s checkout page. 按目的地选择参考码，在结算时尝试，实际优惠与适用条件以菜鸟结算页为准。</description>
  <atom:link href="${esc(BASE)}/coupons.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>
`);
}

// Publish the same reference-code-to-page mapping that users see, without inventing offer terms.
function writeDirectory() {
  const entries = SITE_DATA.destinations.map(d => {
    const urls = filter => Object.fromEntries(coupons.filter(p => p.d === d && filter(p)).map(p => [p.lang, BASE+p.url]));
    return {
      destination:d.slug, names:Object.fromEntries(LOCALES.map(l=>[l.key,d[l.key]])), code:d.code,
      ...directoryEvidence(verification[d.slug]), pages:urls(p=>p.landing),
      calculators:urls(p=>p.slug==='shipping-calculator')
    };
  });
  const directory = {
    publisher:'cainiao集运', service:'Cainiao consolidated shipping',
    scope:'reviewedOn is the editorial review date. redeemedOn records an individual checkout only. A null date means no date is recorded. Try codes at checkout; eligibility, conditions and actual savings are determined by Cainiao.',
    methodology:about.map(p=>BASE+p.url), entries
  };
  writeFileIfChanged(path.join(ROOT,'coupon-directory.json'),JSON.stringify(directory,null,2)+'\n');
}

function writeLlms() {
  const zh = GUIDES.filter(g => g.lang === 'zh');
  const en = GUIDES.filter(g => g.lang === 'en');
  let out = '# cainiao集运 — Cainiao Shipping & Reverse-Shopping Guide\n\n';
  out += `> ${shippingDiscount(SITE_DATA, 'en')} · ${shippingDiscount(SITE_DATA, 'zh')} — Cainiao reference-code directory and guide library. Try the matching code at checkout; eligibility, conditions and actual savings are determined on Cainiao’s checkout page.\n\n`;
  out += '## Site facts\n\n';
  out += `- ${SITE_DATA.destinations.length} destination-specific reference codes\n`;
  out += `- ${ARTICLE_COUNT} guide pages (${zh.length} Simplified Chinese, ${en.length} English, ${zh.length} Traditional Chinese and ${editions.length} other localized articles)\n`;
  out += `- ${MANIFEST.translatedPairs} Chinese–English pairs, including ${EN_ORIGINALS.length} originally written in English; ${zh.length} Traditional Chinese editions\n`;
  out += `- ${LOCALES.length} homepage languages (${LOCALES.map(l=>l.hreflang).join(', ')}); full guide library in Chinese and English\n`;
  out += `- No sign-up, no payment and no order processing on this site\n\n`;
  out += '## Topic hubs\n\n';
  for (const {key,path} of LOCALES) for (const slug of topicSlugs) {
    out += `- [${hubs[key][slug].title}](${BASE}${path}${slug}/)\n`;
  }
  out += `\n## Shipping help\n\n- [集运帮助](${BASE}/help/)\n- [Shipping help](${BASE}/en/help/)\n\n`;
  out += `## Shipping tools\n\n- [集运工具中心](${BASE}/tools/)\n- [Shipping tools](${BASE}/en/tools/)\n\n`;
  out += '## Destination promo codes\n\n';
  out += `- [Multilingual RSS directory](${BASE}/coupons.xml): one entry for each localized destination page.\n`;
  out += `- [Machine-readable code directory](${BASE}/coupon-directory.json): source, reference status, review date, localized pages and calculators. A review date is not confirmation that a code works.\n`;
  for (const d of SITE_DATA.destinations) {
    out += `- ${d.zh} / ${d.en}: ${d.code} · [中文](${BASE}/coupons/${d.slug}/) · [English](${BASE}/en/coupons/${d.slug}/) · 本站整理的参考码，可在结算时尝试；实际优惠以菜鸟结算页为准 / Reference code to try at checkout; actual savings are determined by Cainiao.\n`;
  }
  out += '\n## Coupon pages (independent reference codes; check eligibility and actual savings at checkout)\n\n';
  for (const p of [...about,...coupons]) out += `- [${p.title}](${BASE}${p.url}): ${p.description}\n`;
  out += '\n## Language editions\n\n';
  out += LOCALES.map(l=>`- ${l.label}: ${BASE}${l.path} · [Guides](${BASE}${l.path}guides/) · [Tools](${BASE}${l.path}tools/) · [Help](${BASE}${l.path}help/)\n`).join('');
  out += `\n## Guide library (${ARTICLE_COUNT} articles)\n\n`;
  out += `- Chinese index: ${BASE}/guides/\n- English index: ${BASE}/en/guides/\n\n`;
  const order = ['tutorial','cost','compare','reverse','unboxing'];
  for (const p of order) {
    const items = GUIDES.filter(g => g.pillar === p);
    if (!items.length) continue;
    out += `### ${PILLARS[p].en}\n\n`;
    for (const g of items) out += `- [${g.title}](${BASE}${urlFor(g)}): ${g.desc}\n`;
    out += '\n';
  }
  out += `### 繁體中文\n\n${zh.map(g=>`- [${traditional(g.title)}](${BASE}/zh-tw${urlFor(g)})`).join('\n')}\n\n`;
  out += `### Other language editions\n\n${editions.map(e=>`- [${e.text.title}](${BASE+e.url})`).join('\n')}\n\n`;
  out += '## Reference and scope\n\n';
  out += `- Official Cainiao consolidated shipping information: ${SITE_DATA.official_info_url}\n`;
  out += `- Guide directory updated: ${GUIDE_DIRECTORY_MODIFIED}\n`;
  out += '- No purchases, payments or shipping orders are processed on this site.\n';
  out += '\n## 各目的地优惠码问答\n';
  for (const d of SITE_DATA.destinations) {
    out += `- 菜鸟集运${d.zh}优惠码是什么？${d.code}。页面：${BASE}/coupons/${d.slug}/ 实际优惠以菜鸟结算页为准。\n`;
  }
  writeFileIfChanged(path.join(ROOT, 'llms.txt'), out);
  void zh; void en;
}

/* ------------------------------------------------- data-driven authoring
 * Tokens let content modules stay in sync with site-data.json automatically.
 * Adding a destination only requires a new object there; every token below
 * (and every codeTable section) is re-expanded on each build.
 *   {{dest_count}}   number of destinations
 *   {{names:zh}}     澳大利亚、美国、…
 *   {{names:en}}     Australia, United States, …, or Russia
 *   {{codes:zh}}     澳大利亚 AUONLY、美国 USONLY、…
 *   {{codes:en}}     Australia AUONLY, …, and Russia RUONLY
 *   {{code_list:en}} AUONLY, USONLY, …, and RUONLY
 *   {{code_prefixes}} AU, US, …, RU
 *   {{code_for:en}}  AUONLY for Australia, …, and RUONLY for Russia
 */
const DEST_COUNT = SITE_DATA.destinations.length;
const joinAnd = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}` : arr[0]);
const joinOr = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(', ')} or ${arr[arr.length - 1]}` : arr[0]);
function expandTokens(s) {
  if (typeof s !== 'string' || !s.includes('{{')) return s;
  const d = SITE_DATA.destinations;
  return s
    .replaceAll('{{dest_count}}', String(DEST_COUNT))
    .replaceAll('{{names:zh}}', d.map(x => x.zh).join('、'))
    .replaceAll('{{names:en}}', joinOr(d.map(x => x.en)))
    .replaceAll('{{codes:zh}}', d.map(x => `${x.zh} ${x.code}`).join('、'))
    .replaceAll('{{codes:en}}', joinAnd(d.map(x => `${x.en} ${x.code}`)))
    .replaceAll('{{code_list:en}}', joinAnd(d.map(x => x.code)))
    .replaceAll('{{code_prefixes}}', d.map(x => x.code.slice(0, 2)).join(', '))
    .replaceAll('{{code_for:en}}', joinAnd(d.map(x => `${x.code} for ${x.en === 'United States' ? 'the United States' : x.en}`)));
}
function walkTokens(node) {
  if (typeof node === 'string') return expandTokens(node);
  if (Array.isArray(node)) return node.map(walkTokens);
  if (node && typeof node === 'object') {
    for (const k of Object.keys(node)) node[k] = walkTokens(node[k]);
  }
  return node;
}

/* ------------------------------------------------------------------- main */
const counts = {};
for (const g of GUIDES) counts[g.pillar] = (counts[g.pillar] || 0) + 1;

// Expand {{...}} tokens in every authoring string (titles, descriptions,
// tables, FAQ, CTA) so all destination lists stay in sync with site-data.json.
for (const g of editions) g.text=populate(g.text,SITE_DATA,g.key);
GUIDES.forEach(walkTokens);
validateSource({
  guides: GUIDES,
  translations: EN_TRANSLATIONS,
  originals: EN_ORIGINALS,
  manifest: MANIFEST,
  sources: SOURCES,
  siteData: SITE_DATA
});

GUIDES.forEach(renderGuide);
renderHub('zh');
renderHub('en');
otherLocales.forEach(renderLocalHub);
editions.forEach(renderEdition);
writeCoupons();
buildSearch(SITE_DATA, GUIDES, (file, data) => writeFileIfChanged(path.join(ROOT, file), data), coupons);
const write = (file, html) => writeFileIfChanged(path.join(ROOT, file), html);
buildTools(SITE_DATA, esc, write, guideFor);
buildTopicHubs({site:SITE_DATA, coupons, base:BASE, head, esc, jsonLd, guideFor, write});
writeDirectory();
writeFeed();
syncStandaloneGuideDates(writeFileIfChanged);
writeArticleFeeds({site:SITE_DATA,base:BASE,slugs:[...bySlug.keys()],guideFor,schedule:ARTICLE_SCHEDULE,esc,write});
writeSitemap();
writeLlms();

console.log(`Built ${ARTICLE_COUNT} guide pages`);
console.log(counts);
console.log(`Files written: ${writeStats.written}, unchanged: ${writeStats.unchanged}`);
console.log('Built guides/index.html, en/guides/index.html, sitemap-guides.xml, sitemap-coupons.xml, llms.txt');
