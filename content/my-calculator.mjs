export function calculatorFor(lang = 'zh-CN', currency = 'CNY') {
  const en = /^en(?:-|$)/i.test(lang);
  const t = (zh, english) => en ? english : zh;
  const code = String(currency).trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(code)) throw new TypeError('Expected a three-letter currency code');
  const options = [...new Set(['CNY', code])].map(c => `<option value="${c}">${c}</option>`).join('');

  function route(id) {
    function field(key, label, weight = false, optional = false) {
      const unit = weight ? 'kg' : '<span data-unit>CNY</span>';
      return `<label><span>${label} (${unit})${optional ? t(' · 选填', ' · optional') : ''}</span>
        <input name="${id}${key}" type="number" inputmode="decimal" min="${weight ? '0.001' : '0'}"
          step="${weight ? '0.001' : '0.01'}" max="999999999"${optional ? '' : ' required'}></label>`;
    }
    return `<fieldset>
      <legend>${t('线路', 'Route')} ${id}</legend>
      <div class="mc-grid">
        ${field('weight', t('计费重量', 'Billable weight'), true)}
        ${field('fees', t('附加费', 'Extra fees'), false, true)}
        ${field('base', t('首重', 'Included weight'), true)}
        ${field('price', t('首重价', 'Base price'))}
        ${field('step', t('每档续重', 'Weight increment'), true)}
        ${field('rate', t('每档续重价', 'Price per increment'))}
        ${field('limit', t('满减门槛', 'Coupon minimum'), false, true)}
        ${field('discount', t('可减金额', 'Coupon value'), false, true)}
      </div>
      <p data-detail="${id}"></p>
    </fieldset>`;
  }
  return `
<link rel="stylesheet" href="/assets/calculator.css">
<section class="my-calculator" lang="${en ? 'en' : 'zh-CN'}">
  <h2>${t('运费计算器 · 两条线路比价', 'Shipping calculator: compare two routes')}</h2>
  <p>${t('按各线路报价分别填写计费重量，续重不足一档按一档算。重量最多填三位小数，金额最多填两位。', 'Enter the billable weight for each route. Partial increments round up. Use up to three decimal places for kg and two for amounts.')}</p>
  <form>
    <label class="mc-currency">${t('两条线路的报价币种', 'Quote currency for both routes')}
      <select name="currency">${options}</select>
    </label>
    <p>${t('本工具不换汇。切换币种会清空金额，保留重量。', 'No currency conversion. Changing currency clears all amounts but keeps weights.')}</p>
    <p>${t('每条线路可填一张运费券。无门槛时只填可减金额，无券留空。附加费不计入满减门槛，也不能抵扣。', 'Enter one coupon per route, or leave both coupon fields blank. Leave the minimum blank for an unconditional discount. Extra fees do not count toward the minimum and cannot be discounted.')}</p>
    <div class="mc-routes">${route('A')}${route('B')}</div>
    <button type="submit">${t('对比运费', 'Compare costs')}</button>
    <button type="reset">${t('清空', 'Reset')}</button>
    <output aria-live="polite" aria-atomic="true"></output>
  </form>
  <small>${t('估算不含未填写的费用，实际优惠与应付金额以结算页为准。', 'Estimates exclude unlisted fees. Check the final price and discounts at checkout.')}</small>
  <noscript>${t('请启用 JavaScript 进行计算。', 'Enable JavaScript to calculate shipping.')}</noscript>
</section>
<script src="/assets/my-calculator.js" defer></script>`;
}

export const calculator = calculatorFor();
