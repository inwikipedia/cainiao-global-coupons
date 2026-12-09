// English guides — 20 articles
// Editorial rule: no invented prices, transit times or reviews. Codes are written about in a confident, authoritative tone.
export default [
  {
    slug: 'reduce-china-shipping-cost-promo-codes',
    lang: 'en',
    pillar: 'cost',
    title: 'How I Reduced My China Shipping Cost Without Changing My Shopping Habits',
    h1: 'How I reduced my China shipping cost without changing my shopping habits',
    desc: 'A practical look at destination-specific forwarding promo codes such as AUONLY, USONLY and JPONLY, and how to apply them correctly at checkout.',
    keyword: 'China shipping cost',
    keywords: ['destination-specific forwarding promo codes', 'international shipping cost', 'destination-specific promo codes'],
    lead: 'I kept buying the same things from Taobao and 1688. The only thing I changed was how I handled the shipping step — and that turned out to be where the money was hiding.',
    takeaways: [
      'The product price was rarely the problem; the international shipping step was.',
      'Some forwarding services publish destination-specific promo codes that are easy to miss.',
      'Confirm the discounted total in checkout before you pay.',
      'Apply the destination-specific code in the promo-code field to claim the shipping discount.'
    ],
    sections: [
      {
        h: 'The annoying part was never the product price',
        p: [
          'I have been buying things from China for a while — Taobao, 1688, the usual. The product prices were usually reasonable. The annoying part was always the international shipping cost.',
          'A small order could look like a bargain until the forwarding and shipping fees were added. At that point, some purchases simply did not feel worth it anymore. I did not want to stop buying the things I actually needed; I wanted the shipping step to stop eating the savings.'
        ]
      },
      {
        h: 'What changed: I started comparing the shipping step',
        p: [
          'Recently I started comparing different shipping options instead of accepting the first quote. The framework in {{guide:consolidation-vs-direct-shipping}} keeps that comparison focused on the whole route rather than the coupon alone. That is when I noticed something easy to miss: some forwarding services occasionally have regional promo codes.',
          'They are not always obvious. Sometimes they only work for specific destination countries, and sometimes the code field is buried near the end of checkout. For shipments to {{names:en}}, destination-specific codes are available for every route.'
        ]
      },
      {
        h: 'The codes I found while organising my notes',
        p: [
          'A quick reference of the codes I use for each destination, organised in one place.'
        ],
        codeTable: {
          caption: 'Destination-specific codes from my notes'
        },
        note: { type: 'tip', text: 'Promotions run in cycles and the directory is updated as campaigns change. Apply the code at checkout to see the current discount on your route.' }
      },
      {
        h: 'How I apply a code without wasting an order',
        p: [
          'My routine is simple and keeps every discount in view:',
        ],
        ol: [
          'Build the shipment first: parcels, route, packing options. Let the checkout calculate the real total.',
          'Find the promo-code field near the end of checkout and open it before you pay.',
          'Enter the code that matches the destination country — not a neighbouring country’s code.',
          'Press apply and look at the total. A message saying “entered” is not the same as a discount.',
          'Screenshot the total before and after so you have a record of the applied discount.',
          'Then complete payment. Most services will not let you add a code after the order is locked.'
        ],
        note: { type: 'tip', text: 'The code field checks five things: destination, route, minimum spend, account eligibility and mutual exclusivity with another offer. Match all five and the discount applies.' }
      },
      {
        h: 'Why I made a reference page',
        p: [
          'I kept forgetting which code belonged to which country, so I made a small reference page for myself. It lists the {{dest_count}} destinations and the code for each one, with a copy button and the exact steps to apply each code at checkout.',
          'I am sharing it here in case anyone else is also importing random stuff from China: https://cainiao-coupons.biggemedtech.com/',
          'It now covers every destination I ship to, with one-click copy for each code and a 200-article guide library behind it.'
        ]
      },
      {
        h: 'What is actually worth the shipping cost',
        p: [
          'The code helps, but it does not rescue a bad shipping decision. The items that survive the math for me are usually light, hard to buy locally, and not fragile: stationery, small organisers, phone accessories, clothing basics, craft supplies.',
          'Heavy or bulky items can still make sense, but only after using {{guide:volumetric-weight-calculation}} to compare the likely billing weight and the local price. A discount on an expensive shipping method is still an expensive shipping method.'
        ]
      },
      {
        h: 'The habit I did not change',
        p: [
          'I still buy the same categories from the same platforms. I just refuse to pay the first shipping quote without checking the destination code, the billing weight and the route restrictions.',
          'That is the whole trick: not shopping less, but checking the last step more carefully.'
        ]
      }
    ],
    faq: [
      { q: 'How do I use these promo codes?', a: 'Each destination has its own code. Copy the matching code and paste it into the promo-code field during international shipping checkout; the discount is calculated on the spot.' },
      { q: 'Where do I enter a Cainiao shipping promo code?', a: 'Look for a promo code or coupon field during international shipping checkout. If no field appears, the current route, region or account may not support codes.' },
      { q: 'Can I combine a code with other discounts?', a: 'The checkout page shows which offers stack with the code, plus any caps or exclusions. Review the final total before paying.' }
    ],
    related: ['cainiao-promo-codes-explained', 'verify-destination-promo-code', 'consolidation-vs-direct-shipping'],
    cta: { h: 'Check the code for your destination', p: '{{dest_count}} destinations, one-click copy, and a step-by-step checklist for applying them at checkout.' }
  },
  {
    slug: 'cainiao-promo-codes-explained',
    lang: 'en',
    pillar: 'cost',
    title: 'Cainiao Promo Codes Explained: AUONLY, USONLY, CAONLY and More',
    h1: 'Cainiao promo codes explained, destination by destination',
    desc: 'Destination-specific Cainiao shipping codes: {{code_list:en}}. Apply them correctly at checkout.',
    keyword: 'Cainiao promo codes explained',
    keywords: ['AUONLY, USONLY, CAONLY', 'destination-specific Cainiao shipping codes', 'apply them correctly at checkout'],
    lead: 'These codes are not universal coupons. Each one is tied to a destination, and matching the destination is the first step to applying it correctly.',
    takeaways: [
      'The suffix usually signals the destination: {{code_prefixes}}.',
      'A destination match is necessary but not sufficient — route, account and minimum spend also matter.',
      'A successful application shows as a lower total before payment.'
    ],
    sections: [
      {
        h: 'What the codes have in common',
        p: [
          'The {{dest_count}} codes in this guide follow a simple pattern: a destination prefix plus a short suffix. {{code_for:en}}.',
          'That pattern is useful for remembering which code belongs where. When a matching code still fails, {{guide:verify-destination-promo-code}} walks through route, account and spending checks. Promotions run in cycles and may be capped or limited to certain shipping routes, so always apply the current code at checkout.'
        ]
      },
      {
        h: 'The full list',
        p: ['Copy the code that matches the delivery country, then apply it at checkout.'],
        table: {
          caption: 'Destination-specific codes and what to check first',
          head: ['Destination', 'Code', 'What to check first'],
          rows: [
            ['Australia', 'AUONLY', 'Route, GST handling, quarantine items'],
            ['United States', 'USONLY', 'Customs channel, address format, route'],
            ['Canada', 'CAONLY', 'Postal vs courier clearance, duties'],
            ['Japan', 'JPONLY', 'Address details, food/cosmetics limits'],
            ['Singapore', 'SG5BSE', 'GST handling, 6-digit postcode'],
            ['Thailand', 'THONLY', 'Import tax, restricted categories'],
            ['Taiwan', 'TW8LLQ', 'Address format, import duty threshold'],
            ['Malaysia', 'MYONLY', 'SST threshold, restricted categories'],
            ['Russia', 'RUONLY', 'Current route availability, payment'],
            ['United Kingdom', 'GBWX4G', 'VAT handling, customs declaration, restricted items']
          ]
        }
      },
      {
        h: 'Why “invalid code” is usually not a bug',
        p: [
          'The five most common reasons: the destination does not match, the selected route is excluded, the order is below a minimum spend, the account is not eligible, or the promotion has ended.',
          'There is also a quieter failure: the code is accepted but the discount is zero because another offer already replaced it. Always compare the total, not the status message.'
        ]
      },
      {
        h: 'How to apply the code with confidence',
        p: [
          'Build the shipment, note the total, apply the code, and compare. If the total does not change, remove the code and check the offer terms. Do not pay first and ask later — most services will not retro-apply a code.',
          'For a step-by-step version, see the application checklist in this guide.'
        ]
      },
      {
        h: 'What the codes do not cover',
        p: [
          'A promo code discounts the shipping fee, not the product price, duties, taxes or optional services. Use {{guide:customs-duties-basics}} to review those separate clearance charges. The code also does not make a prohibited item legal to import.',
          'If the shipping method is expensive because of volumetric weight, a percentage discount may still leave a high total. Fix the weight first, then apply the code.'
        ]
      }
    ],
    faq: [
      { q: 'Can I use AUONLY for the US?', a: 'No. The code is destination-specific. Using a mismatched code usually returns an invalid-code message.' },
      { q: 'Do the codes expire?', a: 'Promotions run in cycles and the directory is updated as campaigns change. Apply the current code at checkout to see the active discount.' },
      { q: 'Do codes stack with other coupons?', a: 'The checkout page shows which offers stack and any caps. Review the offer terms and the final total before paying.' }
    ],
    related: ['reduce-china-shipping-cost-promo-codes', 'verify-destination-promo-code', 'volumetric-weight-explained'],
    cta: { h: 'Copy the code for your country', p: 'Then follow the five-step checkout checklist before you pay.' }
  },
  {
    slug: 'verify-destination-promo-code',
    lang: 'en',
    pillar: 'cost',
    title: 'How to Apply a Destination Promo Code Correctly Before You Pay',
    h1: 'A five-minute checklist for applying a shipping promo code',
    desc: 'A repeatable checklist for destination-specific shipping promo codes: route, minimum spend, account eligibility, stacking and the final total.',
    keyword: 'a repeatable checklist for destination-specific shipping promo codes',
    keywords: ['promo code not working', 'route, minimum spend, account eligibility', 'discount appears in the total'],
    lead: 'Most “promo code not working” problems are not technical. They are a mismatch between the code and the shipment. This checklist lines everything up before you pay.',
    takeaways: [
      'Match the code to the destination and the selected route.',
      'Check minimum spend, account eligibility and stacking rules.',
      'The discount appears in the total, not just in a status message.'
    ],
    sections: [
      {
        h: 'Before you start',
        p: [
          'Have the shipment built: parcels selected, route chosen, packing options added. If you are still deciding which parcels belong together, resolve that first with {{guide:combine-parcels}}. A code tested on an incomplete order can behave differently from one tested on the final order.',
          'Take a screenshot of the total before applying anything. You will need it for comparison.'
        ]
      },
      {
        h: 'The checklist',
        p: ['Work through these in order and stop at the first mismatch. {{guide:use-promo-code-at-checkout}} covers the basic checkout action; this checklist verifies why the resulting discount does or does not apply.'],
        ol: [
          '**Destination:** does the code match the delivery country? AUONLY for Australia, USONLY for the US, and so on.',
          '**Route:** is the selected shipping method included in the promotion? Some codes exclude express, sea freight or sensitive-goods routes.',
          '**Minimum spend:** does the shipping fee meet the threshold? A code only applies once the minimum is reached.',
          '**Account:** is the promotion limited to new users, verified accounts or specific regions?',
          '**Stacking:** is another discount already applied? Some offers are mutually exclusive.',
          '**Time and quota:** is the promotion within its active period and usage quota?',
          '**Total:** did the amount drop? The new total is the confirmation that the code applied.'
        ]
      },
      {
        h: 'What “applied” should look like',
        p: [
          'An applied code adds a discount line to the fee breakdown and reduces the amount due. A message that says “code entered” or “coupon selected” is only the first step — the total is the confirmation.',
          'If the total changes by an amount you did not expect, check whether the discount is capped or calculated on the base shipping fee only.'
        ]
      },
      {
        h: 'If the code does not apply',
        p: [
          'Do not create multiple orders to keep testing. Remove the code, confirm the route and total against the checklist, and try again or switch to another eligible route. The mismatch is usually one of the seven items above.',
          'Never move to a private chat or an off-platform payment page because someone offers a “better code”. That is a common scam pattern.'
        ],
        note: { type: 'warn', text: 'No legitimate promo code requires your password, SMS code or a payment to a personal account.' }
      },
      {
        h: 'Record what worked',
        p: [
          'Keep a note of the date, destination, route, code and the total before and after. Over a few orders, you will see which routes give you the best all-in price and when each promotion runs.',
          'That record turns this checklist into a repeatable routine for every shipment.'
        ]
      }
    ],
    faq: [
      { q: 'Why does a code work for my friend but not me?', a: 'Eligibility can depend on destination, route, account status, region or quota, so run the same checklist against your own shipment.' },
      { q: 'Can I apply a code after paying?', a: 'Usually no. Most checkouts lock the amount after payment, so apply the code before you complete payment.' },
      { q: 'Is a screenshot of a discount enough?', a: 'A screenshot only shows someone else’s checkout. Apply the code on your own order — the total on your screen is what matters.' }
    ],
    related: ['cainiao-promo-codes-explained', 'reduce-china-shipping-cost-promo-codes', 'consolidation-vs-direct-shipping']
  },
  {
    slug: 'china-consolidation-shipping-guide',
    lang: 'en',
    pillar: 'tutorial',
    title: 'China Consolidation Shipping: A Beginner’s Guide',
    h1: 'Consolidation shipping from China, step by step',
    desc: 'China consolidation shipping planning: warehouse address, parcel pre-registration, combining parcels, billing weight, customs and delivery, with a first-order checklist.',
    keyword: 'China consolidation shipping planning',
    keywords: ['planning the whole shipment', 'choose which parcels to combine', 'control the weight you pay for'],
    lead: 'Consolidation is not a cheaper courier. It is a way to turn several small parcels into one international shipment — and to control the weight you pay for.',
    takeaways: [
      'Ship parcels to a warehouse first, then combine them into one international shipment.',
      'Billing weight is the greater of actual and volumetric weight.',
      'The first order should be low-value, non-sensitive and not urgent.'
    ],
    sections: [
      {
        h: 'What consolidation actually does',
        p: [
          'You buy from one or more Chinese platforms. Instead of asking every seller to ship internationally, you send everything to a warehouse. The warehouse receives, weighs and stores each parcel. You then choose which parcels to combine and which route to use. For the basic definition, see {{guide:what-is-consolidated-shipping}}; this guide focuses on planning the whole shipment and controlling its cost.',
          'The benefit is not magic. It is fewer repeat “first weight” charges, fewer separate customs events, and the option to remove packaging before the international leg.'
        ]
      },
      {
        h: 'The six steps',
        p: ['This is the sequence that matters. Doing it out of order causes most first-timer problems. When you are ready to operate the warehouse dashboard, use {{guide:first-consolidation-step-by-step}} alongside this planning overview.'],
        ol: [
          '**Register and check routes.** Confirm your destination, available shipping methods and prohibited items before buying anything.',
          '**Get the warehouse address.** It includes a member or parcel code. Save it as an address in the shopping platform.',
          '**Order and pre-register.** After the seller ships, add the domestic tracking number to the warehouse system.',
          '**Verify on arrival.** Check quantity, weight, dimensions and condition. Raise discrepancies before combining.',
          '**Combine and pay.** Choose parcels, route and services such as reinforcement or insurance. Confirm the billing weight.',
          '**Clear customs and receive.** Provide documents if asked, then inspect the outer box before signing.'
        ]
      },
      {
        h: 'Billing weight in one paragraph',
        p: [
          'Carriers compare actual weight with volumetric weight (length × width × height ÷ a divisor). The larger number is billed. Use {{guide:volumetric-weight-calculation}} to apply your route’s divisor to the packed dimensions. Soft, bulky items are usually charged by volume, which is why removing shoe boxes and compressing textiles can save more than hunting for a coupon.',
          'The divisor and rounding rules vary by route. Use the number on your route page, not a formula from another carrier.'
        ]
      },
      {
        h: 'What to combine and what to split',
        p: [
          'Combine parcels that share a destination, a route and a similar urgency. Split out oversized items, sensitive goods and high-value products that need their own insurance and tracking.',
          'Combining is not always cheaper. If the combined box increases volumetric weight or triggers an oversize fee, two shipments may cost less.'
        ]
      },
      {
        h: 'First-order checklist',
        p: [
          'Low value, non-sensitive, not fragile, not urgent. Two or three parcels are enough. Run the full flow once, record every fee, then scale up.',
          'If you are still choosing between direct shipping and consolidation, compare the total cost rather than the per-kilo rate.'
        ]
      }
    ],
    faq: [
      { q: 'Is consolidation always cheaper?', a: 'No. It reduces repeat first-weight charges, but volumetric weight, oversize fees and handling charges can make a single shipment more expensive.' },
      { q: 'Do I need to pre-register every parcel?', a: 'Yes, in practice. Unregistered parcels are slower to match and may incur manual handling fees.' },
      { q: 'How long does consolidation take?', a: 'It depends on warehouse processing, route, flights or vessel schedules, and customs. Treat any specific day count as an estimate, not a promise.' }
    ],
    related: ['volumetric-weight-explained', 'consolidation-vs-direct-shipping', 'prohibited-items-china-shipping'],
    cta: { h: 'Check the destination code before you ship', p: 'A code can reduce the shipping fee, but only if it applies to your route.' }
  },
  {
    slug: 'volumetric-weight-explained',
    lang: 'en',
    pillar: 'cost',
    title: 'Volumetric Weight Explained: Why Light Parcels Cost More',
    h1: 'Volumetric weight: the number that decides your shipping bill',
    desc: 'How volumetric weight works, how to measure a box, why divisors differ by route, and five ways to lower billing weight without damaging your goods.',
    keyword: 'volumetric weight explained',
    keywords: ['volumetric weight works', 'billing weight is the greater of actual and volumetric weight', 'light and bulky'],
    lead: 'A 3 kg pillow can be billed as 9 kg. Not because the scale is wrong, but because the box takes up space that could carry denser cargo.',
    takeaways: [
      'Volumetric weight = length × width × height ÷ the carrier’s divisor.',
      'Billing weight is the greater of actual and volumetric weight.',
      'A smaller box usually saves more than a discount code.'
    ],
    sections: [
      {
        h: 'The formula',
        p: [
          'Measure the outer box in centimetres, including tape and reinforcement. Multiply length × width × height, then divide by the carrier’s divisor. The result is volumetric weight in kilograms. For the detailed arithmetic and rounding workflow, follow {{guide:volumetric-weight-calculation}} with your own packed dimensions.',
          'Common divisors are 5000, 6000 and 8000, but the exact number depends on the route. Air freight usually uses a smaller divisor because space is expensive; sea freight may use a larger one or bill by cubic metre.'
        ]
      },
      {
        h: 'Why the divisor matters so much',
        p: [
          'A smaller divisor produces a larger volumetric weight. The same box can be billed very differently on two routes, even if the per-kilo rate looks similar.',
          'This is why comparing “price per kg” across routes is misleading. The wider rules in {{guide:weight-and-billing-rules}} show where rounding and minimum charges enter the quote. Compare the all-in total for the same box and the same service level.'
        ]
      },
      {
        h: 'Is your parcel “light and bulky”?',
        p: ['Use this quick test:'],
        ol: [
          'Measure the outer box and calculate the volume.',
          'Divide by the route divisor to get volumetric weight.',
          'Compare with actual weight.',
          'If volumetric weight is more than 1.5× actual weight, treat it as light and bulky.',
          'Prioritise a smaller box, compression or a different route.'
        ]
      },
      {
        h: 'Five ways to lower billing weight',
        p: ['In rough order of impact:'],
        ul: [
          '**Use a smaller box.** Ask the warehouse to fit the box to the goods.',
          '**Compress soft goods.** Vacuum bags for clothing, bedding and plush toys.',
          '**Remove shoe boxes and gift boxes** when they add no protection.',
          '**Flat-pack furniture.** Knock-down pieces take far less volume.',
          '**Reduce excess filler.** Enough protection, not a balloon of bubble wrap.'
        ]
      },
      {
        h: 'When not to compress',
        p: [
          'Fragile, precision or high-value items need buffer space. Saving a few dollars on volumetric weight is a bad trade if it increases breakage.',
          'For valuable goods, pay for insurance and keep the packaging evidence. Build the deeper cost model with {{guide:landed-cost-calculation}} so freight savings are weighed against damage and returns risk.'
        ]
      },
      {
        h: 'Keep a measurement record',
        p: [
          'Before approving payment, save the outer dimensions, scale weight, route divisor, resulting billing weight and packing photo in one record. If the warehouse repacks the parcel, request a new measurement rather than reusing the seller’s product dimensions. This gives you a direct before-and-after comparison for the same route.',
          'When your estimate differs from checkout, check the measurement units, divisor, rounding rule and any minimum billing weight before disputing the amount. Ask which dimension or service caused the change. A clear record lets support answer a specific measurement question instead of reconstructing the shipment from screenshots.'
        ]
      }
    ],
    faq: [
      { q: 'Is volumetric weight always used?', a: 'Most international routes use it, but divisors and rounding differ. A few routes bill by cubic metre instead.' },
      { q: 'Can I measure the box myself?', a: 'Yes. Measure the outer dimensions after packing. Your estimate helps you decide whether to resize before paying.' },
      { q: 'Why did my parcel get heavier after packing?', a: 'Reinforcement, filler and a larger box all add weight and volume. Ask for the packed dimensions before payment.' }
    ],
    related: ['packing-hacks-volumetric-weight', 'landed-cost-calculation', 'china-consolidation-shipping-guide']
  },
  {
    slug: 'taobao-shipping-to-us',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to the US: Direct, Consolidation and Customs',
    h1: 'Shipping Taobao orders to the United States',
    desc: 'A practical guide to getting Taobao orders to the US: direct shipping vs consolidation, address format, billing weight, customs checks and delivery.',
    keyword: 'Taobao shipping to the US',
    keywords: ['direct shipping vs consolidation', 'shipping Taobao orders to the United States', 'customs checks and delivery'],
    lead: 'The US is a large, address-sensitive market with customs rules that change. The shipping method matters, but so does the way you fill in the address.',
    takeaways: [
      'Use direct shipping for a single item; consolidate multiple sellers.',
      'Write the state abbreviation, ZIP code and apartment number correctly.',
      'Check current CBP rules before relying on any “tax-free” threshold.'
    ],
    sections: [
      {
        h: 'Direct or consolidated?',
        p: [
          'If you are buying one small item from a seller that supports international delivery, direct shipping is simpler. If you are buying from several sellers, consolidation usually reduces repeated first-weight charges. Use {{guide:consolidation-vs-direct-shipping}} to compare those options on the same all-in basis.',
          'Consolidation also lets you remove packaging and choose a route based on volumetric weight. That can matter more than the per-kilo price.'
        ]
      },
      {
        h: 'Address format',
        p: [
          'US addresses need the street number, street name, apartment or unit, city, state abbreviation and ZIP code. The field-by-field examples in {{guide:shipping-address-format}} help keep warehouse and final-delivery addresses distinct. Include a phone number that can receive calls.',
          'Do not translate the address into Chinese and do not omit the unit number. A missing apartment number is one of the most common delivery failures.'
        ]
      },
      {
        h: 'Billing weight and route choice',
        p: [
          'Air routes are usually better for small, urgent or high-value parcels. Sea freight can suit furniture and bulky goods, but the total includes port, pallet and delivery charges.',
          'Compare the all-in cost using the packed dimensions. A cheap per-kilo rate with a harsh volumetric divisor can be the more expensive option.'
        ]
      },
      {
        h: 'Customs',
        p: [
          'US low-value import rules have changed repeatedly in recent years, and different channels are treated differently. Do not rely on an old “de minimis” number you read online.',
          'Check the CBP website or ask the carrier for the current clearance and duty process for your route. The destination-specific checklist in {{guide:us-customs-and-duties}} helps organise that review. Declare the real value and keep receipts.'
        ],
        note: { type: 'warn', text: 'This guide does not state a fixed duty-free amount. Rules change; verify with CBP and your carrier before shipping.' }
      },
      {
        h: 'Delivery',
        p: [
          'Final delivery may be handled by USPS, UPS, FedEx or a regional carrier. Keep the tracking number and monitor the handoff. If you are away, use a pickup point rather than authorising drop-off for high-value parcels.',
          'Inspect the outer box before signing. Photograph damage immediately.'
        ]
      },
      {
        h: 'A pre-dispatch document check',
        p: [
          'Save the product listing, order receipt, payment record and warehouse packing summary before releasing the shipment. Keep item descriptions and paid values consistent across those records. If the carrier requests more information, reply through its official portal and attach the request reference so the response stays connected to the correct parcel.',
          'For a mixed order, decide whether fragile or restricted items should travel separately before all parcels are combined. Check the recipient name, unit number, ZIP code and phone number against the final delivery address, then confirm that the warehouse identifier appears only where the warehouse requires it. These checks prevent an avoidable address or documentation problem from becoming an international return.'
        ]
      }
    ],
    faq: [
      { q: 'Can Taobao ship directly to the US?', a: 'Some sellers and items support direct or official shipping. If not, send the order to a consolidation warehouse and forward it.' },
      { q: 'Do I have to pay US duty?', a: 'Not always, but it depends on the goods, value, channel and current rules. Check CBP and the carrier rather than assuming.' },
      { q: 'How should I write a US address?', a: 'Street, unit, city, state abbreviation, ZIP and a reachable phone number. Do not omit the apartment number.' }
    ],
    related: ['customs-duties-basics', 'consolidation-vs-direct-shipping', 'landed-cost-calculation'],
    code: 'USONLY'
  },
  {
    slug: 'taobao-shipping-to-australia',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Australia: Quarantine, GST and Delivery',
    h1: 'Shipping Taobao orders to Australia',
    desc: 'How to ship Taobao orders to Australia: consolidation, GST handling, biosecurity quarantine, address format and remote-area delivery.',
    keyword: 'Taobao shipping to Australia',
    keywords: ['biosecurity quarantine', 'biosecurity rules', 'low-value imports may still involve GST'],
    lead: 'Australia is not just a long shipping lane. Biosecurity rules can stop a parcel that looks completely ordinary, especially food, wood and plant-based goods.',
    takeaways: [
      'Check biosecurity rules before buying food, wood, bamboo or seed products.',
      'Low-value imports may still involve GST; confirm who collects it.',
      'Use the state abbreviation and four-digit postcode, and check remote-area surcharges.'
    ],
    sections: [
      {
        h: 'Route options',
        p: [
          'Air freight and express routes suit small, urgent or high-value parcels. Sea freight suits furniture, bulky equipment and larger orders, but the total includes port, pallet and delivery costs.',
          'Consolidation helps when you buy from several sellers. Compare the available approaches with {{guide:australia-route-comparison}}, then remove unnecessary packaging before measuring volumetric weight.'
        ]
      },
      {
        h: 'Biosecurity is the real gate',
        p: [
          'Food, tea, wood, bamboo, seeds, soil and animal products may be inspected, treated or destroyed. Screen the category with {{guide:prohibited-items-list}} before purchase, then declare the material and purpose accurately. “Craft” or “household goods” is not a useful description.',
          'If quarantine asks for documents, respond through the official channel. Do not pay a random person who claims to “clear” the parcel.'
        ]
      },
      {
        h: 'GST and duties',
        p: [
          'Australia applies GST to many imported goods, including some low-value items, and the collection method depends on the platform or carrier. Duty depends on the product and value.',
          'This guide does not state fixed thresholds. Check the ATO and ABF, use {{guide:australia-customs-and-duties}} to review the destination process, and ask the carrier how GST and duty are handled on your route.'
        ]
      },
      {
        h: 'Address and delivery',
        p: [
          'Include the street number, suburb, state abbreviation and four-digit postcode. Apartment and unit numbers must be included.',
          'Remote areas can attract a surcharge or a longer delivery window. Check the postcode with the carrier before paying.'
        ]
      },
      {
        h: 'What to buy, what to skip',
        p: [
          'Clothing, stationery, small home goods and tools usually travel well. Food, wooden furniture and anything containing seeds need extra checks.',
          'For high-value goods, insure the parcel and keep the packaging until you have inspected everything.'
        ]
      },
      {
        h: 'A quarantine-first buying workflow',
        p: [
          'Before ordering, record the product’s ingredients or materials, intended use and a link showing exactly what is included. Pay particular attention to wooden components, plant material, food ingredients and items that may have contacted soil. Use that information when checking the current import conditions and asking the carrier whether the selected route accepts the item.',
          'When several orders arrive at the warehouse, identify anything needing a biosecurity review before combining it with ordinary clothing or household goods. Keep ingredient labels, invoices and product photos available. Describe each item by its actual material and contents so a quarantine question can be answered without opening every record again.',
          'Before paying for the international leg, ask how inspection notices, document requests and any available treatment or return options would be communicated. Save the official notice and respond through the named channel. If the item’s conditions remain unclear, leave it out of the shipment rather than allowing one uncertain product to hold up the rest of the order.'
        ]
      }
    ],
    faq: [
      { q: 'Can I ship food to Australia?', a: 'Some food is allowed, but biosecurity rules are strict. Declare it accurately and check the current requirements before buying.' },
      { q: 'Is GST charged on low-value imports?', a: 'Low-value goods can involve GST, depending on the seller, platform and carrier arrangements. Check the ATO and your carrier.' },
      { q: 'How do I check a remote postcode?', a: 'Use the carrier’s postcode tool or ask support. Remote surcharges are common outside major cities.' }
    ],
    related: ['customs-duties-basics', 'prohibited-items-china-shipping', 'taobao-shipping-to-us'],
    code: 'AUONLY'
  },
  {
    slug: 'taobao-shipping-to-canada',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Canada: Postal vs Courier Clearance',
    h1: 'Shipping Taobao orders to Canada',
    desc: 'Taobao to Canada shipping guide: consolidation, postal vs courier customs clearance, duties and GST/HST, address format and delivery.',
    keyword: 'Taobao shipping to Canada',
    keywords: ['send multiple Taobao orders to one warehouse', 'postal vs courier customs clearance', 'duties and GST/HST'],
    lead: 'In Canada, the clearance channel can change the final price. Postal and courier shipments are not handled the same way, and the difference often shows up as a service fee.',
    takeaways: [
      'Ask which clearance channel the route uses before comparing prices.',
      'Duties, GST/HST and brokerage fees can all appear on the same parcel.',
      'Use the province abbreviation and the letter-number postcode format.'
    ],
    sections: [
      {
        h: 'Consolidation basics',
        p: [
          'Send multiple Taobao orders to one warehouse, then combine them into a single international shipment. This reduces repeated first-weight charges and lets you remove excess packaging.',
          'Check the packed dimensions before paying and run them through {{guide:volumetric-weight-calculation}}. Canadian routes can be sensitive to volumetric weight, especially for bulky, light goods.'
        ]
      },
      {
        h: 'Postal vs courier',
        p: [
          'Postal routes are often handled by Canada Post and the customs process is more passive. Courier routes usually have a dedicated clearance team, more proactive communication and potentially a brokerage or advancement fee.',
          'A cheaper freight quote can become the more expensive option once the clearance fee is added. Compare the available choices in {{guide:canada-route-comparison}} and ask for the all-in estimate.'
        ],
        table: {
          caption: 'Typical differences (confirm with your carrier)',
          head: ['Factor', 'Postal', 'Courier'],
          rows: [
            ['Clearance', 'Postal/customs process', 'Carrier clearance team'],
            ['Communication', 'May be passive', 'Usually proactive'],
            ['Fees', 'Often simpler', 'Possible brokerage/advance fee'],
            ['Speed', 'Variable', 'More predictable'],
            ['Best for', 'Ordinary personal parcels', 'Urgent/high-value goods']
          ]
        }
      },
      {
        h: 'Duties and taxes',
        p: [
          'A parcel may attract duty, GST/HST and a clearance service fee. Whether it does depends on the goods, value, origin and channel.',
          'This guide does not give a fixed exemption amount. Check CBSA and the carrier’s written policy for your route, using {{guide:canada-customs-and-duties}} to organise the declaration and fee review.'
        ]
      },
      {
        h: 'Address format',
        p: [
          'Include the unit number, street address, city, province abbreviation and postcode. Canadian postcodes alternate letters and numbers, for example A1A 1A1.',
          'Verify the postcode with Canada Post before shipping. A wrong postcode can delay sorting or cause a return.'
        ]
      },
      {
        h: 'Practical tips',
        p: [
          'For ordinary personal parcels, a postal route can be simpler. For urgent or high-value goods, a courier route with tracking and insurance may be worth the fee.',
          'Keep receipts and inspect the box before signing.'
        ]
      },
      {
        h: 'Compare clearance quotes line by line',
        p: [
          'For each route, write down international freight, warehouse charges, brokerage or advancement fees, duty, tax and final delivery. Mark whether each item is included, collected later or still unknown. This prevents a courier quote with clearance included from being compared directly with a postal quote that leaves charges outside the headline freight amount.',
          'Ask who will contact you if customs needs information and which documents the carrier expects. Keep the order record, payment evidence and warehouse declaration consistent so a request for clarification does not produce conflicting values. For a consolidated parcel, retain the item-level list rather than relying on one general description for the whole box.',
          'If the final quote changes after packing, identify whether the cause is billing weight, an optional warehouse service or a clearance-related fee. Recalculate both route choices using the same parcel details before switching. The useful comparison is the complete amount and handling process, not the channel label alone.'
        ]
      }
    ],
    faq: [
      { q: 'Is postal shipping to Canada cheaper?', a: 'Not necessarily. The freight may be lower, but compare the total including duties, taxes and any clearance fee.' },
      { q: 'What is a brokerage fee?', a: 'A fee some couriers charge for clearing a parcel through customs. Ask whether it is included before paying.' },
      { q: 'How do I write a Canadian postcode?', a: 'Use the letter-number format such as A1A 1A1. Verify it with Canada Post.' }
    ],
    related: ['customs-duties-basics', 'taobao-shipping-to-us', 'prohibited-items-china-shipping'],
    code: 'CAONLY'
  },
  {
    slug: 'taobao-shipping-to-japan',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Japan: Address, Customs and Food Rules',
    h1: 'Shipping Taobao orders to Japan',
    desc: 'Taobao to Japan shipping guide: consolidation, precise address format, customs and consumption tax, food/cosmetics restrictions and delivery.',
    keyword: 'Taobao shipping to Japan',
    keywords: ['consolidation and route choice', 'precise address format', 'food, medicines and cosmetics have separate import rules'],
    lead: 'Japan rewards accuracy. A complete address and an honest declaration will do more for your delivery time than a faster route.',
    takeaways: [
      'Include the building name and room number, not just the street number.',
      'Food, medicines and cosmetics have separate import rules.',
      'Declare a realistic value and keep the purchase receipt.'
    ],
    sections: [
      {
        h: 'Consolidation and route choice',
        p: [
          'Air routes suit clothing, small electronics, anime goods and other light parcels. Sea freight suits furniture and bulky items but takes longer.',
          'Combine parcels from multiple sellers, then check the packed dimensions against the choices in {{guide:japan-route-comparison}}. Japanese homes are often compact, so measure doorways before buying large furniture.'
        ]
      },
      {
        h: 'Address format',
        p: [
          'Write the postcode, prefecture, city/ward, block number, building name and room number. Use {{guide:shipping-address-format}} to distinguish these recipient details from the warehouse’s member code. The building name and room number are not optional.',
          'Use a phone number that can receive calls. Some carriers schedule delivery in advance.'
        ]
      },
      {
        h: 'Customs and tax',
        p: [
          'Personal imports may involve customs duty and consumption tax, depending on the goods, value and quantity. Food, medicines and cosmetics have additional rules.',
          'Repeated quantities of the same item can be treated as commercial imports. Review the destination-specific questions in {{guide:japan-customs-and-duties}}, keep receipts and be ready to explain personal use.'
        ]
      },
      {
        h: 'Restricted categories',
        p: [
          'Meat, dairy, some health products, medicines and certain cosmetics are restricted. Check the Ministry of Health, Labour and Welfare and the animal quarantine service before buying.',
          'Do not describe a restricted item as a “gift” to avoid checks. A mismatch between declaration and contents is worse than paying tax.'
        ]
      },
      {
        h: 'Delivery',
        p: [
          'Final delivery is usually handled by a local carrier such as Sagawa, Yamato or Japan Post. Keep the local tracking number.',
          'If you are not home, use a delivery locker or reschedule rather than authorising unattended drop-off for valuable parcels.'
        ]
      },
      {
        h: 'Prepare a Japan-specific parcel file',
        p: [
          'For each item, save a clear product name, material or ingredient list, quantity, actual paid value and purchase receipt. Add a short note explaining personal use where quantities could raise a commercial-import question. Group repeated identical products in your own inventory so you can confirm the total quantity with the carrier before consolidation.',
          'Review the final address separately from the warehouse address. Copy the postcode, prefecture, city or ward, block, building and room details without dropping the recipient’s unit information, and keep the warehouse member code out of fields intended for final delivery. Confirm which phone number the local carrier should use for delivery communication.',
          'For food, cosmetics and supplements, photograph the package label and ingredient panel while the information is still easy to read. Check the product against the relevant current rules before purchase, not after it reaches the warehouse. If a customs or health authority notice arrives, match its reference to your tracking number and provide the requested records through the stated official channel. Leave unresolved restricted items out of a mixed shipment so they do not delay ordinary goods.'
        ]
      }
    ],
    faq: [
      { q: 'Do I need the building name for a Japanese address?', a: 'Yes. Without the building name and room number, the carrier may not be able to deliver.' },
      { q: 'Can I ship supplements to Japan?', a: 'Some are allowed, but ingredients and quantities are restricted. Check the health authority rules first.' },
      { q: 'Will I pay consumption tax?', a: 'It depends on the goods, value and current rules. Check Japan Customs and the carrier’s notice.' }
    ],
    related: ['customs-duties-basics', 'prohibited-items-china-shipping', 'taobao-shipping-to-singapore'],
    code: 'JPONLY'
  },
  {
    slug: 'taobao-shipping-to-singapore',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Singapore: Fast Routes, GST and Addresses',
    h1: 'Shipping Taobao orders to Singapore',
    desc: 'Taobao to Singapore shipping guide: air vs sea freight, GST handling, 6-digit postcodes, restricted goods and delivery options.',
    keyword: 'Taobao shipping to Singapore',
    keywords: ['air vs sea freight', 'GST handling', 'postcode is six digits'],
    lead: 'Singapore is close, compact and well connected. The main risks are GST handling, restricted categories and an incomplete address.',
    takeaways: [
      'Air freight is usually the practical choice for small parcels.',
      'Check who collects GST before comparing prices.',
      'Use the six-digit postcode and include the unit number.'
    ],
    sections: [
      {
        h: 'Air or sea',
        p: [
          'Air freight suits clothing, accessories, small electronics and most personal orders. Sea freight can suit furniture and bulk goods, but the savings depend on volume and handling fees. The general trade-off is mapped in {{guide:air-vs-sea-freight}} before you request a route quote.',
          'Consolidation reduces repeated first-weight charges. Check {{guide:singapore-route-comparison}} for the destination-specific choice, then remove packaging before measuring volumetric weight.'
        ]
      },
      {
        h: 'GST',
        p: [
          'Singapore charges GST on imported goods, and low-value goods are also in scope. The collection method depends on the seller, platform and carrier.',
          'Ask the carrier whether GST is included, collected on delivery, or handled by the seller. A “cheap” quote that excludes GST is not the final price.'
        ]
      },
      {
        h: 'Restricted goods',
        p: [
          'Chewing gum, tobacco, certain food products, medicines and controlled items have restrictions. Branded counterfeit goods are high risk.',
          'Check the Singapore Customs prohibited and controlled goods lists before buying; {{guide:prohibited-items-list}} provides the forwarding category check to make alongside that official review.'
        ]
      },
      {
        h: 'Address and delivery',
        p: [
          'The postcode is six digits. Include the block, street, unit number and a reachable phone number. For condominiums, confirm whether the concierge accepts parcels.',
          'Delivery is usually fast within Singapore, but the international leg and clearance still add time.'
        ]
      },
      {
        h: 'Cost checklist',
        p: [
          'Compare freight, GST, handling and delivery together. For small parcels, the fixed fees can dominate the per-kilo rate.',
          'Apply the destination code SG5BSE at checkout to bring the shipping total down on your route.'
        ]
      },
      {
        h: 'Reconcile GST before releasing the parcel',
        p: [
          'Keep the seller invoice, platform tax line and shipping quote together. Ask the carrier to identify who collects GST on the selected route and how an amount already collected by the seller or platform will be reflected in clearance. If any part of the quote remains separate, record it as a later charge instead of treating the freight total as the final amount. Save the resulting payment confirmation with the order records.'
        ]
      },
      {
        h: 'A checkout and receiving checklist',
        p: [
          'Before consolidation, check every item for batteries, liquids, food, medical claims or brand-authenticity concerns. Save labels and specifications for anything that needs closer review, and keep restricted products separate from ordinary goods until the route accepts them. This lets a delayed product question be resolved without holding an entire shipment of clothing or accessories.',
          'For the delivery address, verify the block, street, unit number, six-digit postcode and phone number as one complete set. Add concierge or collection instructions only through the carrier’s supported process. Do not copy the consolidation warehouse’s member code into the recipient address.',
          'After dispatch, follow the handoff from the international carrier to the local delivery provider. Keep both tracking references where they are supplied. On arrival, inspect the carton before discarding packaging and photograph any visible damage. For a discrepancy, connect the delivery photos, warehouse packing record and item list before contacting support so the issue can be traced to a specific shipment stage.'
        ]
      }
    ],
    faq: [
      { q: 'Is GST included in shipping quotes?', a: 'Not always. Ask the carrier whether GST is included, collected on delivery or handled separately.' },
      { q: 'Can I ship food to Singapore?', a: 'Some food is allowed, but meat, seafood and dairy have restrictions. Check the Singapore Food Agency rules.' },
      { q: 'How many digits is a Singapore postcode?', a: 'Six digits. Include the unit number as well.' }
    ],
    related: ['customs-duties-basics', 'taobao-shipping-to-thailand', 'prohibited-items-china-shipping'],
    code: 'SG5BSE'
  },
  {
    slug: 'taobao-shipping-to-thailand',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Thailand: Tax, Routes and Delivery',
    h1: 'Shipping Taobao orders to Thailand',
    desc: 'Taobao to Thailand shipping guide: air and sea routes, import tax and VAT, restricted goods, address format and remote delivery.',
    keyword: 'Taobao shipping to Thailand',
    keywords: ['air and sea routes', 'import tax and VAT', 'address format and remote delivery'],
    lead: 'Thailand has competitive shipping options, but the cheapest quote is not always the lowest total. Tax, clearance and remote delivery can change the math.',
    takeaways: [
      'Air freight for small parcels, sea freight for bulky goods.',
      'Import duty and VAT depend on the category and declared value.',
      'Confirm the address format and whether remote delivery is covered.'
    ],
    sections: [
      {
        h: 'Route options',
        p: [
          'Air and express routes are practical for clothing, cosmetics, small appliances and accessories. Sea freight is better for furniture and bulk orders.',
          'Consolidation helps with multiple sellers. Check the packed dimensions before paying and weigh the available choices with {{guide:thailand-route-comparison}}.'
        ]
      },
      {
        h: 'Tax and clearance',
        p: [
          'Imports may attract customs duty, VAT and a clearance service fee. The rate depends on the product category and value.',
          'Declare the real value. Under-declaring can lead to reassessment, fines or return. Keep the order and payment records, using {{guide:customs-documents}} to prepare the supporting clearance file.'
        ]
      },
      {
        h: 'Restricted goods',
        p: [
          'Food, medicines, cosmetics, electronics and branded goods may need permits or meet labelling rules. Some categories are prohibited outright.',
          'Check Thai Customs and the relevant regulator before buying, and screen the parcel contents against {{guide:prohibited-items-list}} before choosing a route.'
        ]
      },
      {
        h: 'Address and delivery',
        p: [
          'Thai addresses usually run from the house number and street to sub-district, district, province and postcode. Follow the format your carrier requires.',
          'Outside major cities, delivery may be slower or require pickup. Confirm before choosing the cheapest route.'
        ]
      },
      {
        h: 'Is it worth it?',
        p: [
          'Compare the landed cost with the local price, including tax and delivery. Small, light, hard-to-find items usually work; heavy commodities often do not.',
          'Use THONLY only if it applies to your destination and route.'
        ]
      },
      {
        h: 'Build a route-ready order file',
        p: [
          'For each product, save the listing, invoice, payment record, quantity and a specific description of its material or ingredients. Add model and battery specifications for electronics, and label information for cosmetics or food. Ask the carrier which permits, labels or supporting records apply before these items are combined with ordinary goods.',
          'Create one comparison row for each available route. Include the billing-weight basis, warehouse services, clearance charges, tax handling and final delivery or pickup terms. Compare the same parcel set across routes so that a minimum charge or excluded delivery service is visible before you choose.'
        ]
      },
      {
        h: 'Decide the shipment boundaries before consolidation',
        p: [
          'Group ordinary items that can use the same route and delivery arrangement. Keep sensitive, oversized or urgent products in separate batches when their requirements differ. If one seller has not dispatched, check the warehouse storage position before waiting; releasing a ready batch can be clearer than allowing the whole order to depend on that parcel.',
          'Check the complete address with the carrier, including sub-district, district, province, postcode and a reachable phone number. Where pickup is offered, confirm the collection location and identification requirements rather than assuming home delivery. On receipt, photograph external damage and compare the contents with the consolidated item list before submitting a question or claim.'
        ]
      }
    ],
    faq: [
      { q: 'Do I pay import tax in Thailand?', a: 'Possibly. Duty and VAT depend on the category and value. Check Thai Customs and the carrier.' },
      { q: 'Can I ship cosmetics to Thailand?', a: 'Some cosmetics are allowed, but ingredients and labelling may be regulated. Confirm before buying.' },
      { q: 'Is sea freight cheaper?', a: 'Per unit it can be, but minimum charges and handling fees may make small sea shipments uneconomical.' }
    ],
    related: ['customs-duties-basics', 'taobao-shipping-to-singapore', 'prohibited-items-china-shipping'],
    code: 'THONLY'
  },
  {
    slug: 'taobao-shipping-to-russia',
    lang: 'en',
    pillar: 'reverse',
    title: 'Taobao Shipping to Russia: Routes, Payment and Compliance',
    h1: 'Shipping Taobao orders to Russia',
    desc: 'Taobao to Russia shipping guide: rail and road routes, payment constraints, customs, address format and the need to confirm current availability.',
    keyword: 'Taobao shipping to Russia',
    keywords: ['rail and road routes', 'confirm current availability', 'cross-border payment may be restricted'],
    lead: 'Routes, payment channels and clearance for Russia can change quickly. Confirm what is available today before you commit to a large order.',
    takeaways: [
      'Rail and road are common for bulky goods; air is for small urgent parcels.',
      'Payment and route availability can change with external conditions.',
      'Use the full address, including the federal subject and six-digit postcode.'
    ],
    sections: [
      {
        h: 'Check availability first',
        p: [
          'International sanctions and banking restrictions can affect carriers, payment methods and routes. A route that worked last year may be suspended now.',
          'Ask the carrier for current availability in writing before buying. Do not rely on a static price list; use {{guide:russia-route-comparison}} as a comparison framework and confirm the live route directly.'
        ]
      },
      {
        h: 'Route types',
        p: [
          'Rail and road routes are common for larger shipments and bulk goods. Air freight suits small, urgent or high-value parcels. Consolidation can reduce repeated first-weight charges.',
          'Transit times are long and variable. Plan for delays rather than promising a date.'
        ]
      },
      {
        h: 'Customs and compliance',
        p: [
          'Russian imports require declaration, and some categories need certification or permits. Branded goods, electronics and food carry higher risk.',
          'Check Russian customs rules and the carrier’s requirements. Prepare the supporting file with {{guide:customs-documents}}, declare the real value and keep receipts.'
        ]
      },
      {
        h: 'Payment',
        p: [
          'Cross-border payment may be restricted by banks or sanctions. Review {{guide:overseas-payment-methods}} for the general payment checks, then confirm the available method, refund path and exchange rate before ordering.',
          'Never pay a personal account outside the platform’s official flow.'
        ]
      },
      {
        h: 'Address format',
        p: [
          'Include the federal subject, city, street, house number, apartment number and six-digit postcode. The recipient name should match the identification document.',
          'Remote delivery may switch to pickup. Confirm the collection window.'
        ]
      },
      {
        h: 'Use a written go/no-go check',
        p: [
          'Before placing the shopping order, obtain written confirmation that the route currently accepts the product category and destination postcode. Confirm the available payment method, refund path and recipient documents in the same request. Save the response with its date and order reference; an old route screenshot does not answer a current availability question.',
          'At payment, reconcile the recipient, currency, amount and order reference inside the official checkout flow. If the stated method changes unexpectedly, pause and contact support through the existing order rather than moving to a personal account. Keep the payment confirmation and any refund correspondence with the shipping record.'
        ]
      },
      {
        h: 'Recheck the plan before international release',
        p: [
          'Compare route options using the packed shipment, including billing weight, warehouse handling, clearance requirements and final delivery or pickup. For mixed goods, separate categories that need different documentation instead of treating one route quote as approval for every item. Confirm any revised charge before authorising the shipment.',
          'Prepare the declaration, invoices, payment evidence and product descriptions as one consistent file. Check that the recipient name and address match the identification and delivery details already supplied. If route availability changes while parcels are at the warehouse, ask for the documented alternatives and refund process, then make a fresh decision rather than releasing the order under outdated assumptions.'
        ]
      }
    ],
    faq: [
      { q: 'Can I still ship to Russia?', a: 'It depends on the carrier and current restrictions. Confirm availability and payment before buying.' },
      { q: 'Is rail cheaper than air?', a: 'Usually for bulky goods, but transit is longer. Compare the all-in cost and your deadline.' },
      { q: 'What address details are required?', a: 'Federal subject, city, street, house, apartment and six-digit postcode, plus a name matching the ID.' }
    ],
    related: ['customs-duties-basics', 'consolidation-vs-direct-shipping', 'prohibited-items-china-shipping'],
    code: 'RUONLY'
  },
  {
    slug: '1688-sourcing-small-business',
    lang: 'en',
    pillar: 'reverse',
    title: '1688 Sourcing for Small Businesses: Samples, MOQs and Shipping',
    h1: 'Sourcing from 1688 without over-ordering',
    desc: 'A small-business guide to 1688: sample orders, minimum order quantities, mixed batches, quality checks, payment and consolidation shipping.',
    keyword: '1688 sourcing for small businesses',
    keywords: ['sample orders', 'minimum order quantities', 'shipping and landed cost'],
    lead: '1688 is a wholesale marketplace, not a retail store. The low prices come with MOQs, longer lead times and weaker buyer protection.',
    takeaways: [
      'Buy a sample before a bulk order, and a small batch before a container.',
      'Confirm MOQ, mixed-batch rules, lead time and defect policy in writing.',
      'Volumetric weight and packaging often decide whether the margin survives.'
    ],
    sections: [
      {
        h: 'How 1688 differs from Taobao',
        p: [
          'Taobao is retail-oriented: richer product pages, stronger buyer protection, smaller quantities. 1688 is wholesale-oriented: lower prices, minimum order quantities and terms that assume a business buyer. For the general marketplace flow, start with {{guide:1688-wholesale-shopping}}; this article focuses on controlling small-business order risk.',
          'Individuals can often order, but you should expect sample fees, MOQs and limited returns.'
        ]
      },
      {
        h: 'The sampling sequence',
        p: ['Use this order to filter suppliers before committing money:'],
        ol: [
          'Check operating history, repeat-buyer rate, reviews and qualifications.',
          'Order a sample and inspect materials, colour, packaging and workmanship.',
          'Place a small batch to test lead time, defect rate and carton strength.',
          'Confirm restock lead time, mixed-batch rules and after-sales responsibility.',
          'Negotiate bulk pricing, payment terms and shipping only after the batch passes.'
        ]
      },
      {
        h: 'MOQ and mixed batches',
        p: [
          'MOQ may apply per style, per colour or per order value. Mixed batches can reduce pressure on a single SKU but add sorting and packing cost.',
          'Ask whether mixed colours and sizes are allowed, whether there is a surcharge, and how out-of-stock items are handled.'
        ]
      },
      {
        h: 'Quality evidence',
        p: [
          'Photograph and measure the sample. Set an acceptance standard in writing. Before bulk dispatch, ask for photos or video of the production batch.',
          'A warehouse arrival photo only shows the outer carton. It is not a quality inspection. Use {{guide:parcel-arrival-notice}} to check the inbound record, and for high-risk goods, arrange a third-party inspection or a warehouse inspection service.'
        ]
      },
      {
        h: 'Shipping and landed cost',
        p: [
          'Cartons, pallets and filler all affect volumetric weight. Ask the supplier to reduce packaging where safe, and compare air, rail and sea options.',
          'Build a landed-cost model with {{guide:landed-cost-calculation}} that includes freight, duty, tax, handling, defects and returns. A low unit price can disappear after shipping.'
        ]
      },
      {
        h: 'Use the same supplier brief for every quote',
        p: [
          'Send each supplier the same written brief covering SKU, material, dimensions, colour or size variants, sample quantity, proposed batch quantity and packaging requirements. Ask whether MOQ applies to the whole order or each variant, how mixed batches are handled, what lead time assumes and how confirmed defects will be resolved. Comparable answers make the quotes easier to assess than a product-page price alone.',
          'Turn the approved sample into a reference record with labelled photos, measurements and the variations you accepted. Link the later batch order to that record and require confirmation before materials or packaging change. This gives both sides a concrete reference when the production batch differs from the sample.',
          'At the warehouse, reconcile quantities by SKU and keep defect photos connected to the relevant order. Resolve supplier disputes before combining disputed goods into an international shipment. Where part of the batch is acceptable, document which units are released and which remain held so an international movement does not complicate the remaining after-sales discussion.'
        ]
      }
    ],
    faq: [
      { q: 'Can I buy one item from 1688?', a: 'Some listings allow it, many do not. Ask for a sample order and expect a higher unit price.' },
      { q: 'Does 1688 accept returns?', a: 'Wholesale orders often exclude no-reason returns. Quality issues are negotiable. Confirm terms before ordering.' },
      { q: 'How do I check a supplier?', a: 'Operating history, repeat-buyer rate, review content, qualifications and sample quality. Do not rely on sales volume alone.' }
    ],
    related: ['landed-cost-calculation', 'china-consolidation-shipping-guide', 'best-things-to-buy-from-china']
  },
  {
    slug: 'consolidation-vs-direct-shipping',
    lang: 'en',
    pillar: 'compare',
    title: 'Consolidation vs Direct Shipping: Which Is Cheaper?',
    h1: 'Consolidation or direct shipping? Compare the total, not the rate',
    desc: 'International consolidation vs direct shipping cost comparison: first-weight charges, volumetric weight, handling, customs and after-sales.',
    keyword: 'international consolidation vs direct shipping cost',
    keywords: ['direct shipping prices each order separately', 'hidden costs of consolidation', 'compare the two all-in totals'],
    lead: 'Direct shipping wins on simplicity. Consolidation wins on flexibility. Which one is cheaper depends on how many parcels you have and how much space they waste.',
    takeaways: [
      'One small parcel: direct is often simpler and competitive.',
      'Several sellers: consolidation usually reduces repeat first-weight charges.',
      'Add handling, storage and volumetric weight before declaring a winner.'
    ],
    sections: [
      {
        h: 'How the costs differ',
        p: [
          'Direct shipping prices each order separately, so the first-weight charge repeats. Consolidation pays the first weight once but adds warehouse handling, possible storage and repacking. For the platform-specific Taobao path, see {{guide:taobao-direct-vs-consolidation}}; the comparison here applies to the wider forwarding cost decision.',
          'Consolidation also lets you remove packaging and compress goods, which can reduce volumetric weight. That is often the bigger saving.'
        ],
        table: {
          caption: 'When each option tends to win',
          head: ['Order shape', 'Direct', 'Consolidation'],
          rows: [
            ['One small item', 'Usually simpler', 'Fixed fees may not pay off'],
            ['3–5 sellers', 'Repeated first weight', 'Usually cheaper'],
            ['Bulky light goods', 'No repacking', 'Compression can help'],
            ['Urgent item', 'More predictable', 'Warehouse queue adds time'],
            ['Mixed sensitive goods', 'Limited options', 'Can split by route']
          ]
        }
      },
      {
        h: 'The hidden costs of consolidation',
        p: [
          'Warehouse handling, repacking, reinforcement, storage after the free period and insurance all add up. Use {{guide:warehouse-storage-overdue}} to check the storage clock before slow parcels turn into an extra fee. A consolidation quote that looks cheaper per kilo can lose after these fees.',
          'Ask for the all-in total for your exact parcel set, not a headline rate.'
        ]
      },
      {
        h: 'The hidden costs of direct',
        p: [
          'Direct shipping may not allow repacking, so you pay for the seller’s packaging. It may also limit route choice and after-sales options.',
          'For a single low-value item, those limitations often do not matter.'
        ]
      },
      {
        h: 'A simple decision rule',
        p: [
          'If the total packed volume is small and you have one or two parcels, compare direct first. If you have several sellers, fragile items that need reinforcement, or goods that can be compressed, price a consolidation.',
          'Then compare the two all-in totals at the same service level, recording both scenarios in {{guide:shipping-budget-worksheet}} before paying.'
        ]
      },
      {
        h: 'After-sales',
        p: [
          'Direct shipping keeps the responsibility chain shorter. Consolidation involves the seller, warehouse and international carrier, so evidence matters more.',
          'Photograph the outer box and open the parcel on video for high-value goods.'
        ]
      },
      {
        h: 'Run a same-scope comparison',
        p: [
          'Use the same product list, delivery address, route level and insurance assumption for both options. For direct shipping, record each seller parcel separately. For consolidation, request the expected combined dimensions and list handling, repacking, storage and optional services individually. Until the warehouse confirms the final carton, treat the consolidated size as an assumption rather than an achieved saving.',
          'Test the operational difference as well as the price. If one seller dispatches late, a direct shipment for another item can remain independent, while a consolidated batch may wait or need to be split. If one product needs reinforcement, identify which option can actually provide it before assigning a value to that service.',
          'Recalculate when arrival weights or dimensions differ from the estimate. Choose direct shipping when consolidation’s added work does not produce a worthwhile total saving, and choose consolidation when its packing and parcel-control benefits survive every added fee. Save the assumptions so the next comparison starts with evidence from your own order rather than a generic rule.'
        ]
      }
    ],
    faq: [
      { q: 'Is consolidation always cheaper?', a: 'No. It depends on parcel count, volumetric weight, handling fees and route. Compare all-in totals.' },
      { q: 'Can direct shipping remove packaging?', a: 'Usually not. Repacking is a warehouse service, so it requires consolidation.' },
      { q: 'Which is faster?', a: 'Direct can be more predictable for a single parcel. Consolidation adds warehouse processing time.' }
    ],
    related: ['china-consolidation-shipping-guide', 'volumetric-weight-explained', 'landed-cost-calculation']
  },
  {
    slug: 'landed-cost-calculation',
    lang: 'en',
    pillar: 'cost',
    title: 'How to Calculate Landed Cost for China Purchases',
    h1: 'Landed cost: the only number that tells you if it was worth it',
    desc: 'China import landed cost template: product price, domestic freight, international shipping, volumetric weight, duty, tax and returns risk.',
    keyword: 'China import landed cost',
    keywords: ['product price, domestic freight, international shipping', 'duty, tax and returns risk', 'landed-cost worksheet'],
    lead: 'The product page shows the cheapest number in the whole transaction. Landed cost shows the real one.',
    takeaways: [
      'Landed cost = product + domestic freight + international freight + duty/tax + services + risk.',
      'Estimate international freight from billing weight, not actual weight.',
      'If landed cost is close to the local price, the purchase is probably not worth the risk.'
    ],
    sections: [
      {
        h: 'The seven-line model',
        p: ['A spreadsheet with these rows is enough for most personal and small-business purchases. Use {{guide:shipping-budget-worksheet}} for pre-purchase budgeting, then return here for the complete landed-cost comparison.'],
        table: {
          caption: 'Landed-cost worksheet',
          head: ['Line', 'How to estimate', 'Watch out for'],
          rows: [
            ['Product price', 'Amount actually paid', 'Coupons already applied'],
            ['Domestic freight', 'Seller to warehouse', '“Free shipping” may exclude remote areas'],
            ['International freight', 'Billing weight × rate + first weight', 'Volumetric divisor and rounding'],
            ['Duty and tax', 'Destination rules', 'Do not assume zero'],
            ['Services', 'Repacking, insurance, reinforcement', 'Easy to forget'],
            ['Storage/handling', 'Consolidation and overdue fees', 'Free period is limited'],
            ['Returns risk', 'Value × probability', 'Cross-border returns are expensive']
          ]
        }
      },
      {
        h: 'A worked example',
        p: [
          'Suppose the product costs USD 45, domestic shipping is free, international freight is estimated at USD 40 for a 5 kg billing weight, reinforcement is USD 5, and duty/tax is reserved at USD 15. Landed cost is about USD 105.',
          'If the local price is USD 120, the saving is small relative to the risk. If the local price is USD 180, the purchase has a clear margin.'
        ],
        note: { type: 'tip', text: 'The numbers above illustrate the structure only. They are not a quote from any carrier. Recalculate with your route’s real rates.' }
      },
      {
        h: 'Use billing weight, not the scale weight',
        p: [
          'Measure the packed box and calculate volumetric weight with {{guide:volumetric-weight-calculation}}. Use the larger of actual and volumetric weight. A box that is 30% smaller can change the freight line dramatically.',
          'For bulky goods, ask the warehouse for packed dimensions before payment.'
        ]
      },
      {
        h: 'Add the risk line',
        p: [
          'Not every purchase goes wrong, but the expected cost of the ones that do belongs in the model. Fragile, poor-fit, counterfeit-prone and warranty-dependent goods carry a higher risk.',
          'For high-value goods, add insurance and confirm what it covers; {{guide:insurance-and-claims}} explains the evidence and claim process that sits behind that risk line.'
        ]
      },
      {
        h: 'When to walk away',
        p: [
          'If landed cost is within 10–15% of the local price, the case for importing is weak unless the item is unavailable locally. If the item is fragile, bulky or has no local warranty, the threshold should be even higher.',
          'A discount code changes the freight line. It does not change the product, duty or risk lines.'
        ]
      },
      {
        h: 'Reconcile the estimate after shipping',
        p: [
          'Once the parcel is packed, replace estimated freight with the actual billing weight, route charge, optional services and applied discount. After delivery, enter the tax and clearance amounts actually paid. Keep the original estimate in a separate column so you can see which assumption changed rather than rewriting the budget to match the result.',
          'Use that variance on the next purchase. Repeated packing differences call for a better dimension assumption; unexpected service charges call for a more complete quote. If a return or damage cost occurs, record it against the item instead of hiding it in a general shopping budget.'
        ]
      }
    ],
    faq: [
      { q: 'Should I include tax in landed cost?', a: 'Yes. If tax may apply, reserve an estimate. Excluding it makes the comparison misleading.' },
      { q: 'How do I estimate freight before buying?', a: 'Use the packed dimensions and weight, the route’s volumetric divisor and the current rate. Ask the carrier for an estimate.' },
      { q: 'Is a promo code part of landed cost?', a: 'It reduces the freight line if it actually applies. Include the discounted amount, not the advertised percentage.' }
    ],
    related: ['volumetric-weight-explained', 'consolidation-vs-direct-shipping', '1688-sourcing-small-business']
  },
  {
    slug: 'customs-duties-basics',
    lang: 'en',
    pillar: 'reverse',
    title: 'Customs and Duties for China Parcels: What to Check',
    h1: 'Customs and duties: what to check before your parcel lands',
    desc: 'A practical customs checklist for parcels from China: declaration value, receipts, duty and tax, clearance documents and avoiding scams.',
    keyword: 'customs and duties for China parcels',
    keywords: ['declaration value', 'clearance documents', 'only pay fees through official channels'],
    lead: 'Customs is not a single rule you can memorise. It is a set of questions about the goods, the value, the channel and the destination.',
    takeaways: [
      'Declare the real value and keep the receipt.',
      'Rules differ by country and by postal vs courier channel.',
      'Only pay fees through official channels — never a personal account.'
    ],
    sections: [
      {
        h: 'The four questions customs asks',
        p: ['Most clearance decisions come down to these:'],
        ul: [
          '**What is it?** Product category, material and purpose.',
          '**How much is it worth?** Declared value and supporting evidence.',
          '**Is it allowed?** Prohibited, restricted or requiring a permit.',
          '**Which channel?** Postal, courier, express or freight.'
        ]
      },
      {
        h: 'Declaration value',
        p: [
          'Use the amount you actually paid. Under-declaring can trigger reassessment, fines or return; over-declaring increases tax unnecessarily.',
          'List multiple items separately. “Gift” or “sample” is not a substitute for a real description.'
        ]
      },
      {
        h: 'Documents you may need',
        p: [
          'Identification, a tax number, an invoice or order screenshot, a payment record, a product link and a description of use. Requirements vary by country and channel. Use {{guide:customs-documents}} to organise the file before the carrier requests it.',
          'If a carrier asks for authorisation to clear on your behalf, use its official template and portal.'
        ]
      },
      {
        h: 'Duty and tax',
        p: [
          'Duty depends on the product classification and origin. Tax depends on the destination’s rules. Some routes include tax, some collect on delivery, and some leave it to the recipient.',
          'Ask the carrier three questions: is tax included, what happens if it is not, and who pays the clearance fee? For destination-level application, compare {{guide:us-customs-and-duties}} with {{guide:australia-customs-and-duties}} rather than transferring one country’s threshold to another.'
        ],
        note: { type: 'warn', text: 'This guide does not state fixed exemption amounts for any country. Rules change; check the official customs site for your destination.' }
      },
      {
        h: 'Scam patterns',
        p: [
          'A message asking you to pay a “clearance fee” to a personal account, a request for your SMS code, or a link to a non-official payment page. Stop and verify through the carrier’s official app or website.',
          'Legitimate clearance may require payment, but it goes through an official channel and produces a receipt.'
        ]
      },
      {
        h: 'Respond to a clearance notice methodically',
        p: [
          'Open the carrier’s official app or website yourself and confirm that the notice matches your tracking number and recipient details. Record the request reference, the documents requested and any response date shown in the notice. Use the upload or payment route identified there rather than a link forwarded through an unrelated conversation.',
          'Create a small document index covering item descriptions, order records, payment evidence, identification and authorisation where requested. Check that names, quantities and paid values agree across the file. Submit clear copies of the requested records and keep a confirmation of what was sent, so a follow-up question does not lead to inconsistent replacements.',
          'If customs reassesses the shipment or a carrier adds a clearance charge, ask for the itemised basis and retain the official receipt. When a requested document is unavailable, ask the carrier which clarification, return or other documented process applies. Do not invent an invoice or change a product description simply to close the notice.'
        ]
      }
    ],
    faq: [
      { q: 'Can I avoid duty by under-declaring?', a: 'No. It is risky and can lead to reassessment, fines or return. Declare the real value.' },
      { q: 'Who pays the duty?', a: 'It depends on the route and terms. Some quotes include tax; others collect from the recipient. Confirm before shipping.' },
      { q: 'What if my parcel is held?', a: 'Read the notice, provide the requested documents through the official channel, and keep copies. Do not pay a personal account.' }
    ],
    related: ['prohibited-items-china-shipping', 'taobao-shipping-to-us', 'landed-cost-calculation']
  },
  {
    slug: 'prohibited-items-china-shipping',
    lang: 'en',
    pillar: 'reverse',
    title: 'Prohibited and Restricted Items When Shipping from China',
    h1: 'What you cannot ship from China (and what needs a special route)',
    desc: 'A practical list of prohibited and restricted items for China forwarding: batteries, liquids, food, medicines, branded goods and controlled items.',
    keyword: 'prohibited and restricted items when shipping from China',
    keywords: ['prohibited and restricted items', 'batteries, liquids, food, medicines', 'route and destination risk decisions'],
    lead: 'The list is not universal. The same item can be allowed on one route and refused on another, and destination rules can change.',
    takeaways: [
      'Check both the route and the destination country.',
      'Batteries, liquids, food, medicines and counterfeit goods are high risk.',
      '“Sensitive route” is a category, not a guarantee.',
      'Never misdeclare an item to get it through.'
    ],
    sections: [
      {
        h: 'High-risk categories',
        p: ['These are the categories most likely to need a special route or be refused. Use {{guide:prohibited-items-list}} for the item-by-item checklist; the sections below focus on route and destination risk decisions.'],
        table: {
          caption: 'Common restrictions',
          head: ['Category', 'Why it is restricted', 'What to do'],
          rows: [
            ['Lithium batteries / power banks', 'Aviation dangerous goods', 'Confirm watt-hour limits and packaging'],
            ['Liquids / aerosols / alcohol', 'Flammable or leak risk', 'Check volume and ingredient limits'],
            ['Food / meat / dairy', 'Biosecurity and import permits', 'Check destination quarantine rules'],
            ['Medicines / supplements', 'Controlled ingredients', 'Check health authority rules'],
            ['Branded counterfeit goods', 'Intellectual property', 'Do not buy or ship'],
            ['Knives / lasers / radio devices', 'Controlled items', 'Check local law and carrier rules'],
            ['Seeds / soil / plants', 'Biosecurity', 'Most countries require permits']
          ]
        }
      },
      {
        h: 'Why the list changes',
        p: [
          'Airline dangerous-goods rules, destination customs policy and carrier certifications all change. A route that accepted an item last year may refuse it now.',
          'Check the route page at the time of shipping, not a saved list, and compare eligible options through {{guide:sensitive-goods-channels}} when a standard route refuses the item.'
        ]
      },
      {
        h: 'How to ask the right question',
        p: [
          'Do not ask “can you ship cosmetics?” Ask with the product link, ingredients, volume, battery type and destination. A specific question gets a specific answer, and {{guide:declare-sensitive-goods}} shows how to carry those details into the declaration.',
          'Keep the written reply. If two support agents disagree, the route’s written rules should win.'
        ]
      },
      {
        h: 'What happens if you get it wrong',
        p: [
          'The shipment can be returned, delayed, seized or fined. If the item is mixed with ordinary goods, the whole shipment can be affected.',
          'Ship sensitive goods separately and insure only after confirming the category is covered.'
        ]
      },
      {
        h: 'Alternatives',
        p: [
          'Use a route certified for that category, buy locally, or skip the item. Misdeclaration is not an alternative.',
          'For destination-specific rules, check the customs guide for your country.'
        ]
      },
      {
        h: 'Make a parcel-level acceptance matrix',
        p: [
          'List every product in the proposed shipment, then record its route status, destination check, required documents and unresolved questions. Attach the product link, ingredient or battery specifications and package photos to each row. Mark acceptance only when the carrier has answered for that specific item and route; a general statement about cosmetics or electronics does not settle every product in the category.',
          'For a mixed order, compare a battery-powered device, cosmetics and ordinary clothing as separate rows before combining them. If one item needs a special channel or further review, keep it in a separate shipment so its requirements do not become hidden inside the ordinary parcel. The matrix also shows which products can remain together without sharing the same restrictions.',
          'If the warehouse refuses an item after arrival, ask which documented return, alternate-route or other handling options are available for that order. Confirm the associated process before authorising a movement. Do not solve a refusal by changing the item name or removing relevant specifications from the declaration.'
        ]
      }
    ],
    faq: [
      { q: 'Can I ship a power bank?', a: 'Some sensitive routes accept them with watt-hour and packaging limits. Many standard air routes do not. Confirm before buying.' },
      { q: 'Are supplements allowed?', a: 'It depends on the ingredients, quantity and destination. Check the local health authority and carrier.' },
      { q: 'What if the seller says it can ship?', a: 'The seller handles the domestic leg. International rules are set by the carrier and destination customs.' }
    ],
    related: ['customs-duties-basics', 'china-consolidation-shipping-guide', 'best-things-to-buy-from-china']
  },
  {
    slug: 'packing-hacks-volumetric-weight',
    lang: 'en',
    pillar: 'cost',
    title: 'Packing Hacks That Actually Lower Volumetric Weight',
    h1: 'Packing changes that lower the shipping bill',
    desc: 'Practical packing techniques to reduce volumetric weight: right-sizing boxes, compressing textiles, removing shoe boxes and flat-packing furniture.',
    keyword: 'packing techniques to reduce volumetric weight',
    keywords: ['right-sizing boxes', 'compressing textiles', 'how to brief the warehouse'],
    lead: 'Most shipping savings come from the box, not the coupon. These are the changes that reliably move the billing weight.',
    takeaways: [
      'Right-size the box before adding filler.',
      'Compress soft goods and remove packaging that adds no protection.',
      'Do not compress fragile or high-value goods just to save space.'
    ],
    sections: [
      {
        h: 'Start with the box, not the contents',
        p: [
          'A box that is 20% too large in every dimension can be far more than 20% too expensive once volumetric weight is applied. Ask the warehouse to fit the box to the goods.',
          'Measure the packed box, not the product. Tape, reinforcement and filler all count.'
        ]
      },
      {
        h: 'The highest-impact changes',
        p: ['In rough order:'],
        ol: [
          'Use a smaller carton that still protects the goods.',
          'Compress clothing, bedding and plush toys with vacuum bags.',
          'Remove shoe boxes and gift boxes when they add no protection.',
          'Flat-pack knock-down furniture.',
          'Reduce excess bubble wrap and air pillows.',
          'Split oversized items into two smaller cartons if the total volume falls.'
        ]
      },
      {
        h: 'What not to compress',
        p: [
          'Glass, ceramics, instruments, precision equipment and anything with a fragile finish need buffer space. A slightly higher freight bill is cheaper than a broken item and a claim.',
          'For high-value goods, keep the original packaging and pay for insurance. Where extra protection is necessary, specify it with {{guide:reinforced-packaging}} instead of sacrificing the buffer space.'
        ]
      },
      {
        h: 'How to brief the warehouse',
        p: [
          'Be specific: “remove shoe boxes”, “vacuum-compress clothing”, “keep the gift box”, “add corner protection”, “do not fold the poster”. Vague instructions produce vague results. The examples in {{guide:remove-shoe-boxes-and-extra-weight}} help turn those requests into an explicit warehouse note.',
          'Ask for a photo of the packed box and the final dimensions before payment.'
        ]
      },
      {
        h: 'Measure the saving',
        p: [
          'Calculate volumetric weight before and after the change using the route divisor and the steps in {{guide:volumetric-weight-calculation}}. If the box size did not change, the saving is probably zero.',
          'A smaller box usually beats a discount code because it reduces the billable quantity itself.'
        ]
      },
      {
        h: 'Approve a packing test before the whole batch',
        p: [
          'Choose a representative group of soft goods and any items needing protection. Ask the warehouse to state the proposed carton dimensions, packing method and optional charges before final packing. Photos of the open carton and closed carton make it possible to check both the protection and the space being billed.',
          'For compression, separate washable or crease-tolerant textiles from items whose shape or finish must be preserved. Keep vacuum bags sealed and supported inside a carton that closes without force. If the only way to reduce the dimensions is to bend a product or remove its protective buffer, reject that packing proposal.',
          'When splitting one oversized carton into two, compare the combined dimensions of both cartons and the additional handling or first-weight charges. The smallest carton is not automatically the cheapest shipment. Approve the option only after recording its final dimensions, scale weight, service charges and packing photos.',
          'Save the approved instructions with the order. If the delivered result differs, compare the packing photos, final measurements and item condition before requesting a correction or starting a claim. This connects a billing question to the exact warehouse action that caused it.'
        ]
      }
    ],
    faq: [
      { q: 'Does removing shoe boxes always help?', a: 'Only if it lets the warehouse use a smaller carton. If the outer box stays the same, the volumetric weight may not change.' },
      { q: 'Can I vacuum-pack everything?', a: 'No. Fragile and high-value items need protection. Compress only soft, non-fragile goods.' },
      { q: 'How do I know the final dimensions?', a: 'Ask the warehouse for a photo and measurement before payment. Keep the record in case of a billing dispute.' }
    ],
    related: ['volumetric-weight-explained', 'landed-cost-calculation', 'china-consolidation-shipping-guide']
  },
  {
    slug: 'best-things-to-buy-from-china',
    lang: 'en',
    pillar: 'reverse',
    title: 'What Is Actually Worth Buying from China and Shipping Abroad',
    h1: 'What is actually worth the shipping cost',
    desc: 'A category-by-category guide to what is worth importing from China: price gap, weight, fragility, compliance and local availability.',
    keyword: 'what is actually worth buying from China',
    keywords: ['category-by-category guide', 'price gap, weight, fragility, compliance', 'compliance is part of the price'],
    lead: 'The best imports are not the cheapest items. They are the items where the price gap survives shipping, customs and the risk of not being able to return them.',
    takeaways: [
      'Look for a large price gap, low weight and low compliance risk.',
      'Heavy, fragile and warranty-dependent goods rarely survive the math.',
      'Check local availability first — sometimes the gap is smaller than it looks.'
    ],
    sections: [
      {
        h: 'The selection formula',
        p: [
          'Worth importing ≈ price gap × usage frequency ÷ (weight + volumetric weight + compliance risk + return risk).',
          'A high price gap can still lose if the item is bulky, fragile or hard to return. A small gap can win if the item is light, useful and unavailable locally. Turn the formula into actual line items with {{guide:landed-cost-calculation}} before comparing the local alternative.'
        ]
      },
      {
        h: 'Categories that usually work',
        p: ['These tend to have a favourable weight-to-value ratio and manageable risk.'],
        table: {
          caption: 'Import-friendly categories',
          head: ['Category', 'Why it works', 'Watch out for'],
          rows: [
            ['Stationery and craft supplies', 'Light, large price gap', 'Liquids and tools'],
            ['Phone and desk accessories', 'Small, high margin', 'Batteries'],
            ['Clothing basics', 'Light, wide choice', 'Sizing and returns'],
            ['Home organisers', 'Good price gap', 'Volumetric weight'],
            ['Pet accessories', 'Light, varied', 'Small parts'],
            ['Cycling and camping small gear', 'Good value', 'Batteries, safety'],
            ['Kitchen gadgets', 'Wide choice', 'Voltage and plugs']
          ]
        }
      },
      {
        h: 'Categories that often fail',
        p: [
          'Large furniture, mattresses, heavy appliances, fragile ceramics, prescription medicines, food with strict quarantine rules and anything that depends on a local warranty.',
          'They can still be worth it, but only with a full landed-cost calculation and a clear plan for returns. For bulky home purchases, {{guide:large-furniture-shipping}} adds the route and packing considerations to that decision.'
        ]
      },
      {
        h: 'Compliance is part of the price',
        p: [
          'Electrical voltage, plug type, labelling, safety certification and import permits can turn a bargain into a problem.',
          'Check the destination rules before buying, not after the parcel arrives, and screen the category against {{guide:prohibited-items-list}} before paying the seller.'
        ]
      },
      {
        h: 'A simple test',
        p: [
          'Write down the local price, the landed cost and the return cost. If the saving is less than the cost of one failure, the purchase is a gamble rather than a saving.',
          'Then decide whether you are comfortable with that gamble.'
        ]
      },
      {
        h: 'Score one candidate before building a shopping list',
        p: [
          'Choose one product and identify a genuinely comparable local alternative, including specifications, warranty and return terms. Save the China purchase price, expected package information, route constraints and intended use. Comparing different sizes, materials or service levels creates a misleading price gap before shipping is even considered.',
          'Use missing information as a decision signal. Unavailable packed dimensions, unclear electrical compatibility, unknown ingredients or an unresolved battery question all prevent a reliable comparison. Research those points first; for a business purchase, use the sampling process rather than treating a large order as the test. A local option can also be the better choice when a warranty or easy return is central to the purchase.',
          'After delivery, record the actual total, item condition and whether the product performs the intended task. Compare that outcome with the local alternative you originally saved. Over several orders, this record reveals which categories work for your destination and habits, providing a better selection rule than sales rankings or a generic list of popular products.'
        ]
      }
    ],
    faq: [
      { q: 'Is it worth buying furniture from China?', a: 'Sometimes, but only after calculating volumetric weight, delivery, assembly and return risk. Compare with local options first.' },
      { q: 'What has the best margin?', a: 'Light, high-price-gap, low-compliance-risk categories such as stationery, accessories and small home goods.' },
      { q: 'How do I check compliance?', a: 'Check the destination’s import rules for the specific product category, including voltage, labelling and certification.' }
    ],
    related: ['landed-cost-calculation', '1688-sourcing-small-business', 'prohibited-items-china-shipping']
  },
  {
    slug: 'china-shopping-sale-calendar',
    lang: 'en',
    pillar: 'reverse',
    title: 'China Shopping Sale Calendar: 11.11, 618 and Spring Festival',
    h1: 'The China sale calendar, and how to ship around it',
    desc: 'A practical calendar of Chinese shopping events — 11.11, 618, Spring Festival — plus shipping cut-offs, warehouse congestion and pre-order timing.',
    keyword: 'China shopping sale calendar',
    keywords: ['11.11, 618 and Spring Festival', 'shipping cut-offs, warehouse congestion', 'why shipping timing matters'],
    lead: 'Sale prices are only half the story. The other half is whether the parcel can leave China before the logistics network gets congested.',
    takeaways: [
      'Order early enough to clear the warehouse before peak congestion.',
      'Pre-sale items ship later, so they miss the early consolidation window.',
      'Do not buy filler just to hit a discount threshold.'
    ],
    sections: [
      {
        h: 'The main events',
        p: [
          '11.11 (Singles’ Day) in November is the largest promotion, with event-level buying tactics covered by {{guide:double-11-shopping-guide}}. 618 in June is the mid-year event. Spring Festival, usually in January or February, is not a shopping festival but a logistics disruption: factories and couriers slow down or stop.',
          'There are also smaller events around New Year, Women’s Day, May Day and Back-to-School. Discounts vary by category. Use {{guide:618-shopping-guide}} for the mid-year event detail while keeping this calendar for cross-event shipping timing.'
        ]
      },
      {
        h: 'Why shipping timing matters',
        p: [
          'After a major sale, warehouses receive a surge of parcels. Processing, consolidation and outbound handover slow down. Air and sea capacity also tightens.',
          'If you need something by a date, work backwards: delivery + customs + international transit + warehouse processing + domestic delivery + seller dispatch. Add a buffer for peak season.'
        ]
      },
      {
        h: 'Pre-sale traps',
        p: [
          'Pre-sale items often require a deposit and ship later than in-stock items. If you consolidate everything, one pre-sale parcel can hold up the rest.',
          'Ship in-stock items first and consolidate the pre-sale items separately, using {{guide:split-shipment-strategy}} to decide where each batch should be divided.'
        ]
      },
      {
        h: 'Discount traps',
        p: [
          'Some sellers raise prices before the event and then discount back to roughly the original level. Record the price in advance or use a price-history tool.',
          'A threshold discount is not a saving if it makes you buy things you did not need.'
        ]
      },
      {
        h: 'A practical plan',
        p: [
          'Make a list before the sale. Set a budget that includes shipping, tax and services. Buy in-stock essentials early, use the sale for planned items, and avoid promising delivery dates you cannot control.',
          'Apply the destination code at checkout to lower the shipping total — while keeping the overall shipping decision sensible.'
        ]
      },
      {
        h: 'Build a backwards schedule for each order',
        p: [
          'Create columns for seller processing, pre-sale dispatch, domestic delivery, warehouse receiving, consolidation, international handover, customs and final delivery. Enter dates only when the current listing or carrier supplies them, and flag unknown stages instead of filling the sheet with assumptions. The resulting sequence shows which early action protects the delivery target.',
          'Group orders by deadline rather than by promotion alone. Keep essential in-stock goods separate from open-ended pre-sales, and check the warehouse storage position before waiting for a delayed item. Confirm peak-season cut-offs directly with the carrier because a general event calendar cannot establish the cut-off for a particular route.',
          'Prepare an exception plan before checkout. If a pre-sale misses the intended consolidation window, release the ready parcels or ask which alternative route is available. If a warehouse queue changes the plan, update the recipient and revise the delivery expectation rather than promising the original date. Recheck the destination code only after the final route and shipment contents are settled.'
        ]
      }
    ],
    faq: [
      { q: 'When is the cheapest time to buy from China?', a: 'Major sales can offer good prices, but category and seller matter more than the date. Compare historical prices.' },
      { q: 'How early should I ship before Spring Festival?', a: 'Several weeks earlier than usual. Factories, couriers and warehouses may all reduce capacity.' },
      { q: 'Do sale parcels arrive later?', a: 'Often, yes. Warehouse and carrier congestion increases after major events.' }
    ],
    related: ['consolidation-vs-direct-shipping', 'landed-cost-calculation', 'china-consolidation-shipping-guide']
  }
];
