import test from 'node:test';
import assert from 'node:assert/strict';
import { audit, imageSpec, checkPage, checkSitemap, liveRead, webpSize } from './audit-image-delivery.mjs';

const origin = 'https://cainiao-coupons.biggemedtech.com';
const spec = imageSpec({slug:'example', code:'DEMO', zh:'示例国'});
const second = imageSpec({slug:'other', code:'OTHER', zh:'另一国'});
const html = `<link rel="canonical" href="${origin}${spec.page}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <script type="application/ld+json">{"hasPart":{"@type":"ImageObject","contentUrl":"${origin}${spec.src}"}}</script>
  <figure id="checkout-example"><img src="${spec.src}" alt="示例国优惠码 DEMO 输入位置"
    width="1280" height="720" sizes="100vw" srcset="${spec.src} 1280w, ${spec.small} 640w"></figure>`;
const xml = specs => `<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${specs.map(({page,src})=>
  `<url><loc>${origin}${page}</loc><image:image><image:loc>${origin}${src}</image:loc></image:image></url>`).join('')}</urlset>`;

// Synthetic container headers; tests never read generated pages or open a socket.
function chunk(type, body) {
  const bytes = Buffer.alloc(8 + body.length + (body.length & 1));
  bytes.write(type);
  bytes.writeUInt32LE(body.length,4);
  body.copy(bytes,8);
  return bytes;
}
function riff(...chunks) {
  const bytes = Buffer.concat([Buffer.from('RIFF....WEBP'), ...chunks]);
  bytes.writeUInt32LE(bytes.length - 8,4);
  return bytes;
}
function frame(w,h) {
  const data = Buffer.alloc(10);
  data.writeUIntBE(0x9d012a,3,3);
  data.writeUInt16LE(w,6);
  data.writeUInt16LE(h,8);
  return chunk('VP8 ',data);
}

test('WebP dimensions come from lossy and lossless frames, not just the canvas', () => {
  assert.deepEqual(webpSize(riff(frame(640,360))), [640,360]);
  const lossless = Buffer.alloc(5);
  lossless[0] = 0x2f;
  lossless.writeUInt32LE(1279 + (719 << 14),1);
  const canvas = Buffer.alloc(10);
  canvas.writeUIntLE(1279,4,3);
  canvas.writeUIntLE(719,7,3);
  const x = chunk('VP8X',canvas);
  assert.deepEqual(webpSize(riff(x,chunk('VP8L',lossless))), [1280,720]);
  assert.throws(()=>webpSize(riff(x,frame(640,360))), /mismatch/);
  assert.throws(()=>webpSize(riff(x)), /Missing/);
  assert.throws(()=>webpSize(riff(frame(640,360)).subarray(0,25)), /length/);
  assert.throws(()=>webpSize(Buffer.from('not an image')), /WebP/);
});

test('responsive markup, alt, indexing and JSON-LD must belong to the matching page', () => {
  checkPage(html,spec);
  for (const [from,to,reason] of [
    [`src="${spec.src}"`, `src="${second.src}"`, /src/], ['640w','320w',/srcset/],
    ['1280w','640w',/srcset/], ['DEMO','OTHER',/alt/], ['示例国','另一国',/alt/],
    ['height="720"','height="360"',/height/], ['contentUrl','thumbnailUrl',/ImageObject/],
    ['index,follow','noimageindex',/robots/], [spec.page,second.page,/canonical/],
    ['<figure','<!--<figure',/checkout/],
  ]) {
    assert.throws(()=>checkPage(html.replace(from,to)+'-->',spec),reason);
  }
  assert.throws(()=>checkPage(`<script>${html.slice(html.indexOf('<figure'))}</script>`,spec),/canonical/);
});

test('sitemap checks the exact parent URL, namespace, image location and duplicates', () => {
  const specs = [spec,second], body = xml(specs);
  checkSitemap(body,specs);
  assert.throws(()=>checkSitemap(body.replace('xmlns:image','xmlns:other'),specs),/namespace/);
  assert.throws(()=>checkSitemap(body.replace(spec.src,second.src),specs),/image:loc/);
  assert.throws(()=>checkSitemap(xml([...specs,spec]),specs),/one sitemap entry/);
  assert.throws(()=>checkSitemap(body,[spec]),/count/);
});

test('audit checks both variants, reports the offending file and continues after errors', async () => {
  const files = new Map([
    ['/sitemap-coupons.xml',Buffer.from(xml([spec]))], [spec.page,Buffer.from(html)],
    [spec.small,riff(frame(640,360))], [spec.src,riff(frame(1280,720))],
  ]);
  const run = () => audit([spec],path=>files.get(path));
  assert.deepEqual(await run(),{ checked:4, total:4, errors:[] });
  files.set(spec.small,files.get(spec.src));
  files.set(spec.src,Buffer.from('HTML'));
  const {errors} = await run();
  assert.equal(errors.length,2);
  assert.ok(errors[0].includes(spec.small) && errors[0].includes('expected 640x360'));
  assert.ok(errors[1].includes(spec.src));
});

test('mock HTTP: same-origin allowlist, manual redirect, no follow or retry', async () => {
  let calls = 0;
  const mock = async (url,options) => {
    calls++;
    assert.equal(url,origin+spec.src);
    assert.equal(options.redirect,'manual');
    assert.ok(options.signal instanceof AbortSignal);
    return new Response(null,{status:302,headers:{location:'https://other.test/file'}});
  };
  await assert.rejects(liveRead('//other.test/file','image',mock),/Refusing/);
  await assert.rejects(liveRead(spec.src,'image',mock),/302 redirect to https:\/\/other.test/);
  assert.equal(calls,1);
});

test('mock HTTP: validate status, MIME types, indexing headers and timeout', async () => {
  for (const [kind,type] of [['image','image/webp'],['page','text/html; charset=UTF-8'],['sitemap','application/xml']]) {
    const mock = async (headers={},status=200) => new Response('body',{status,headers:{'content-type':type,...headers}});
    const read = (...args) => liveRead('/sample',kind,()=>mock(...args));
    assert.equal((await read()).toString(),'body');
    await assert.rejects(read({},404),/HTTP 404/);
    await assert.rejects(read({'content-type':'text/plain'}),/Content-Type/);
    await assert.rejects(read({'X-Robots-Tag':'Googlebot-Image: NoImageIndex'}),/X-Robots-Tag/);
    await assert.rejects(read({'X-Robots-Tag':'noindex, nofollow'}),/X-Robots-Tag/);
  }
  const timeout = async () => { throw new DOMException('timed out','TimeoutError'); };
  await assert.rejects(liveRead(spec.page,'page',timeout,25),/Timeout after 25ms/);
});

test('mock HTTP: stop on challenge, access denial or rate limit', async () => {
  for (const status of [200,403,429]) {
    const mock = async () => new Response(null,{status,headers:status===200 ? {'cf-mitigated':'challenge'} : {}});
    const result = await audit([spec],(path,kind)=>liveRead(path,kind,mock));
    assert.equal(result.checked,1);
    assert.match(result.errors[0],/blocked or challenged/);
  }
});
