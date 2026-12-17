import { calculatorText } from './calculator-i18n.mjs';

export function calculatorFor(lang = 'zh-CN', currency = 'CNY') {
  const { locale, text } = calculatorText(lang);
  const rtl = ['ar', 'ur', 'pa-Arab'].includes(locale);
  const code = String(currency).trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(code)) throw new TypeError('Expected a three-letter currency code');
  const options = [...new Set(['CNY', code])].map(c => `<option value="${c}">${c}</option>`).join('');

  function route(id) {
    function field(key, label, weight = false, optional = false) {
      const unit = weight ? 'kg' : '<span data-unit>CNY</span>';
      return `<label><span>${label} (${unit})${optional ? ' · ' + text.optional : ''}</span>
        <input name="${id}${key}" type="number" inputmode="decimal"${rtl ? ' dir="ltr"' : ''} min="${weight ? '0.001' : '0'}"
          step="${weight ? '0.001' : '0.01'}" max="999999999"${optional ? '' : ' required'}></label>`;
    }
    return `<fieldset>
      <legend>${text.route} ${id}</legend>
      <div class="mc-grid">
        ${field('weight', text.weight, true)}
        ${field('fees', text.fees, false, true)}
        ${field('base', text.base, true)}
        ${field('price', text.price)}
        ${field('step', text.step, true)}
        ${field('rate', text.rate)}
        ${field('limit', text.limit, false, true)}
        ${field('discount', text.discount, false, true)}
      </div>
      <p data-detail="${id}"></p>
    </fieldset>`;
  }
  return `
<link rel="stylesheet" href="/assets/calculator.css?v=20261216-blue">
<section class="my-calculator" lang="${locale}"${rtl ? ' dir="rtl"' : ''}>
  <h2>${text.title}</h2>
  <p>${text.intro}</p>
  <form>
    <label class="mc-currency">${text.currency}
      <select name="currency">${options}</select>
    </label>
    <p>${text.conversion}</p>
    <p>${text.coupons}</p>
    <div class="mc-routes">${route('A')}${route('B')}</div>
    <button type="submit">${text.compare}</button>
    <button type="reset">${text.reset}</button>
    <output aria-live="polite" aria-atomic="true"></output>
  </form>
  <small>${text.note}</small>
  <noscript>${text.noscript}</noscript>
</section>
<script src="/assets/my-calculator.js?v=20261217-i18n" defer></script>`;
}

export const calculator = calculatorFor();
