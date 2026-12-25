import { readFileSync } from 'node:fs';
import { locales, localeFor } from './language-menu.mjs';
import { copyFor } from './global.mjs';

const localExamples = new Map(locales.filter(l=>l.key!=='zh').map(({key}) => {
  const data=JSON.parse(readFileSync(new URL(`./market-copy/${key}.json`,import.meta.url),'utf8'));
  return [key,data];
}));

// Each example isolates one decision. The amounts are illustrative inputs, not rates.
const examples = {
  australia: ['郊区派送费的分界点','同一个澳洲邮编，送到家报价为 88 澳元；另一条线路折后 70 澳元，另计偏远地区派送费。两者相差 18 澳元。附加费低于 18 澳元才有优势，等于 18 澳元时两者同价。询价时要写明收件邮编和是否送到门口。'],
  'united-states': ['送礼时先排除赶不上的线路','假设礼物要在 12 月 20 日前送到波士顿，仓库预计 12 月 10 日交运。按自然日估算，经济线需要 8 至 12 天，预计 18 至 22 日送达；快线需要 4 至 7 天，预计 14 至 17 日送达。经济线即使便宜 12 美元，也有错过日期的风险。两种估算都要另看揽收和清关时间。'],
  japan: ['先比较人民币差额，再换算日元','寄到大阪的同一订单，用码前运费 96 元，用码后 90 元。假设按每元人民币折合 20 日元换算，节省 6 × 20 = 120 日元。若两次付款使用不同支付渠道，应另外比较手续费，不能把汇率差也当成优惠码抵扣。'],
  singapore: ['到自提点取件值得吗？','假设同一新加坡邮编的自提运费为 12 新元，宅配为 16 新元。自提往返交通费 3 新元时，实际只省 1 新元；如果大箱需要叫车，来回超过 4 新元就不如宅配。下单前先确认自提点收件尺寸和营业时间。'],
  thailand: ['等齐包裹的仓储成本','寄往清迈的两件商品分开发送各需 260 泰铢，合包报价 440 泰铢。最多可省 80 泰铢。假设等第二件入仓需再付 4 天仓储费，每天 25 泰铢，则合包总支出为 540 泰铢，比直接分寄多 20 泰铢。先核对免费仓储的截止时间。'],
  taiwan: ['分两箱超取还是一箱宅配？','假设合包后超过门店可收尺寸，需要拆成两箱，每箱超取运费 135 新台币。两箱总计 270 新台币；同一地址整箱宅配折后 250 新台币，宅配反而少 20 新台币。若拆箱另收费，记得把这笔费用加入超取方案。'],
  malaysia: ['分开比较西马与东马的到门费用','同一批货寄到吉隆坡的报价不能直接用于沙巴。假设按沙巴收件邮编重新询价，海运 55 令吉、末端配送另收 18 令吉，空运到门 70 令吉。海运到门合计 73 令吉，比空运多 3 令吉。先确认两条线路都能送到该地址，再核对优惠。'],
  russia: ['重件分两次取货的总成本','假设同一俄罗斯收件城市的自提报价 900 卢布，送到家报价 1,200 卢布。两个包裹分批到达，去自提点每次往返 180 卢布，跑两次合计 1,260 卢布。若取件期限允许同时取走，两箱一次带回则为 1,080 卢布。'],
  'united-kingdom': ['靠垫合箱后按几公斤询价？','假设寄往英国的靠垫含包装重 4 千克，外箱 60 × 40 × 30 厘米，报价单采用体积重除数 6,000，取实重和体积重中的较大值。体积重为 12 千克。箱高降至 20 厘米后为 8 千克，询价时应比较 12 千克与 8 千克两个档位，再看换箱费是否值得。']
};
export function exampleFor(key,slug) {
  return key==='zh' ? examples[slug] : localExamples.get(key)?.[slug];
}

export function marketExample(page,esc) {
  if (!page.landing) return '';
  const {key}=localeFor(page.lang);
  const example=exampleFor(key,page.d.slug);
  // Four Canadian editions already have a dedicated cost comparison.
  if (!example) return '';
  const local=copyFor(page.lang);
  const label=key==='zh'?'计算示例：':key==='en'?'Example: ':local.example+' · ';
  const action=key==='zh'?`用自己的报价比较${page.d.zh}运费`:key==='en'?`Compare shipping quotes for ${page.d.en}`:local.ui.shipping;
  return `<section id="quote-example"><h2>${esc(example[0])}</h2><p><strong>${esc(label)}</strong>${esc(example[1])}</p><p><a href="${page.url}shipping-calculator/">${esc(action)} →</a></p></section>`;
}
