import {lstatSync, readFileSync} from 'node:fs';
import {SOURCES} from '../../content/sources.mjs';
import {checkoutImage} from '../checkout-image.mjs';

const project = path => new URL(`../../${path}`, import.meta.url);
const read = path => JSON.parse(readFileSync(project(path), 'utf8'));
const {destinations} = read('site-data.json');
const {topics: labels} = read('content/library-ui.json').zh;
// build-guides.mjs owns the display names, but importing it would rebuild the site.
const pillarLabels = new Map([
  ['tutorial', '集运教程'], ['cost', '运费优化'], ['compare', '集运对比'],
  ['reverse', '反向海淘'], ['unboxing', '商品集运与开箱']
]);
const parents = new Map([
  ['warehouse', 'tutorial'], ['customs', 'tutorial'], ['delivery', 'tutorial'], ['events', 'reverse']
]);
const pillars = Object.keys(read('content/guide-manifest.json').pillars.zh)
  .map(id => ({id, label: pillarLabels.get(id)}));
const topics = Object.entries(labels).map(([id, label]) => ({id, label, pillar: parents.get(id) ?? id}));
const markets = destinations.map(({slug: id, zh: label, code}) => ({id, label, code}));
const sources = Object.entries(SOURCES).map(([id, {title, url, checked}]) => ({id, label: title.zh, url, checked}));
const images = [];
for (const d of destinations) {
  const image = checkoutImage({landing: true, lang: 'zh-CN', d});
  if (!image || !lstatSync(project(image.src.slice(1)), {throwIfNoEntry: false})?.isFile()) continue;
  images.push({id: d.slug, label: d.zh, market: d.slug, src: image.src, alt: image.alt});
}

export function articleOptions() {
  return structuredClone({pillars, topics, markets, sources, images});
}

const fields = new Set(['pillar', 'topic', 'market', 'keywords', 'sources', 'cover', 'inlineImage']);
const sourceIds = new Set(sources.map(source => source.id));
const keyword = /^[\p{L}\p{M}\p{N} \-+%·，、（）()]+$/u;

export function inspectMeta(input = {}) {
  const issues = [];
  const meta = {pillar: 'tutorial', topic: 'tutorial', market: '', keywords: [], sources: [], cover: '', inlineImage: ''};
  if (!input || typeof input !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(input)) ||
      Reflect.ownKeys(input).some(key => !fields.has(key) || !Object.hasOwn(Object.getOwnPropertyDescriptor(input, key), 'value'))) {
    return {issues: ['文章元数据字段无效。'], meta, code: ''};
  }
  const get = (key, fallback) => Object.hasOwn(input, key) ? input[key] : fallback;
  const pillar = get('pillar', meta.pillar);
  if (pillars.some(item => item.id === pillar)) meta.pillar = pillar;
  else issues.push('文章分类无效。');
  const topic = get('topic', meta.pillar);
  meta.topic = meta.pillar;
  if (topics.some(item => item.id === topic && item.pillar === meta.pillar)) meta.topic = topic;
  else issues.push('专题无效或与文章分类不符。');

  const market = get('market', '');
  const destination = markets.find(item => item.id === market);
  if (destination) meta.market = market;
  else if (market !== '') issues.push('目的地无效。');
  for (const key of ['cover', 'inlineImage']) {
    const id = get(key, '');
    if (id === '') continue;
    if (!images.some(image => image.id === id && image.market === meta.market)) {
      issues.push('图片无效或与目的地不符。');
    } else if (key === 'inlineImage' && id === meta.cover) {
      issues.push('封面与正文图片不能重复。');
    } else meta[key] = id;
  }

  function list(key, limit, valid, message) {
    const values = get(key, []);
    if (values === '') return [];
    if (Array.isArray(values) && values.length <= limit && Reflect.ownKeys(values).length === values.length + 1) {
      const result = new Set();
      for (let i = 0; i < values.length; i++) {
        const value = Object.getOwnPropertyDescriptor(values, i)?.value;
        if (typeof value !== 'string' || !valid(value)) break;
        result.add(value.trim());
      }
      if (result.size === values.length) return [...result];
    }
    issues.push(message);
    return [];
  }
  meta.keywords = list('keywords', 20, text => text.length <= 100 && text.trim() && keyword.test(text),
    '关键词须为不重复的纯文本，最多 20 个，每个不超过 100 字。');
  meta.sources = list('sources', sources.length, id => sourceIds.has(id), '参考来源无效或重复。');
  return {issues, meta, code: destination?.code ?? ''};
}
