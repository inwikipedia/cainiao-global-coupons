export function renderExtra(slug, lang) {
  const t = (zh, en) => lang === 'zh' ? zh : en;
  const number = (name, label, value, min = 0.001, max = 10000, step = 'any') =>
    `<label>${label}<input type="number" inputmode="decimal" name="${name}" value="${value}" min="${min}" max="${max}" step="${step}" required></label>`;
  const select = (name, label, options) =>
    `<label>${label}<select name="${name}">${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join('')}</select></label>`;
  const dimensions = (prefix, label, sizes, unit = 'cm') =>
    [t('长', 'length'), t('宽', 'width'), t('高', 'height')].map((axis, i) =>
      number(prefix + 'LWH'[i], `${label} ${axis} (${unit})`, sizes[i])).join('');
  const heading = (zh,en) => `<h2>${t(zh,en)}</h2>`;
  const box = (prefix, label, kg, sizes) =>
    number(prefix + 'Kg', `${label} ${t('实重', 'actual weight')} (kg)`, kg) + dimensions(prefix, label, sizes);
  const quote = (name, label) =>
    `<label>${label} (CNY)<input type="number" inputmode="decimal" name="${name}" data-cny min="0" max="10000000" step="0.01"></label>`;
  const form = (fields, labels, note, costs = []) => `<div class="tool-form" data-extra="${slug}" lang="${lang}">
  <p>${t('已填入示例数据，请按实际情况修改。','Replace the sample values with your measurements.')}</p>
  <div class="fields">${fields}</div>
  <p data-error role="alert" hidden></p>
  <div class="results" aria-live="polite">${labels.map(label => `<span>${label} <strong>—</strong></span>`).join('')}${costs.map(label => `<span>${label} <strong data-cost>—</strong></span>`).join('')}</div>
  <p>${note}</p>
</div>`;
  const billing = number('divisor', t('材积除数', 'Volumetric divisor') + ' (cm³/kg)', 6000, 1, 1000000) +
    select('step', t('每箱向上进位', 'Round each box up to'), [[0.5, '0.5 kg'], [1, '1 kg'], [0.1, '0.1 kg'], [0, t('不进位', 'No rounding')]]);
  const rule = t('体积重 = 长 × 宽 × 高 ÷ 材积除数。每箱取实重和体积重的较大值，再按线路规则进位。计费重差不等于运费差。',
    'Volumetric weight = length × width × height ÷ divisor. Round up the greater of actual and volumetric weight per box using your route’s rules. Weight differences do not directly indicate cost savings.');

  switch (slug) {
    case 'consolidation-calculator':
      return form(
        heading('分寄包裹','Separate boxes') + box('a', t('包裹 A', 'Box A'), 1.2, [30, 20, 15]) + box('b', t('包裹 B', 'Box B'), 0.9, [30, 20, 12]) +
        heading('合箱尺寸与计费规则','Combined dimensions and billing') + dimensions('merged', t('合箱后', 'Combined box'), [30, 20, 24]) + billing +
        heading('运费比较（选填，无服务费请填 0）','Optional quotes (enter 0 for no fee)') + quote('quoteA', t('A 分寄报价', 'Separate quote A')) + quote('quoteB', t('B 分寄报价', 'Separate quote B')) +
        quote('quoteMerged', t('合包报价（不含服务费）', 'Combined quote excluding service fee')) +
        quote('serviceFee', t('合包服务费', 'Consolidation service fee')),
        [t('A 计费重', 'A billable weight'), t('B 计费重', 'B billable weight'), t('分寄总计费重', 'Total billed separately'),
          t('合箱实重', 'Combined actual weight'), t('合箱计费重', 'Combined billable weight'), t('计费重差（分寄 − 合箱）', 'Separate − combined')],
        t('合箱实重按 A + B 估算，不计包装重量变化。请填写合箱后的外尺寸。正差表示合箱更轻，负差表示分寄更轻。',
          'Combined actual weight assumes A + B with no change in packaging weight. Enter the combined outer dimensions. A positive difference favors combining; a negative one favors separate boxes. ') + rule +
        t('费用可选。填齐四项实际金额后比较费用，免费填 0。金额差为正表示合包省钱，为负表示分寄省钱。',
          ' Costs are optional. Enter all four amounts to compare costs, using 0 for free items. A positive difference means combining costs less; a negative difference means shipping separately costs less.'),
        [t('分寄总费用', 'Separate total'), t('合包总费用（含服务费）', 'Combined total including fee'),
          t('金额差（分寄 − 合包）', 'Cost difference (separate − combined)')]);
    case 'repacking-calculator':
      return form(
        heading('重新包装前','Before repacking') + box('a', t('重包前', 'Original'), 3, [50, 40, 30]) + heading('重新包装后','After repacking') + box('b', t('重包后', 'Repacked'), 2.8, [40, 30, 25]) + billing,
        [t('重包前体积重', 'Original volumetric weight'), t('重包后体积重', 'Repacked volumetric weight'),
          t('重包前计费重', 'Original billable weight'), t('重包后计费重', 'Repacked billable weight'),
          t('计费重减少量', 'Billable weight reduction'), t('计费重降幅', 'Billable weight reduction (%)')],
        t('填写含包装实重和外尺寸。降幅 =（重包前计费重 − 重包后计费重）÷ 重包前计费重，负值表示增加。',
          'Include packaging in weights and dimensions. Reduction is the difference (original minus repacked) divided by the original billable weight. A negative result means an increase. ') + rule);
    case 'cbm-calculator':
      return form(dimensions('box', t('单箱', 'Box'), [60, 40, 50]) + number('count', t('同规格箱数', 'Identical boxes'), 10, 1, 1000000, 1),
        [t('单箱体积', 'Volume per box'), t('总体积', 'Total volume'), t('总升数', 'Total liters'), t('总立方英尺', 'Total cubic feet')],
        t('按外箱尺寸计算。总体积（CBM）= 长 × 宽 × 高（厘米）× 箱数 ÷ 1,000,000，不含箱间空隙或托盘。',
          'Use outer dimensions. Total CBM = length × width × height (cm) × box count ÷ 1,000,000. Excludes gaps and pallets.'));
    case 'unit-converter': {
      const groups = [
        ['mass', t('重量', 'Weight'), 1, [['kg', t('千克', 'Kilograms')], ['lb', t('磅', 'Pounds')], ['oz', t('盎司', 'Ounces')], ['g', t('克', 'Grams')]]],
        ['length', t('长度', 'Length'), 1, [['in', t('英寸', 'Inches')], ['cm', t('厘米', 'Centimeters')], ['ft', t('英尺', 'Feet')], ['m', t('米', 'Meters')]]],
        ['volume', t('体积', 'Volume'), 1, [['m³', t('立方米', 'Cubic meters')], ['ft³', t('立方英尺', 'Cubic feet')], ['L', t('升', 'Liters')]]],
      ];
      return form(groups.map(([key, label, value, units]) => number(key, label, value, 0, 1e12) +
        select(key + 'Unit', label + t('单位', ' unit'), units.map(([unit, text]) => [unit, `${text} (${unit})`]))).join(''),
        groups.flatMap(([, , , units]) => units.map(([, text]) => text)),
        t('重量、长度、体积独立换算。盎司为常衡重量单位，不是液量盎司。1 立方米 = 1 CBM。',
          'Weight, length and volume convert independently. Ounces are units of weight, not fluid ounces. 1 cubic meter = 1 CBM.'));
    }
    default: return '';
  }
}
