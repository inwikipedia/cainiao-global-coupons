(() => {
  const factors = {
    mass: { kg: 1, lb: 0.45359237, oz: 0.45359237 / 16, g: 0.001 },
    length: { in: 0.0254, cm: 0.01, ft: 0.3048, m: 1 },
    volume: { 'm³': 1, 'ft³': 0.3048 ** 3, L: 0.001 },
  };

  function setup(form) {
    const zh = form.lang === 'zh';
    const fields = [...form.querySelectorAll('input:not([data-cny]), select')];
    const outputs = form.querySelectorAll('.results strong:not([data-cost])');
    const quotes = [...form.querySelectorAll('[data-cny]')];
    const costs = form.querySelectorAll('[data-cost]');
    const error = form.querySelector('[data-error]');
    const format = new Intl.NumberFormat(zh ? 'zh-CN' : 'en-US', { maximumSignificantDigits: 8 });
    const show = (value, unit) => `${format.format(value)} ${unit}`;
    const kg = value => show(value, 'kg');
    const difference = (a, b) => Math.abs(a - b) <= Number.EPSILON * 8 * Math.max(a, b) ? 0 : a - b;

    function calculate(values) {
      const sizes = key => [...'LWH'].map(axis => values[key + axis]);
      const bill = (key, weight = values[key + 'Kg']) =>
        globalThis.shippingMath.weight(weight, ...sizes(key), values.divisor, values.step);
      switch (form.dataset.extra) {
        case 'consolidation-calculator': {
          const a = bill('a').chargeable;
          const b = bill('b').chargeable;
          const actual = values.aKg + values.bKg;
          const merged = bill('merged', actual).chargeable;
          return [a, b, a + b, actual, merged, difference(a + b, merged)].map(kg);
        }
        case 'repacking-calculator': {
          const a = bill('a');
          const b = bill('b');
          const saved = difference(a.chargeable, b.chargeable);
          return [...[a.volume, b.volume, a.chargeable, b.chargeable, saved].map(kg),
            `${format.format(saved / a.chargeable * 100)}%`];
        }
        case 'cbm-calculator': {
          const [l, w, h] = sizes('box');
          const single = l * w * h / 1e6;
          const total = single * values.count;
          return [show(single, 'm³'), show(total, 'm³'), show(total / factors.volume.L, 'L'), show(total / factors.volume['ft³'], 'ft³')];
        }
        case 'unit-converter':
          return Object.entries(factors).flatMap(([key, units]) => {
            const source = units[values[key + 'Unit']];
            return Object.entries(units).map(([unit, factor]) =>
              values[key] == null ? '—' : show(values[key] * (source / factor), unit));
          });
        default: return [];
      }
    }

    function updateCosts() {
      const invalid = quotes.find(field => !field.validity.valid);
      const ready = !invalid && quotes.every(field => field.value !== '');
      let totals = [];
      if (ready) {
        // Add and subtract integer fen, not floating-point yuan.
        const cents = Object.fromEntries(quotes.map(field => [field.name, Math.round(field.valueAsNumber * 100)]));
        const separate = cents.quoteA + cents.quoteB;
        const merged = cents.quoteMerged + cents.serviceFee;
        totals = [separate, merged, separate - merged];
      }
      costs.forEach((node, i) => { node.textContent = ready ? `CNY ${(totals[i] / 100).toFixed(2)}` : '—'; });
      if (!invalid) return '';
      const label = invalid.parentElement.firstChild.textContent;
      if (!['zh','en'].includes(form.lang)) return `${label}: ${invalid.validationMessage}`;
      return zh ? `${label}：请输入 0 至 ${invalid.max} 之间的金额，最多两位小数。`
        : `${label}: enter an amount from 0 to ${invalid.max} with up to two decimal places.`;
    }

    function update() {
      const values = {};
      let message = '';
      for (const field of fields) {
        if (!field.validity.valid) {
          const label = field.parentElement.firstChild.textContent;
          if (!['zh','en'].includes(form.lang)) { message ||= `${label}: ${field.validationMessage}`; continue; }
          const kind = field.step === '1' ? (zh ? '整数' : 'an integer') : (zh ? '数值' : 'a number');
          message ||= zh ? `${label}：请输入 ${field.min} 至 ${field.max} 之间的${kind}。`
            : `${label}: enter ${kind} from ${field.min} to ${field.max}.`;
        } else {
          values[field.name] = field.type === 'number' ? field.valueAsNumber :
            field.name === 'step' ? Number(field.value) : field.value;
        }
      }
      let results = [];
      if (!message || form.dataset.extra === 'unit-converter') {
        try {
          results = calculate(values);
        } catch (err) {
          if (!(err instanceof RangeError) && globalThis.shippingMath?.weight) throw err;
          message = zh ? '无法计算，请检查输入或刷新页面。' : 'Unable to calculate. Check your inputs or reload the page.';
        }
      }
      if (quotes.length) {
        const costError = updateCosts();
        message ||= costError;
      }
      error.hidden = !message;
      error.textContent = message;
      outputs.forEach((node, i) => { node.textContent = results[i] ?? '—'; });
    }
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    window.addEventListener('pageshow', update);
    update();
  }

  function init() {
    document.querySelectorAll('.tool-form[data-extra]').forEach(setup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
