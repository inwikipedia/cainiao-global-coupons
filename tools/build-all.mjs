#!/usr/bin/env node
/**
 * One-command offline build for the whole static site.
 *
 *   node tools/build-all.mjs            # landing pages + guides + social card
 *   node tools/build-all.mjs --no-card  # skip the optional Pillow preview image
 *
 * Locates a working Python 3 interpreter automatically (the Windows Store
 * python.exe stub exits without running, so candidates are probed with
 * `python --version`), then runs in order:
 *   1. tools/build.py            — 24 homepages, sitemap index, homepage sitemap, robots.txt
 *   2. tools/build-guides.mjs    — guide library, coupon pages, tools, sitemaps, JSON directory and llms.txt
 *   3. tools/make_social_card.py — assets/social-card.png (unless --no-card)
 *
 * All generators skip files whose rendered content is unchanged, so repeated
 * builds only touch the files that actually differ.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const SKIP_CARD = args.has('--no-card');

function run(label, command, cmdArgs) {
  const started = Date.now();
  const result = spawnSync(command, cmdArgs, { cwd: ROOT, stdio: 'inherit', env: {...process.env, CAINIAO_NODE:process.execPath} });
  if (result.error) throw new Error(`${label} failed to start: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`${label} exited with status ${result.status}`);
  const seconds = ((Date.now() - started) / 1000).toFixed(2);
  console.log(`  ${label} done in ${seconds}s`);
}

function findPython() {
  if (process.env.PYTHON) return process.env.PYTHON;
  const home = os.homedir();
  const candidates = [
    path.join(home, 'miniconda3', 'python.exe'),
    path.join(home, 'anaconda3', 'python.exe'),
    '/usr/local/bin/python3',
    '/opt/homebrew/bin/python3',
    '/usr/bin/python3',
    'python3',
    'python',
  ];
  for (const candidate of candidates) {
    const probe = spawnSync(candidate, ['--version'], { encoding: 'utf8' });
    const output = `${probe.stdout || ''}${probe.stderr || ''}`;
    if (probe.status === 0 && /Python \d+\.\d+/.test(output)) return candidate;
  }
  throw new Error(
    'No working Python 3 found. Set the PYTHON environment variable to a full interpreter path, '
    + 'e.g. PYTHON=C:\\Users\\you\\miniconda3\\python.exe node tools/build-all.mjs'
  );
}

const totalStarted = Date.now();
const python = findPython();
console.log(`Using Python: ${python}`);
if (args.has('--images-only')) {
  run('Destination checkout WebP',python,['tools/make_coupon_images.py']);
  process.exit(0);
}
run('build.py (landing pages, sitemap)', python, ['tools/build.py']);
run('build-guides.mjs (guide library)', process.execPath, ['tools/build-guides.mjs']);
(await import('./editorial.mjs')).replay(ROOT);
if (!SKIP_CARD) {
  run('make_social_card.py (preview image)', python, ['tools/make_social_card.py']);
} else {
  console.log('  social card skipped (--no-card)');
}
console.log(`All outputs are up to date (${((Date.now() - totalStarted) / 1000).toFixed(2)}s total)`);
