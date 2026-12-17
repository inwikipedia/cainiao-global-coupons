(() => {
  // Loaded after the calculator. Keep its arithmetic, validation and event handling intact.
  const form = document.querySelector('[data-local-tool]');
  if (!form) return;
  const locale = form.lang === 'es' ? 'es-US' : form.lang;
  const number = new Intl.NumberFormat(locale, { maximumSignificantDigits: 8 });
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CNY', currencyDisplay: 'code' });
  const error = form.querySelector('.tool-error');
  const amounts = form.querySelectorAll('[data-cost], [data-result=total], [data-result=saved]');
  const extra = form.hasAttribute('data-extra');
  const measures = form.querySelectorAll('[data-extra] .results strong:not([data-cost])');

  function localize() {
    if (error.textContent) {
      const field = form.querySelector('input:invalid');
      const messages = [form.dataset.invalid];
      if (field) {
        const label = field.closest('label');
        let previous = label.previousElementSibling;
        while (previous && previous.tagName !== 'H2') previous = previous.previousElementSibling;
        if (previous && !field.hasAttribute('data-cny')) messages.push(previous.textContent);
        messages.push(label.textContent, `${number.format(field.min)} – ${number.format(field.max)}`);
        if (field.step === '1') messages.push(form.dataset.integer);
        if (field.step === '0.01') messages.push(form.dataset.decimals);
      }
      error.textContent = messages.join(' · ');
    }
    // extra-tools emits en-US numbers with a separate unit; basic-tools already localizes kg.
    for (const output of measures) {
      const match = /^(-?(?:[1-9]\d{0,2}(?:,\d{3})+|\d+)(?:\.\d+)?)(%| [^ ]+)$/.exec(output.textContent);
      if (match) output.textContent = number.format(Number(match[1].replaceAll(',', ''))) + match[2];
    }
    for (const output of amounts) {
      const amount = /^(?:¥|CNY )(-?\d+\.\d{2})$/.exec(output.textContent);
      if (amount) output.textContent = money.format(Number(amount[1]));
    }
  }
  function init() {
    form.addEventListener('input', localize);
    if (extra) form.addEventListener('change', localize);
    window.addEventListener('pageshow', localize);
    localize();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
