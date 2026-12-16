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

  const messages = {
    'zh-CN': {
      none: '未计优惠', short: x => `距用券门槛还差 ${x}`, saved: x => `可优惠 ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `首重 ${price} + 续重 ${count} 档 ${increments} = ${subtotal}。${coupon}，附加费 ${fees}，预计实付 ${total}。`,
      tie: x => `两条线路同价，均为 ${x}`, less: (r,x) => `线路 ${r} 更省，预计少付 ${x}。`,
    },
    en: {
      none: 'No coupon', short: x => `${x} below the coupon minimum`, saved: x => `Discount: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Base ${price} + ${count} extra ${count === 1n ? 'increment' : 'increments'} (${increments}) = ${subtotal}. ${coupon}. Extra fees: ${fees}. Estimated total: ${total}.`,
      tie: x => `Both routes cost ${x}.`, less: (r,x) => `Route ${r} costs ${x} less.`,
    },
    'ja-JP': {
      none: 'クーポンなし', short: x => `クーポン利用最低額まであと ${x}`, saved: x => `割引額：${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `基本料金 ${price} + 超過料金（${count}単位）${increments} = ${subtotal}。${coupon}。追加手数料：${fees}。お支払い見込額：${total}。`,
      tie: x => `どちらのルートも ${x} です。`, less: (r,x) => `ルート ${r} の方が ${x} 安くなります。`,
    },
    'th-TH': {
      none: 'ไม่ใช้คูปอง', short: x => `ขาดอีก ${x} จึงจะใช้คูปองได้`, saved: x => `ส่วนลด ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `ราคาเริ่มต้น ${price} + ค่าน้ำหนักส่วนเกิน ${count} หน่วย (${increments}) = ${subtotal} · ${coupon} · ค่าธรรมเนียมเพิ่มเติม ${fees} · ยอดชำระโดยประมาณ ${total}`,
      tie: x => `ทั้งสองเส้นทางมีค่าใช้จ่ายเท่ากันที่ ${x}`, less: (r,x) => `เส้นทาง ${r} ถูกกว่า ${x}`,
    },
    'ru-RU': {
      none: 'Без купона', short: x => `Для применения купона не хватает ${x}`, saved: x => `Скидка: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Базовая стоимость ${price} + доплата за вес (шагов: ${count}) ${increments} = ${subtotal}. ${coupon}. Сборы: ${fees}. Итого к оплате: ${total}.`,
      tie: x => `Оба маршрута стоят одинаково: ${x}.`, less: (r,x) => `Маршрут ${r} дешевле на ${x}.`,
    },
    'zh-TW': {
      none: '未使用優惠券', short: x => `距離使用門檻還差 ${x}`, saved: x => `可折抵 ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `首重 ${price} + 續重 ${count} 級 ${increments} = ${subtotal}。${coupon}，附加費 ${fees}，預估應付 ${total}。`,
      tie: x => `兩條路線同價，皆為 ${x}`, less: (r,x) => `路線 ${r} 較便宜，預計省下 ${x}。`,
    },
    'ms-MY': {
      none: 'Tanpa kupon', short: x => `Perlu ${x} lagi untuk menggunakan kupon`, saved: x => `Diskaun: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Harga asas ${price} + caj berat tambahan untuk ${count} unit (${increments}) = ${subtotal}. ${coupon}. Caj tambahan: ${fees}. Anggaran jumlah bayaran: ${total}.`,
      tie: x => `Kos kedua-dua laluan sama, iaitu ${x}.`, less: (r,x) => `Laluan ${r} lebih murah sebanyak ${x}.`,
    },
    'fr-CA': {
      none: 'Sans coupon', short: x => `Il manque ${x} pour utiliser le coupon`, saved: x => `Rabais : ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Tarif de base ${price} + ${count} ${count > 1n ? 'tranches supplémentaires' : 'tranche supplémentaire'} (${increments}) = ${subtotal}. ${coupon}. Frais supplémentaires : ${fees}. Total estimé : ${total}.`,
      tie: x => `Les deux trajets coûtent ${x}.`, less: (r,x) => `Le trajet ${r} coûte ${x} de moins.`,
    },
  };

  document.querySelectorAll('.my-calculator form:not([data-mc-ready])').forEach(form => {
    form.dataset.mcReady = 'true';
    const locale = form.closest('.my-calculator').lang || 'zh-CN';
    const text = messages[locale] ?? messages['zh-CN'];
    const result = form.querySelector('output');
    const details = form.querySelectorAll('[data-detail]');
    // Previously published Chinese forms have no selector.
    const currency = form.elements.namedItem('currency');
    const units = form.querySelectorAll('[data-unit]');
    // Keep exact hundredths even for totals beyond Number.MAX_SAFE_INTEGER.
    function money(amount) {
      const code = currency?.value || 'CNY';
      const whole = amount / 100n;
      const fraction = String(amount % 100n).padStart(2, '0');
      return locale === 'fr-CA' || locale === 'ru-RU'
        ? `${whole},${fraction}\u00a0${code}` : `${code} ${whole}.${fraction}`;
    }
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
        const coupon = !discount ? text.none : shortfall > 0n ? text.short(money(shortfall)) : text.saved(money(saved));
        el.textContent = text.detail({
          price: money(price), count, increments: money(increments), subtotal: money(subtotal),
          coupon, fees: money(fees), total: money(total),
        });
        return total;
      });
      const route = a < b ? 'A' : 'B';
      const gap = money(a < b ? b - a : a - b);
      result.textContent = a === b ? text.tie(money(a))
        : `${text.less(route, gap)} A: ${money(a)} · B: ${money(b)}`;
    });
  });
})();
