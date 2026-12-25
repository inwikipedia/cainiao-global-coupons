import {SOURCES} from '../content/sources.mjs';
import {traditional} from './traditional.mjs';

// Destination-specific checks separate import admissibility, taxes and carrier acceptance.
const decisions={
  australia:['au-daff-timber','木制品有树皮、泥土或虫蛀痕迹？先让卖家提供材质、表面和包装照片，再对照澳大利亚检疫条件。可能产生的检查、处理或退运费用，不应当作已包含在运费里。','If a wooden item shows bark, soil or signs of insects, get photographs of the material and packaging before checking Australian biosecurity conditions. Do not assume the freight quote includes inspection, treatment or return costs.'],
  'united-states':['us-fda-personal-importation','寄药品前先确认美国 FDA 的自用进口要求。境外可购买、在境外获批或用于自用，都不能单独证明可以寄入美国。先核对成分和用途，再询问线路是否接收。','Check FDA personal-importation requirements before sending medicine. Availability, approval abroad or personal use does not by itself establish that a shipment may enter the United States. Verify the product and intended use before asking the carrier about acceptance.'],
  japan:['jp-customs-low-value-imports','同一发票的商品不要按件分别套用低值免税。日本海关还说明了同一寄件人向同一收件人同时发出多件邮包的判断；某些品类有例外，报价前应核对。','Do not test low-value relief separately for each item on one invoice. Japan Customs also explains how parcels sent at the same time by the same sender to the same recipient are treated, and lists product exceptions to check before budgeting.'],
  singapore:['sg-iras-lvg','结算已收 GST 时，保存发票并确认承运商收到已缴税信息。空运或邮寄应分别核对单件商品销售价值与整票包含运费、保险的价值，不能把两种口径混用。','If GST was collected at checkout, keep the invoice and ask whether the paid-GST information reached the carrier. For air or post, distinguish each item’s sales value from the consignment value that includes freight and insurance.'],
  thailand:['th-customs-restricted-prohibited','化妆品和保健品不能仅凭商品名判断能否寄送。先按实际成分、用途及数量核对泰国进口许可要求，再问线路能否受理；不要把承运商接单当成海关放行。','Do not use only the product name to assess cosmetics or supplements. Check Thai import permission requirements against the ingredients, intended use and quantity before confirming carrier acceptance. Acceptance is not customs clearance.'],
  taiwan:['tw-customs-consignee-authentication','快递申报资料与订单不一致时，先核对收件人资料和报关内容。不要在未核对的情况下确认申报；联系报关或配送服务方处理不一致，再继续核价。','If an express consignment declaration does not match your order, check the consignee details and declaration before confirming it. Ask the broker or delivery provider how to resolve the discrepancy before finalizing your cost estimate.'],
  malaysia:['my-rmcd-lvg','付款页已列低价值商品销售税时，保存订单和税额。该销售税与入境环节的估价、邮寄或空运减免及承运商代办费不是同一项，核价时分开记录。','If checkout lists low-value-goods sales tax, retain the order and tax amount. Keep that charge separate from import valuation, applicable postal or air relief and any carrier service fee when comparing quotes.'],
  russia:['ru-eec-personal','先分清个人自用物品走承运商还是国际邮包。分别核对对应的物品分类、申报与费用，不要把随身入境的旅客额度用到邮包报价。','Distinguish personal goods shipped by carrier or international post from goods carried by a traveler. Check the classification, declaration and charges for the selected shipment method rather than using a passenger allowance.'],
  'united-kingdom':['gb-hmrc-parcels','寄往英国时，把商品增值税、关税和配送公司的手续费分开比较。购买订单、私人礼物、含消费税商品及北爱尔兰适用情况不能混用同一套金额判断。','Separate VAT, Customs Duty and delivery-company handling fees. Do not apply the same value rules across purchases, private gifts, excise goods and the relevant Northern Ireland cases.'],
};

export function marketImportDecision(page,key,esc) {
  const row=decisions[page.d.slug];
  if(!row || !page.landing || !['zh','zh-tw','en'].includes(key)) return '';
  const [id,zh,en]=row, source=SOURCES[id];
  if(!source) throw Error(`Unknown import source: ${id}`);
  const title={zh:'这个目的地寄件前先核对什么','zh-tw':'寄往這個目的地前先確認什麼',en:'What to check before shipping'}[key];
  const note=key==='en'?en:key==='zh-tw'?traditional(zh):zh;
  const link=key==='en'?source.title.en:key==='zh-tw'?traditional(source.title.zh):source.title.zh;
  return `<section id="import-decision"><h2>${title}</h2><p>${esc(note)}</p><p><a href="${esc(source.url)}">${esc(source.publisher+' · '+link)}</a></p></section>`;
}
