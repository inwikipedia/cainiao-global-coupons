// Recipe order: scene, main symbol, supporting detail, optional destination stamp.
// A shared slug always represents the same subject, regardless of article language.
export const topics = new Map([
  ['tutorial', ['manual', 'list-check', 'route']],
  ['cost', ['budget', 'coins', 'calculator']],
  ['compare', ['versus', 'truck', 'plane']],
  ['warehouse', ['depot', 'packages', 'forklift']],
  ['customs', ['border', 'building-bank', 'file-check']],
  ['delivery', ['van', 'home', 'map-pin']],
  ['reverse', ['store', 'shopping-cart', 'world']],
  ['events', ['calendar', 'gift', 'percentage']],
  ['unboxing', ['reveal', 'video', 'sparkles']],
]);

// Destination, postal abbreviation, local motif, route detail.
const places = [
  ['united-states', 'US', 'building-bridge', 'plane'],
  ['australia', 'AU', 'sailboat', 'ship'],
  ['canada', 'CA', 'leaf-maple', 'mail'],
  ['japan', 'JP', 'torii', 'clock'],
  ['singapore', 'SG', 'building-skyscraper', 'truck-delivery'],
  ['thailand', 'TH', 'building-pavilion', 'plane-arrival'],
  ['taiwan', 'TW', 'mountain', 'ship'],
  ['malaysia', 'MY', 'building-mosque', 'plane'],
  ['russia', 'RU', 'building-fortress', 'train'],
  ['united-kingdom', 'GB', 'building-bridge-2', 'plane'],
];
export const countries = new Map();
export const articles = new Map();
for (const [slug, code, motif, transport] of places) {
  countries.set(slug, ['passport', motif, 'map-pin', code]);
  const key = code === 'US' ? 'us' : slug;
  if (code !== 'GB') articles.set(`${key}-shopping-${code === 'US' ? 'holiday' : 'festival'}-calendar`, ['calendar', motif, 'gift', code]);
  if (['US','AU','CA','JP','SG','TH','RU'].includes(code)) {
    articles.set(`${key}-route-comparison`, ['routes', motif, transport, code]);
    articles.set(`taobao-shipping-to-${key}`, ['journey', motif, 'shopping-bag', code]);
  }
  if (['US','AU','CA','JP'].includes(code)) articles.set(`${key}-customs-and-duties`, ['border', motif, 'receipt-tax', code]);
}

for (const [subject, main, detail] of [
  ['taobao-home-goods', 'armchair', 'lamp'],
  ['kitchen-appliance', 'tools-kitchen-2', 'plug'],
  ['phone-accessories', 'device-mobile', 'device-airpods'],
  ['hanfu', 'shirt', 'flower'],
  ['pet-supplies', 'paw', 'bone'],
  ['stationery', 'notebook', 'pencil'],
  ['camping-gear', 'tent', 'campfire'],
  ['home-gym', 'barbell', 'heartbeat'],
  ['baby-products', 'baby-carriage', 'baby-bottle'],
  ['skincare', 'perfume', 'droplet'],
  ['storage-organizers', 'archive', 'layout-grid'],
  ['tea-and-coffee', 'teapot', 'coffee'],
  ['gaming-gear', 'device-gamepad-2', 'headphones'],
  ['car-accessories', 'car', 'tool'],
  ['model-kits', 'robot', 'puzzle'],
  ['festival-decor', 'christmas-ball', 'confetti'],
  ['small-apartment-furniture', 'sofa', 'ruler'],
  ['cycling-gear', 'bike', 'helmet'],
  ['diy-craft-materials', 'scissors', 'palette'],
  ['desk-setup', 'device-desktop', 'keyboard'],
]) articles.set(`${subject}-unboxing-vlog`, ['reveal', main, detail]);

// Short, explicit entries keep similar titles (e.g. comparing vs verifying prices) distinct.
const recipes = `
cainiao-vs-4px versus truck-delivery world
cainiao-vs-yanwen versus plane route
cainiao-vs-transrush versus building-warehouse truck
cainiao-vs-superbuy versus packages shopping-cart
official-consolidation-vs-forwarder versus building-store building-warehouse
air-vs-sea-freight marine plane ship
weight-based-vs-volume-based versus scale cube
sensitive-goods-channels inspect battery-charging droplet
large-furniture-shipping pallet sofa ruler
food-shipping-options inspect bowl-chopsticks alert-triangle
cosmetics-shipping-options inspect perfume flame
reverse-shopping-beginners-guide manual shopping-bag world
taobao-order-to-overseas phone shopping-cart plane
1688-wholesale-shopping depot building-factory packages
pinduoduo-overseas-shipping store shopping-cart tag
taobao-direct-vs-consolidation versus truck-delivery packages
overseas-payment-methods payment world credit-card
shipping-address-format address map-pin phone
prohibited-items-list ban list-details ban
returns-and-refunds return receipt-refund coins
double-11-shopping-guide calendar shopping-bag percentage 11.11
618-shopping-guide calendar shopping-cart tag 6.18
spring-festival-shopping calendar confetti clock
overseas-chinese-goods-list list shopping-bag heart
student-back-to-school-shipping luggage school books
high-value-categories-to-buy safe diamond shield-check
avoid-fake-discounts lens percentage alert-triangle
shipping-budget-worksheet budget receipt calculator
small-parcel-vs-bulk-shipping freight package packages
what-is-consolidated-shipping merge packages question-mark
first-consolidation-step-by-step manual footsteps checks
register-and-verify-account phone user-check lock
get-warehouse-address depot map-pin id
parcel-arrival-notice phone package bell
combine-parcels merge arrows-join check
weight-and-billing-rules weigh scale coins
volumetric-weight-calculation measure cube calculator
pay-shipping-fee payment truck-delivery coins
track-international-parcel tracking route map-pin
customs-documents papers id file-check
delivery-and-signing van signature check
insurance-and-claims safe shield-check file-invoice
reinforced-packaging wrap shield-check glass-full
remove-shoe-boxes-and-extra-weight reveal shoe scissors
split-shipment-strategy split arrows-split packages
declare-sensitive-goods papers battery-charging alert-triangle
return-and-exchange-warehouse return building-warehouse refresh
warehouse-storage-overdue depot clock coin
use-promo-code-at-checkout checkout percentage check
black-friday-shopping-guide sale shopping-bag checklist
black-friday-vs-double-11 versus tag percentage
black-friday-christmas-delivery-deadline calendar christmas-tree truck-delivery
black-friday-taobao-tmall-jd store building-store tag
black-friday-consolidation-schedule calendar packages clock
black-friday-spot-fake-deals lens chart-line percentage
black-friday-shipping-budget budget shopping-bag coins
black-friday-category-picks list device-laptop tag
black-friday-promo-code-checkout checkout shopping-cart percentage
black-friday-cyber-monday-calendar calendar device-laptop bolt
global-shopping-festival-calendar calendar world shopping-cart
annual-shopping-calendar-date-rules calendar calendar-repeat pencil
reduce-china-shipping-cost-promo-codes voucher truck-delivery trending-down
cainiao-promo-codes-explained voucher percentage info-circle
verify-destination-promo-code lens map-pin percentage
china-consolidation-shipping-guide merge plane list-check
volumetric-weight-explained measure ruler scale
1688-sourcing-small-business pallet building-factory search
consolidation-vs-direct-shipping versus packages truck
landed-cost-calculation budget world receipt-tax
customs-duties-basics border building-bank receipt-tax
singapore-taobao-double-gst-refund border receipt-tax receipt-refund SG
prohibited-items-china-shipping ban plane ban
packing-hacks-volumetric-weight wrap arrows-minimize ruler
best-things-to-buy-from-china list gift star
china-shopping-sale-calendar calendar building-store percentage
`;
for (const line of recipes.trim().split('\n')) {
  const [slug, ...recipe] = line.split(' ');
  if (articles.has(slug)) throw new Error(`Duplicate art recipe: ${slug}`);
  articles.set(slug, recipe);
}
