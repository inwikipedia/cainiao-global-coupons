// Checkout examples describe what to compare, not rates or guaranteed services.
const markets = {
  malaysia: ['MY','Malaysia promo code','Does it work for Sabah and Sarawak?',
    'Quote the actual postcode. A quote for Kuala Lumpur does not establish the routes or discounts available to an address in East Malaysia.',
    'For a shipment to Sabah or Sarawak, compare the final delivery fees separately. Check the billed weight for each route before choosing between air and sea.'],
  singapore: ['SG','Singapore promo code','Is pickup cheaper than delivery in Singapore?',
    'Enter the six-digit postcode for the delivery address. If a collection point is offered, check its opening hours and parcel size limit before choosing it.',
    'Compare the delivery total after the code with the pickup total plus your return fare. If you would need two trips for a bulky order, include both trips.'],
  australia: ['AU','Australia discount code','Does a metro quote apply to a regional address?',
    'Use your actual suburb, state and postcode rather than a nearby capital city. Look for a separate regional delivery charge and check whether delivery reaches your door or ends at a depot.',
    'For a parcel going outside metropolitan Sydney, compare the full regional quotes. A lower base price can lose its advantage if you need to collect the parcel from a distant depot.'],
  'united-states': ['US','US promo code','Which US shipping option meets my deadline?',
    'Quote both services to the same state and ZIP Code. Check whether the displayed transit time starts at warehouse dispatch or when you pay. Leave time for any parcels still travelling to the warehouse.',
    'For a gift and a bulky non-urgent order, compare shipping the gift separately against sending both by the faster route. Count the initial charge on each shipment.'],
  canada: ['CA','Canada coupon code','What if the Canadian quotes include different fees?',
    'Use the same province and postal code for both quotes. Record any tax, handling or delivery charges shown separately. Mark a fee as unknown if the quote does not say whether it is included.',
    'Compare totals in one currency. If the checkout is in CNY, calculate the saving in CNY before converting to CAD. Do not apply the shipping discount to the entire cost of your goods.'],
  'united-kingdom': ['GB','UK promo code','Will repacking save more than the code?',
    'Use the complete UK postcode and the outer dimensions of the packed box. For light, bulky goods such as bedding, compare the billed weight shown for each service rather than the product weight.',
    'Ask for the cost of repacking before agreeing to it. Compare the original discounted total with the new quote plus the repacking fee, and check that the item still has enough protection.'],
  japan: ['JP','Japan promo code','How do I compare shipping costs in yen?',
    'Check the prefecture and postal code before comparing delivery options. Keep a record of the amount and currency shown on each quote.',
    'When one estimate is in yen and another in yuan, convert both at the same rate for comparison. Confirm the amount your payment provider will charge separately.'],
  thailand: ['TH','Thailand promo code','Should I wait for another parcel?',
    'Select the actual province, district and postcode. A quote for central Bangkok may not reflect the options available at your address.',
    'Compare the cost of two shipments with one combined shipment. Check storage dates and add any waiting costs before deciding whether to hold the first parcel.'],
  taiwan: ['TW','Taiwan promo code','Can I collect a combined order in store?',
    'If a store pickup option appears, compare the packed dimensions and weight with the limits shown for that location. Check the selected store again after combining parcels.',
    'If the combined box is too large, compare two smaller pickup orders with a single home delivery. Only count the discount on shipments where it actually appears.'],
  russia: ['RU','Russia promo code','How do I compare pickup and home delivery?',
    'Use the destination city and postal code to see which collection points are available. Check the collection window and how you will carry a heavy box home.',
    'Compare the discounted home delivery price with the collection price plus travel costs. If pickup is unavailable after consolidation, check the size of the combined parcel.']
};

export function englishLanding(d) {
  const [region, keyword, question, before, after] = markets[d.slug];
  return {
    d, comparison:after, landing:true, lang:`en-${region}`, url:`/en/coupons/${d.slug}/`,
    title:`Cainiao ${keyword}: ${d.code}`,
    description:`Try ${d.code} at Cainiao consolidated shipping checkout for ${d.en}. ${question}`,
    html:`<h2>${question}</h2><p>${before}</p><p>${after}</p>
<h2>How to check ${d.code} before paying</h2>
<ol><li>Select your parcels and delivery option. Note the total with any automatic vouchers already applied.</li>
<li>Look for a promo code field when paying for international shipping, rather than at the Taobao product checkout. If available, enter <strong>${d.code}</strong>.</li>
<li>Check the new total without changing the shipment. If the code replaces a better voucher, restore the original option before payment.</li></ol>
<h2>What if the total stays the same?</h2><p>Check the destination, eligible service, minimum spend and expiry shown in your account. If the code only adds a voucher, see whether you still need to select it.</p>`
  };
}

export function frenchCanada(d) {
  return {d, landing:true, lang:'fr-CA', url:'/fr-ca/coupons/canada/',
    labels:['Français (CA)','Copier','Copié','Copiez manuellement','Code de référence répertorié par ce guide indépendant et non officiel. Essayez-le à la caisse ; les conditions, l’admissibilité et le rabais réel sont déterminés par Cainiao.','Livraison avec Cainiao','Toutes les destinations'],
    title:`Code promo Cainiao Canada : ${d.code}`,
    description:`Essayez ${d.code} au moment de payer les frais d’expédition de vos colis regroupés vers le Canada. Comparez le total avant et après le rabais.`,
    html:`<h2>Où entrer le code?</h2><ol><li>Sélectionnez les colis à regrouper et vérifiez la province et le code postal du destinataire.</li><li>Notez le total avec les rabais déjà appliqués. Si un champ de code promo apparaît au paiement du transport international, entrez ${d.code}.</li><li>Vérifiez le montant à payer. Si le nouveau code remplace un rabais plus avantageux, rétablissez l’offre initiale.</li></ol>
<h2>Comment comparer deux tarifs en dollars canadiens?</h2><p>Vérifiez si les deux tarifs comprennent la livraison à domicile et les frais de traitement. Si une dépense n’est pas indiquée, demandez si elle est incluse avant de comparer. Convertissez ensuite les deux montants en dollars canadiens au même taux.</p>
<h2>Le code ne fonctionne pas?</h2><p>Vérifiez les modes de livraison admissibles, le seuil d’achat et la date limite indiqués dans votre compte. Un code saisi au paiement des articles sur Taobao ne permet pas de vérifier le rabais sur le transport international.</p>`};
}
