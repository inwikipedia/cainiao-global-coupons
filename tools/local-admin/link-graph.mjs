// Scan generated static HTML, not a live DOM. Keep the two link scopes in one
// pass so a navigation link never masks a later editorial link to the same URL.
const voidTag = /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/;
const chromeTag = /^(?:nav|header|footer|aside)$/;
const chromeName = /(?:^|[\s_-])(?:nav|navigation|header|footer|breadcrumbs?|crumbs?|trail|related|translation|languages?|lang|locales?)(?=$|[\s_-])/i;
const token = /<!--[\s\S]*?-->|<(script|style|textarea|title|iframe)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>[\s\S]*?<\/\1\s*>|<(\/?)([a-z][\w:-]*)((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi;
const attribute = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

function scan(html, visit) {
  const stack = [];
  let inert = false, chrome = false, relatedList = false;
  for (const [, , closing, name, attrs] of html.matchAll(token)) {
    if (!name) continue; // comment or raw text
    const tag = name.toLowerCase();
    if (closing) {
      let i = stack.length - 1;
      while (i >= 0 && stack[i].tag !== tag) i--;
      if (i < 0) continue;
      ({inert, chrome} = stack[i]);
      // Standalone zh-guides use <h2 id="related"> followed by a sibling list.
      relatedList = tag === 'h2' && stack[i].related;
      stack.length = i;
      continue;
    }
    const parent = {tag, inert, chrome};
    inert ||= tag === 'template' || tag === 'head';
    chrome ||= chromeTag.test(tag) || (relatedList && (tag === 'ul' || tag === 'ol'));
    relatedList = false;
    let href;
    if (!inert && (tag === 'a' || (!chrome && /class|id|aria-label|role/i.test(attrs)))) {
      attribute.lastIndex = 0;
      let match;
      while ((match = attribute.exec(attrs))) {
        const key = match[1].toLowerCase(), value = match[2] ?? match[3] ?? match[4] ?? '';
        if (key === 'hreflang' && tag === 'a') chrome = true;
        if (key === 'href') href ??= value;
        if (key === 'id' && value === 'related') parent.related = true;
        if (key === 'class' || key === 'id' || key === 'aria-label' || key === 'role') {
          chrome ||= chromeName.test(value);
        }
      }
    }
    if (tag === 'a' && href) visit(href, !chrome);
    if (voidTag.test(tag)) ({inert, chrome} = parent);
    else stack.push(parent);
  }
}

function internalPath(raw, base, origin, graph) {
  const href = raw.trim();
  if (!href || href.startsWith('#') || href.startsWith('?')) return;
  let url;
  try {
    url = new URL(href.replaceAll('&amp;', '&'), base);
  } catch {
    return;
  }
  if (url.origin !== origin || !/^https?:$/.test(url.protocol)) return;
  const path = url.pathname;
  if (graph.has(path)) return path;
  if (path.endsWith('/index.html') && graph.has(path.slice(0, -10))) return path.slice(0, -10);
  if (graph.has(path + '/')) return path + '/';
  if (!/\.[^/]+$/.test(path) || /\.html?$/i.test(path)) return path;
}

export function buildLinkGraph({origin, paths, read}) {
  origin = new URL(origin).origin;
  const graph = new Map();
  for (const path of paths) {
    graph.set(path, {incoming: [], outgoing: [], broken: [], reciprocal: [], allIncoming: 0, allOutgoing: 0});
  }
  for (const [source, page] of graph) {
    const base = origin + source;
    const all = new Set(), body = new Set(), broken = new Set();
    scan(read(source), (href, contextual) => {
      const path = internalPath(href, base, origin, graph);
      if (!path || path === source) return;
      const target = graph.get(path);
      if (!target) {
        broken.add(path);
        return;
      }
      if (!all.has(path)) {
        all.add(path);
        target.allIncoming++;
      }
      if (contextual && !body.has(path)) {
        body.add(path);
        target.incoming.push(source);
      }
    });
    page.allOutgoing = all.size;
    page.outgoing = [...body];
    page.broken = [...broken];
  }
  for (const page of graph.values()) {
    const incoming = new Set(page.incoming);
    page.reciprocal = page.outgoing.filter(path => incoming.has(path));
  }
  return graph;
}
