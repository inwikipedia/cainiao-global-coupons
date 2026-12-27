import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';
import {SOURCES} from '../../content/sources.mjs';
import {checkoutImage} from '../checkout-image.mjs';
import {articleOptions, inspectMeta} from './article-options.mjs';

const options = articleOptions();
const project = path => new URL(`../../${path}`, import.meta.url);
const {destinations} = JSON.parse(readFileSync(project('site-data.json'), 'utf8'));

function invalid(input) {
  const {issues} = inspectMeta(input);
  assert.ok(issues.length && issues.every(issue => typeof issue === 'string' && issue.length));
}

test('options reflect Chinese destinations, registered sources and local checkout artwork', () => {
  assert.deepEqual(options.markets, destinations.map(d => ({id: d.slug, label: d.zh, code: d.code})));
  assert.deepEqual(options.sources, Object.entries(SOURCES).map(([id, s]) =>
    ({id, label: s.title.zh, url: s.url, checked: s.checked})));
  assert.ok(options.images.length);
  for (const d of destinations) {
    const image = checkoutImage({landing: true, lang: 'zh-CN', d});
    const actual = options.images.find(item => item.id === d.slug);
    if (image && existsSync(project(image.src.slice(1)))) {
      assert.deepEqual(actual, {id: d.slug, label: d.zh, market: d.slug, src: image.src, alt: image.alt});
    } else assert.equal(actual, undefined);
  }
  for (const items of Object.values(options)) {
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    assert.ok(items.every(item => /\p{Script=Han}/u.test(item.label)));
  }
});

test('legacy and empty optional metadata normalize to safe defaults', () => {
  const expected = {issues: [], code: '', meta: {pillar: 'tutorial', topic: 'tutorial', market: '',
    keywords: [], sources: [], cover: '', inlineImage: ''}};
  assert.deepEqual(inspectMeta(), expected);
  assert.deepEqual(inspectMeta({}), expected);
  assert.deepEqual(inspectMeta({market: '', keywords: '', sources: '', cover: '', inlineImage: ''}), expected);
  assert.deepEqual(inspectMeta(expected.meta), expected);
});

test('every topic belongs to its declared pillar and each pillar has a default', () => {
  for (const {id} of options.pillars) {
    const {meta, issues} = inspectMeta({pillar: id});
    assert.deepEqual(issues, []);
    assert.ok(options.topics.some(t => t.pillar === id && t.id === meta.topic));
  }
  for (const {id: topic, pillar} of options.topics) {
    assert.deepEqual(inspectMeta({pillar, topic}).issues, []);
    invalid({pillar: options.pillars.find(p => p.id !== pillar).id, topic});
  }
});

test('code is derived from market; artwork requires the same market and a single placement', () => {
  const [a, b] = options.images;
  const code = options.markets.find(m => m.id === a.market).code;
  articleOptions().markets.find(m => m.id === a.market).code = 'changed';
  for (const field of ['cover', 'inlineImage']) {
    const meta = {pillar: 'tutorial', topic: 'warehouse', market: a.market, keywords: ['集运', '8折'],
      sources: [options.sources[0].id], cover: '', inlineImage: '', [field]: a.id};
    assert.deepEqual(inspectMeta(meta), {issues: [], meta, code});
    invalid({...meta, market: ''});
    invalid({...meta, market: b.market});
  }
  invalid({market: a.market, cover: a.id, inlineImage: a.id});
});

test('rejects unknown, inherited and non-string IDs without coercion', () => {
  for (const id of ['unknown', '__proto__', 'constructor', 'toString', 'hasOwnProperty', null, 1, {}, ['tutorial']]) {
    for (const field of ['pillar', 'topic', 'market', 'cover', 'inlineImage']) invalid({[field]: id});
    invalid({sources: [id]});
  }
});

test('rejects unexpected fields, unsafe text, malformed lists and duplicate entries', () => {
  for (const value of [null, false, [], 'text', {code: 'AUONLY'}, {url: 'https://example.org'},
    JSON.parse('{"__proto__":{}}'), Object.create({market: 'canada'}), {get topic() { throw Error(); }},
    {keywords: '集运'}, {sources: options.sources[0].id}, {sources: Array(1)},
    {sources: Array(2).fill(options.sources[0].id)}, {keywords: ['集运', ' 集运 ']}]) invalid(value);
  for (const text of ['', ' ', null, {}, 4, 'a'.repeat(101), '<img>', 'a\nb', '\u202e文本',
    'javascript:alert(1)', '![图](url)', '&lt;script&gt;']) invalid({keywords: [text]});
});
