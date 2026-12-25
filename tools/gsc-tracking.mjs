import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inspectionRows, inventory, summarize } from './report-indexing.mjs';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const property = JSON.parse(readFileSync(new URL('../site-data.json', import.meta.url), 'utf8')).site_url;
const statuses = ['pass', 'fail', 'excluded', 'partial', 'unknown'];
const usage = `node tools/gsc-tracking.mjs save YYYY-MM-DD priority.txt inspection.jsonl snapshot.json
node tools/gsc-tracking.mjs compare earlier.json later.json`;

// Resolve existing parents too: a junction outside the checkout may point back into it.
function privatePath(file, output = false) {
  const path = resolve(file);
  const rel = relative(root, realpathSync(output ? dirname(path) : path));
  if (!(rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel))) {
    throw Error('Keep priority lists, inspection exports and snapshots outside the checkout');
  }
  return path;
}
const read = file => readFileSync(privatePath(file), 'utf8');

function checkDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw Error('Expected a valid inspection date YYYY-MM-DD');
  }
}

// Validate historical snapshots against their own priority set, not today's sitemap.
function validate(snapshot) {
  if (snapshot?.version !== 1 || snapshot.property !== property || !Array.isArray(snapshot.priority) ||
      !snapshot.priority.length || !Array.isArray(snapshot.rows) || !snapshot.rows.length) {
    throw Error('Invalid snapshot, property or version');
  }
  checkDate(snapshot.date);
  const remaining = new Set(snapshot.priority);
  if (remaining.size !== snapshot.priority.length) throw Error('Duplicate priority URL');
  for (const url of remaining) {
    if (typeof url !== 'string' || new URL(url).origin !== property || property + new URL(url).pathname !== url) {
      throw Error('Invalid priority URL or property');
    }
  }
  for (const {url, status, reason, canonical, declaredCanonical, lastCrawl} of snapshot.rows) {
    if (!remaining.delete(url) || !statuses.includes(status)) throw Error('Duplicate or invalid inspection row');
    if ([reason, canonical, declaredCanonical, lastCrawl].some(v => v != null && typeof v !== 'string') ||
        (lastCrawl != null && !Number.isFinite(Date.parse(lastCrawl)))) throw Error('Invalid inspection metadata');
  }
  if (snapshot.revisions != null) {
    if (Object.keys(snapshot.revisions).length !== snapshot.priority.length) throw Error('Invalid revision inventory');
    for (const url of snapshot.priority) checkDate(snapshot.revisions[url]);
  }
  return snapshot;
}

export function makeSnapshot(date, list, text, pages = inventory()) {
  checkDate(date);
  const priority = list.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const selected = new Set(priority);
  if (!priority.length || selected.size !== priority.length) throw Error('Expected a non-empty list of unique priority URLs');
  if (priority.some(url => !pages.has(url))) throw Error('Priority URL not in the current sitemap inventory');
  const inspected = inspectionRows(text);
  summarize(pages, inspected); // Reject duplicate requests and foreign properties before filtering.
  const rows = inspected.filter(row => selected.has(row.url));
  if (!rows.length) throw Error('No inspection results for the priority URLs');
  return validate({version: 1, property, date, priority, rows, revisions:Object.fromEntries(priority.map(url=>[url,pages.get(url).modified]))});
}

function observations(snapshot) {
  const rows = new Map(snapshot.rows.map(row => [row.url, row]));
  return new Map(snapshot.priority.map(url => [url, rows.get(url)]));
}

export function compareSnapshots(earlier, later) {
  const before = observations(validate(earlier)), after = observations(validate(later));
  if (earlier.date >= later.date) throw Error('Expected two distinct dates in chronological order');
  const totals = {comparable: 0, statusChanged: 0, added: 0, removed: 0, incomplete: 0};
  const rows = [];
  for (const url of new Set([...before.keys(), ...after.keys()])) {
    const a = before.get(url), b = after.get(url);
    const scope = !before.has(url) ? 'added' : !after.has(url) ? 'removed' : a && b ? 'comparable' : 'incomplete';
    totals[scope]++;
    const changes = [];
    if (scope === 'comparable') {
      for (const field of ['status', 'reason', 'canonical', 'declaredCanonical', 'lastCrawl']) {
        if ((a[field] ?? null) !== (b[field] ?? null)) changes.push(field);
      }
      if (a.status !== b.status) totals.statusChanged++;
    }
    const sitemapRevision = {before:earlier.revisions?.[url] ?? null,after:later.revisions?.[url] ?? null};
    rows.push({url, scope, changes, sitemapRevision, before: a ?? null, after: b ?? null});
  }
  return {from: earlier.date, to: later.date, totals, rows};
}

export function run(args) {
  const [command, first, second, source, target] = args;
  if (command === 'save' && args.length === 5) {
    const file = privatePath(target, true);
    const snapshot = makeSnapshot(first, read(second), read(source));
    writeFileSync(file, JSON.stringify(snapshot, null, 2) + '\n', {flag: 'wx', mode: 0o600});
    const {date, priority, rows} = snapshot;
    return {date, priority: priority.length, reported: rows.length, unreported: priority.length - rows.length};
  }
  if (command === 'compare' && args.length === 3) {
    return compareSnapshots(JSON.parse(read(first)), JSON.parse(read(second)));
  }
  throw Error(usage);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    console.log(JSON.stringify(run(process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(error instanceof SyntaxError ? 'Invalid JSON or JSONL input' : error.message);
    process.exitCode = 1;
  }
}
