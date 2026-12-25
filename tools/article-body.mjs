// The caller supplies translated copy and expands all tokens except guide links.
export function renderArticleBody(g, key, ui, esc, resolveGuide, after='', figure='', links=()=>'') {
  const targets = new Map();
  function guide(slug) {
    if (!targets.has(slug)) {
      const target = resolveGuide(slug);
      if (!target?.title || !target.href || !/^https?:$/.test(new URL(target.href, 'https://local.invalid/').protocol)) {
        throw new Error(`Invalid guide link from ${key}:${g.slug} to ${slug}`);
      }
      targets.set(slug, target);
    }
    return targets.get(slug);
  }

  // A heading is also used inside a TOC anchor, where links must be plain text.
  function inline(text, link = true) {
    return esc(String(text))
      .replace(/\*\*(.+?)\*\*/gs, '<strong>$1</strong>')
      .replace(/\{\{guide:([a-z0-9-]+)\}\}/g, (_, slug) => {
        const { href, title, lang } = guide(slug);
        return link ? `<a href="${esc(href)}"${lang?' lang="en"':''}>${esc(title)}</a>` : esc(title);
      });
  }

  function list(tag, items, emphasize=false) {
    if (!items?.length) return '';
    return `<${tag}>${items.map((item,i) => `<li>${emphasize && i===0 && !item.includes('**') ? `<strong>${inline(item)}</strong>` : inline(item)}</li>`).join('')}</${tag}>`;
  }

  function table({ caption, head, rows, englishColumn }) {
    const columns = head.map(cell => `<th scope="col">${inline(cell)}</th>`).join('');
    const body = rows.map(row => `<tr>${row.map((cell, i) => i === 0
      ? `<th scope="row">${inline(cell)}</th>`
      : `<td${i === englishColumn ? ' lang="en" dir="ltr"' : ''}>${inline(cell)}</td>`).join('')}</tr>`).join('\n');
    return `<div class="data-table-wrap" tabindex="0"><table class="data-table">${caption ? `<caption>${inline(caption)}</caption>` : ''}<thead><tr>${columns}</tr></thead><tbody>${body}</tbody></table></div>`;
  }

  const toc = [];
  const sections = g.sections.map((s, i) => {
    const id = `s${i + 1}`;
    toc.push(`<li><a href="#${id}">${inline(s.h, false)}</a></li>`);
    const blocks = [
      `<h2 id="${id}">${inline(s.h)}</h2>`,
      ...(s.p || []).map(p => `<p>${inline(p)}</p>`),
      list('ul', s.ul),
      list('ol', s.ol),
    ];
    if (s.table) blocks.push(table(s.table));
    if (s.codeTable) {
      blocks.push(table({caption:s.codeTable.caption,head:[ui.choose,ui.codes],rows:ui.codeRows}));
    }
    if (s.note) {
      const type = ['tip', 'warn'].includes(s.note.type) ? ` ${s.note.type}` : '';
      blocks.push(`<div class="callout${type}" role="note">${inline(s.note.text)}</div>`);
    }
    blocks.push(links(i+1));
    return `<section aria-labelledby="${id}">${blocks.filter(Boolean).join('\n')}</section>`;
  });

  const takeaways = g.takeaways?.length ? `<div class="takeaways">${list('ul', g.takeaways,true)}</div>` : '';
  return `<div class="wrap guide-layout" lang="${esc(key)}" dir="${key === 'ar' || key === 'ur' ? 'rtl' : 'ltr'}">
<nav class="toc"><ol>${toc.join('\n')}</ol></nav>
<div class="guide-body">${takeaways}${figure}
<div class="prose">${sections.join('\n')}</div>${after}
</div>
</div>`;
}
