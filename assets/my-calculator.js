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

  const originalMessages = {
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

  const messages = {
    ...originalMessages,
    es: {
      none: 'Sin cupón', short: x => `Faltan ${x} para alcanzar el mínimo del cupón`, saved: x => `Descuento: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Tarifa base: ${price} + peso adicional (${count} ${count === '1' ? 'tramo' : 'tramos'}): ${increments} = ${subtotal}. ${coupon}. Cargos adicionales: ${fees}. Total estimado: ${total}.`,
      tie: x => `Ambas rutas cuestan ${x}.`, less: (r,x) => `La ruta ${r} cuesta ${x} menos.`,
    },
    ta: {
      none: 'கூப்பன் இல்லை', short: x => `கூப்பனைப் பயன்படுத்த இன்னும் ${x} தேவை`, saved: x => `தள்ளுபடி: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `அடிப்படைக் கட்டணம் ${price} + கூடுதல் எடைக்கான கட்டணம் (அலகுகள்: ${count}) ${increments} = ${subtotal}. ${coupon}. கூடுதல் கட்டணங்கள்: ${fees}. மதிப்பிடப்பட்ட மொத்தம்: ${total}.`,
      tie: x => `இரு வழிகளிலும் கட்டணம் ${x}.`, less: (r,x) => `வழி ${r} மூலம் ${x} சேமிக்கலாம்.`,
    },
    pa: {
      none: 'ਕੋਈ ਕੂਪਨ ਨਹੀਂ', short: x => `ਕੂਪਨ ਵਰਤਣ ਲਈ ${x} ਹੋਰ ਚਾਹੀਦੇ ਹਨ`, saved: x => `ਛੋਟ: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `ਮੁੱਢਲਾ ਕਿਰਾਇਆ ${price} + ਵਾਧੂ ਭਾਰ ਦਾ ਕਿਰਾਇਆ (ਇਕਾਈਆਂ: ${count}) ${increments} = ${subtotal}। ${coupon}। ਵਾਧੂ ਫੀਸਾਂ: ${fees}। ਅੰਦਾਜ਼ਨ ਕੁੱਲ ਰਕਮ: ${total}।`,
      tie: x => `ਦੋਵਾਂ ਰਸਤਿਆਂ ਦਾ ਕਿਰਾਇਆ ${x} ਹੈ।`, less: (r,x) => `ਰਸਤਾ ${r} ਚੁਣਨ ਨਾਲ ${x} ਦੀ ਬਚਤ ਹੋਵੇਗੀ।`,
    },
    'pa-Arab': {
      none: 'کوئی کوپن نہیں', short: x => `کوپن ورتن لئی ${x} ہور چاہیدے نیں`, saved: x => `چھوٹ: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `بنیادی کرایہ ${price} + وادھو وزن دا کرایہ (اکائیاں: ${count}) ${increments} = ${subtotal}۔ ${coupon}۔ وکھریاں فیساں: ${fees}۔ اندازاً کُل رقم: ${total}۔`,
      tie: x => `دوواں رستیاں دا کرایہ ${x} اے۔`, less: (r,x) => `رستہ ${r} چُن کے ${x} دی بچت ہووے گی۔`,
    },
    vi: {
      none: 'Không dùng mã giảm cước', short: x => `Còn thiếu ${x} để dùng mã`, saved: x => `Giảm: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Cước ban đầu ${price} + cước của ${count} nấc tiếp theo (${increments}) = ${subtotal}. ${coupon}. Phụ phí: ${fees}. Tổng tiền dự kiến: ${total}.`,
      tie: x => `Cả hai tuyến đều có giá ${x}.`, less: (r,x) => `Tuyến ${r} rẻ hơn ${x}.`,
    },
    fil: {
      none: 'Walang kupon', short: x => `Kulang pa ng ${x} para magamit ang kupon`, saved: x => `Diskuwento: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Batayang singil na ${price} + singil para sa ${count} yunit ng dagdag na timbang (${increments}) = ${subtotal}. ${coupon}. Mga dagdag na bayarin: ${fees}. Tinatayang kabuuan: ${total}.`,
      tie: x => `Parehong ${x} ang gastos sa dalawang ruta.`, less: (r,x) => `Makakatipid ng ${x} sa ruta ${r}.`,
    },
    ar: {
      none: 'بدون قسيمة', short: x => `ينقصك ${x} لبلوغ الحد الأدنى للقسيمة`, saved: x => `الخصم: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `السعر الأساسي ${price} + تكلفة الوزن الإضافي (عدد الوحدات: ${count}) ${increments} = ${subtotal}. ${coupon}. الرسوم الإضافية: ${fees}. الإجمالي التقديري: ${total}.`,
      tie: x => `تكلفة كل من المسارين ${x}.`, less: (r,x) => `المسار ${r} أوفر بمقدار ${x}.`,
    },
    ko: {
      none: '쿠폰 미사용', short: x => `쿠폰 사용 최소 금액까지 ${x} 부족`, saved: x => `할인액: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `기본 운임 ${price} + 초과 운임(${count}단위) ${increments} = ${subtotal}. ${coupon}. 추가 수수료: ${fees}. 예상 결제 금액: ${total}.`,
      tie: x => `두 경로 모두 ${x}입니다.`, less: (r,x) => `경로 ${r}의 배송비가 ${x} 더 저렴합니다.`,
    },
    pt: {
      none: 'Sem cupom', short: x => `Faltam ${x} para atingir o mínimo do cupom`, saved: x => `Desconto: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Preço base ${price} + peso adicional (${count} ${count === '1' ? 'fração' : 'frações'}): ${increments} = ${subtotal}. ${coupon}. Taxas adicionais: ${fees}. Total estimado: ${total}.`,
      tie: x => `As duas rotas custam ${x} cada.`, less: (r,x) => `A rota ${r} custa ${x} a menos.`,
    },
    ur: {
      none: 'کوپن استعمال نہیں ہوا', short: x => `کوپن کے لیے مزید ${x} درکار ہیں`, saved: x => `رعایت: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `بنیادی کرایہ ${price} + اضافی وزن کا کرایہ (اکائیاں: ${count}) ${increments} = ${subtotal}۔ ${coupon}۔ اضافی فیس: ${fees}۔ تخمینی کل رقم: ${total}۔`,
      tie: x => `دونوں راستوں کا کرایہ ${x} ہے۔`, less: (r,x) => `راستہ ${r} منتخب کرنے سے ${x} کی بچت ہوگی۔`,
    },
    pl: {
      none: 'Bez kuponu', short: x => `Do użycia kuponu brakuje ${x}`, saved: x => `Rabat: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Cena podstawowa ${price} + dopłata za masę (liczba jednostek: ${count}) ${increments} = ${subtotal}. ${coupon}. Dodatkowe opłaty: ${fees}. Szacowana suma: ${total}.`,
      tie: x => `Koszt każdej z obu tras wynosi ${x}.`, less: (r,x) => `Trasa ${r} jest tańsza o ${x}.`,
    },
    ro: {
      none: 'Fără cupon', short: x => `Mai lipsesc ${x} pentru a folosi cuponul`, saved: x => `Reducere: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Tarif de bază ${price} + costul greutății suplimentare (număr de tranșe: ${count}) ${increments} = ${subtotal}. ${coupon}. Taxe suplimentare: ${fees}. Total estimat: ${total}.`,
      tie: x => `Ambele rute costă câte ${x}.`, less: (r,x) => `Ruta ${r} costă cu ${x} mai puțin.`,
    },
    bn: {
      none: 'কুপন নেই', short: x => `কুপন ব্যবহারের জন্য আরও ${x} প্রয়োজন`, saved: x => `ছাড়: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `মূল ভাড়া ${price} + অতিরিক্ত ${count} এককের ভাড়া ${increments} = ${subtotal}। ${coupon}। অতিরিক্ত ফি: ${fees}। আনুমানিক মোট: ${total}।`,
      tie: x => `দুই রুটের ভাড়াই ${x}।`, less: (r,x) => `${r} রুটে ${x} সাশ্রয় হবে।`,
    },
    hi: {
      none: 'कोई कूपन नहीं', short: x => `कूपन इस्तेमाल करने के लिए ${x} और चाहिए`, saved: x => `छूट: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `मूल किराया ${price} + अतिरिक्त वज़न का किराया (इकाइयाँ: ${count}) ${increments} = ${subtotal}। ${coupon}। अतिरिक्त शुल्क: ${fees}। अनुमानित कुल राशि: ${total}।`,
      tie: x => `दोनों मार्गों का किराया ${x} है।`, less: (r,x) => `मार्ग ${r} चुनने पर ${x} की बचत होगी।`,
    },
    id: {
      none: 'Tanpa kupon', short: x => `Masih kurang ${x} untuk menggunakan kupon`, saved: x => `Potongan: ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `Tarif dasar ${price} + ongkos untuk ${count} satuan berat tambahan (${increments}) = ${subtotal}. ${coupon}. Biaya tambahan: ${fees}. Perkiraan total: ${total}.`,
      tie: x => `Ongkos kedua rute sama, yaitu ${x}.`, less: (r,x) => `Rute ${r} lebih murah sebesar ${x}.`,
    },
    my: {
      none: 'ကူပွန်မသုံးပါ', short: x => `ကူပွန်သုံးရန် ${x} လိုသေးသည်`, saved: x => `လျှော့ငွေ − ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `အခြေခံပို့ခ ${price} + အပိုအလေးချိန် ${count} ယူနစ်အတွက် ပို့ခ ${increments} = ${subtotal}။ ${coupon}။ အပိုအခကြေးငွေ − ${fees}။ ခန့်မှန်းစုစုပေါင်း − ${total}။`,
      tie: x => `လမ်းကြောင်းနှစ်ခုလုံး၏ ပို့ခမှာ ${x} ဖြစ်သည်။`, less: (r,x) => `လမ်းကြောင်း ${r} ကို ရွေးလျှင် ${x} သက်သာမည်။`,
    },
    km: {
      none: 'មិនប្រើគូប៉ុង', short: x => `នៅខ្វះ ${x} ទៀតដើម្បីប្រើគូប៉ុង`, saved: x => `បញ្ចុះតម្លៃ៖ ${x}`,
      detail: ({ price, count, increments, subtotal, coupon, fees, total }) => `ថ្លៃគោល ${price} + ថ្លៃទម្ងន់បន្ថែម ${count} ឯកតា (${increments}) = ${subtotal}។ ${coupon}។ កម្រៃបន្ថែម៖ ${fees}។ សរុបប៉ាន់ស្មាន៖ ${total}។`,
      tie: x => `ផ្លូវទាំងពីរមានតម្លៃស្មើគ្នា គឺ ${x}។`, less: (r,x) => `ផ្លូវ ${r} ថោកជាង ${x}។`,
    },
  };

  document.querySelectorAll('.my-calculator form:not([data-mc-ready])').forEach(form => {
    form.dataset.mcReady = 'true';
    const section = form.closest('.my-calculator');
    const locale = Object.hasOwn(messages, section.lang) ? section.lang : 'zh-CN';
    const text = messages[locale];
    const rtl = section.dir === 'rtl';
    // Keep the eight original output formats, including their spacing and plural rules.
    const legacy = Object.hasOwn(originalMessages, locale);
    const numbers = legacy ? null : new Intl.NumberFormat(locale);
    const cents = legacy ? null : new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
    const result = form.querySelector('output');
    const details = form.querySelectorAll('[data-detail]');
    // Previously published Chinese forms have no selector.
    const currency = form.elements.namedItem('currency');
    const units = form.querySelectorAll('[data-unit]');
    const goods = form.elements.namedItem('goods');
    const fields = goods && goods.closest('fieldset').dataset;
    const field = name => form.elements.namedItem(name);
    function syncTax(id, status) {
      const input = field(id+'extra');
      input.disabled = status !== 'excluded';
      if (input.disabled) input.value = '';
    }
    if (goods) for (const id of ['A','B']) {
      const tax = field(id+'tax');
      syncTax(id, tax.value);
      tax.addEventListener('change', () => { syncTax(id, tax.value); clear(); });
    }
    // Blank is unknown, never an assertion that the fee is zero.
    function landed(id, shipping) {
      const status = field(id+'tax').value;
      const values = [goods.value, field(id+'broker').value, status==='included' ? '0' : status==='excluded' ? field(id+'extra').value : ''];
      const total = values.reduce((sum, value) => value==='' ? sum : sum + BigInt(Math.round(Number(value)*100)), shipping);
      return { total, complete: !values.includes('') };
    }
    function moneyFormatter(code) {
      if (legacy) {
        return amount => {
          const whole = amount / 100n;
          const fraction = String(amount % 100n).padStart(2, '0');
          return locale === 'fr-CA' || locale === 'ru-RU'
            ? `${whole},${fraction}\u00a0${code}` : `${code} ${whole}.${fraction}`;
        };
      }
      const prices = new Intl.NumberFormat(locale, {
        style: 'currency', currency: code, currencyDisplay: 'code',
        minimumFractionDigits: 2, maximumFractionDigits: 2,
      });
      // Localize both parts without converting an arbitrarily large BigInt to Number.
      return amount => {
        const value = prices.formatToParts(amount / 100n).map(part =>
          part.type === 'fraction' ? cents.format(amount % 100n) : part.value).join('');
        return rtl ? `\u2066${value}\u2069` : value;
      };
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
      if (goods) for (const id of ['A','B']) syncTax(id, 'unknown');
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const money = moneyFormatter(currency?.value || 'CNY');
      const amounts = Array.from(details, el => {
        const { price, count, increments, subtotal, fees, discount, shortfall, saved, total } = quote(form, el.dataset.detail);
        const coupon = !discount ? text.none : shortfall > 0n ? text.short(money(shortfall)) : text.saved(money(saved));
        el.textContent = text.detail({
          price: money(price), count: numbers ? numbers.format(count) : count, increments: money(increments), subtotal: money(subtotal),
          coupon, fees: money(fees), total: money(total),
        });
        if (!goods) return {total,complete:true};
        const cost = landed(el.dataset.detail,total);
        el.textContent += ` ${cost.complete ? fields.complete : fields.partial}: ${money(cost.total)}`;
        return cost;
      });
      const [a,b] = amounts.map(x=>x.total);
      if (amounts.some(x=>!x.complete)) {
        result.textContent = `${fields.partial} · A: ${money(a)} · B: ${money(b)}`;
        return;
      }
      const prefix = goods ? `${fields.complete} · ` : '';
      const route = a < b ? 'A' : 'B';
      const gap = money(a < b ? b - a : a - b);
      if (a === b) {
        result.textContent = prefix + text.tie(money(a));
        return;
      }
      const totals = `A: ${money(a)} · B: ${money(b)}`;
      result.textContent = `${prefix}${text.less(route, gap)} ${rtl ? `\u2066${totals}\u2069` : totals}`;
    });
  });
})();
