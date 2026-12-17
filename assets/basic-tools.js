(() => {
  const form = document.querySelector('[data-basic]');
  const fields = [...form.querySelectorAll('input, select')];
  const outputs = form.querySelectorAll('[data-result]');
  const kg = new Intl.NumberFormat(document.documentElement.lang, { maximumSignificantDigits: 8 });
  function update() {
    const invalid = fields.find(field => !field.validity.valid);
    const error = fields.find(field => !field.validity.valid && (field.value || field.validity.badInput));
    form.querySelector('.tool-error').textContent = error ? `${error.parentElement.textContent}: ${error.validationMessage}` : '';
    const values = Object.fromEntries(fields.map(field => [field.name, Number(field.value)]));
    let results;
    const country = form.querySelector('select[name=destination]');
    if (country) {
      form.querySelector('code').textContent = country.value;
      form.querySelector('[data-copy]').dataset.copy = country.value;
      form.querySelector('[data-guide-link]').href = country.selectedOptions[0].dataset.guide;
      if (!invalid) results = shippingMath.discount(values.amount);
    } else if (!invalid) {
      const {kg=0, length, width, height, divisor, step=0} = values;
      results = shippingMath.weight(kg, length, width, height, divisor, step);
    }
    for (const output of outputs) {
      const n = results?.[output.dataset.result];
      output.textContent = invalid ? '—' : country ? `¥${n.toFixed(2)}` : `${kg.format(n)} kg`;
    }
  }
  form.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
})();
