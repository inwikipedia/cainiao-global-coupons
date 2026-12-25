import { readFileSync } from 'node:fs';

const read = file => JSON.parse(readFileSync(new URL(`../content/${file}.json`, import.meta.url), 'utf8'));
const languages = new Map(read('languages').filter(({key}) => key !== 'zh' && key !== 'en').map(item => [item.key, item]));
const translations = new Map();
export function dictionary(lang) {
  if (!languages.has(lang)) throw new RangeError(`Unknown tool locale: ${lang}`);
  if (!translations.has(lang)) translations.set(lang, read(`local-tools/${lang}`));
  return translations.get(lang);
}

export function toolText(lang) {
  return dictionary(lang).catalog;
}

export function renderLocalTool(slug, lang, site, esc) {
  const t = dictionary(lang);
  if (!slug || slug === 'shipping-calculator' || !Object.hasOwn(t.catalog, slug)) return '';
  const { path, hreflang } = languages.get(lang);
  // Localize display text only. Number inputs and option values use HTML decimal points.
  const format = new Intl.NumberFormat(hreflang);
  const vol = t.catalog['volumetric-weight'].title;
  const billed = t.catalog['chargeable-weight'].title;
  const measure = (label, unit) => `${label} <bdi>(${unit})</bdi>`;
  const pair = (a, b) => `${a} · ${b}`;
  const minus = (a, b) => `<bdi dir="ltr"><bdi>${a}</bdi> − <bdi>${b}</bdi></bdi>`;
  const number = (name, label, value, min = 0.001, max = 10000, step = 'any', hint = '') =>
    `<label><span>${label}</span><input type="number" inputmode="${step === 1 ? 'numeric' : 'decimal'}" name="${name}" min="${min}" max="${max}" step="${step}" value="${value}" placeholder="${hint}" required></label>`;
  const select = (name, label, options) => `<label>${label}<select name="${name}">${options.map(([v, text]) => `<option value="${v}">${text}</option>`).join('')}</select></label>`;
  const rounding = extra => select('step', t.rounding, (extra ? [0.5, 1, 0.1, 0] : [0, 0.1, 0.5, 1]).map(n => [n, n ? `${format.format(n)} kg` : t.none]));
  const dimensions = (key, sizes, hints = []) => [t.length, t.width, t.height].map((label, i) =>
    number(key ? key + 'LWH'[i] : ['length', 'width', 'height'][i], measure(label, 'cm'), sizes[i], 0.001, 10000, 'any', hints[i])).join('');
  const heading = label => `<h2>${label}</h2>`;
  const box = (key, label, weight, sizes) => heading(label) + number(key + 'Kg', measure(t.actual, 'kg'), weight) + dimensions(key, sizes);
  const divisor = max => number('divisor', measure(t.divisor, 'cm³/kg'), 6000, 1, max);
  const billing = divisor(1000000) + rounding(true);
  const quote = (key, label) => `<label><span>${measure(label, 'CNY')}</span><input type="number" name="${key}" inputmode="decimal" min="0" max="10000000" step="0.01" data-cny></label>`;
  const formula = `<bdi dir="ltr"><bdi>${vol}</bdi> = <bdi>${t.length}</bdi> × <bdi>${t.width}</bdi> × <bdi>${t.height}</bdi> ÷ <bdi>${t.divisor}</bdi></bdi>`;
  const result = (label, attribute = '') => `<span>${label} <strong${attribute} dir="ltr">—</strong></span>`;
  function form(kind, fields, results, note, offer = '') {
    const basic = kind === 'basic';
    return `<div class="tool-form" data-${kind}="${slug}" lang="${hreflang}" data-local-tool
      data-invalid="${esc(t.invalid)}" data-integer="${esc(t.integer)}" data-decimals="${esc(t.decimals)}">
${basic ? '' : `      <p>${t.sample}</p>`}
      <div class="fields">${fields}</div>
      <p class="tool-error" role="status"${basic ? '' : ' data-error hidden'}></p>
      <div class="results" aria-live="polite">${results}</div>
      <p>${note}</p>${offer}
    </div>
    <noscript>${t.noscript}</noscript>
    <script defer src="/assets/${kind}-tools.js"></script>
    <script defer src="/assets/local-tools.js"></script>`;
  }
  const extraResults = labels => labels.map(label => result(label)).join('');
  switch (slug) {
    case 'discount-calculator': {
      const options = site.destinations.map(d => `<option value="${esc(d.code)}" data-guide="${path}coupons/${esc(d.slug)}/">${esc(d[lang])}</option>`).join('');
      return form('basic', `<label>${t.destination}<select name="destination">${options}</select></label>` +
        number('amount', measure(t.fee, 'CNY'), '', 0.01, 9999999, 0.01, lang === 'es' ? '500,00' : '500.00'),
        result(t.afterDiscount, ' data-result="total"') + result(t.saved, ' data-result="saved"'),
        t.discountNote,
        `<div class="offer"><code dir="ltr"></code><button type="button" class="copy" data-copy="">${t.copy}</button><a data-guide-link>${t.how} →</a></div>`);
    }
    case 'volumetric-weight':
    case 'chargeable-weight': {
      const charge = slug === 'chargeable-weight';
      return form('basic', dimensions('', ['', '', ''], [40, 30, 25]) + divisor(10000) +
        (charge ? number('kg', measure(t.actual, 'kg'), '', 0.001, 10000, 'any', '3') + rounding(false) : ''),
        result(vol, ' data-result="volume"') + (charge ? result(billed, ' data-result="chargeable"') : ''),
        `${formula}<br><bdi dir="ltr">40 × 30 × 25 ÷ 6000 = 5 kg</bdi>${charge ? `<br>${t.rule}` : ''}`);
    }
    case 'consolidation-calculator': {
      const difference = minus(t.separate, t.merged);
      const fields = box('a', pair(t.box, 'A'), 1.2, [30, 20, 15]) + box('b', pair(t.box, 'B'), 0.9, [30, 20, 12]) +
        heading(t.merged) + dimensions('merged', [30, 20, 24]) + billing + heading(measure(t.quote, 'CNY')) +
        quote('quoteA', pair(t.quote, 'A')) + quote('quoteB', pair(t.quote, 'B')) + quote('quoteMerged', pair(t.quote, t.merged)) + quote('serviceFee', t.service);
      const weights = [pair(billed, 'A'), pair(billed, 'B'), pair(billed, t.separate), pair(t.actual, t.merged), pair(billed, t.merged), pair(billed, difference)];
      const costs = [pair(t.total, t.separate), pair(t.total, t.merged), pair(t.difference, difference)];
      return form('extra', fields, extraResults(weights) + costs.map(label => result(measure(label, 'CNY'), ' data-cost')).join(''),
        `${t.optional} ${t.mergeNote}<br>${formula}<br>${t.rule}`);
    }
    case 'repacking-calculator':
      return form('extra', box('a', t.before, 3, [50, 40, 30]) + box('b', t.after, 2.8, [40, 30, 25]) + billing,
        extraResults([pair(vol, t.before), pair(vol, t.after), pair(billed, t.before), pair(billed, t.after), t.reduction, measure(t.reduction, '%')]),
        `${t.repackNote}<br>${formula}<br>${t.rule}`);
    case 'cbm-calculator':
      return form('extra', dimensions('box', [60, 40, 50]) + number('count', t.count, 10, 1, 1000000, 1),
        extraResults([pair(t.volume, t.box), measure(t.total, 'm³'), measure(t.total, 'L'), measure(t.total, 'ft³')]),
        `${t.cbmNote}<br><bdi dir="ltr">CBM = <bdi>${t.length}</bdi> × <bdi>${t.width}</bdi> × <bdi>${t.height}</bdi> × <bdi>${t.count}</bdi> ÷ ${format.format(1000000)}</bdi>`);
    case 'unit-converter': {
      const groups = [
        ['mass', t.weight, [['kg', t.kg], ['lb', t.lb], ['oz', t.oz], ['g', t.g]]],
        ['length', t.length, [['in', t.in], ['cm', t.cm], ['ft', t.ft], ['m', t.m]]],
        ['volume', t.volume, [['m³', t.m3], ['ft³', t.ft3], ['L', t.litre]]],
      ];
      const fields = groups.map(([name, label, units]) => number(name, label, 1, 0, 1e12) +
        select(name + 'Unit', pair(label, t.unit), units.map(([symbol, text]) => [symbol, `${text} (${symbol})`]))).join('');
      return form('extra', fields, extraResults(groups.flatMap(([, , units]) => units.map(([, text]) => text))), `${t.unitNote} <bdi>1 m³ = 1 CBM</bdi>`);
    }
  }
}
