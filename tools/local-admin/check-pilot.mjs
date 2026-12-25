import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const task = JSON.parse(read('./malaysia.json'));
const site = JSON.parse(read('../../site-data.json'));
const tiers = [[12, 8], [20, 13]];
const expected = tiers.map(([first, next]) => first + 2 * next);
assert.deepEqual(expected, [28, 46]);
for (const [index, page] of task.pages.entries()) {
  const html = read('../..' + page + 'index.html');
  const section = html.match(/<section id="malaysia-rate-example">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, page + ' missing rate example');
  for (const [first, next] of tiers) assert.ok(section.includes(`${first} + 2 × ${next}`), page);
  for (const amount of expected) assert.ok(section.includes('CNY ' + amount), page);
  for (const key of ['3 kg', '20 × 20 × 20', '2026-07-22', '2026-12-25', 'https://www.cainiao.my/']) assert.ok(section.includes(key), page + ' ' + key);
  assert.ok(html.includes(`rel="canonical" href="${site.site_url}${page}"`), page);
  const peer=task.pages[1-index];
  const alternates=[...html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)];
  assert.ok(alternates.some(([,url])=>url===site.site_url+peer), page + ' peer');
  console.log(page + ' · fee example, attribution, canonical and language peer passed');
}
