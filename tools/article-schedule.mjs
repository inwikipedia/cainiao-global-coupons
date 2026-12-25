#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import GUIDES from '../content/index.mjs';
import { editions } from '../content/editions.mjs';
import { contentFile, standaloneGuidePaths } from './check-discovery.mjs';

const SCHEDULE_URL = new URL('../content/article-schedule.json', import.meta.url);
const YEAR = 2026;
const DAYS = 365;

// Independently maintained Chinese guides are evergreen pages launched on one
// fixed date; they deliberately stay out of the rotating editorial schedule.
export const STANDALONE_PUBLISHED_DATE = '2026-12-24';
const guideUrl = g => g.lang === 'en' ? `/en/guides/${g.slug}/` : `/guides/${g.slug}/`;
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const pillarBySlug = new Map(GUIDES.map(g => [g.slug, g.pillar]));

export const scheduledArticles = [
  ...GUIDES.map(g => ({ url: guideUrl(g), file: contentFile(guideUrl(g)), lang: g.lang, slug: g.slug, pillar: g.pillar })),
  ...GUIDES.filter(g => g.lang === 'zh').map(g => {
    const url = '/zh-tw' + guideUrl(g);
    return { url, file: contentFile(url), lang: 'zh-tw', slug: g.slug, pillar: g.pillar };
  }),
  ...editions.map(g => ({ url: g.url, file: contentFile(g.url), lang: g.key, slug: g.slug, pillar: pillarBySlug.get(g.slug) }))
];

function mixedByTopic(records) {
  const topics = [...new Set(records.map(record => record.pillar))].sort(compare);
  const queues = topics.map(topic => records.filter(record => record.pillar === topic)
    .sort((a, b) => compare(a.slug, b.slug) || compare(a.file, b.file)));
  const result = [];
  while (result.length < records.length) {
    for (const queue of queues) if (queue.length) result.push(queue.shift());
  }
  return result;
}

export function createArticleSchedule() {
  const traditionalBySlug = new Map(scheduledArticles.filter(record => record.lang === 'zh-tw').map(record => [record.slug, record]));
  const languages = [...new Set(scheduledArticles.filter(record => record.lang !== 'zh-tw').map(record => record.lang))].sort(compare);
  const ranked = languages.flatMap((lang, langIndex) => {
    const records = mixedByTopic(scheduledArticles.filter(record => record.lang === lang));
    const units = records.map(record => ({
      ...record,
      records: lang === 'zh' ? [record, traditionalBySlug.get(record.slug)] : [record]
    }));
    if (units.some(unit => unit.records.some(record => !record))) throw new Error('Incomplete Simplified/Traditional Chinese article pair');
    return units.map((unit, index) => ({ unit, langIndex, index, progress: index / units.length }));
  });
  ranked.sort((a, b) => a.progress - b.progress || a.langIndex - b.langIndex || a.index - b.index || compare(a.unit.file, b.unit.file));

  const remaining = Array(DAYS).fill(0);
  for (let index = 0; index < scheduledArticles.length; index++) remaining[Math.floor(index * DAYS / scheduledArticles.length)] += 1;
  const pending = [...ranked];
  const schedule = {};
  const start = Date.UTC(YEAR, 0, 1);
  while (pending.length) {
    const next = pending.findIndex(({ unit }) => remaining.some(capacity => capacity >= unit.records.length));
    if (next < 0) throw new Error('Unable to keep Chinese article pairs on the same scheduled date');
    const [{ unit }] = pending.splice(next, 1);
    const day = remaining.findIndex(capacity => capacity >= unit.records.length);
    const date = new Date(start + day * 86400000).toISOString().slice(0, 10);
    for (const record of unit.records) schedule[record.file] = date;
    remaining[day] -= unit.records.length;
  }
  return schedule;
}

export function validateArticleSchedule(schedule) {
  const errors = [];
  const expectedFiles = scheduledArticles.map(record => record.file);
  const expected = new Set(expectedFiles);
  const actual = new Set(Object.keys(schedule));
  if (expected.size !== expectedFiles.length) errors.push('Duplicate article file in source inventory');
  for (const file of expected) if (!actual.has(file)) errors.push(`Missing scheduled article: ${file}`);
  for (const file of actual) if (!expected.has(file)) errors.push(`Unexpected scheduled article: ${file}`);

  const daily = new Map();
  for (const [file, date] of Object.entries(schedule)) {
    const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date + 'T00:00:00Z') : null;
    if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || !date.startsWith(`${YEAR}-`)) {
      errors.push(`Invalid ${YEAR} publication date for ${file}: ${date}`);
      continue;
    }
    daily.set(date, (daily.get(date) || 0) + 1);
  }
  const min = Math.floor(scheduledArticles.length / DAYS);
  const max = Math.ceil(scheduledArticles.length / DAYS);
  if (daily.size !== DAYS) errors.push(`Expected all ${DAYS} dates in ${YEAR}, found ${daily.size}`);
  for (const [date, count] of daily) if (count < min || count > max) errors.push(`Expected ${min}–${max} articles on ${date}, found ${count}`);
  if (errors.length) throw new Error(`Article schedule validation failed:\n- ${errors.slice(0, 30).join('\n- ')}${errors.length > 30 ? `\n- …and ${errors.length - 30} more` : ''}`);
  return { articles: actual.size, days: daily.size, minPerDay: Math.min(...daily.values()), maxPerDay: Math.max(...daily.values()) };
}

export function loadArticleSchedule() {
  const schedule = JSON.parse(readFileSync(SCHEDULE_URL, 'utf8'));
  validateArticleSchedule(schedule);
  return schedule;
}

export function scheduledDate(url, schedule) {
  const file = contentFile(url);
  const date = schedule[file];
  if (!date) throw new Error(`No publication schedule for ${file}`);
  return date;
}

// Keep every standalone guide on its fixed launch date across all date signals.
export function syncStandaloneGuideDates(writeFile) {
  for (const url of standaloneGuidePaths.filter(path => path.endsWith('.html'))) {
    const file = fileURLToPath(new URL('../' + contentFile(url), import.meta.url));
    const html = readFileSync(file, 'utf8');
    let replacements = 0;
    const replaceDate = (match, before, after) => {
      replacements += 1;
      return before + STANDALONE_PUBLISHED_DATE + after;
    };
    const updated = html
      .replace(/(<meta property="article:(?:published|modified)_time" content=")\d{4}-\d{2}-\d{2}(")/g, replaceDate)
      .replace(/("date(?:Published|Modified)"\s*:\s*")\d{4}-\d{2}-\d{2}(")/g, replaceDate)
      .replace(/(更新日期[：:]\s*)\d{4}-\d{2}-\d{2}()/g, replaceDate);
    if (replacements < 5) throw new Error(`Expected all publication date signals in ${contentFile(url)}`);
    writeFile(file, updated);
  }
}

const invokedDirectly = process.argv[1] && fileURLToPath(import.meta.url) === fileURLToPath(pathToFileURL(process.argv[1]));
if (invokedDirectly) {
  if (process.argv.includes('--write')) {
    const schedule = createArticleSchedule();
    const stats = validateArticleSchedule(schedule);
    writeFileSync(SCHEDULE_URL, JSON.stringify(schedule, null, 2) + '\n');
    console.log(`Wrote ${stats.articles} article dates across ${stats.days} days (${stats.minPerDay}–${stats.maxPerDay} per day)`);
  } else {
    console.log(validateArticleSchedule(loadArticleSchedule()));
  }
}
