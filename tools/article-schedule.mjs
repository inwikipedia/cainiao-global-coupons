#!/usr/bin/env node
import { siteNavigation, siteNavigationBlock, siteNavigationStyles } from './site-navigation.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkDay, modifiedAt, pageDates } from './page-dates.mjs';
import GUIDES from '../content/index.mjs';
import { editions } from '../content/editions.mjs';
import { contentFile, standaloneGuidePaths } from './check-discovery.mjs';

const SCHEDULE_URL = new URL('../content/article-schedule.json', import.meta.url);
// Preserve legacy dates; a rebuild cannot assign publication history.
export const standalonePublished = url => checkDay(pageDates(url).published,url);
const guideUrl = g => g.lang === 'en' ? `/en/guides/${g.slug}/` : `/guides/${g.slug}/`;
const pillarBySlug = new Map(GUIDES.map(g => [g.slug, g.pillar]));

export const scheduledArticles = [
  ...GUIDES.map(g => ({ url: guideUrl(g), file: contentFile(guideUrl(g)), lang: g.lang, slug: g.slug, pillar: g.pillar })),
  ...GUIDES.filter(g => g.lang === 'zh').map(g => {
    const url = '/zh-tw' + guideUrl(g);
    return { url, file: contentFile(url), lang: 'zh-tw', slug: g.slug, pillar: g.pillar };
  }),
  ...editions.map(g => ({ url: g.url, file: contentFile(g.url), lang: g.key, slug: g.slug, pillar: pillarBySlug.get(g.slug) }))
];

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
    checkDay(date,file);
    daily.set(date,(daily.get(date)||0)+1);
  }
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

// A factual revision must not move the original publication date.
export const standaloneModified = url => modifiedAt(url);

export function syncStandaloneGuides(writeFile) {
  for (const url of standaloneGuidePaths) {
    const file = fileURLToPath(new URL('../' + contentFile(url), import.meta.url));
    const html = readFileSync(file, 'utf8');
    let replacements = 0;
    const replaceDate = (match, before, after) => {
      replacements += 1;
      const published = before.includes('published_time') || before.includes('datePublished');
      return before + (published ? standalonePublished(url) : standaloneModified(url)) + after;
    };
    const updated = html
      .replace(/(<meta property="article:(?:published|modified)_time" content=")\d{4}-\d{2}-\d{2}(")/g, replaceDate)
      .replace(/("date(?:Published|Modified)"\s*:\s*")\d{4}-\d{2}-\d{2}(")/g, replaceDate)
      .replace(/(更新日期[：:]\s*)\d{4}-\d{2}-\d{2}()/g, replaceDate);
    if (replacements < (url.endsWith('.html') ? 5 : 2)) throw new Error(`Expected all publication date signals in ${contentFile(url)}`);
    const styles = siteNavigationStyles(url);
    const navigation = siteNavigation(url, 'zh');
    const withStyles = updated.includes(styles) ? updated : updated.replace('</head>', styles + '\n</head>');
    const withNavigation = siteNavigationBlock.test(withStyles)
      ? withStyles.replace(siteNavigationBlock, () => navigation)
      : withStyles.replace('<body>', '<body>' + navigation + '\n');
    writeFile(file, withNavigation);
  }
}

const invokedDirectly = process.argv[1] && fileURLToPath(import.meta.url) === fileURLToPath(pathToFileURL(process.argv[1]));
if (invokedDirectly) {
  if (process.argv.includes('--write')) throw Error('Edit publication records explicitly; automatic redistribution is disabled.');
  console.log(validateArticleSchedule(loadArticleSchedule()));
}
