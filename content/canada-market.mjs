import { localeFor } from './language-menu.mjs';

const copy = {
  zh: ['加拿大到手成本：先看报价包含什么',
    '以同一邮编、同一包裹为例：商品和中国境内运费共 120 CAD。线路 A 报价 48 CAD，已含全部进口税费且无需另付清关费，到手成本为 168 CAD。线路 B 报价 36 CAD，另付税费 10 CAD、清关服务费 5 CAD，合计 171 CAD。报价低 12 CAD，到手反而多付 3 CAD。',
    '计算示例中两条线路都按用码前的金额比较。使用优惠码时先确认线路、账户资格、门槛和有效期；如果原有优惠券被替换，请比较两次实付总额。已折后报价不要再减一次。',
    '进口税费和清关服务费分开核对。先确认收件省份，再向承运商确认有哪些费用未含在报价内。食品还要区分随身携带和邮寄，不能直接套用旅客入境条件。',
    '比较加拿大到手成本','寄加拿大前检查清关资料'],
  'zh-tw': ['寄加拿大：先確認報價包含哪些費用',
    '以相同郵遞區號與同一包裹為例，商品及中國境內運費共 120 CAD。路線 A 報價 48 CAD，已含全部進口稅費且不另收報關服務費，總計 168 CAD。路線 B 報價 36 CAD，另付稅費 10 CAD、報關服務費 5 CAD，總計 171 CAD。運費低 12 CAD，到手反而多付 3 CAD。',
    '計算範例採用兩條路線折抵前的金額。輸入代碼前請核對路線、帳戶資格、門檻與有效期限。若原優惠券被取代，請比較兩次結帳總額，已折價的報價不要重複扣除。',
    '請分開核對進口稅費和報關服務費，確認收件省份及承運商另收的費用。食品隨身攜帶與郵寄的規定可能不同，寄件前請先查詢。',
    '比較加拿大到手成本','加拿大清關與申報資料'],
  en: ['Compare the cost at delivery, not just the shipping quote',
    'For the same parcel and postal code, assume goods and domestic shipping cost CAD 120. Route A costs CAD 48 including all import charges, with no extra brokerage fee. Total: CAD 168. Route B costs CAD 36 plus CAD 10 in duties and taxes and CAD 5 in brokerage. Total: CAD 171. The lower shipping quote costs CAD 3 more overall.',
    'Both example totals are before discounts. Check route and account eligibility, minimum spend and expiry at checkout. If the code replaces a voucher, compare the two final totals. Do not deduct a saving twice.',
    'Check the delivery province and ask which charges the carrier excludes. Keep import duties and taxes separate from brokerage. For food, check the conditions for mail or courier, not just what travellers may carry.',
    'Compare landed costs for Canada','Canadian customs and documents'],
  'fr-ca': ['Comparer le coût à la livraison au Canada',
    'Pour le même colis et le même code postal, supposons que les achats et le transport en Chine coûtent 120 CAD. Le devis A de 48 CAD inclut les droits et taxes, sans frais de courtage à ajouter : total de 168 CAD. Au devis B de 36 CAD s’ajoutent 10 CAD de droits et taxes et 5 CAD de courtage : total de 171 CAD. Le devis le moins cher coûte finalement 3 CAD de plus.',
    'Les deux montants de cet exemple sont calculés avant rabais. Vérifiez le service, l’admissibilité du compte, le minimum requis et la date limite. Si le code remplace un coupon, comparez les deux totaux sans déduire deux fois le rabais.',
    'Confirmez la province de livraison et les frais exclus du devis. Distinguez le courtage des droits et taxes. Pour les aliments, vérifiez les règles des envois postaux ou par messagerie plutôt que celles des bagages accompagnés.',
    'Comparer les coûts à la livraison','Documents de dédouanement au Canada']
};

export function canadaPanel(page, esc) {
  if (page.d.slug!=='canada' || (!page.landing && page.slug!=='shipping-calculator')) return '';
  const {key,path} = localeFor(page.lang);
  const terms = copy[key];
  const example=terms ? `<h2 id="landed-cost">${esc(terms[0])}</h2><p>${esc(terms[1])}</p><p>${esc(terms[2])}</p><p>${esc(terms[3])}</p>
  <p><a href="${path}${page.landing?'coupons/canada/shipping-calculator/':'guides/canada-customs-and-duties/'}">${esc(terms[page.landing?4:5])} →</a></p>` : '';
  return example;
}
