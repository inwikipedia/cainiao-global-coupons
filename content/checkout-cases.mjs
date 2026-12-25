import {readFileSync} from 'node:fs';
// Editorial examples are separate from the source segments used by existing translations.
export const checkoutCases = {
  'use-promo-code-at-checkout': {
    tool:'discount-calculator',guide:'verify-destination-promo-code',
    zh:['输入优惠码后，为什么只少付了 6 元？','先记下已经用券的实付价，再输入目的地代码。不要拿原价与折后价的差额当成新增优惠。','国际运费 180 元，原有券抵 30 元，应付 150 元。假设输入代码后改用八折，180 × 0.8 = 144 元，原券同时被替换。这次操作实际多省 150 − 144 = 6 元。','付款前展开优惠明细，确认原券是保留还是被替换。'],
    en:['Why did the total fall by only CNY 6?','Compare the amount already due after any voucher with the new amount due, not the original list price.','Shipping is CNY 180. A CNY 30 voucher brings it to 150. If a 20% shipping discount replaces that voucher, the new price is 180 × 0.8 = 144. The additional saving is 150 − 144 = CNY 6.','Expand the discount breakdown and check whether your earlier voucher is still selected.']
  },
  'cainiao-promo-codes-explained': {
    tool:'discount-calculator',guide:'use-promo-code-at-checkout',
    zh:['寄往两个国家的包裹，怎样核对代码？','按最终收货地拆开核对，不按淘宝店铺、集运仓或付款币种选码。','两箱从同一仓库出发，一箱寄往加拿大，另一箱寄往澳大利亚。先在下方对照表分别找到加拿大和澳大利亚，再进入各自运单核对收件地址与代码。','地址改到另一个国家时，重新获取线路报价，不沿用原结算页的折扣金额。'],
    en:['Two parcels, one warehouse: which code goes where?','Match the code to the final delivery country, not the seller, warehouse or payment currency.','Suppose the warehouse is sending one box to Canada and one to Australia. Find both destinations in the table below. Open each shipment separately and match its code to the address on that shipment.','If the destination changes, request a fresh quote before carrying over any savings.']
  },
  'verify-destination-promo-code': {
    tool:'discount-calculator',guide:'pay-shipping-fee',
    zh:['显示已应用，但总额不变，先查哪一行？','把国际基础运费、附加费和已用优惠分三行记录。一次只改代码，保持重量、币种和线路不变。','基础运费 200 元、附加费 25 元，原券已抵 40 元，合计 185 元。若八折替换原券，200 × 0.8 + 25 仍是 185 元。两种方式的抵扣相同。','核对优惠名称和金额，再判断是否有必要切换；不要靠重复下单测试。'],
    en:['The code appears, but the total has not changed. Why?','Separate base freight, extra charges and existing savings. Change only the code, keeping weight, currency and service fixed.','CNY 200 in freight plus a CNY 25 fee less an existing CNY 40 voucher gives 185. If 20% off freight replaces the voucher, 200 × 0.8 + 25 is still 185. The two savings are equal.','Check the selected offer and its amount. You do not need to place a second order to compare them.']
  },
  'reduce-china-shipping-cost-promo-codes': {
    tool:'consolidation-calculator',guide:'split-shipment-strategy',
    zh:['先合箱还是先比较运费折扣？','先取得两种包装方案的完整报价。合箱要把换箱费加回来，不能只比较国际运费。','两件分寄分别为 90 元和 70 元，若均按八折计费，共 128 元。合箱运费 150 元，折后 120 元。换箱费低于 8 元才更省；若另付 12 元，合箱反而多花 4 元。','先向仓库确认包装后的尺寸、计费重和换箱费，再决定是否合并。'],
    en:['When does repacking wipe out the saving?','Price the two packing options first. Include any repacking charge outside the discounted shipping quote.','Separate freight quotes of CNY 90 and 70 cost 128 after 20% off both. Combined freight of 150 falls to 120. Repacking must cost less than 8 to save money. At a fee of 12, combining costs 4 more.','Ask for the packed dimensions, billed weight and repacking charge before agreeing to combine.']
  },
  'pay-shipping-fee': {
    tool:'shipping-calculator',guide:'shipping-budget-worksheet',
    zh:['付款币种不同，怎样对齐两份账单？','先把两份报价换算成同一币种，再加上各自的支付费用。','假设折后运费为 160 元人民币，按 1 加元兑 5 元人民币换算是 32 加元。支付渠道另收 2 加元后共 34 加元；如果另一个渠道直接报 33 加元且无额外费用，后者少付 1 加元。','保存结算币种、使用的汇率和手续费；核对是否已包含换汇成本。'],
    en:['How do you compare two payment currencies?','Convert the quotes into one currency before adding any payment charges.','At an example rate of CNY 5 per Canadian dollar, a discounted CNY 160 quote equals CAD 32. With a CAD 2 payment fee the cost is CAD 34. An all-in CAD 33 option costs CAD 1 less.','Record the currency, rate and fees. Avoid adding a conversion fee already included in the quoted amount.']
  },
  'shipping-budget-worksheet': {
    tool:'shipping-calculator',guide:'landed-cost-calculation',
    zh:['预算还剩多少可以用于清关和派送？','把尚未报价的项目留空，先算出可承受的上限。','预算 600 元，商品 420 元，国内配送 15 元，折后国际运费 120 元，包装 10 元。已知支出 565 元，还剩 35 元。清关和派送若合计 50 元，就会超支 15 元。','将 35 元标记为预算余额，不要当成税费估值。'],
    en:['How much room is left for charges on arrival?','Leave unquoted costs blank and calculate the maximum you can still afford.','With a CNY 600 budget, goods at 420, domestic delivery at 15, discounted freight at 120 and packing at 10 add up to 565. That leaves 35. If clearance and delivery cost 50, you are 15 over budget.','Label the 35 as remaining budget, not as a tax estimate.']
  },
  'weight-and-billing-rules': {
    tool:'chargeable-weight',guide:'volumetric-weight-calculation',
    zh:['只差 10 克，为什么会多收一档？','比较重量前先看进位规则。首重以外的零头是否进位，取决于报价单。','假设首重 1 千克收 40 元，续重每 0.5 千克收 12 元，不足一档向上进位。计费重 2 千克对应两档，共 64 元；2.01 千克对应三档，共 76 元。','如数值异常，先核对外包装重量和量方结果，再对照续重单位。'],
    en:['Why can an extra 10 grams add a full charge?','Read the increment rule before comparing weights. Some quotes round each started increment up.','Suppose the first kilogram costs CNY 40 and each additional 0.5 kg costs 12, rounded up. At 2 kg the parcel uses two increments and costs 64. At 2.01 kg it uses three and costs 76.','Check the packaging weight, measured dimensions and the increment on your own rate sheet.']
  },
  'volumetric-weight-calculation': {
    tool:'volumetric-weight',guide:'packing-hacks-volumetric-weight',
    zh:['箱高降到多少，再压缩也不省运费？','把实重乘以线路除数，再除以箱底面积，就能找到体积重等于实重时的箱高。','假设实重 6 千克，箱底 50 × 40 厘米，除数 6,000。临界箱高为 6 × 6,000 ÷ 2,000 = 18 厘米。若取实重和体积重中的较大值，箱高从 18 降到 15 厘米，计费重仍是 6 千克。','优先保护商品，别为了低于这个临界点而拆掉防压层。'],
    en:['At what box height does compression stop saving money?','Multiply actual weight by the route divisor, then divide by the area of the base. That gives the height where actual and volumetric weights match.','A 6 kg parcel has a 50 × 40 cm base and a divisor of 6,000. The break-even height is 6 × 6,000 ÷ 2,000 = 18 cm. If the higher weight is billed, reducing height from 18 to 15 cm still leaves 6 kg chargeable.','Keep protective padding when a smaller box would not change the billed weight.']
  }
};

const canadaCases=JSON.parse(readFileSync(new URL('./canada-guide-cases.json',import.meta.url),'utf8'));
const canadaSteps={
  'canada-customs-and-duties':'landed-cost-calculation',
  'canada-route-comparison':'air-vs-sea-freight',
  'taobao-shipping-to-canada':'parcel-arrival-notice'
};

export function caseFor(g) {
  if (canadaCases[g.slug]) return {
    ...canadaCases[g.slug][g.lang],guide:canadaSteps[g.slug],
    tool:g.slug==='taobao-shipping-to-canada'?'consolidation-calculator':'shipping-calculator',
    market:'canada'
  };
  const record=checkoutCases[g.slug];
  if(!record) return null;
  const [heading,decision,example,proof]=record[g.lang];
  return {heading,decision,example,proof,tool:record.tool,guide:record.guide};
}
