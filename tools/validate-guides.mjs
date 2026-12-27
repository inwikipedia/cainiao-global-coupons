#!/usr/bin/env node
/** Source and rendered-output checks for the bilingual guide library. */
import { modifiedAt, checkDateInventory } from './page-dates.mjs';
import { validateVerification } from './code-verification.mjs';
import { articleKeywords, guideMarket, directoryGuide } from './article-semantics.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { editions } from '../content/editions.mjs';
import GUIDES, { ZH_GUIDES, EN_TRANSLATIONS, EN_ORIGINALS } from '../content/index.mjs';
import { couponPages } from '../content/coupons.mjs';
import { aboutPages } from '../content/about.mjs';
import { checkLocations, contentFile, sitemapFiles, standaloneGuidePaths, standaloneGuides, toolPaths, helpPaths, topicPaths } from './check-discovery.mjs';
import { SOURCES } from '../content/sources.mjs';
import { loadArticleSchedule, scheduledDate, standaloneModified, standalonePublished } from './article-schedule.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-data.json'), 'utf8'));
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/guide-manifest.json'), 'utf8'));
const BASE = SITE_DATA.site_url.replace(/\/$/, '');
const keyFor = (lang, slug) => `${lang}:${slug}`;
const urlFor = g => g.lang === 'en' ? `/en/guides/${g.slug}/` : `/guides/${g.slug}/`;
const fileFor = url => path.join(ROOT, contentFile(url));
const isPlainObject = value => value && typeof value === 'object' && !Array.isArray(value);
const normalized = value => String(value).toLowerCase().replace(/[’‘]/g, "'").replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
const BANNED_WORDING = /保证有效|百分百可用|(?:输入|粘贴)即可抵扣运费|自动计算运费折扣|参考码|參考碼|参考コード|รหัสอ้างอิง|Справочный код|Code de référence|\bKod rujukan|\breference[ -]codes?\b|the discount is calculated on the spot|guaranteed (?:discount|savings)|automatically applies the discount|\b(?:user-shared codes?)\b/i;
const ARTICLE_COUNT = GUIDES.length + ZH_GUIDES.length + editions.length;
const LOCALES = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/languages.json'), 'utf8'));
const ARTICLE_SCHEDULE = loadArticleSchedule();

const joinAnd = items => items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items[0];
const joinOr = items => items.length > 1 ? `${items.slice(0, -1).join(', ')} or ${items.at(-1)}` : items[0];

function expandDataTokens(value, siteData) {
  if (typeof value !== 'string' || !value.includes('{{')) return value;
  const destinations = siteData.destinations;
  return value
    .replaceAll('{{dest_count}}', String(destinations.length))
    .replaceAll('{{names:zh}}', destinations.map(d => d.zh).join('、'))
    .replaceAll('{{names:en}}', joinOr(destinations.map(d => d.en)))
    .replaceAll('{{codes:zh}}', destinations.map(d => `${d.zh} ${d.code}`).join('、'))
    .replaceAll('{{codes:en}}', joinAnd(destinations.map(d => `${d.en} ${d.code}`)))
    .replaceAll('{{code_list:en}}', joinAnd(destinations.map(d => d.code)))
    .replaceAll('{{code_prefixes}}', destinations.map(d => d.code.slice(0, 2)).join(', '))
    .replaceAll('{{code_for:en}}', joinAnd(destinations.map(d => `${d.code} for ${d.en === 'United States' ? 'the United States' : d.en}`)));
}

function walkDataTokens(node, siteData) {
  if (typeof node === 'string') return expandDataTokens(node, siteData);
  if (Array.isArray(node)) return node.map(item => walkDataTokens(item, siteData));
  if (isPlainObject(node)) {
    for (const key of Object.keys(node)) node[key] = walkDataTokens(node[key], siteData);
  }
  return node;
}

function stringsIn(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(stringsIn);
  if (isPlainObject(value)) return Object.values(value).flatMap(stringsIn);
  return [];
}

function visibleText(g) {
  return normalized(stringsIn({
    title: g.title,
    h1: g.h1,
    desc: g.desc,
    lead: g.lead,
    takeaways: g.takeaways,
    sections: g.sections,
    faq: g.faq
  }).join(' '));
}

function englishWordCount(g) {
  const text = stringsIn({
    lead: g.lead,
    takeaways: g.takeaways,
    sections: g.sections,
    faq: g.faq,
    howto: g.howto
  }).join(' ').replace(/\{\{guide:[a-z0-9-]+\}\}/g, ' ');
  return (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
}

function tableShape(section) {
  if (section.table) {
    return {
      columns: section.table.head?.length,
      rows: section.table.rows?.map(row => row.length)
    };
  }
  return null;
}

export function validateSource({ guides, translations, originals, manifest, sources, siteData }) {
  validateVerification(siteData);
  const errors = [];
  const fail = message => errors.push(message);
  const byKey = new Map();
  const bySlug = new Map();
  const englishKeywords = new Map();
  const destinationCodes = new Set(siteData.destinations.map(d => d.code));

  if (guides.length !== manifest.total) fail(`Expected ${manifest.total} guides, found ${guides.length}`);
  if (translations.length + originals.length !== manifest.translatedPairs) fail(`Expected ${manifest.translatedPairs} translations, found ${translations.length}`);
  if (originals.length !== manifest.englishOriginals) fail(`Expected ${manifest.englishOriginals} English originals, found ${originals.length}`);

  for (const g of guides) {
    const id = `${g.lang || '?'}:${g.slug || '?'}`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(g.slug || '')) fail(`Bad slug on ${id}`);
    if (!['zh', 'en'].includes(g.lang)) fail(`Bad language on ${id}`);
    if (byKey.has(keyFor(g.lang, g.slug))) fail(`Duplicate ${id}`);
    byKey.set(keyFor(g.lang, g.slug), g);
    if (!bySlug.has(g.slug)) bySlug.set(g.slug, {});
    if (bySlug.get(g.slug)[g.lang]) fail(`Duplicate language entry on ${id}`);
    bySlug.get(g.slug)[g.lang] = g;

    for (const field of ['title', 'h1', 'desc', 'lead', 'pillar']) {
      if (!g[field] || typeof g[field] !== 'string') fail(`Missing ${field} on ${id}`);
    }
    if (!g.sections?.length) fail(`No sections on ${id}`);
    if (!Array.isArray(g.faq) || g.faq.length < 3) fail(`Fewer than three FAQ entries on ${id}`);
    const desc = expandDataTokens(g.desc || '', siteData);
    const [minDesc, maxDesc] = g.lang === 'zh' ? [40, 100] : [80, 175];
    if (desc.length < minDesc || desc.length > maxDesc) fail(`Description length ${desc.length} on ${id}; expected ${minDesc}–${maxDesc}`);
    if (g.code && !destinationCodes.has(g.code)) fail(`Unknown destination code ${g.code} on ${id}`);

    if (!Array.isArray(g.related) || g.related.length !== 3) fail(`Expected exactly three related guides on ${id}`);
    if (new Set(g.related || []).size !== (g.related || []).length) fail(`Duplicate related guide on ${id}`);
    if ((g.related || []).includes(g.slug)) fail(`Self-related guide on ${id}`);

    const bodyTokens = stringsIn(g.sections || []).join(' ').match(/\{\{guide:([a-z0-9-]+)\}\}/g) || [];
    if (g.lang === 'en' && bodyTokens.length < 2) fail(`Fewer than two in-body guide links on ${id}`);
    if (g.lang === 'en') {
      if (!g.keyword || typeof g.keyword !== 'string') fail(`Missing primary keyword on ${id}`);
      if (!Array.isArray(g.keywords) || g.keywords.length < 2 || g.keywords.length > 4) fail(`Expected 2–4 supporting keywords on ${id}`);
      const keywordKey = normalized(g.keyword || '');
      if (englishKeywords.has(keywordKey)) fail(`Duplicate primary keyword "${g.keyword}" on ${id} and ${englishKeywords.get(keywordKey)}`);
      englishKeywords.set(keywordKey, id);
      const text = visibleText(g);
      for (const keyword of [g.keyword, ...(g.keywords || [])]) {
        if (keyword && !text.includes(normalized(keyword))) fail(`Keyword is not visible in article copy on ${id}: ${keyword}`);
      }
      const words = englishWordCount(g);
      if (words < 500) fail(`Only ${words} English words on ${id}; expected at least 500`);
    }

    for (const sourceId of g.sources || []) {
      if (!sources[sourceId]) fail(`Unknown source ${sourceId} on ${id}`);
    }
    const banned = BANNED_WORDING;
    for (const text of stringsIn(g)) {
      if (banned.test(text)) fail(`Banned wording on ${id}: ${text.match(banned)[0]}`);
    }
    const unknownTokens = stringsIn(g).flatMap(text => [...text.matchAll(/\{\{(?!guide:)([^{}]+)\}\}/g)].map(match => match[1]));
    if (unknownTokens.length) fail(`Unexpanded tokens on ${id}: ${unknownTokens.join(', ')}`);
  }

  for (const [language, expected] of Object.entries(manifest.languages)) {
    const actual = guides.filter(g => g.lang === language).length;
    if (actual !== expected) fail(`Expected ${expected} ${language} guides, found ${actual}`);
  }
  for (const language of ['zh', 'en']) {
    for (const [pillar, expected] of Object.entries(manifest.pillars[language])) {
      const actual = guides.filter(g => g.lang === language && g.pillar === pillar).length;
      if (actual !== expected) fail(`Expected ${expected} ${language}/${pillar} guides, found ${actual}`);
    }
  }

  for (const zh of guides.filter(g => g.lang === 'zh')) {
    const en = byKey.get(keyFor('en', zh.slug));
    if (!en) {
      fail(`Missing English translation for zh:${zh.slug}`);
      continue;
    }
    for (const field of ['pillar', 'code']) {
      if ((zh[field] || '') !== (en[field] || '')) fail(`Mismatched ${field} on translation pair ${zh.slug}`);
    }
    for (const field of ['sections', 'takeaways', 'faq']) {
      if ((zh[field] || []).length !== (en[field] || []).length) fail(`Mismatched ${field} count on ${zh.slug}`);
    }
    if (Boolean(zh.howto) !== Boolean(en.howto)) fail(`Mismatched HowTo on ${zh.slug}`);
    if (zh.howto && zh.howto.steps?.length !== en.howto?.steps?.length) fail(`Mismatched HowTo steps on ${zh.slug}`);
    zh.sections.forEach((section, index) => {
      const a = JSON.stringify(tableShape(section));
      const b = JSON.stringify(tableShape(en.sections[index] || {}));
      if (a !== b) fail(`Mismatched table shape on ${zh.slug}, section ${index + 1}`);
      for (const field of ['p', 'ol', 'ul']) {
        if ((section[field] || []).length !== (en.sections[index]?.[field] || []).length) fail(`Mismatched ${field} count on ${zh.slug}, section ${index + 1}`);
      }
      if (Boolean(section.note) !== Boolean(en.sections[index]?.note)) fail(`Mismatched note on ${zh.slug}, section ${index + 1}`);
      if (Boolean(section.codeTable) !== Boolean(en.sections[index]?.codeTable)) fail(`Mismatched code table on ${zh.slug}, section ${index + 1}`);
    });
  }

  for (const original of originals) {
    if (!bySlug.get(original.slug)?.zh) fail(`English original lacks Chinese translation: ${original.slug}`);
  }

  const urls = new Set();
  for (const g of guides) {
    const url = urlFor(g);
    if (urls.has(url)) fail(`Duplicate URL ${url}`);
    urls.add(url);
    for (const slug of g.related || []) {
      if (!byKey.has(keyFor(g.lang, slug))) fail(`Unknown ${g.lang} related target ${slug} on ${g.lang}:${g.slug}`);
    }
    for (const match of stringsIn(g.sections || []).join(' ').matchAll(/\{\{guide:([a-z0-9-]+)\}\}/g)) {
      if (match[1] === g.slug) fail(`Self-referencing body link on ${g.lang}:${g.slug}`);
      if (!byKey.has(keyFor(g.lang, match[1]))) fail(`Unknown ${g.lang} body target ${match[1]} on ${g.lang}:${g.slug}`);
    }
  }

  for (const [id, source] of Object.entries(sources)) {
    if (!source.url?.startsWith('https://')) fail(`Source ${id} is not HTTPS`);
    if (!source.publisher || !source.title?.zh || !source.title?.en || !source.checked) fail(`Incomplete source metadata on ${id}`);
  }

  if (errors.length) {
    const remainder = errors.length > 80 ? `\n…and ${errors.length - 80} more` : '';
    throw new Error(`Source validation failed with ${errors.length} error(s):\n- ${errors.slice(0, 80).join('\n- ')}${remainder}`);
  }
  return { guides: guides.length, translatedPairs: translations.length + originals.length, englishOriginals: originals.length };
}

function read(url) {
  return fs.readFileSync(fileFor(url), 'utf8');
}

function decodeHtml(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function alternatesIn(html) {
  return [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/?>/g)].map(match => ({ hreflang: match[1], href: decodeHtml(match[2]) }));
}

function expectAlternates(html, expected, id, errors) {
  compareAlternates(alternatesIn(html), expected, id, errors);
}

function compareAlternates(actual, expected, id, errors) {
  const normalize = list => list.map(item => `${item.hreflang}=${item.href}`).sort();
  if (JSON.stringify(normalize(actual)) !== JSON.stringify(normalize(expected))) {
    errors.push(`Alternate mismatch on ${id}: ${JSON.stringify(actual)}`);
  }
}

function jsonLdIn(html, id, errors) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
    try {
      return [JSON.parse(match[1])];
    } catch (error) {
      errors.push(`Invalid JSON-LD on ${id}: ${error.message}`);
      return [];
    }
  });
}

function graphObjects(document) {
  return document?.['@graph'] || [document];
}

function expectArticleDates(html, url, date, article, errors, modified=date) {
  if (article?.datePublished !== date || article?.dateModified !== modified) {
    errors.push(`Wrong Article publication dates on ${url}; expected ${date}`);
  }
  for (const property of ['article:published_time', 'article:modified_time']) {
    if (!html.includes(`<meta property="${property}" content="${property==='article:modified_time'?modified:date}">`)) {
      errors.push(`Wrong ${property} on ${url}; expected ${date}`);
    }
  }
  const visible = html.match(/<div class="guide-meta"[^>]*>([\s\S]*?)<\/div>/)?.[1] ||
    html.match(/更新日期[：:]\s*\d{4}-\d{2}-\d{2}/)?.[0];
  if (!visible?.includes(modified)) errors.push(`Wrong visible publication date on ${url}; expected ${date}`);
}

function guideAlternates(g, bySlug) {
  const pair = bySlug.get(g.slug);

  if (!pair?.zh || !pair?.en) return [];
  const available = new Set(['zh','en','zh-tw',...editions.filter(e=>e.slug===g.slug).map(e=>e.key)]);
  return [...LOCALES.filter(l=>available.has(l.key)).map(l=>({hreflang:l.hreflang,href:BASE+l.path+'guides/'+g.slug+'/'})),{hreflang:'x-default',href:BASE+urlFor(pair.en)}];
}

function validateLinks(pages, errors) {
  const known = new Map(pages.map(page => [page.url, page.html]));
  for (const page of pages) {
    for (const match of page.html.matchAll(/<a\b[^>]*\bhref=(["'])(.*?)\1/g)) {
      const href = decodeHtml(match[2]);
      let target;
      try {
        target = new URL(href, 'https://local.invalid' + page.url);
      } catch {
        errors.push(`Invalid link ${href} on ${page.url}`);
        continue;
      }
      if (target.origin !== 'https://local.invalid') continue;
      if (['/coupon-directory.json','/coupons.xml'].includes(target.pathname) || LOCALES.some(l=>target.pathname===l.path+'feed.xml') || /^\/assets\/coupon-images\/[a-z0-9-]+\.webp$/.test(target.pathname)) {
        if (!fs.existsSync(path.join(ROOT,target.pathname))) errors.push(`Missing linked asset ${href} on ${page.url}`);
        continue;
      }
      if (!target.pathname.endsWith('/') && !standaloneGuidePaths.includes(target.pathname)) {
        errors.push(`Non-directory internal link ${href} on ${page.url}`);
        continue;
      }
      const targetHtml = known.get(target.pathname);
      if (!targetHtml) {
        errors.push(`Missing internal target ${target.pathname} from ${page.url}`);
        continue;
      }
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1));
        const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (!new RegExp(`\\bid="${escaped}"`).test(targetHtml)) errors.push(`Missing fragment #${id} on ${target.pathname} from ${page.url}`);
      }
    }
  }
}

function topicAlternates(section) {
  return [...LOCALES.map(l => ({ hreflang: l.hreflang, href: BASE + l.path + section })),
    { hreflang: 'x-default', href: BASE + '/en/' + section }];
}

function validateLanguageTabs(pages, bySlug, errors) {
  const guideByUrl = new Map(GUIDES.map(g => [urlFor(g), g]));
  const hubs = new Map(LOCALES.map(l=>[l.path+'guides/',l.key]));
  for (const page of pages) {
    if (page.html.includes('id="lang-switch"')) errors.push(`Legacy language dropdown remains on ${page.url}`);
    const navigation = page.html.match(/<nav class="language-tabs"[^>]*>([\s\S]*?)<\/nav>/);
    if (!navigation) {
      errors.push(`Missing language navigation on ${page.url}`);
      continue;
    }
    const tabs = [...navigation[1].matchAll(/<a class="language-tab" href="([^"]+)" hreflang="([^"]+)" lang="([^"]+)"([^>]*)>([^<]+)<\/a>/g)];
    if (tabs.length !== LOCALES.length) errors.push(`Expected ${LOCALES.length} language tabs on ${page.url}, found ${tabs.length}`);

    const guide = guideByUrl.get(page.url);
    const homeLocale = LOCALES.find(locale => locale.path === page.url);
    const currentKey = guide?.lang || hubs.get(page.url) || homeLocale?.key || page.topicLocale?.key;
    const section = homeLocale ? '' : page.topicSection ?? 'guides/';
    const expectedTargets = new Map(LOCALES.map(locale => [locale.key, locale.path + section]));
    if (guide) {
      for (const e of editions) if (e.slug===guide.slug) expectedTargets.set(e.key,e.url);
      expectedTargets.set(guide.lang, page.url);
      expectedTargets.set('zh-tw',`/zh-tw/guides/${guide.slug}/`);
      const otherKey = guide.lang === 'en' ? 'zh' : 'en';
      const other = bySlug.get(guide.slug)?.[otherKey];
      expectedTargets.set(otherKey, other ? urlFor(other) : otherKey === 'en' ? '/en/guides/' : '/guides/');

    }

    tabs.forEach((tab, index) => {
      const locale = LOCALES[index];
      if (!locale) return;
      const [, href, hreflang, lang, attributes, label] = tab;
      if (hreflang !== locale.hreflang || lang !== locale.hreflang || decodeHtml(label) !== locale.label) {
        errors.push(`Wrong ${locale.key} language tab metadata on ${page.url}`);
      }
      const target = new URL(decodeHtml(href), BASE + page.url).href;
      if (target !== BASE + expectedTargets.get(locale.key)) errors.push(`Wrong ${locale.key} language tab target on ${page.url}: ${target}`);
      const isCurrent = attributes.includes('aria-current="page"');
      if (isCurrent !== (locale.key === currentKey)) errors.push(`Wrong current language state for ${locale.key} on ${page.url}`);
    });
  }
}

export function validateRendered() {
  const errors = [];
  const bySlug = new Map();
  for (const g of GUIDES) {
    if (!bySlug.has(g.slug)) bySlug.set(g.slug, {});
    bySlug.get(g.slug)[g.lang] = g;
  }

  const pages = [];
  const standalone = standaloneGuides();
  const expectedUrls = new Set(GUIDES.map(g => BASE + urlFor(g)));
  for (const g of GUIDES) {
    const url = urlFor(g);
    const id = `${g.lang}:${g.slug}`;
    if (!fs.existsSync(fileFor(url))) {
      errors.push(`Missing rendered page ${url}`);
      continue;
    }
    const html = read(url);
    pages.push({ url, html });
    const canonical = BASE + url;
    if (!html.includes(`<html lang="${g.lang === 'en' ? 'en' : 'zh-CN'}">`)) errors.push(`Wrong html lang on ${id}`);
    if (!html.includes(`<link rel="canonical" href="${canonical}">`)) errors.push(`Wrong canonical on ${id}`);
    if (!html.includes(`<meta property="og:url" content="${canonical}">`)) errors.push(`Wrong OG URL on ${id}`);
    if ((html.match(/<h1[ >]/g) || []).length !== 1) errors.push(`Expected one H1 on ${id}`);
    if (/<meta\s+name="keywords"/i.test(html)) errors.push(`Unexpected meta keywords on ${id}`);
    if (/\{\{[^{}]+\}\}/.test(html)) errors.push(`Template token remains on ${id}`);
    expectAlternates(html, guideAlternates(g, bySlug), id, errors);
    const pair = bySlug.get(g.slug);
    const other = g.lang === 'en' ? pair?.zh : pair?.en;
    const switchLink = html.match(/<a class="translation-link" href="([^"]+)" hreflang="([^"]+)"/);
    if (other) {
      const switchUrl = switchLink ? new URL(decodeHtml(switchLink[1]), 'https://local.invalid' + url).pathname : '';
      if (switchUrl !== urlFor(other)) errors.push(`Missing or wrong direct translation link on ${id}`);
    } else if (switchLink) {
      errors.push(`Unexpected translation link on English original ${id}`);
    }
    for (const sourceId of g.sources || []) {
      const sourceUrl = SOURCES[sourceId].url.replace(/&/g, '&amp;');
      if (!html.includes(`href="${sourceUrl}"`)) errors.push(`Missing visible source ${sourceId} on ${id}`);
    }
    const market=guideMarket(g,SITE_DATA.destinations);
    const expectedCodes=g.slug===directoryGuide ? SITE_DATA.destinations.map(d=>d.code) : market ? [market.code] : [];
    const codes=[...html.matchAll(/data-copy="([^"]+)"/g)].map(m=>m[1]);
    if (codes.join()!==expectedCodes.join()) errors.push(`Wrong contextual promo codes on ${id}: ${codes}`);

    const article = jsonLdIn(html, id, errors).flatMap(graphObjects).find(item => item?.['@type'] === 'Article');
    if (!article) {
      errors.push(`Missing Article JSON-LD on ${id}`);
    } else {
      if (article['@id'] !== `${canonical}#article` || article.url !== canonical) errors.push(`Wrong Article identity on ${id}`);
      if (article.inLanguage !== (g.lang === 'en' ? 'en' : 'zh-CN')) errors.push(`Wrong Article language on ${id}`);
      const expectedKeywords = articleKeywords(g,market);
      if (JSON.stringify(article.keywords || []) !== JSON.stringify(expectedKeywords)) errors.push(`Wrong Article keywords on ${id}`);
      if (JSON.stringify(article.citation || []) !== JSON.stringify((g.sources || []).map(source => SOURCES[source].url))) errors.push(`Wrong Article citations on ${id}`);
      const relation = (g.lang === 'en') !== EN_ORIGINALS.some(o=>o.slug===g.slug) ? article.translationOf : article.workTranslation;
      if (other && relation?.['@id'] !== `${BASE + urlFor(other)}#article`) errors.push(`Wrong translation relation on ${id}`);
      if (!other && (article.translationOf || article.workTranslation)) errors.push(`Unexpected translation relation on ${id}`);
    }
    expectArticleDates(html, url, scheduledDate(url, ARTICLE_SCHEDULE), article, errors, modifiedAt(url,scheduledDate(url,ARTICLE_SCHEDULE)));
    const faq = jsonLdIn(html, id, errors).flatMap(graphObjects).find(item => item?.['@type'] === 'FAQPage');
    if (faq?.mainEntity?.length !== g.faq.length) errors.push(`FAQ schema mismatch on ${id}`);
  }

  const hubAlternate = [...LOCALES.map(l=>({hreflang:l.hreflang,href:BASE+l.path+'guides/'})),
    {hreflang:'x-default',href:BASE+'/en/guides/'}];
  for (const {key:language,path:prefix,hreflang} of LOCALES) {
    const url=prefix+'guides/';
    const expectedCount = MANIFEST.languages[language];
    const html = read(url);
    pages.push({ url, html });
    if (!html.includes(`<html lang="${hreflang}"`)) errors.push(`Wrong html lang on ${url}`);
    if (!html.includes(`<link rel="canonical" href="${BASE + url}">`)) errors.push(`Wrong canonical on ${url}`);
    if (!html.includes(`<meta property="og:url" content="${BASE + url}">`)) errors.push(`Wrong OG URL on ${url}`);
    expectAlternates(html, hubAlternate, url, errors);
    if (expectedCount && !html.includes(`<strong>${expectedCount}</strong>`)) errors.push(`Wrong guide count on ${url}`);
    for (const g of GUIDES.filter(item => item.lang === language)) {
      if (!html.includes(BASE + urlFor(g)) && !jsonLdIn(html, url, errors).some(document => JSON.stringify(document).includes(BASE + urlFor(g)))) errors.push(`Hub ItemList missing ${urlFor(g)}`);
    }
  }

  const homePages = LOCALES.map(locale => locale.path);
  for (const url of homePages) {
    const html = read(url);
    pages.push({ url, html });
    if (!html.includes(`<strong>${ARTICLE_COUNT}</strong>`)) errors.push(`Home guide count is not ${MANIFEST.total} on ${url}`);
    if (!html.includes(`<strong>${MANIFEST.translatedPairs}</strong>`)) errors.push(`Incorrect guide pairs on ${url}`);
    for (const destination of SITE_DATA.destinations) {
      if (!html.includes(`data-copy="${destination.code}"`)) errors.push(`Home code missing ${destination.code} on ${url}`);
    }
  }

  for (const root of ['guides', 'en/guides']) {
    const directory = path.join(ROOT, root);
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isDirectory() || !fs.existsSync(path.join(directory, entry.name, 'index.html'))) continue;
      const url = `/${root}/${entry.name}/`;
      if (!expectedUrls.has(BASE + url)) errors.push(`Stale or unexpected guide directory ${url}`);
    }
  }

  const coupons = couponPages(SITE_DATA);
  const about = aboutPages(SITE_DATA);
  const topics = topicPaths.map(url => {
    const section = url.split('/').at(-2) + '/';
    const locale = LOCALES.find(l => l.path + section === url);
    return { url, section, locale, alternates: topicAlternates(section) };
  });
  const sitemapUrls = [];
  for (const file of ['sitemap.xml', ...sitemapFiles]) {
    const xml = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decodeHtml(match[1]));
    if (new Set(locations).size !== locations.length) errors.push(`Duplicate sitemap URL in ${file}`);
    if (['sitemap.xml', 'sitemap-guides.xml', 'sitemap-tools.xml', 'sitemap-help.xml', 'sitemap-topics.xml'].includes(file)) checkLocations(file, locations, BASE, errors);
    if (file === 'sitemap.xml') continue;
    sitemapUrls.push(...locations);
    if (file === 'sitemap-topics.xml') {
      const expected = new Map(topics.map(t => [BASE + t.url, t.alternates]));
      for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
        const loc = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
        if (!expected.has(loc)) {
          errors.push(`Unexpected topic sitemap entry: ${loc}`);
          continue;
        }
        const actual = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/>/g)]
          .map(([, hreflang, href]) => ({ hreflang, href: decodeHtml(href) }));
        compareAlternates(actual, expected.get(loc), file + ': ' + loc, errors);
        expected.delete(loc);
      }
      for (const loc of expected.keys()) errors.push(`Missing topic sitemap entry: ${loc}`);
    }
    if (file === 'sitemap-guides.xml') {
      const expectedGuideUrls = ARTICLE_COUNT + LOCALES.length + standalone.length;
      if (locations.length !== expectedGuideUrls) errors.push(`Expected ${expectedGuideUrls} guide sitemap URLs, found ${locations.length}`);
      const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1]);
      const withAlternates = entries.filter(entry => entry.includes('<xhtml:link'));
      const expectedAlternates = MANIFEST.translatedPairs * 3 + LOCALES.length + editions.length + standalone.length;
      if (withAlternates.length !== expectedAlternates) errors.push(`Expected ${expectedAlternates} sitemap entries with alternates, found ${withAlternates.length}`);
      const expectedByUrl = new Map([
        ...LOCALES.map(l=>[BASE+l.path+'guides/',hubAlternate]),
        ...editions.map(g=>[BASE+g.url,guideAlternates(g,bySlug)]),
        ...ZH_GUIDES.map(g=>[BASE+'/zh-tw'+urlFor(g),guideAlternates(g,bySlug)]),
        ...GUIDES.map(g => [BASE + urlFor(g), guideAlternates(g, bySlug)]),
        ...standalone.map(g => [g.loc, g.alternates])
      ]);
      for (const entry of entries) {
        const loc = decodeHtml(entry.match(/<loc>(.*?)<\/loc>/)?.[1] || '');
        const actual = [...entry.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)]
          .map(match => `${match[1]}=${decodeHtml(match[2])}`).sort();
        const expected = (expectedByUrl.get(loc) || []).map(item => `${item.hreflang}=${item.href}`).sort();
        if (JSON.stringify(actual) !== JSON.stringify(expected)) errors.push(`Sitemap alternate mismatch on ${loc || 'entry without loc'}`);
        const pathname = loc.startsWith(BASE) ? loc.slice(BASE.length) : null;
        let date = pathname ? ARTICLE_SCHEDULE[contentFile(pathname)] : null;
        if (date) date=modifiedAt(pathname,date);
        if (!date && standalone.some(item => item.loc === loc)) date = standaloneModified(pathname);
        const lastmod = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
        if (date && lastmod !== date) errors.push(`Sitemap date mismatch on ${loc}; expected ${date}`);
      }
    }
  }
  checkDateInventory(new Set(sitemapUrls.map(loc=>new URL(loc).pathname)));
  const expectedContentUrls = ARTICLE_COUNT + LOCALES.length + standalone.length + homePages.length + coupons.length + about.length + toolPaths.length + helpPaths.length + topicPaths.length;
  if (new Set(sitemapUrls).size !== expectedContentUrls || sitemapUrls.length !== expectedContentUrls) errors.push(`Expected ${expectedContentUrls} unique sitewide URLs, found ${new Set(sitemapUrls).size}`);
  for (const expected of [...expectedUrls, BASE + '/guides/', BASE + '/en/guides/', ...homePages.map(url => BASE + url), ...standalone.map(g => g.loc)]) {
    if (!sitemapUrls.includes(expected)) errors.push(`Sitemap missing ${expected}`);
  }

  const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
  const llmsUrls = new Set([...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(match => match[1]));
  for (const url of sitemapUrls) {
    if (!llmsUrls.has(url)) errors.push(`llms.txt missing sitemap URL ${url}`);
  }
  if (!llms.includes(`${ARTICLE_COUNT} guide pages (${MANIFEST.languages.zh} Simplified Chinese, ${MANIFEST.languages.en} English, ${MANIFEST.languages.zh} Traditional Chinese and ${editions.length} other localized articles)`)) errors.push('llms.txt guide statistics are stale');
  if (!llms.includes(`${MANIFEST.translatedPairs} Chinese–English pairs, including ${MANIFEST.englishOriginals} originally written in English`)) errors.push('llms.txt translation statistics are stale');
  for (const g of GUIDES) {
    if (!llms.includes(`](${BASE + urlFor(g)})`)) errors.push(`llms.txt missing ${urlFor(g)}`);
  }

  for (const { url, locale: topicLocale, section: topicSection, alternates } of topics) {
    if (!fs.existsSync(fileFor(url))) {
      errors.push(`Missing rendered topic page ${url}`);
      continue;
    }
    const html = read(url);
    pages.push({ url, html, topicLocale, topicSection });
    if (!html.includes(`<html lang="${topicLocale.hreflang}"`)) errors.push(`Wrong html lang on ${url}`);
    if (!html.includes(`<link rel="canonical" href="${BASE + url}"`)) errors.push(`Wrong canonical on ${url}`);
    expectAlternates(html, alternates, url, errors);
    if (!html.includes('class="locale-menu"') || !html.includes('class="locale-shortcuts"')) errors.push(`Missing locale menu on ${url}`);
    if ((html.match(/<a class="app-download" /g) || []).length !== 1) errors.push(`Expected one app download on ${url}`);
  }
  validateLanguageTabs(pages, bySlug, errors);
  for (const {url, loc, mod, alternates} of standalone) {
    const html = read(url);
    pages.push({url, html});
    if (!html.includes('<html lang="zh-CN">')) errors.push(`Wrong standalone language on ${url}`);
    if (!html.includes(`<meta property="og:url" content="${loc}">`)) errors.push(`Wrong standalone OG URL on ${url}`);
    expectAlternates(html, alternates, url, errors);
    const data = jsonLdIn(html, url, errors).flatMap(graphObjects);
    const isArticle = url.endsWith('.html');
    const entity = data.find(item => item?.['@type'] === (isArticle ? 'Article' : 'CollectionPage'));
    if (!entity || entity.inLanguage !== 'zh-CN' || entity.datePublished !== standalonePublished(url) || entity.dateModified !== mod) {
      errors.push(`Wrong standalone schema language or dates on ${url}`);
    }
    if (entity && (isArticle ? entity.mainEntityOfPage : entity.url) !== loc) errors.push(`Wrong standalone schema identity on ${url}`);
    if (isArticle) {
      expectArticleDates(html, url, standalonePublished(url), entity, errors, standaloneModified(url));
    } else {
      if (entity.datePublished !== standalonePublished(url) || entity.dateModified !== standaloneModified(url)) {
        errors.push(`Wrong standalone index publication dates on ${url}; expected ${standalonePublished(url)}`);
      }
      const list = data.find(item => item?.['@type'] === 'ItemList');
      const actual = list?.itemListElement?.map(item => item.url) || [];
      const expected = standalone.filter(item => item.url.endsWith('.html')).map(item => item.loc);
      if (JSON.stringify(actual) !== JSON.stringify(expected)) errors.push('Standalone guide index ItemList mismatch');
    }
  }
  for (const g of ZH_GUIDES) {
    const url='/zh-tw'+urlFor(g);
    const html=read(url);
    pages.push({url,html});
    expectAlternates(html,guideAlternates(g,bySlug),url,errors);
    const data=jsonLdIn(html,url,errors).flatMap(graphObjects);
    const article=data.find(x=>x['@type']==='Article');
    if (article?.url!==BASE+url || article.inLanguage!=='zh-TW' || !html.includes('<html lang="zh-TW">')) errors.push(`Invalid Traditional Chinese article ${url}`);
    expectArticleDates(html, url, scheduledDate(url, ARTICLE_SCHEDULE), article, errors, modifiedAt(url,scheduledDate(url,ARTICLE_SCHEDULE)));
    if (!llms.includes(`](${BASE+url})`)) errors.push(`Missing Traditional Chinese reference ${url}`);
  }
  for(const g of editions) {
    const {url,hreflang}=g;
    const html=read(url);
    pages.push({url,html});
    expectAlternates(html,guideAlternates(g,bySlug),url,errors);
    const article=jsonLdIn(html,url,errors).flatMap(graphObjects).find(item=>item['@type']==='Article');
    if(article?.url!==BASE+url || article.inLanguage!==hreflang || !llms.includes(BASE+url)) errors.push(`Wrong localized guide ${url}`);
    expectArticleDates(html, url, scheduledDate(url, ARTICLE_SCHEDULE), article, errors, modifiedAt(url,scheduledDate(url,ARTICLE_SCHEDULE)));
  }
  for (const url of [...toolPaths, ...helpPaths]) {
    if (!fs.existsSync(fileFor(url))) {
      errors.push(`Missing rendered page ${url}`);
      continue;
    }
    const html = read(url);
    pages.push({url, html});
    if (!html.includes(`rel="canonical" href="${BASE+url}"`)) errors.push(`Missing tool canonical on ${url}`);
  }
  for (const {url} of about) {
    pages.push({url, html:read(url)});
    if (!sitemapUrls.includes(BASE + url) || !llms.includes(`](${BASE+url})`)) errors.push(`Missing about page ${url}`);
  }
  for (const {url, lang, d, landing} of coupons) {
    const html = read(url);
    pages.push({url, html});
    if (!sitemapUrls.includes(BASE + url) || !llms.includes(`](${BASE+url})`)) errors.push(`Missing coupon index entry ${url}`);
    for (const tag of [`<html lang="${lang}"`, `rel="canonical" href="${BASE+url}"`, `data-copy="${d.code}"`]) {
      if (!html.includes(tag)) errors.push(`Missing ${tag} on ${url}`);
    }
    if (!jsonLdIn(html, url, errors).some(item=>item.url === BASE+url)) errors.push(`Missing WebPage URL on ${url}`);
    if (landing) for (const peer of coupons.filter(p=>p.landing && p.d===d && p.url!==url)) {
      if (!html.includes(`rel="alternate" hreflang="${peer.lang}" href="${BASE+peer.url}"`)) errors.push(`Missing alternate ${peer.url} on ${url}`);
    }
  }
  validateLinks(pages, errors);
  const banned = BANNED_WORDING;
  for (const page of pages) {
    if (banned.test(page.html)) errors.push(`Banned rendered wording on ${page.url}`);
  }

  if (errors.length) {
    const remainder = errors.length > 100 ? `\n…and ${errors.length - 100} more` : '';
    throw new Error(`Rendered validation failed with ${errors.length} error(s):\n- ${errors.slice(0, 100).join('\n- ')}${remainder}`);
  }
  return { articles: ARTICLE_COUNT, guideUrls: ARTICLE_COUNT + LOCALES.length + standalone.length, contentUrls: expectedContentUrls, pagesChecked: pages.length };
}

const invokedDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  try {
    GUIDES.forEach(g => walkDataTokens(g, SITE_DATA));
    const source = validateSource({
      guides: GUIDES,
      translations: EN_TRANSLATIONS,
      originals: EN_ORIGINALS,
      manifest: MANIFEST,
      sources: SOURCES,
      siteData: SITE_DATA
    });
    console.log(`Source OK: ${source.guides} guides, ${source.translatedPairs} translated pairs, ${source.englishOriginals} English originals`);
    if (!process.argv.includes('--source-only')) {
      const rendered = validateRendered();
      console.log(`Rendered OK: ${rendered.articles} articles, ${rendered.guideUrls} guide sitemap URLs, ${rendered.contentUrls} content URLs, ${rendered.pagesChecked} HTML pages checked`);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

void ZH_GUIDES;
