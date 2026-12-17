(() => {
  const language = document.body.dataset.history;
  const translations = language && JSON.parse(language);
  const t = (zh, en, key) => translations ? translations[key] : document.documentElement.lang.startsWith('zh') ? zh : en;
  const prefix = 'shipping-tools:v1:';
  const unavailable = t('浏览器本地存储不可用，仍可正常计算。', 'Browser storage is unavailable. You can still calculate.', 'storage');
  const element = (tag, text = '') => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  function button(label, action) {
    const node = element('button', label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  function refresh(field) {
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function remember(select) {
    const requested = new URLSearchParams(location.search).get('to');
    const chosen = [...select.options].find(o=>o.dataset.guide?.endsWith(`/coupons/${requested}/`));
    const key = prefix + 'destination';
    const row = element('div');
    row.className = 'th-destination';
    const status = element('span');
    status.setAttribute('role', 'status');
    const clear = button(t('清除记忆', 'Forget destination', 'clear'), () => {
      try {
        localStorage.removeItem(key);
        show('');
      } catch { status.textContent = unavailable; }
    });
    row.append(status, clear);
    const label = select.closest('label');
    if (select.id === 'st-country') label.after(row);
    else label.closest('.fields').after(row);

    function show(value) {
      const option = [...select.options].find(item => item.value === value);
      status.textContent = option ? t('常用目的地：', 'Remembered: ', 'choose') + ' ' + option.textContent
        : translations ? '' : t('选择后将在此浏览器记住目的地。', 'Your next selection will be remembered in this browser.', 'local');
      clear.hidden = !option;
      return option;
    }
    function load(apply) {
      try {
        const option = show(localStorage.getItem(key));
        if (apply && option) {
          select.value = option.value;
          refresh(select);
        }
      } catch {
        clear.hidden = true;
        status.textContent = unavailable;
      }
    }
    load(!chosen);
    if (chosen) { select.value = chosen.value; refresh(select); }
    select.addEventListener('change', () => {
      try {
        localStorage.setItem(key, select.value);
        show(select.value);
      } catch { status.textContent = unavailable; }
    });
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) load(false);
    });
  }

  // Only known calculator inputs are eligible. Never persist page text or free-form fields.
  const routes = ['A', 'B'].flatMap(id => ['weight', 'fees', 'base', 'price', 'step', 'rate', 'limit', 'discount'].map(name => id + name));
  const boxes = ['a', 'b'].flatMap(id => ['Kg', 'L', 'W', 'H'].map(name => id + name));
  const names = {
    'shipping-calculator': ['currency', ...routes],
    'discount-calculator': ['destination', 'amount'],
    'volumetric-weight': ['length', 'width', 'height', 'divisor'],
    'chargeable-weight': ['length', 'width', 'height', 'divisor', 'kg', 'step'],
    'consolidation-calculator': [...boxes, 'mergedL', 'mergedW', 'mergedH', 'divisor', 'step', 'quoteA', 'quoteB', 'quoteMerged', 'serviceFee'],
    'repacking-calculator': [...boxes, 'divisor', 'step'],
    'cbm-calculator': ['boxL', 'boxW', 'boxH', 'count'],
    'unit-converter': ['mass', 'massUnit', 'length', 'lengthUnit', 'volume', 'volumeUnit'],
  };

  function history(form, slug) {
    if (!Object.hasOwn(names, slug)) return;
    const key = prefix + slug;
    const fields = names[slug].map(name => form.querySelector(`input[type=number][name="${name}"], select[name="${name}"]`));
    if (fields.some(field => !field)) return;
    const date = new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: 'short', timeStyle: 'short' });
    const panel = element('section');
    panel.className = 'th-history';
    const header = element('div');
    const save = button(t('保存本次计算', 'Save calculation', 'save'), add);
    header.append(element('h2', t('最近计算', 'Recent calculations', 'history')), save);
    const status = element('div');
    status.setAttribute('role', 'status');
    const list = element('ol');
    panel.append(header, element('p', t('仅保存在此浏览器，每个工具最多 5 条。恢复会替换当前输入。',
      'Saved only in this browser, up to 5 per tool. Restoring replaces current inputs.', 'local')), status, list);
    form.after(panel);

    // Validate saved values against current constraints without touching the live form.
    const checks = fields.map(field => field.cloneNode(true));
    function valid(entry) {
      if (!Number.isSafeInteger(entry?.time) || entry.time <= 0 || entry.time > 8640000000000000 || !entry.values) return false;
      return checks.every(field => {
        const value = entry.values[field.name];
        if (typeof value !== 'string' || value.length > 64) return false;
        field.value = value;
        return field.value === value && field.validity.valid;
      });
    }
    function read() {
      const raw = localStorage.getItem(key);
      if (!raw || raw.length > 32000) return [];
      try {
        const entries = JSON.parse(raw);
        return Array.isArray(entries) ? entries.filter(valid).slice(0, 5) : [];
      } catch { return []; }
    }
    function summary(v) {
      switch (slug) {
        case 'shipping-calculator': return `A: ${v.Aweight} kg · ${v.currency} ${v.Aprice} / B: ${v.Bweight} kg · ${v.currency} ${v.Bprice}`;
        case 'discount-calculator': return `${[...fields[0].options].find(o => o.value === v.destination).textContent} · CNY ${v.amount}`;
        case 'cbm-calculator': return `${v.boxL} × ${v.boxW} × ${v.boxH} cm × ${v.count}`;
        case 'unit-converter': return `${v.mass} ${v.massUnit} · ${v.length} ${v.lengthUnit} · ${v.volume} ${v.volumeUnit}`;
        case 'consolidation-calculator': return `${v.aKg} + ${v.bKg} kg · ${v.mergedL} × ${v.mergedW} × ${v.mergedH} cm`;
        case 'repacking-calculator': return `${v.aL} × ${v.aW} × ${v.aH} → ${v.bL} × ${v.bW} × ${v.bH} cm`;
        default: return `${v.length} × ${v.width} × ${v.height} cm · ÷ ${v.divisor}${v.kg ? ` · ${v.kg} kg` : ''}`;
      }
    }
    function restore(entry) {
      const currency = form.querySelector('select[name=currency]');
      if (currency && currency.value !== entry.values.currency) {
        // Changing currency clears prices, so switch it before filling the amounts.
        currency.value = entry.values.currency;
        currency.dispatchEvent(new Event('change', { bubbles: true }));
      }
      for (const field of fields) field.value = entry.values[field.name];
      refresh(fields[0]);
      if (form.dataset.mcReady === 'true') form.requestSubmit();
      status.textContent = t('已恢复并重新计算。', 'Restored and recalculated.', 'restore');
      fields[0].focus();
    }
    function render(entries) {
      list.replaceChildren();
      for (const entry of entries) {
        const row = element('li');
        const info = element('div', summary(entry.values));
        info.append(element('small', date.format(entry.time)));
        row.append(info, button(t('恢复', 'Restore', 'restore'), () => restore(entry)),
          button(t('删除', 'Delete', 'remove'), () => {
            update(items => items.filter(item => item.time !== entry.time), t('已删除。', 'Deleted.', 'remove'));
            save.focus();
          }));
        list.append(row);
      }
    }
    function update(change, message = '') {
      try {
        let items = read();
        if (change) {
          items = change(items);
          if (items.length) localStorage.setItem(key, JSON.stringify(items));
          else localStorage.removeItem(key);
        }
        render(items);
        status.textContent = message;
      } catch { status.textContent = unavailable; }
    }
    function add() {
      const invalid = fields.find(field => !field.validity.valid);
      if (invalid) {
        status.textContent = translations ? invalid.validationMessage : t('请先检查输入。', 'Check your inputs before saving.');
        invalid.reportValidity();
        return;
      }
      const values = Object.fromEntries(fields.map(f => [f.name, f.type === 'number' && f.value ? String(f.valueAsNumber) : f.value]));
      const entry = { time: Date.now(), values };
      if (!valid(entry)) return;
      update(items => [entry, ...items.filter(item => !fields.every(f => item.values[f.name] === values[f.name]))].slice(0, 5),
        t('已保存。', 'Saved.', 'saved'));
    }
    update();
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) update();
    });
  }

  function init() {
    const select = document.querySelector('#st-country, .tool-form select[name=destination]');
    if (select) remember(select);
    const form = document.querySelector('.tool-form[data-basic], .tool-form[data-extra], .workspace .my-calculator form');
    if (form) history(form, form.dataset.basic || form.dataset.extra || 'shipping-calculator');
  }
  if (document.readyState === 'complete') init();
  else document.addEventListener('DOMContentLoaded', init, { once: true });
})();
