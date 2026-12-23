#!/usr/bin/env node
// Prepare resumable translation batches and apply them only after structural checks.
// Usage:
//   node tools/translation-batch.mjs queue [batch-size]
//   node tools/translation-batch.mjs apply <locale> <translated-batch.json>
//   node tools/translation-batch.mjs status
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { english, units, assemble } from '../content/segments.mjs';
import { translated } from '../content/editions.mjs';
import { locales } from '../content/language-menu.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const work = join(root, 'reports/translation-work');
const sourceBySlug = new Map(english.map(g => [g.slug, g]));
const targets = locales.filter(l => !['zh', 'en', 'zh-tw'].includes(l.key));
const scriptFor = {
  ja: /[ぁ-ヿ]/u, th: /\p{Script=Thai}/u, ru: /\p{Script=Cyrillic}/u,
  ko: /\p{Script=Hangul}/u, ta: /\p{Script=Tamil}/u, pa: /\p{Script=Gurmukhi}/u,
  ar: /\p{Script=Arabic}/u, ur: /\p{Script=Arabic}/u, bn: /\p{Script=Bengali}/u,
  hi: /\p{Script=Devanagari}/u, my: /\p{Script=Myanmar}/u, km: /\p{Script=Khmer}/u,
};
const stopwords = /\b(?:the|your|you|and|with|before|from|this|that|which|for)\b/gi;

function missing(key) {
  return english.filter(g => !translated.has(`${key}:${g.slug}`)).map(g => g.slug);
}
function writeJson(file, value) {
  mkdirSync(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  writeFileSync(temporary, JSON.stringify(value, null, 2) + '\n');
  renameSync(temporary, file);
}
function status() {
  let total = 0;
  for (const locale of targets) {
    const count = missing(locale.key).length;
    total += count;
    if (count) console.log(`${locale.key}\t${count}`);
  }
  console.log(`TOTAL\t${total}`);
  return total;
}
function queue(size = 20) {
  if (!Number.isInteger(size) || size < 1 || size > 100) throw new Error('Batch size must be 1–100');
  const index = [];
  for (const locale of targets) {
    const slugs = missing(locale.key);
    for (let start = 0, batch = 1; start < slugs.length; start += size, batch++) {
      const id = `${locale.key}-${String(batch).padStart(2, '0')}`;
      const entries = slugs.slice(start, start + size).map(slug => ({ slug, lines: units(sourceBySlug.get(slug)).values }));
      const file = `${id}.source.json`;
      writeJson(join(work, file), entries);
      index.push({ id, locale: locale.key, source: file, count: entries.length, slugs: entries.map(x => x.slug) });
      console.log(id, entries.length);
    }
  }
  writeJson(join(work, 'queue.json'), { generated: new Date().toISOString(), batchSize: size, batches: index });
}
function checkLanguage(key, slug, lines) {
  const source = sourceBySlug.get(slug);
  const { hash } = units(source);
  // assemble checks line count, numbers, destination codes, guide tokens and markup.
  assemble(source, lines, hash, key);
  const text = lines.join(' ').replace(/\{\{[^{}]+\}\}/g, ' ');
  const letters = text.match(/\p{L}/gu) ?? [];
  const script = scriptFor[key] ?? /\p{Script=Latin}/u;
  const native = letters.filter(c => script.test(c)).length;
  if (native < 5 || native < letters.length * (key === 'ja' ? 0.03 : 0.12)) {
    throw new Error(`Target-script check failed: ${key}/${slug}`);
  }
  const englishWords = text.match(stopwords) ?? [];
  if (englishWords.length > Math.max(6, letters.length / 65)) {
    throw new Error(`Possible untranslated English copy: ${key}/${slug}`);
  }
  return JSON.stringify(lines);
}
function apply(key, file) {
  if (!targets.some(l => l.key === key)) throw new Error(`Unsupported locale: ${key}`);
  const entries = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(entries) || !entries.length) throw new Error('Expected a non-empty array of {slug, lines}');
  const dir = join(root, 'content/editions', key);
  const existing = new Map();
  if (existsSync(dir)) for (const name of readdirSync(dir)) {
    if (!name.endsWith('.json')) continue;
    const data = JSON.parse(readFileSync(join(dir, name), 'utf8'));
    existing.set(name.slice(0, -5), JSON.stringify(data.lines));
  }
  const seen = new Set(existing.values());
  const checked = [];
  for (const entry of entries) {
    const { slug, lines } = entry ?? {};
    if (!sourceBySlug.has(slug)) throw new Error(`Unknown English source: ${slug}`);
    if (existing.has(slug)) throw new Error(`Refusing to overwrite existing translation: ${key}/${slug}`);
    const signature = checkLanguage(key, slug, lines);
    if (seen.has(signature)) throw new Error(`Duplicate article translation: ${key}/${slug}`);
    seen.add(signature);
    checked.push({ slug, lines, hash: units(sourceBySlug.get(slug)).hash });
  }
  // Validate the complete batch before writing any file.
  for (const entry of checked) {
    writeJson(join(dir, entry.slug + '.json'), { hash: entry.hash, lines: entry.lines });
  }
  console.log(`${key}: applied ${checked.length} article(s)`);
}

const [op, key, file] = process.argv.slice(2);
if (op === 'status') status();
else if (op === 'queue') queue(Number(key || 20));
else if (op === 'apply') {
  if (!file) throw new Error('Usage: apply <locale> <translated-batch.json>');
  apply(key, file);
} else {
  console.log('Usage: queue [size] | status | apply <locale> <translated-batch.json>');
  process.exitCode = 1;
}
