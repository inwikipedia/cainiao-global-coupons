import test from 'node:test';
import assert from 'node:assert/strict';
import { auditRoutes, inspectHtml } from './audit-routes.mjs';

const origin = 'https://example.test';
const link = href => `<a href="${href}">go</a>`;
const metadata = path => `<link href='${origin}${path}' rel='canonical'><meta content="${origin}${path}" property="og:url">`;
function scan(pages, homes = ['/']) {
  return auditRoutes({ origin, homes, paths: Object.keys(pages), read: path => metadata(path) + pages[path] });
}

test('static navigation and content count, not menus, scripts or footers', () => {
  const html = `<header><nav>${link('/top/')}</nav></header>
    <div class="extra locale-menu"><div>${link('/shortcut/')}</div><details>${link('/lang/')}</details></div>
    <nav class="language-tabs">${link('/tab/')}</nav>
    <script type="application/ld+json">${link('/script/')}</script>
    <!-- ${link('/comment/')} --><template>${link('/template/')}</template>
    <main><a title="x > y" href='/body/?x=1&amp;y=2'>text</a></main>
    <footer><div>${link('/footer/')}</div></footer>${link('/after/')}`;
  assert.deepEqual(inspectHtml(html).links, ['/top/', '/body/?x=1&y=2', '/after/']);
});

test('shortest paths per locale preserve standalone HTML and deduplicate inbound sources', () => {
  const { rows, errors, warnings } = scan({
    '/': link('/en/hub/post.html') + link('/guide/') + link('/quick/'),
    '/guide/': link('more/'), '/guide/more/': link('/quick/'), '/quick/': '',
    '/en/': link('hub/'), '/en/hub/': link('./post.html') + link(origin + '/en/hub/post.html#intro'),
    '/en/hub/post.html': link('#intro') + link('post.html'),
  }, ['/', '/en/']);
  assert.deepEqual(errors, []);
  assert.deepEqual(warnings, []);
  assert.equal(rows.get('/quick/').depth, 1);
  assert.equal(rows.get('/quick/').inbound, 2);
  assert.equal(rows.get('/en/hub/post.html').depth, 2);
  assert.equal(rows.get('/en/hub/post.html').inbound, 1);
});

test('self-links, footer and cross-language links cannot rescue orphans or disconnected cycles', () => {
  const { errors } = scan({
    '/': `<footer>${link('/about/')}</footer>`, '/en/': link('/about/'), '/about/': link('./'),
    '/a/': link('/b/'), '/b/': link('/a/'),
  }, ['/', '/en/']);
  assert.equal(errors.length, 3);
  assert.match(errors.join('\n'), /\/about\/ 无同语言入链/);
  assert.equal(errors.filter(item => item.includes('不可达')).length, 3);
});

test('definite variants and unknown routes block; assets and external URLs are ignored', () => {
  const { errors } = scan({
    '/': ['/a', '/a/index.html', '/A/', '/a//', 'http://example.test/a/', '/gone/', '/data.json',
      'https://other.test/a/', 'mailto:info@example.test'].map(link).join(''), '/a/': '',
  });
  assert.equal(errors.filter(item => item.includes('非规范链接')).length, 5);
  assert.equal(errors.length, 6);
  assert.match(errors.join('\n'), /gone/);
});

test('deep paths and unusual parameters only warn; tool preselection is functional', () => {
  const { errors, warnings } = scan({
    '/': link('/tools/calc/?to=abc'), '/tools/calc/': link('/b/?utm_source=test'),
    '/b/': link('/c/'), '/c/': link('/d/'), '/d/': '',
  });
  assert.deepEqual(errors, []);
  assert.equal(warnings.length, 2);
  assert.match(warnings.join('\n'), /utm_source/);
  assert.match(warnings.join('\n'), /4 跳/);
});

test('canonical and og:url must each exist exactly once and match the sitemap URL', () => {
  for (const html of ['', metadata('/other/'), metadata('/') + metadata('/')]) {
    const { errors } = auditRoutes({ origin, paths: ['/'], homes: ['/'], read: () => html });
    assert.equal(errors.length, 2);
    assert.match(errors[0], /canonical/);
    assert.match(errors[1], /og:url/);
  }
});

test('missing home, duplicate sitemap entries and unreadable files block', () => {
  const { errors } = auditRoutes({ origin, paths: ['/', '/'], homes: ['/', '/en/'], read() { throw Error('missing file'); } });
  assert.equal(errors.length, 3);
  assert.match(errors.join('\n'), /missing file/);
});
