import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {contentFile} from '../check-discovery.mjs';
import {sitemap} from './operations.mjs';
import {buildLinkGraph} from './link-graph.mjs';

function fixture(pages) {
  return buildLinkGraph({origin: 'https://example.org/', paths: Object.keys(pages), read: url => pages[url]});
}

test('distinct directed edges, navigation duplicates and contextual reciprocity', () => {
  const graph = fixture({
    '/a/': `<nav><a href="/b">B</a><a href="/d/">D</a></nav>
      <p><A title="1 > 0" HREF='../b/?x=1#ref'>B</A><a href=//example.org/b/index.html>B</a>
      <a href="https://example.org/c.html">C</a></p>`,
    '/b/': '<a href="../a/">A</a><a href="/a/#again">A</a>',
    '/c.html': '<footer><a href="a/">A</a></footer>',
    '/d/': '<a href="/a/">A</a>',
  });
  assert.deepEqual(graph.get('/a/'), {
    incoming: ['/b/', '/d/'], outgoing: ['/b/', '/c.html'], reciprocal: ['/b/'],
    broken: [], allIncoming: 3, allOutgoing: 3,
  });
  assert.deepEqual(graph.get('/b/').reciprocal, ['/a/']);
  assert.equal(graph.get('/b/').allIncoming, 1);
  assert.deepEqual(graph.get('/d/').incoming, []);
  assert.equal(graph.get('/d/').allIncoming, 1);
});

test('inert markup never counts; chrome and related cards count only in broad totals', () => {
  const chrome = ['nav', 'header', 'aside', 'footer', 'div class="locale-menu"', 'div id=lang-switcher',
    'div class="language-tabs"', 'div class=crumbs', 'div class=trail', 'ol aria-label=Breadcrumb',
    'section class="wrap related-grid"', 'div role=navigation'];
  const pages = {'/': chrome.map((tag, i) =>
    `<${tag}><div><div></div><a href="/${i}/">link</a></div></${tag.split(' ')[0]}>`).join('') + `
    <a class="related-card" href=/card/>Card</a>
    <h2 id="related">延伸阅读</h2><ul><li><a href="/more/">More</a></li></ul>
    <template><template></template><a href="/hidden/">Hidden</a></template>
    <!-- <a href="/hidden/"> --> <script>const x = '<a href="/missing/">';</script>
    <main><a data-href="/hidden/" href="/body/">Body</a></main>`};
  for (const slug of [...chrome.keys(), 'hidden', 'card', 'more', 'body']) pages[`/${slug}/`] = '';
  const page = fixture(pages).get('/');
  assert.deepEqual(page.outgoing, ['/body/']);
  assert.deepEqual(page.broken, []);
  assert.equal(page.allOutgoing, chrome.length + 3);
});

test('only missing internal pages are broken, including navigation targets', () => {
  const hrefs = ['#here', '?a=1', 'index.html', '/a', '/a/#top', 'mailto:test@example.org', 'tel:123',
    '//example.org.evil/a/', 'https://example.org:8080/x/', 'javascript:void(0)', 'https://[',
    '/file.PDF#test', 'img.svg?v=2', '/feed.xml', '../missing/#a', '/missing/?b', 'bad.html', 'gone'];
  const graph = fixture({'/a/': hrefs.map(h => `<a href="${h}">link</a>`).join('') +
    '<nav><a href="/gone/">gone</a></nav>'});
  assert.deepEqual(graph.get('/a/'), {incoming: [], outgoing: [], reciprocal: [],
    broken: ['/missing/', '/a/bad.html', '/a/gone', '/gone/'], allIncoming: 0, allOutgoing: 0});
});

test('offline sitemap inventory: one read per page, consistent edge totals', t => {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const inventory = sitemap(root);
  const paths = [...inventory.keys()];
  const reads = new Set();
  const start = performance.now();
  const graph = buildLinkGraph({origin: inventory.get('/').canonical, paths, read(url) {
    assert.ok(!reads.has(url));
    reads.add(url);
    return readFileSync(join(root, contentFile(url)), 'utf8');
  }});
  const ms = Math.round(performance.now() - start);
  assert.equal(graph.size, paths.length);
  assert.equal(reads.size, paths.length);
  const malaysia = graph.get('/coupons/malaysia/');
  assert.ok(malaysia.outgoing.includes('/guides/air-vs-sea-freight/'));
  assert.ok(!malaysia.outgoing.includes('/'));
  const totals = {incoming: 0, outgoing: 0, allIncoming: 0, allOutgoing: 0, broken: 0, reciprocal: 0};
  for (const node of graph.values()) {
    assert.ok(node.allIncoming >= node.incoming.length && node.allOutgoing >= node.outgoing.length);
    for (const key of Object.keys(totals)) totals[key] += node[key].length ?? node[key];
  }
  t.diagnostic(JSON.stringify({pages: graph.size, ms, ...totals}));
  assert.equal(totals.incoming, totals.outgoing);
  assert.equal(totals.allIncoming, totals.allOutgoing);
  assert.equal(totals.broken, 0);
});

test('translation switches are navigation, not contextual recommendations',()=>{
  const graph=fixture({'/a/':'<a class="translation-link" href="/en/a/">English</a><a hreflang="ja" href="/ja/a/">日本語</a>','/en/a/':'','/ja/a/':''});
  assert.deepEqual(graph.get('/a/').outgoing,[]);assert.equal(graph.get('/a/').allOutgoing,2);
});
