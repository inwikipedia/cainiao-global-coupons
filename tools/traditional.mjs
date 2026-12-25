import { posix as path } from 'node:path';
import { Converter } from 'opencc-js/cn2t';
import { siteNavigation, siteNavigationBlock } from './site-navigation.mjs';

const convert = Converter({ from: 'cn', to: 'twp' });
const brand = 'cainiao集运';
const han = /\p{Script=Han}/u;

export function traditional(text) {
  if (!han.test(text)) return text;
  return text.split(brand).map(part => han.test(part) ? convert(part) : part).join(brand);
}

// The diagrams in guide-diagram.mjs contain labels. Never pass the encoded
// payload, drawing commands, or other image formats through the converter.
const svgPrefix = 'data:image/svg+xml;base64,';
function diagram(src) {
  const svg = Buffer.from(src.slice(svgPrefix.length), 'base64').toString('utf8');
  if (!han.test(svg)) return src;
  const tw = svg.replace(/(<(?:text|tspan|title|desc)\b[^>]*>)([^<]+)/g,
    (_, tag, label) => tag + traditional(label));
  return tw === svg ? src : svgPrefix + Buffer.from(tw).toString('base64');
}

// Resolve against the original directory first. Relative references to assets
// and other languages move one level up; sibling guides remain siblings.
function rebase(value, from, to, localize) {
  if (!value || /^(?:[?#]|\/\/|[a-z][\w+.-]*:)/i.test(value)) return value;
  const [pathname] = value.split(/[?#]/, 1);
  let suffix = value.slice(pathname.length);
  const directory = pathname.endsWith('/');
  let target = path.resolve(from, pathname);
  if (localize && /^\/(?:$|(?:guides|coupons|tools|help|about|destinations|customs|promotions)(?:\/|$))/.test(target)) {
    // The localized landing page has no pillar IDs from the CN directory.
    if (target === '/guides' && /^#(?:tutorial|cost|compare|warehouse|customs|delivery|reverse|events|unboxing)$/.test(suffix)) suffix = '';
    target = '/zh-tw' + target;
  }
  if (!pathname.startsWith('/')) target = path.relative(to, target) || '.';
  if (directory && !target.endsWith('/')) target += '/';
  return target + suffix;
}

const proseKeys = new Set(['name', 'headline', 'description', 'articleSection', 'articleBody', 'keywords', 'text', 'caption']);
function schema(json, base, original, canonical) {
  // Rewrite page identities only, not publisher, author, citation or image URLs.
  const graph = JSON.parse(json, function (key, value) {
    if (key === 'inLanguage' && value === 'zh-CN') return 'zh-TW';
    if (proseKeys.has(key)) {
      if (typeof value === 'string') return traditional(value);
      if (Array.isArray(value)) return value.map(item => typeof item === 'string' ? traditional(item) : item);
    }
    if (key === 'item' && this['@type'] === 'ListItem') {
      if (value === base + '/' || value === base + '/guides/' || value === original) {
        return base + '/zh-tw' + value.slice(base.length);
      }
    }
    if (value?.['@type'] === 'Article') {
      value.url = canonical;
      value['@id'] = canonical + '#article';
      value.inLanguage = 'zh-TW';
      if (value.mainEntityOfPage === original) value.mainEntityOfPage = canonical;
      else if (value.mainEntityOfPage?.['@id'] === original) value.mainEntityOfPage['@id'] = canonical;
      value.translationOf = { '@id': original + '#article' };
    }
    return value;
  });
  return JSON.stringify(graph).replaceAll('<', '\\u003c');
}

const labels = new Set(['alt', 'title', 'placeholder', 'aria-label', 'aria-description', 'aria-valuetext', 'data-copied', 'data-copy-failed']);
const metaText = /^(?:description|keywords|(?:og|twitter):(?:title|description|image:alt|site_name)|article:(?:section|tag))$/;
// The generated menu contains nested divs and ends with its own deferred script.
const menuBlock = /<div class="locale-menu">[\s\S]*?<\/div>\s*<script\b[^>]*\bsrc="[^"]*\/locale-menu\.js[^"]*"[^>]*><\/script>/;
// Tokenize the generated guide format, keeping raw script/style bodies opaque.
const tokens = /<!--[\s\S]*?-->|<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>|<[^>]+>|[^<]+/g;

export function traditionalArticle(html, slug, base, menu, dates) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid guide slug: ${slug}`);
  base = base.replace(/\/+$/, '');
  const from = `/guides/${slug}/`;
  const to = `/zh-tw${from}`;
  const original = base + from;
  const canonical = base + to;
  const oldMenu = menuBlock.exec(html);
  if (!oldMenu || !menu) throw new Error(`Missing guide language menu: ${slug}`);
  const before = html.slice(0, oldMenu.index);
  const after = html.slice(oldMenu.index + oldMenu[0].length);
  const hasChineseLink = /<a\b[^>]*hreflang="zh-CN"/.test(after);
  const hasChineseLocale = /<meta property="og:locale:alternate" content="zh_(?:CN|TW)">/.test(before);

  function tagForTW(tag) {
    const name = /^<([\w-]+)/.exec(tag)?.[1];
    if (!name) return tag;
    const meta = name === 'meta' && tag.match(/\s(?:property|name)="([^"]+)"/)?.[1];
    const peer = name === 'a' && tag.includes('hreflang=');
    const updated = tag.replace(/(\s[\w:-]+)="([^"]*)"/g, (attr, key, value) => {
      const field = key.trim();
      if (name === 'html' && field === 'lang') return ' lang="zh-TW"';
      if (field === 'content' && meta) {
        if (meta === 'og:url') return ` content="${canonical}"`;
        if (meta === 'og:locale') return ' content="zh_TW"';
        if (meta === 'og:locale:alternate' && value === 'zh_TW') return ' content="zh_CN"';
        if (metaText.test(meta)) return `${key}="${traditional(value)}"`;
      }
      if (labels.has(field)) return `${key}="${traditional(value)}"`;
      if (field === 'href' && name === 'link' && tag.includes('rel="canonical"')) return ` href="${canonical}"`;
      if (field === 'src' && name === 'img' && value.startsWith(svgPrefix)) return ` src="${diagram(value)}"`;
      if (field === 'href' || field === 'src') {
        return `${key}="${rebase(value, from, to, name === 'a' && !peer)}"`;
      }
      return attr;
    });
    if (meta === 'og:locale' && !hasChineseLocale) return updated + '\n<meta property="og:locale:alternate" content="zh_CN">';
    return updated;
  }

  function tokenForTW(token) {
    if (!token.startsWith('<')) return traditional(token);
    if (token.startsWith('<style') || token.startsWith('<!--')) return token;
    if (token.startsWith('<script')) {
      const end = token.indexOf('>') + 1;
      const opening = token.slice(0, end);
      if (opening.includes('type="application/ld+json"')) {
        return opening + schema(token.slice(end, -'</script>'.length), base, original, canonical) + '</script>';
      }
      return tagForTW(opening) + token.slice(end);
    }
    return tagForTW(token);
  }

  let body = after.replace(tokens, tokenForTW);
  if (!hasChineseLink) {
    const cn = `<a class="translation-link" href="${from}" hreflang="zh-CN" lang="zh-CN">阅读本文简体中文版 <span aria-hidden="true">→</span></a>`;
    body = body.replace(/<a class="translation-link"[^>]*hreflang="en"[^>]*>[\s\S]*?<\/a>/, en => `${en}\n${cn}`);
  }
  const header = before.replace(tokens, tokenForTW)
    .replace(siteNavigationBlock, () => siteNavigation(to, 'zh-TW'));
  const page=header + menu + body;
  if (!dates) return page;
  return page.replace(/(<meta property="article:published_time" content=")[-0-9]+/g,`$1${dates.published}`)
    .replace(/(<meta property="article:modified_time" content=")[-0-9]+/g,`$1${dates.updated}`)
    .replace(/("datePublished":")[-0-9]+/g,`$1${dates.published}`)
    .replace(/("dateModified":")[-0-9]+/g,`$1${dates.updated}`)
    .replace(/(<div class="guide-meta"><span>[^<]*?)\d{4}-\d{2}-\d{2}/,`$1${dates.updated}`);
}
