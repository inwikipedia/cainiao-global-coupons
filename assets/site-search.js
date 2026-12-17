(() => {
  'use strict';
  const roots = document.querySelectorAll('[data-site-search]');
  const local = window.CainiaoLocalSearch;
  if (!roots.length || (!local && !window.CainiaoSearchIndex?.length)) return;

  const english = /^en\b/i.test(document.documentElement.lang) || location.pathname.startsWith('/en/');
  const lang = english ? 'en' : 'zh';
  const t = (zh, en) => english ? en : zh;
  const categories = {
    guides: ['攻略', 'Guides', '指南'],
    tools: ['工具', 'Tools', '计算器 calculator'],
    coupons: ['国家与优惠码', 'Destinations & codes', '目的地 收货地 集运 优惠券 折扣码 国家 地区 coupon promo code discount country shipping'],
    help: ['帮助', 'Help', '']
  };
  const normalize = text => text.normalize('NFKC').toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const pages = local ? local.pages.map(p=>({
    ...p, titles:normalize(p.title), aliases:normalize(p.words), code:p.code.toLowerCase() || undefined,
    text:normalize([p.title,p.words,p.code,p.href,p.category].join(' '))
  })) : window.CainiaoSearchIndex.map(page => {
    const locale = page[lang] ? lang : (english ? 'zh' : 'en');
    const titles = normalize([page.zh, page.en].join(' '));
    const aliases = normalize(page.keywords || '');
    return {
      title: page[locale], locale, code: page.code?.toLowerCase(), titles, aliases,
      href: (locale === 'en' ? '/en' : '') + page.path,
      category: categories[page.type][Number(english)],
      text: normalize([titles, aliases, page.code, page.path, ...categories[page.type]].join(' '))
    };
  });

  // Avoid matching short country codes like US inside Australia or Russia.
  function contains(text, term) {
    return /^[a-z]{1,2}$/.test(term) ? ` ${text} `.includes(` ${term} `) : text.includes(term);
  }
  function search(query) {
    const terms = query.replace(/(优惠码|折扣码|优惠券|攻略|工具|指南|计算器|帮助)/g, ' $1 ')
      .match(/[a-z0-9]+|[^a-z0-9 ]+/g);
    const compact = query.replaceAll(' ', '');
    const matches = [];
    for (const page of pages) {
      let score = contains(page.titles, query) ? 20 : 0;
      if (page.code && /^(优惠码|优惠券|折扣码|promo code|coupon code|coupon|codes?)$/.test(query)) score += 35;
      if (page.code === compact) score += 100;
      else if (!terms.every(term => contains(page.text, term))) continue;
      for (const term of terms) {
        if (page.code?.startsWith(term)) score += 40;
        if (contains(page.titles, term)) score += 10;
        if (page.code && contains(page.aliases, term)) score += 25;
      }
      matches.push({ page, score });
    }
    return matches.sort((a, b) => b.score - a.score);
  }

  function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }
  roots.forEach((root, index) => {
    const label = element('label', local?.search ?? t('全站搜索', 'Search this site'));
    const input = element('input');
    input.type = 'search';
    input.autocomplete = 'off';
    input.placeholder = local?.placeholder ?? t('搜索攻略、工具、国家、优惠码或帮助', 'Guides, tools, countries, codes or help');
    input.id = `site-search-${index}`;
    label.htmlFor = input.id;
    const status = element('div');
    status.setAttribute('role', 'status');
    const list = element('ul');
    list.id = `${input.id}-results`;
    input.setAttribute('aria-controls', list.id);
    root.replaceChildren(label, input, status, list);

    function update() {
      const query = normalize(input.value);
      const matches = query ? search(query) : [];
      list.replaceChildren();
      status.textContent = !query ? '' : matches.length
        ? local ? String(matches.length) : t(`${matches.length} 条结果`, `${matches.length} result${matches.length === 1 ? '' : 's'}`)
        : local?.noResults ?? t('未找到结果，请试试其他关键词或优惠码。', 'No results. Try another keyword or promo code.');
      for (const { page } of matches) {
        const item = element('li');
        const link = element('a');
        link.href = page.href;
        const title = element('span', page.title);
        title.lang = page.locale;
        link.append(element('small', page.category), title);
        if (page.code) link.append(element('code', page.code.toUpperCase()));
        item.append(link);
        list.append(item);
      }
      list.scrollTop = 0;
    }
    input.addEventListener('input', event => { if (!event.isComposing) update(); });
    input.addEventListener('compositionend', update);
    root.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        input.value = '';
        update();
        input.focus();
      } else if (event.key === 'Enter' && event.target === input) {
        event.preventDefault();
        list.querySelector('a')?.click();
      } else if (list.childElementCount && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        const down = event.key === 'ArrowDown';
        const item = event.target.closest('li');
        const next = event.target === input ? (down ? list.firstChild : list.lastChild)
          : (down ? item.nextElementSibling : item.previousElementSibling);
        (next?.firstChild || input).focus();
      }
    });
  });
})();
