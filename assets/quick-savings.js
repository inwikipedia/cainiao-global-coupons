(() => {
  const panel = document.querySelector('.quick-savings');
  if (!panel || !globalThis.shippingMath) return;
  const destination = panel.querySelector('select');
  const input = panel.querySelector('input');
  const price = new Intl.NumberFormat(document.documentElement.lang, {style:'currency', currency:'CNY'});
  function update() {
    panel.querySelector('code').textContent = destination.value;
    panel.querySelector('button').dataset.copy = destination.value;
    const amounts = input.validity.valid ? shippingMath.discount(input.valueAsNumber) : null;
    for (const output of panel.querySelectorAll('[data-price]')) {
      output.textContent = amounts ? price.format(amounts[output.dataset.price]) : '—';
    }
    panel.querySelector('[role=status]').textContent = input.value && !input.validity.valid ? input.validationMessage : '';
  }
  panel.addEventListener('input',update);
  window.addEventListener('pageshow',update);
  update();
  panel.hidden = false;
})();
