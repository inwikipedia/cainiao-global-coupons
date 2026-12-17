(() => {
  const tools = document.querySelector('#shipping-tools');
  if (!tools || !globalThis.shippingMath) return;
  const find = selector => tools.querySelector(selector);
  const country = find('#st-country');
  const modes = tools.querySelectorAll('.st-switch button');
  const money = value => `¥${value.toFixed(2)}`;
  const kg = value => value < 0.0005 ? '<0.001 kg' : `${Number(value.toFixed(3))} kg`;

  function update() {
    const invalid = find(':is(#st-weight,#st-price):not([hidden]) input:user-invalid');
    find('.st-error').textContent = invalid ? `${invalid.parentElement.textContent}: ${invalid.validationMessage}` : '';
    const option = country.selectedOptions[0];
    find('code').textContent = option.value;
    find('[data-copy]').dataset.copy = option.value;
    find('.st-link').href = option.dataset.url;
    const amount = find('[name=amount]');
    const price = amount.validity.valid ? shippingMath.discount(amount.valueAsNumber) : null;
    find('#st-total').textContent = price ? money(price.total) : '—';
    find('#st-saved').textContent = price ? money(price.saved) : '—';

    const fields = ['kg','length','width','height','divisor'].map(key => find(`[name=${key}]`));
    const weight = fields.every(field => field.validity.valid)
      ? shippingMath.weight(...fields.map(field => field.valueAsNumber), Number(find('[name=step]').value))
      : null;
    find('#st-volume').textContent = weight ? kg(weight.volume) : '—';
    find('#st-charge').textContent = weight ? kg(weight.chargeable) : '—';
  }
  modes.forEach(button => button.addEventListener('click', () => {
    modes.forEach(mode => {
      mode.setAttribute('aria-pressed', String(mode === button));
      find(`#${mode.getAttribute('aria-controls')}`).hidden = mode !== button;
    });
    update();
  }));
  tools.addEventListener('focusout', update);
  tools.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
  tools.hidden = false;
  document.querySelector('.st-nav').hidden = false;
})();
