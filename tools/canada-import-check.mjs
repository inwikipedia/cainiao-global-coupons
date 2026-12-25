const copy = {
  zh: {
    title: '邮寄到加拿大，谁核定税费？',
    mail: '加拿大边境服务局（CBSA）判断邮件内的物品能否入境并核定税费。加拿大邮政负责投递和代收税费，可能另收处理费。',
    tax: '加拿大税务局（CRA）说明，免关税不一定免 GST/HST。计税价值可能包含关税和消费税，所在省份也会影响应缴税额。',
    calculator: '计算器只汇总已填费用，不核定税额。',
    links: ['CBSA：国际邮件处理', 'CRA：进口商品的 GST/HST']
  },
  'zh-tw': {
    title: '郵寄到加拿大，誰核定稅費？',
    mail: '加拿大邊境服務局（CBSA）判定郵件內的物品能否入境並核定稅費。加拿大郵政負責投遞與代收稅費，可能另收處理費。',
    tax: '加拿大稅務局（CRA）說明，免關稅不代表免繳 GST/HST。課稅基礎可能包含關稅及消費稅，所在省份也會影響應繳稅額。',
    calculator: '計算機只加總已填寫的費用，不核定稅額。',
    links: ['CBSA：國際郵件處理', 'CRA：進口商品的 GST/HST']
  },
  en: {
    title: 'Who assesses charges on mail to Canada?',
    mail: 'The CBSA decides whether goods can enter Canada and assesses duties and taxes. Canada Post delivers the parcel, collects amounts owing and may charge a separate handling fee.',
    tax: 'The CRA explains that duty-free goods may still be subject to GST/HST. The taxable value can include duty and excise tax, and your province can affect the amount due.',
    calculator: 'The calculator adds the costs you enter. It does not assess taxes.',
    links: ['CBSA: International mail processing', 'CRA: GST/HST on imports']
  },
  'fr-ca': {
    title: 'Qui détermine les droits et taxes sur les colis postaux?',
    mail: 'L’ASFC décide si les marchandises peuvent entrer au Canada et établit les droits et taxes. Postes Canada livre le colis, perçoit les sommes dues et peut facturer des frais de manutention distincts.',
    tax: 'Selon l’ARC, la TPS/TVH peut s’appliquer même sans droits de douane. La valeur taxable peut inclure les droits et la taxe d’accise. Le montant peut aussi varier selon votre province.',
    calculator: 'La calculatrice additionne les coûts saisis sans déterminer les taxes exigibles.',
    links: ['ASFC : Traitement du courrier international', 'ARC : TPS/TVH sur les importations']
  }
};

export function canadaImportCheck(page, key, esc) {
  const calculator = page.slug === 'shipping-calculator';
  if (page.d.slug !== 'canada' || !(page.landing || page.slug === 'routes' || calculator)) return '';
  const text = copy[key];
  if (!text) return '';
  const french = key === 'fr-ca';
  const mail = `https://www.cbsa-asfc.gc.ca/publications/dm-md/d5/d5-1-1-${french ? 'fra' : 'eng'}.html`;
  const tax = french
    ? 'https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/facturer-percevoir-importations-exportations.html'
    : 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-imports-exports.html';
  return `<section id="canada-import-check"><h2>${esc(text.title)}</h2>
<p>${esc(text.mail)}</p>
<p>${esc(text.tax)}${calculator ? ' ' + esc(text.calculator) : ''}</p>
<p><a href="${mail}">${esc(text.links[0])}</a> · <a href="${tax}">${esc(text.links[1])}</a></p></section>`;
}
