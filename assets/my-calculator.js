(() => {
  // Native min/step/max validation bounds inputs. Calculate in grams and hundredths.
  function quote(form, id) {
    function read(key, scale = 100) {
      const value = form.elements.namedItem(id + key).value;
      return BigInt(Math.round(Number(value) * scale));
    }
    const extra = read('weight', 1000) - read('base', 1000);
    const step = read('step', 1000);
    const count = extra > 0n ? (extra + step - 1n) / step : 0n;
    const price = read('price');
    const increments = count * read('rate');
    const subtotal = price + increments;
    const fees = read('fees');
    const discount = read('discount');
    const shortfall = read('limit') - subtotal;
    const saved = shortfall > 0n ? 0n : discount > subtotal ? subtotal : discount;
    return { price, count, increments, subtotal, fees, discount, shortfall, saved, total: subtotal - saved + fees };
  }

  document.querySelectorAll('.my-calculator form:not([data-mc-ready])').forEach(form => {
    form.dataset.mcReady = 'true';
    const en = form.closest('.my-calculator').lang === 'en';
    const result = form.querySelector('output');
    const details = form.querySelectorAll('[data-detail]');
    // Previously published Chinese forms have no selector.
    const currency = form.elements.namedItem('currency');
    const units = form.querySelectorAll('[data-unit]');
    const money = amount => `${currency?.value || 'CNY'} ${amount / 100n}.${String(amount % 100n).padStart(2, '0')}`;

    function clear() {
      result.textContent = '';
      details.forEach(el => { el.textContent = ''; });
    }
    function showUnit(code) {
      units.forEach(el => { el.textContent = code; });
    }
    showUnit(currency?.value);
    currency?.addEventListener('change', () => {
      clear();
      showUnit(currency.value);
      units.forEach(el => { el.closest('label').control.value = ''; });
    });
    form.addEventListener('input', clear);
    form.addEventListener('reset', () => {
      clear();
      showUnit('CNY');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const [a, b] = Array.from(details, el => {
        const { price, count, increments, subtotal, fees, discount, shortfall, saved, total } = quote(form, el.dataset.detail);
        const coupon = !discount ? (en ? 'No coupon' : '未计优惠')
          : shortfall > 0n ? (en ? `${money(shortfall)} below the coupon minimum` : `距用券门槛还差 ${money(shortfall)}`)
          : (en ? `Discount: ${money(saved)}` : `可优惠 ${money(saved)}`);
        el.textContent = en
          ? `Base ${money(price)} + ${count} extra ${count === 1n ? 'increment' : 'increments'} (${money(increments)}) = ${money(subtotal)}. ${coupon}. Extra fees: ${money(fees)}. Estimated total: ${money(total)}.`
          : `首重 ${money(price)} + 续重 ${count} 档 ${money(increments)} = ${money(subtotal)}。${coupon}，附加费 ${money(fees)}，预计实付 ${money(total)}。`;
        return total;
      });
      const route = a < b ? 'A' : 'B';
      const gap = money(a < b ? b - a : a - b);
      const totals = `A: ${money(a)} · B: ${money(b)}`;
      result.textContent = a === b
        ? (en ? `Both routes cost ${money(a)}.` : `两条线路同价，均为 ${money(a)}`)
        : (en ? `Route ${route} costs ${gap} less. ${totals}` : `线路 ${route} 更省，预计少付 ${gap}。${totals}`);
    });
  });
})();
