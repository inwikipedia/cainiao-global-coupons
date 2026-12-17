(() => {
  function check(name, value, positive = false) {
    if (!Number.isFinite(value)) throw new TypeError(`${name} must be a finite number`);
    if (positive ? value <= 0 : value < 0) throw new RangeError(`${name} out of range`);
  }

  // Shift decimal digits without introducing binary multiplication error.
  function shift(value, places) {
    const [digits, exponent = 0] = String(value).split('e');
    return Number(`${digits}e${Number(exponent) + places}`);
  }

  function discount(amount) {
    check('amount', amount);
    const cents = Math.round(shift(amount, 2));
    if (!Number.isSafeInteger(cents)) throw new RangeError('Amount too large');
    const saved = Math.round(cents / 5);
    return { saved: saved / 100, total: (cents - saved) / 100 };
  }

  function weight(kg, l, w, h, divisor, step) {
    check('kg', kg);
    check('length', l, true);
    check('width', w, true);
    check('height', h, true);
    check('divisor', divisor, true);
    check('step', step);

    const volume = l * w * h / divisor;
    check('volume', volume, true);
    const base = Math.max(kg, volume);
    if (step === 0) return { volume, chargeable: base };

    // Allow for rounding in the three volume operations and the division by step.
    const ratio = base / step;
    const nearest = Math.round(ratio);
    const count = nearest > 0 && Math.abs(ratio - nearest) <= 4 * Number.EPSILON * ratio
      ? nearest : Math.ceil(ratio);
    if (!Number.isSafeInteger(count) || count < 1) throw new RangeError('Invalid step count');

    // Multiply decimal step units as integers so three 0.1 kg steps give 0.3 kg.
    const [digits, exponent = 0] = String(step).split('e');
    const places = (digits.split('.')[1]?.length ?? 0) - Number(exponent);
    const units = BigInt(digits.replace('.', '')) * BigInt(count);
    const chargeable = Number(`${units}e${-places}`);
    check('chargeable', chargeable, true);
    return { volume, chargeable };
  }

  globalThis.shippingMath = { discount, weight };
})();
