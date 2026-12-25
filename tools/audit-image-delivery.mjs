import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const origin = 'https://cainiao-coupons.biggemedtech.com';
const sitemap = '/sitemap-coupons.xml';
const local = path => readFileSync(new URL('..' + path, import.meta.url));
function check(ok, message) {
  if (!ok) throw new Error(message);
}

// Read the encoded frame, not the HTML attributes or the filename. Extended
// WebP may carry metadata before the frame; its canvas must agree with it.
export function webpSize(data) {
  const tag = pos => data.toString('latin1', pos, pos + 4);
  check(tag(0) === 'RIFF' && tag(8) === 'WEBP' && data.readUInt32LE(4) + 8 === data.length, 'Invalid WebP RIFF header/length');
  let canvas, frame;
  for (let offset = 12; offset < data.length;) {
    check(offset + 8 <= data.length, 'Truncated WebP chunk header');
    const type = tag(offset), size = data.readUInt32LE(offset + 4), start = offset + 8;
    offset = start + size + (size & 1);
    check(offset <= data.length, 'Truncated WebP chunk');
    if (type === 'VP8X') {
      check(size === 10 && !canvas, 'Invalid VP8X');
      canvas = [data.readUIntLE(start + 4, 3) + 1, data.readUIntLE(start + 7, 3) + 1];
    } else if (type === 'VP8 ') {
      check(!frame && size >= 10 && !(data[start] & 1) && data.readUIntBE(start + 3, 3) === 0x9d012a, 'Invalid VP8 frame');
      frame = [data.readUInt16LE(start + 6) & 0x3fff, data.readUInt16LE(start + 8) & 0x3fff];
    } else if (type === 'VP8L') {
      check(!frame && size >= 5 && data[start] === 0x2f, 'Invalid VP8L frame');
      const bits = data.readUInt32LE(start + 1);
      frame = [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
    }
  }
  check(frame?.every(Boolean), 'Missing static WebP frame');
  check(!canvas || canvas.every((n,i) => n === frame[i]), 'WebP canvas/frame mismatch');
  return frame;
}

export function imageSpec({ slug, code, zh }) {
  check(/^[a-z-]+$/.test(slug) && /^[A-Z0-9]+$/.test(code) && zh, 'Invalid destination');
  const base = `/assets/coupon-images/${slug}-${code.toLowerCase()}`;
  return { page: `/coupons/${slug}/`, src: `${base}-1280.webp`, small: `${base}-640.webp`, code, zh };
}

function attr(tag, name) {
  return tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2] ?? '';
}
function robots(value, label) {
  check(!/\b(?:noindex|noimageindex|none|nofollow|nosnippet)\b/i.test(value), `${label}: ${value}`);
}
function hasImage(node, url) {
  if (!node || typeof node !== 'object') return false;
  if (node['@type'] === 'ImageObject' && node.contentUrl === url) return true;
  return Object.values(node).some(child => hasImage(child, url));
}
export function checkPage(html, { page, src, small, code, zh }) {
  const clean = html.replace(/<!--[\s\S]*?-->|<(template|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const ld = [];
  const visible = clean.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_, attrs, body) => {
    if (attr(attrs, 'type') === 'application/ld+json') ld.push(JSON.parse(body));
    return '';
  });
  for (const tag of visible.match(/<meta\b[^>]*>/gi) ?? []) {
    if (/^(robots|googlebot|googlebot-image|bingbot)$/i.test(attr(tag,'name'))) robots(attr(tag,'content'), 'meta robots');
  }
  const canonical = (visible.match(/<link\b[^>]*>/gi) ?? []).filter(t => attr(t,'rel') === 'canonical');
  check(canonical.length === 1 && attr(canonical[0],'href') === origin + page, 'Invalid canonical');
  const figures = (visible.match(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi) ?? []).filter(f => attr(f.split('>')[0],'id') === 'checkout-example');
  const images = figures[0]?.match(/<img\b[^>]*>/gi) ?? [];
  check(figures.length === 1 && images.length === 1, 'Expected one checkout-example image');
  const img = images[0];
  check(attr(img,'src') === src, `Expected src ${src}`);
  const set = attr(img,'srcset').split(',').map(item => item.trim().replace(/\s+/g,' '));
  check(set.length === 2 && set.includes(`${small} 640w`) && set.includes(`${src} 1280w`), 'Invalid srcset');
  check(attr(img,'width') === '1280' && attr(img,'height') === '720' && attr(img,'sizes').trim(), 'Invalid width/height or missing sizes');
  const alt = attr(img,'alt');
  check(alt.includes(zh) && alt.includes(code) && /优惠码/.test(alt), `Invalid alt: ${alt}`);
  check(hasImage(ld, origin + src), 'Missing JSON-LD ImageObject.contentUrl');
}

export function checkSitemap(xml, specs) {
  const clean = xml.replace(/<!--[\s\S]*?-->/g, '');
  check(attr(clean.match(/<urlset\b[^>]*>/)?.[0] ?? '', 'xmlns:image') === 'http://www.google.com/schemas/sitemap-image/1.1', 'Invalid image sitemap namespace');
  const entries = [...clean.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/g)].map(([, body]) => ({ loc: body.match(/<loc>([^<]+)<\/loc>/)?.[1].trim(), body }));
  for (const {page, src} of specs) {
    const matches = entries.filter(e => e.loc === origin + page);
    check(matches.length === 1, `Expected one sitemap entry for ${page}`);
    const image = matches[0].body.match(/<image:image>\s*<image:loc>\s*([^<]+?)\s*<\/image:loc>\s*<\/image:image>/);
    check(image?.[1] === origin + src, `Invalid image:loc for ${page}, expected ${src}`);
  }
  for (const tag of ['image:image','image:loc']) check(clean.split(`<${tag}>`).length - 1 === specs.length, `Unexpected ${tag} count`);
}

const mime = { page: ['text/html'], sitemap: ['application/xml','text/xml'], image: ['image/webp'] };
export async function liveRead(path, kind, request = fetch, timeoutMs = 10000) {
  const url = new URL(path, origin);
  check(url.origin === origin && url.pathname === path, `Refusing non-site path ${path}`);
  const signal = AbortSignal.timeout(timeoutMs);
  let response;
  try {
    response = await request(url.href, { redirect: 'manual', signal });
    const { status, headers } = response;
    if (status === 403 || status === 429 || headers.get('cf-mitigated') === 'challenge') {
      throw Object.assign(new Error(`HTTP ${status} access blocked or challenged; stopping live checks`), { stop: true });
    }
    check(status < 300 || status >= 400, `HTTP ${status} redirect to ${headers.get('location') ?? '(no Location)'}`);
    check(status === 200, `HTTP ${status}`);
    const type = headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    check(mime[kind].includes(type), `Content-Type ${type}, expected ${mime[kind].join(' or ')}`);
    robots(headers.get('x-robots-tag') ?? '', 'X-Robots-Tag');
    return Buffer.from(await response.arrayBuffer());
  } catch (error) {
    if (signal.aborted || error.name === 'TimeoutError') throw Error(`Timeout after ${timeoutMs}ms`);
    throw error;
  } finally {
    if (response?.body && !response.bodyUsed) await response.body.cancel().catch(() => {});
  }
}

export async function audit(specs, read) {
  const tasks = [[sitemap, 'sitemap', data => checkSitemap(data.toString('utf8'), specs)]];
  for (const spec of specs) {
    tasks.push([spec.page, 'page', data => checkPage(data.toString('utf8'), spec)]);
    for (const [path, width, height] of [[spec.small,640,360], [spec.src,1280,720]]) {
      tasks.push([path, 'image', data => {
        const [w,h] = webpSize(data);
        check(w === width && h === height, `WebP ${w}x${h}, expected ${width}x${height}`);
      }]);
    }
  }
  const errors = [];
  let checked = 0;
  for (const [path, kind, validate] of tasks) {
    checked++;
    try { validate(await read(path, kind)); }
    catch (error) {
      errors.push(`${path}: ${error.message}`);
      if (error.stop) break;
    }
  }
  return { checked, total: tasks.length, errors };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const args = process.argv.slice(2);
  check(!args.length || (args.length === 1 && args[0] === '--live'), 'Usage: node tools/audit-image-delivery.mjs [--live]');
  const { site_url, destinations } = JSON.parse(local('/site-data.json'));
  check(site_url === origin && destinations.length === 10 && new Set(destinations.map(d=>d.slug)).size === 10, 'Expected site origin and 10 distinct destinations');
  const specs = destinations.map(imageSpec);
  const offline = path => local(path.endsWith('/') ? path + 'index.html' : path);
  for (const [mode, read] of [['offline', offline], ...(args.length ? [['live', liveRead]] : [])]) {
    const { checked, total, errors } = await audit(specs, read);
    console.log(`${mode}: ${checked}/${total} resources checked, ${errors.length} errors, ${total-checked} skipped`);
    for (const error of errors) console.error(error);
    if (errors.length) process.exitCode = 1;
  }
}
