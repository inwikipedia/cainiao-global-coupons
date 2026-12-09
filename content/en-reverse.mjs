// Reverse shopping guides — 22 articles
// Customs and compliance guidance explains what to check and where to check it, without fixed duty-free amounts that can become outdated.
export default [
  {
    slug: 'reverse-shopping-beginners-guide',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'reverse shopping from China guide',
    keywords: ['shop on Taobao', 'first warehouse shipment', 'customs rules for your own destination'],
    title: 'Reverse Shopping for Beginners: A Complete Route from Chinese Stores to Your Door',
    h1: 'Reverse Shopping for Beginners: Set Up Ordering, Consolidation and Customs First',
    desc: 'A beginner’s route for reverse shopping from China: platforms, overseas payment, consolidation warehouses, customs and delivery, with first-order tips.',
    lead: "This reverse shopping from China guide starts with a simple point: knowing how to browse Taobao is not enough. The real hurdles are payment, addresses, parcel consolidation and customs. Set up those three workstreams and the rest becomes a repeatable process.",
    takeaways: [
      'Solve payment and the delivery address before choosing products; otherwise, an order may be placed but never shipped abroad.',
      'For your first order, buy only low-value, non-sensitive items that you do not need urgently, and use it to learn the process.',
      'Check customs rules for your own destination instead of copying another shopper’s experience.'
    ],
    sections: [
      {
        h: 'The three workstreams of reverse shopping',
        p: [
          'The first is shopping: Taobao, Tmall, 1688, Pinduoduo, JD and other platforms determine what you can buy. The second is logistics: direct merchant shipping or a consolidation warehouse determines how it travels. The third is compliance: declarations, duties and taxes, and prohibited goods determine whether it can enter your country.',
          'Most beginners focus only on shopping and then get stuck on logistics or compliance. Work in the opposite direction: confirm what your destination accepts and what documents it requires, then choose a platform and products that fit those requirements. The category checks in {{guide:prohibited-items-list}} are a useful starting point before payment.'
        ]
      },
      {
        h: 'Step one: confirm that you can pay',
        p: [
          'Common payment methods on Chinese platforms include Alipay, WeChat Pay and bank cards. Overseas users typically need to link an international credit card, ask a trusted friend or relative to pay through the proper order process, or use a payment channel that supports foreign currency. Verification requirements vary by platform, so test with a small transaction first.',
          'Never hand your account password to a stranger just to complete payment. Even when someone pays on your behalf, keep the transaction inside the platform and retain the chat and transfer records. This also makes the order ownership and refund path easier to establish later.'
        ]
      },
      {
        h: 'Step two: choose direct shipping or consolidation',
        p: [
          'Direct shipping suits a single item when the merchant supports international delivery and timing matters. Consolidation suits orders from multiple sellers or multiple parcels when you want to combine the initial weight charge. Its key tasks are entering the warehouse address, pre-registering inbound parcels and combining them correctly.',
          'If this is your first warehouse shipment, follow {{guide:first-consolidation-step-by-step}} in order. Do not wait until every parcel has arrived to learn how identifiers, arrival declarations and packing requests work.'
        ],
        table: {
          caption: 'A beginner’s decision guide',
          head: ['Your situation', 'Recommended approach'],
          rows: [
            ['One small item', 'Prioritise merchant direct shipping or the platform’s official direct delivery'],
            ['Multiple sellers and parcels', 'Consolidate the parcels'],
            ['Large furniture or equipment', 'Ask about a large-item route before ordering'],
            ['Food, cosmetics or batteries', 'Confirm a sensitive-goods route first'],
            ['Completely new to the process', 'Run through it with a low-value parcel first']
          ]
        }
      },
      {
        h: 'Step three: make customs part of the process',
        p: [
          'Before ordering, consult your destination’s official customs website. Confirm whether the product can be imported, whether a permit is needed and how duties and taxes are assessed. Do not rely solely on a seller’s “tax included” claim: such coverage has a scope and a limit.',
          'Declare the actual value and keep the recipient’s details consistent with their identification. If additional documents are requested, submit them through the official notice and channel. Never send a supposed customs payment to an individual’s account. Product descriptions should also be specific enough to explain the material and intended use.'
        ]
      },
      {
        h: 'A conservative plan for your first order',
        p: [
          'Choose two or three low-value, non-sensitive, non-fragile products and use a route whose rules you have already checked. Record the date, cost and communications at each stage: seller dispatch, warehouse arrival, consolidation, international handover, clearance and delivery. Increase order size only after the full route works.',
          'If you already know your destination, continue with its route comparison and customs guide. Keep the first shipment focused on learning rather than squeezing out the largest possible discount; a clear record will be more valuable on the next order.'
        ]
      }
    ],
    faq: [
      { q: 'Can I shop on Taobao without reading Chinese?', a: 'Translation tools and image search can help, but after-sales conversations will be harder. For your first order, choose clearly described products from sellers that support returns or exchanges.' },
      { q: 'Does reverse shopping always require consolidation?', a: 'No. Direct shipping is simpler for one item when the merchant offers it. Consolidation is more useful for multiple parcels or when combining initial weight charges would reduce the total.' },
      { q: 'How much should I spend on my first order?', a: 'Use an amount you could afford to lose while learning the process. The goal is to complete every stage successfully before shipping higher-value products.' }
    ],
    related: ['taobao-order-to-overseas', 'first-consolidation-step-by-step', 'prohibited-items-list']
  },
  {
    slug: 'taobao-order-to-overseas',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'how to ship Taobao overseas',
    keywords: ['overseas direct delivery', 'official direct delivery', 'inbound pre-alert'],
    title: 'How to Order from Taobao and Ship Overseas: Address, Payment and Consolidation',
    h1: 'Ordering from Taobao for Overseas Delivery: From Address Setup to Parcel Consolidation',
    desc: 'Learn how to ship Taobao overseas: enter the right address, pay, compare official direct delivery with consolidation, pre-alert parcels and combine them.',
    lead: "Learning how to ship Taobao overseas is less about clicking Buy and more about controlling the address and everything that happens after dispatch. A wrong address creates repair work at every subsequent stage.",
    takeaways: [
      'Confirm whether the seller supports overseas delivery before choosing direct shipping or a consolidation warehouse.',
      'Enter the complete warehouse address and identification code, using the recipient name format requested by the warehouse.',
      'As soon as the seller dispatches, use the domestic tracking number to pre-register the inbound parcel; do not wait for its arrival.'
    ],
    sections: [
      {
        h: 'Three checks before placing the order',
        p: ['Before selecting Submit Order, confirm these three points:'],
        ul: [
          '**Delivery eligibility:** Does the product page support your country, or at least domestic delivery to a consolidation warehouse?',
          '**Transport restrictions:** Batteries, liquids, food and counterfeit branded goods can be rejected by a route.',
          '**Delivery address:** Use your overseas address for direct shipping, or the warehouse address plus your identification code for consolidation.'
        ]
      },
      {
        h: 'How to enter the delivery address',
        p: [
          'For direct shipping, follow the platform’s international address fields and check the state or province, postcode, street number and phone number. For consolidation, enter the warehouse address, format the recipient name exactly as instructed and include the identification code without omission.',
          'Create two clearly labelled entries in your Taobao address book: one for overseas direct delivery and one for the consolidation warehouse. Clear names reduce the chance of selecting the wrong destination at checkout. The broader formatting rules in {{guide:shipping-address-format}} help with the overseas address, while warehouse labels and member codes follow the warehouse’s own instructions.'
        ]
      },
      {
        h: 'Payment and seller dispatch',
        p: [
          'After choosing the products, pay with a method supported by the platform. Once the seller dispatches, the order page displays the domestic courier and tracking number. Copy that number and create an inbound pre-alert in your consolidation account.',
          'If the seller does not dispatch, use the platform’s reminder function first. When the promised dispatch window has passed, apply for a refund through the order page. Do not transfer money privately to the seller. Keep any discussion about stock, substitutions or delays in the platform chat so the order record remains complete.'
        ]
      },
      {
        h: 'Official direct delivery versus consolidation',
        p: [
          'Official direct delivery normally uses a logistics provider working with the platform. The process is straightforward and suits one item or a small number of products. Consolidation suits multiple sellers and parcels, especially when you want to remove unnecessary packaging and reduce billable weight.',
          'The choices are not mutually exclusive. Some orders can travel by direct delivery while others go to the warehouse, with everything ultimately reaching your destination. Compare the whole shipment rather than treating one method as universally cheaper.'
        ],
        table: {
          caption: 'Direct delivery and consolidation compared',
          head: ['Dimension', 'Official direct delivery', 'Consolidation warehouse'],
          rows: [
            ['Operational complexity', 'Low', 'Medium; pre-alerts and consolidation are required'],
            ['Best-fit orders', 'One item or a few items', 'Multiple sellers or parcels'],
            ['Initial weight charge', 'Charged per order', 'Can be combined'],
            ['Repacking to reduce weight', 'Usually unavailable', 'Available, depending on the warehouse'],
            ['Delivery timing', 'Relatively predictable', 'Depends on consolidation and the selected route']
          ]
        }
      },
      {
        h: 'The post-dispatch action checklist',
        p: [
          'Copy the domestic tracking number → pre-alert it in the consolidation account → monitor warehouse arrival → verify weight and quantity → combine parcels → pay the international freight → follow the international tracking record.',
          'Use {{guide:parcel-arrival-notice}} for the arrival declaration and {{guide:combine-parcels}} for the packing stage. Check that every expected parcel is accounted for before submitting the consolidated shipment, particularly when one seller splits an order into several domestic deliveries.'
        ]
      }
    ],
    faq: [
      { q: 'Can Taobao ship directly to another country?', a: 'Some products and merchants support official direct delivery or direct international shipping. Check the product page and whether your delivery address can be selected. Otherwise, send the order to a consolidation warehouse for onward shipping.' },
      { q: 'What should I do if I entered the wrong address?', a: 'Before dispatch, cancel and order again. After dispatch, ask the seller to change the address or intercept the parcel. If it has already been signed for at the wrong address, manual redirection is usually required at your expense.' },
      { q: 'Can I get a refund if the seller never dispatches?', a: 'Yes. Apply under the platform’s rules and retain the chat history. Keep the transaction and all communications on the platform rather than arranging a private payment.' }
    ],
    related: ['shipping-address-format', 'taobao-direct-vs-consolidation', 'first-consolidation-step-by-step']
  },
  {
    slug: '1688-wholesale-shopping',
    lang: 'en',
    pillar: 'reverse',
    keyword: '1688 wholesale for international buyers',
    keywords: ['minimum order quantities', 'sample order', 'quality control'],
    title: '1688 Wholesale Shopping Overseas: MOQs, Inspection and Small Trial Orders',
    h1: 'Buying from 1688 Overseas: Wholesale Prices Are Attractive, but Calculate MOQ and Risk First',
    desc: 'A practical 1688 guide for international buyers: MOQs, mixed batches, samples, inspection, payment and consolidation for small sellers and individuals.',
    lead: "The appeal of 1688 wholesale for international buyers comes from volume pricing, but wholesale also brings minimum order quantities, colour variation, production lead times and after-sales risk. Do not commit to a large production order on your first attempt.",
    takeaways: [
      'Buy a sample first, run a small trial order next and discuss a large order only after those stages.',
      'Clarify the MOQ, mixed-batch rules, production lead time and defect handling before placing the order.',
      'Most 1688 orders do not include unconditional returns, so inspection and evidence matter more than the lowest quoted price.'
    ],
    sections: [
      {
        h: 'The fundamental difference between 1688 and Taobao',
        p: [
          'Taobao is built around retail, with fuller consumer-oriented listings and after-sales processes. 1688 is built around wholesale: prices can be lower, but MOQs, mixed batches, freight and dispute handling are structured for business buyers. The same-looking product can cost much less on 1688, while you take on more responsibility for product selection and quality control.',
          'Individuals can buy on 1688, but they need to work with realities such as sample charges, minimum quantities and no-return terms. A supplier’s willingness to answer specific questions about material, tolerances and packaging is often more useful than a generic promise of good quality.'
        ]
      },
      {
        h: 'A standard process for a first supplier relationship',
        p: ['Follow this sequence to filter out many unsuitable suppliers:'],
        ol: [
          'Review how long the shop has operated, its repeat-purchase rate, substantive reviews and business credentials rather than looking only at price.',
          'Place a sample order and verify the material, colour, packaging and workmanship.',
          'Run a small trial order to test the production lead time, defect rate and whether the packaging withstands transport.',
          'Confirm the mixed-batch rules, replenishment cycle and responsibility for after-sales problems.',
          'Only then discuss volume pricing, payment arrangements and the consolidation or freight plan.'
        ]
      },
      {
        h: 'MOQs and mixed batches',
        p: [
          'An MOQ can apply to one design in one colour, or to a minimum spend across the whole shop. Mixed batches reduce the quantity required for each design but add sorting and packing work. Before payment, ask whether colours and sizes can be mixed, whether a mixed-batch surcharge applies and how out-of-stock sizes will be handled.',
          'If your destination requires particular labels or certifications, establish whether the supplier can provide them before production. Do not wait until the goods arrive overseas to discover a compliance problem. Put the agreed product specifications and any label files in the platform conversation so both sides are working from the same version.'
        ]
      },
      {
        h: 'Inspection and evidence',
        p: [
          'At the sample stage, record video, measure dimensions and weigh the item. Turn those observations into your acceptance criteria. Before the bulk order leaves the supplier, request photographs or video of the actual production goods, focusing on colour, logos, stitching and packaging.',
          'A consolidation warehouse’s arrival photographs normally show only the outer cartons; they do not replace product inspection. If every item must be checked, engage a third-party inspector or purchase an inspection service from the warehouse where available. Agree on the sample that will serve as the comparison standard.'
        ],
        note: { type: 'warn', text: 'Do not order solely because a listing says “factory direct” or “inspection supported.” Write the acceptance criteria into the chat record so there is a concrete basis for resolving a problem.' }
      },
      {
        h: 'Logistics and total cost',
        p: [
          'Large 1688 orders are commonly charged using volumetric weight, and export packaging or pallets can materially change the freight bill. Discuss removing unnecessary pallet components or compressing packaging with the supplier where this is appropriate for the goods and route.',
          'A small trial order can be consolidated with other parcels, while a large order should receive its own freight quotation. Build the landed-cost model in {{guide:shipping-budget-worksheet}} and use {{guide:small-parcel-vs-bulk-shipping}} to decide when a parcel route no longer fits. Include sorting, inspection and possible replacement costs, not just the supplier’s unit price.'
        ]
      }
    ],
    faq: [
      { q: 'Can an individual buy just one item on 1688?', a: 'Some products support a one-item minimum, but many have an MOQ. You can ask for a sample order, while being prepared for the supplier to decline or charge a higher unit price.' },
      { q: 'Does 1688 accept returns?', a: 'Most wholesale orders do not offer unconditional returns, and quality issues require negotiation. Confirm the after-sales terms before ordering and retain the approved sample and chat records.' },
      { q: 'How can I judge whether a supplier is reliable?', a: 'Consider operating history, repeat-purchase rate, review content, credentials and response quality together with sample quality. Sales volume and a very low price are not enough on their own.' }
    ],
    related: ['high-value-categories-to-buy', 'shipping-budget-worksheet', 'small-parcel-vs-bulk-shipping']
  },
  {
    slug: 'pinduoduo-overseas-shipping',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Pinduoduo international shipping',
    keywords: ['consolidation warehouse address', 'return-with-refund', 'international freight'],
    title: 'Pinduoduo International Shipping: When Low-Cost Products Work with Consolidation',
    h1: 'Is It Worth Buying on Pinduoduo and Shipping the Order Overseas?',
    desc: 'A Pinduoduo international shipping guide: suitable products, warehouse delivery limits, packaging, quality, consolidation costs and after-sales handling.',
    lead: "Pinduoduo international shipping starts with the platform’s strengths: low prices and frequent free domestic delivery. Low-cost products can also have basic packaging and very little item value, so compare the international freight with the product cost before ordering.",
    takeaways: [
      'Low-priced, small, light and non-sensitive products are the best fit for Pinduoduo purchases sent overseas.',
      'Before ordering, test whether the item can be delivered to the consolidation warehouse; some promotional products restrict delivery areas.',
      'Reinforce poorly packaged products where needed, or the money saved on the item can be lost to transport damage.'
    ],
    sections: [
      {
        h: 'What is worth buying on Pinduoduo',
        p: [
          'Small household items, organisers, stationery, phone cases, kitchen gadgets and seasonal decorations are often light and compact. Their domestic price advantage can remain meaningful while international freight stays a manageable share of the landed cost.',
          'Be cautious with large appliances, furniture, fragile goods and branded products. A low price can reflect reduced packaging or quality control, and returning a purchase across borders is rarely practical. Read photo reviews for evidence of the actual materials and dimensions rather than relying on the main product image.'
        ]
      },
      {
        h: 'Address and delivery restrictions',
        p: [
          'Some Pinduoduo products offer nationwide domestic delivery and can use a consolidation warehouse address. Certain campaign products, including items in major subsidy programmes, can restrict delivery regions. Test the warehouse address on the order page before paying.',
          'If the seller says after ordering that the address cannot be served, cancel promptly through the platform rather than entering a prolonged private negotiation. Check that the recipient identifier remains visible in the final address; a successful domestic delivery still needs to be matched to your warehouse account.'
        ]
      },
      {
        h: 'Packaging and reinforcement',
        p: [
          'Inexpensive products often arrive in simple courier bags with limited crush resistance. When consolidating, consider a stronger outer carton or bubble wrap, especially for stationery sets, glass items and small appliances. Keep the seller’s packaging until the warehouse has documented the parcel condition.',
          'Reinforcement increases volumetric weight, so calculate whether it still makes sense. If the reinforcement fee approaches the product value, a local purchase can be the better option. The parcel-building steps in {{guide:combine-parcels}} help you decide which items should share a carton and which need separate protection.'
        ]
      },
      {
        h: 'How to handle after-sales problems',
        p: [
          'Pinduoduo’s after-sales options are located on the order page and include refund and return-with-refund processes. If a problem is found while the parcel is still at the consolidation warehouse, act promptly: returning it to the domestic seller is cheaper than sending it overseas first and then trying to return it.',
          'Retain warehouse arrival photographs and chat records. For a low-value item whose return freight exceeds its value, the platform can offer a refund-only route under its applicable process; submit the request through the order page with the available evidence. Do not assume that every product or reason receives the same outcome.'
        ]
      },
      {
        h: 'The cost decision',
        p: [
          'Compare product price + domestic freight + international freight + reinforcement with the local selling price. Small, light products often work well; heavy and bulky products do not necessarily retain their price advantage.',
          'Use the complete method in {{guide:shipping-budget-worksheet}} before adding more items to a shipment. A very cheap extra product can still increase the billable weight or require a larger carton, so judge its effect on the entire consolidated order rather than its sticker price alone.'
        ]
      }
    ],
    faq: [
      { q: 'Can Pinduoduo deliver directly overseas?', a: 'Most products do not support direct international delivery and need to go to a consolidation warehouse first. Test the warehouse address on the order page before payment.' },
      { q: 'Is Pinduoduo product quality reliable?', a: 'Quality varies. Read reviews, shop ratings and customer photographs, and prioritise products with return or exchange support. Low price does not automatically mean poor quality, but selection is essential.' },
      { q: 'Is an item costing only a few yuan worth consolidating?', a: 'Usually not by itself. It can make sense inside a larger consolidation that shares the initial weight charge. Buying unnecessary products just to fill a shipment defeats the saving.' }
    ],
    related: ['taobao-order-to-overseas', 'shipping-budget-worksheet', 'combine-parcels']
  },
  {
    slug: 'taobao-direct-vs-consolidation',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Taobao direct shipping vs consolidation',
    keywords: ['official direct delivery', 'repacking to reduce weight', 'total price and end-to-end timing'],
    title: 'Taobao Official Direct Delivery vs Consolidation: Cost, Control and Predictability',
    h1: 'Official Direct Delivery or Consolidation? Look Beyond the Freight Number',
    desc: 'Compare Taobao official direct delivery and consolidation by workflow, initial weight, timing, repacking, after-sales and order structure before you choose.',
    lead: "The choice between Taobao direct shipping vs consolidation depends on the structure of the order. Direct delivery is simpler and consolidation can save money, but consolidation can cost more for one item, while direct delivery can become expensive across ten sellers.",
    takeaways: [
      'For one item, an urgent need or minimal administration, prioritise official direct delivery.',
      'For multiple sellers and parcels when you can wait, consolidation usually reduces repeated initial weight charges.',
      'Compare the total price and end-to-end timing rather than only the rate per kilogram.'
    ],
    sections: [
      {
        h: 'How the workflows differ',
        p: [
          'Official direct delivery uses a logistics provider working with the platform. You select an overseas address and delivery method at checkout, then follow the tracking within the platform. Consolidation first sends each order to a warehouse, where you submit pre-alerts, combine parcels and pay for onward international shipping.',
          'Direct delivery’s strength is convenience; its weakness is separate billing for each order and usually no repacking to reduce weight. Consolidation is flexible but requires active parcel management. {{guide:combine-parcels}} explains that additional warehouse stage and the decisions it adds.'
        ]
      },
      {
        h: 'How the cost structures differ',
        p: [
          'Direct delivery bills by order, so the initial weight charge repeats. Consolidation combines parcels and charges that initial weight once, but can add consolidation, handling or storage fees.',
          'When the total weight and parcel count are low, those fixed warehouse charges can outweigh the saving. With many parcels and compressible packaging, consolidation becomes more attractive. Include all optional services in the comparison instead of contrasting a direct-delivery total with a bare consolidation freight rate.'
        ],
        table: {
          caption: 'Choose according to the order structure',
          head: ['Order structure', 'Direct delivery', 'Consolidation'],
          rows: [
            ['One small, light item', 'Usually simpler', 'Fixed fees can make it poor value'],
            ['Three to five sellers', 'Initial weight repeats', 'Combining usually saves more'],
            ['Includes oversized or overweight items', 'May not be supported', 'Requires a large-item route'],
            ['Needs repacking to reduce weight', 'Usually unavailable', 'Supported'],
            ['Urgently needed', 'Timing is relatively predictable', 'Affected by consolidation and departure schedules']
          ]
        }
      },
      {
        h: 'Timing and uncertainty',
        p: [
          'Direct-delivery timing is generally easier to anticipate because the platform manages carrier performance. Consolidation adds warehouse processing time and can involve queues during peak seasons. Its advantage is that you can choose a faster route and dispatch urgent parcels separately.',
          'Do not treat the fastest advertised transit time as the default. Read the route’s reference range and allow for customs variation. Also account for the days before international departure: waiting for a late domestic parcel can affect the entire consolidated shipment.'
        ]
      },
      {
        h: 'After-sales responsibility',
        p: [
          'With direct delivery, a logistics complaint normally starts within the platform and the responsible parties are comparatively clear. Consolidation involves the seller, warehouse, international carrier and last-mile delivery provider, making responsibility more complex.',
          'Keep photographs and chat records at every handover. This is the most important after-sales habit for consolidation. Record visible outer-carton damage, the warehouse’s measured weight and any request to remove or add packaging so that later evidence can be matched to a specific stage.'
        ]
      },
      {
        h: 'A mixed strategy is the most practical',
        p: [
          'Send urgent items by direct delivery or a faster route, and use an economy consolidation route for everything else. Insure high-value items separately and combine low-value everyday goods. This avoids delaying urgent needs without overpaying on flexible parcels.',
          'Use {{guide:air-vs-sea-freight}} to compare route characteristics. The best arrangement can change from one shipment to the next as parcel count, dimensions and urgency change, so repeat the comparison rather than locking yourself into a single method.'
        ]
      }
    ],
    faq: [
      { q: 'Is official direct delivery always more expensive than consolidation?', a: 'No. For one small, light item it can be cheaper or similar. With many parcels, consolidation usually saves through shared initial weight. Compare total prices.' },
      { q: 'Is consolidation always faster than direct delivery?', a: 'No. Consolidation adds warehouse handling, and speed depends on the route and departure schedule. For urgent goods, choose direct delivery or a faster route.' },
      { q: 'Does direct delivery support repacking to reduce weight?', a: 'Usually not. Direct delivery uses the order’s original packaging. Use a consolidation warehouse when repacking and weight reduction are important.' }
    ],
    related: ['official-consolidation-vs-forwarder', 'combine-parcels', 'air-vs-sea-freight']
  },
  {
    slug: 'overseas-payment-methods',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'pay on Taobao without Chinese bank card',
    keywords: ['international card linked to Alipay', 'cross-border payment', 'refund return to my credit card'],
    title: 'Paying for Taobao from Overseas: Alipay, International Cards and Payer Risks',
    h1: 'Solve Overseas Payment Before Placing the Order',
    desc: 'How to pay on Taobao without a Chinese bank card: Alipay with international cards, credit cards, payer assistance, gift cards, fees and exchange rates.',
    lead: "For overseas shoppers, working out how to pay on Taobao without Chinese bank card access is the first gate. Being able to create an order but unable to pay for it is more common than being unable to choose a product.",
    takeaways: [
      'Prioritise payment methods explicitly supported by the platform, and never give your account to a stranger.',
      'Cross-border payment can involve exchange-rate and transaction fees, so the final debit can exceed the displayed RMB amount.',
      'Use the platform’s process when someone pays for you, and retain the chat and transfer records.'
    ],
    sections: [
      {
        h: 'Common payment routes',
        p: ['Availability varies by platform and account status, but these are the main categories.'],
        table: {
          caption: 'Payment methods compared',
          head: ['Method', 'Advantage', 'Limitation'],
          rows: [
            ['International card linked to Alipay', 'Completed within the platform and comparatively structured', 'Some card types and regions are unsupported'],
            ['International credit card', 'Direct payment', 'Currency-conversion fees can apply'],
            ['Platform balance or red packets', 'Fast settlement', 'Requires funds to be added first'],
            ['A friend or relative pays', 'High success rate', 'Creates personal coordination and reconciliation work'],
            ['Third-party payer', 'Low entry barrier', 'Highest risk; watch carefully for scams']
          ]
        }
      },
      {
        h: 'Exchange rates and transaction fees',
        p: [
          'Cross-border payment normally involves currency conversion, and the bank or payment provider can charge a conversion fee. The product page displays RMB, while the card statement can show a foreign-currency amount settled at the rate used on the posting date.',
          'Check the final amount on the payment page before confirming, then reconcile the statement after payment. If the difference is substantial, contact the payment provider rather than relying only on the product price. The order workflow in {{guide:taobao-order-to-overseas}} also helps separate the product payment from later international freight charges.'
        ]
      },
      {
        h: 'The right way to use a payer',
        p: [
          'Ask the payer to use the platform’s Pay for Me function, or create the order yourself and share its payment link. Do not transfer money to an individual and then let that person own and place the order: you would lose control of both the order record and the refund destination.',
          'Keep chat records, transfer evidence and the order number. For large amounts, split the assistance into stages to reduce exposure. Gift cards and balances should likewise be handled only through account functions provided by the platform, with their source and redemption record clear.'
        ],
        note: { type: 'warn', text: 'Anyone who asks for your SMS verification code, payment password or remote control of your phone is attempting fraud.' }
      },
      {
        h: 'Where does a refund go?',
        p: [
          'Refunds normally return through the original payment route, and timing depends on the payment channel. A credit card can take days to weeks, while a platform balance is usually faster. A refund on an order paid by someone else can return to that payer’s account, so agree on this in advance.',
          'When an order is cancelled, confirm the refund route before deciding whether to place it again. The evidence and return-process guidance in {{guide:returns-and-refunds}} becomes relevant when the issue is not just cancellation but a product problem after dispatch.'
        ]
      },
      {
        h: 'How to troubleshoot a failed payment',
        p: [
          'Common causes include an unsupported card type, a mismatched billing address, a risk-control block, insufficient funds or a platform restriction on cross-border payment. Try another officially supported payment method or ask the card issuer to review the decline.',
          'Do not turn to an unknown payment channel simply because several attempts failed. Payment problems generally have a legitimate troubleshooting path. Check that the billing details match the card account and avoid repeated rapid attempts that create yet another risk-control signal.'
        ]
      }
    ],
    faq: [
      { q: 'Can I shop on Taobao without a Chinese bank card?', a: 'Some users can link an international credit card to Alipay or use the platform’s payer function with a trusted friend or relative. Use the options actually shown on your payment page.' },
      { q: 'Is it safe to have someone else pay?', a: 'The platform’s payer function provides a clearer order record. Private transfers carry much greater risk. Keep evidence and avoid handing over a large amount in one informal transaction.' },
      { q: 'Will a refund return to my credit card?', a: 'It normally returns via the original route. The issuer controls the posting time, which can range from days to weeks.' }
    ],
    related: ['taobao-order-to-overseas', 'reverse-shopping-beginners-guide', 'returns-and-refunds']
  },
  {
    slug: 'shipping-address-format',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'international shipping address format',
    keywords: ['state or province', 'country calling code', 'postcode matches the city'],
    title: 'How to Write an Overseas Delivery Address: State, Postcode, Phone and Street Number',
    h1: 'A Wrong Address Wastes the Freight: Address Formats by Destination',
    desc: 'International shipping address format explained: state or province, postcode, telephone, street and apartment details, plus common errors to avoid.',
    lead: "An international shipping address format follows different conventions from a domestic Chinese address. The order and formatting of the postcode, state or province, telephone and street number all matter; an error in any one can prevent delivery.",
    takeaways: [
      'The postcode and state or province are central to sorting and must be accurate.',
      'Include the country calling code and use a telephone number that can be reached.',
      'Put the apartment or unit number with the street address; a building name alone is insufficient.'
    ],
    sections: [
      {
        h: 'General addressing principles',
        p: [
          'Follow the destination’s convention, whether that means largest-to-smallest or another sequence, and include the postcode, city, state or province, street, street number and unit number. Spell the recipient’s name as it appears on their identification and add the country calling code to the telephone.',
          'Do not write an overseas address in Chinese unless the carrier explicitly supports it, and do not put essential address elements in a remarks field. The address must stand on its own for automated sorting and last-mile routing.'
        ]
      },
      {
        h: 'Destination-specific points',
        p: ['These are common differences. Follow the exact format used by the local postal operator and delivery carrier.'],
        table: {
          caption: 'Address essentials for {{dest_count}} destinations',
          head: ['Destination', 'Key details', 'Common mistakes'],
          rows: [
            ['United States', 'State abbreviation, ZIP+4 and apartment number', 'Missing unit number; state and ZIP code do not match'],
            ['Australia', 'State abbreviation and four-digit postcode', 'Entering the city name as the state'],
            ['Canada', 'Province abbreviation and alphanumeric postcode', 'Incorrect spacing in the postcode'],
            ['Japan', 'Prefecture, city/ward/town/village, district and block, building name', 'Missing building name or room number'],
            ['Singapore', 'Six-digit postcode and street or building number', 'Building name without its official number'],
            ['Thailand', 'Province, district, subdistrict and five-digit postcode', 'Reversing the address sequence'],
            ['Taiwan', 'County/city, district, road/section/lane/alley/number and 3+2 postal code', 'Missing lane, alley or floor; wrong postcode length'],
            ['Malaysia', 'State, five-digit postcode, street number and floor', 'Missing state or incorrect postcode length'],
            ['Russia', 'Federal subject, city, street and six-digit postcode', 'Missing apartment number or federal subject'],
            ['United Kingdom', 'Post town, alphanumeric postcode, house and flat number', 'Incomplete postcode or missing post town']
          ]
        }
      },
      {
        h: 'Telephone and recipient details',
        p: [
          'International labels generally require a reachable telephone number. Add the country calling code and remove any domestic trunk prefix. Use the recipient’s identification name rather than a nickname or an unexplained romanised abbreviation.',
          'When using a collection point, confirm that it accepts parcels from the selected carrier and include the collection-point identifier in the address. A telephone written only in the order remarks can be lost when the international label is generated, so place it in the designated telephone field.'
        ]
      },
      {
        h: 'Keep the address consistent with customs information',
        p: [
          'The shipping label, customs documents and platform order address should agree. Differences can prompt customs or the delivery provider to request an explanation and delay the parcel.',
          'If you move, update orders that have not yet left the warehouse. For a dispatched shipment, contact the carrier rather than changing an address in one system and leaving the others untouched. Consistency matters just as much as correct spelling.'
        ]
      },
      {
        h: 'Verify the address after ordering',
        p: [
          'Paste the address into a map or the postal operator’s website and check that the postcode matches the city. For a first delivery to a new address, test it with a small parcel before sending something important.',
          'Warehouse addresses follow a separate set of rules: see {{guide:get-warehouse-address}} for identifiers and recipient formatting. For the final stage, {{guide:delivery-and-signing}} explains what to check when the parcel reaches its destination.'
        ]
      }
    ],
    faq: [
      { q: 'Can I write the address in Chinese?', a: 'The overseas leg normally requires English or the local language. Chinese can cause sorting failures unless the carrier explicitly supports Chinese labels.' },
      { q: 'What happens if the postcode is wrong?', a: 'The parcel can be routed to the wrong area, delayed or returned. Contact the carrier promptly; correction becomes very difficult once last-mile delivery has begun.' },
      { q: 'What if there is no street number?', a: 'Use a nearby landmark plus a precise description, or choose a collection point. “Opposite the supermarket” alone does not give the driver a reliably locatable address.' }
    ],
    related: ['taobao-order-to-overseas', 'get-warehouse-address', 'delivery-and-signing']
  },
  {
    slug: 'us-customs-and-duties',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'US customs duties for personal imports',
    keywords: ['US Customs and Border Protection', 'low-value imports', 'declared value and supporting evidence'],
    title: 'Shipping to the United States: What to Check for Customs and Duties',
    h1: 'Shipping to the US: Check Duties, Declarations and Carrier Requirements First',
    desc: 'US customs guidance for consolidated parcels: declared value, duties, personal-import limits, carrier documents and how to check changing CBP rules.',
    lead: "US customs duties for personal imports require current research because low-value parcel and postal-channel rules have changed repeatedly in recent years. Any fixed duty-free amount repeated without a date can be obsolete; check the latest CBP announcements instead.",
    takeaways: [
      'Do not rely on an old duty-free threshold; check current CBP and carrier rules before every shipment.',
      'Keep the declared value consistent with purchase evidence; the exposure from under-declaration outweighs the tax saving.',
      'Postal and commercial-courier channels can clear differently, so establish who is responsible for clearance.'
    ],
    sections: [
      {
        h: 'Confirm three things first',
        p: ['Before shipping to the United States, confirm these points in order:'],
        ol: [
          'Whether the product can be imported; food, medicines, animal and plant products, and counterfeit branded goods carry numerous restrictions.',
          'Which clearance channel the carrier uses and whether the recipient’s tax identifier or authorisation is required.',
          'Who pays duties and taxes, whether the quotation includes them and how any excess is calculated.'
        ]
      },
      {
        h: 'Declared value and supporting evidence',
        p: [
          'The declared value should match the amount actually paid. Retain order screenshots and payment records. US Customs and Border Protection can request purchase evidence, product links or an explanation of intended use.',
          'List multiple products individually rather than describing the entire shipment as a “gift.” If under-declaration is detected, the outcome can include additional duties, penalties or return shipment. Use precise product names and quantities so the declaration can be compared directly with the order.'
        ]
      },
      {
        h: 'Why an old duty-free number cannot be reused',
        p: [
          'US rules for low-value imports have undergone repeated changes in recent years, and treatment can differ by channel and country of origin. The widely repeated statement that “US$800 is duty free” cannot serve as a universal conclusion.',
          'The correct process is to read the latest CBP announcements before dispatch or ask the carrier how its current route handles clearance and taxes. Retain the written reply with the shipment record. The document checklist in {{guide:customs-documents}} helps organise the underlying order and product evidence.'
        ],
        note: { type: 'warn', text: 'This guide does not give a fixed duty-free threshold or tax-rate number. Apply the official rules in force on the day you ship.' }
      },
      {
        h: 'Common reasons a parcel is held',
        p: [
          'Typical issues are an implausible declared value, vague product names, missing purchase evidence, controlled goods, incomplete recipient information and a high volume of imports to one recipient over a short period.',
          'If documents are requested, submit each item through the official notification process. Never pay a supposed clearance fee into an individual’s account. Check restricted categories in {{guide:prohibited-items-list}} before the parcel reaches the carrier, because transport acceptance and import admissibility are separate questions.'
        ]
      },
      {
        h: 'Practical ways to reduce exposure',
        p: [
          'Declare accurately, split shipments only where commercially sensible, avoid prohibited goods and keep purchase records. Add declared-value protection for high-value products after checking whether its terms cover disputes involving duties and taxes.',
          'Keep the recipient’s name, address and telephone consistent across the order, shipment and customs documents. When a carrier explains a route-specific requirement, follow that requirement in addition to the general customs checks rather than treating one as a substitute for the other.'
        ]
      }
    ],
    faq: [
      { q: 'Does every parcel sent to the US incur duties?', a: 'Not necessarily. Treatment depends on the product, value, channel and rules in force. Check CBP information and the carrier’s current route terms before dispatch rather than assuming either outcome.' },
      { q: 'Can the recipient’s tax identifier be used for clearance?', a: 'Some commercial channels require one. Personal parcels are commonly declared by the carrier as personal shipments, subject to the documents requested for that route.' },
      { q: 'Can customs detect an understated value?', a: 'Yes. Purchase evidence can be requested, and under-declaration can lead to additional duties, penalties or return shipment. Accurate declaration is the sound approach.' }
    ],
    related: ['customs-documents', 'prohibited-items-list', 'us-route-comparison'],
    code: 'USONLY'
  },
  {
    slug: 'australia-customs-and-duties',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Australia GST on imported goods',
    keywords: ['Australian Border Force', 'biosecurity inspection', 'GST and customs duty'],
    title: 'Shipping to Australia: What to Check for Customs, GST and Biosecurity',
    h1: 'Shipping to Australia: GST, Declarations and Biosecurity Inspection',
    desc: 'Australian customs guidance for consolidated parcels: GST on imported goods, declared value, biosecurity, prohibited items and carrier requirements.',
    lead: "Australia GST on imported goods is only one of two easily overlooked checks. The other is Australia’s exceptionally strict biosecurity system. Food, wooden products and seeds deserve particular attention before a parcel is dispatched.",
    takeaways: [
      'Low-value imported products can also involve GST; check current ATO information and the carrier’s collection arrangements.',
      'Food, wooden products, seeds and animal products can trigger biosecurity action and must be declared accurately.',
      'Personal use is not a substitute for declaration, and purchase evidence can still be required during inspection.'
    ],
    sections: [
      {
        h: 'The basic logic of GST and customs duty',
        p: [
          'Australia applies GST to imported products. Low-value and higher-value goods are handled differently, and whether a platform, carrier or seller collects the amount affects whether you pay it again later.',
          'Customs duty depends on the product category, value and origin. Use the current Australian Border Force and Australian Taxation Office rules for rates and thresholds rather than carrying over a fixed number from an old guide. Establish whether a quoted freight total includes tax collection or only transport.'
        ]
      },
      {
        h: 'Biosecurity is the central issue',
        p: [
          'Food, tea, wooden and bamboo products, seeds, soil and animal-hide products can be referred for inspection, treatment or destruction. Declare the material and intended use precisely instead of using a broad description such as “craft item.”',
          'When biosecurity authorities request more information, follow the notice and supply the requested detail. Concealment can lead to penalties and more serious consequences. The wider category review in {{guide:prohibited-items-list}} should happen before purchase, not after warehouse arrival.'
        ],
        note: { type: 'warn', text: 'Wooden furniture, bamboo mats, dried flowers and scented sachets containing seeds are everyday products that warrant a biosecurity check before shipping to Australia.' }
      },
      {
        h: 'Declarations and purchase evidence',
        p: [
          'Keep the declared value consistent with the order total and retain purchase evidence. List every item in a mixed parcel, with product names that identify both material and use.',
          'If a carrier offers a tax-inclusive route, establish whether it covers GST, customs duty or both, what cap applies and who pays any excess. Ask for the answer in writing and keep it with the quotation so the charge can be reconciled if a collection request arrives.'
        ]
      },
      {
        h: 'Carrier and clearance arrangements',
        p: [
          'Carriers use different clearance models and tax-collection methods. Before booking, ask whether the recipient must provide identification, how taxes are paid and who communicates with authorities if the parcel is held.',
          'Remote-area surcharges can apply, so the address must be accurate down to the postcode. The address check is also important when a carrier needs to contact the recipient about biosecurity documents or delivery arrangements.'
        ]
      },
      {
        h: 'Pre-dispatch checklist',
        p: [
          'Can the product be imported → could it require biosecurity inspection → is the declared value accurate → who pays GST and customs duty → are the recipient details complete?',
          'Compare route options in {{guide:australia-route-comparison}} and organise purchase records using {{guide:customs-documents}}. Complete these checks before paying the international freight so a restricted item does not hold up every other product in the consolidated parcel.'
        ]
      }
    ],
    faq: [
      { q: 'Does every shipment to Australia incur GST?', a: 'Treatment depends on product value, channel and collection arrangements. Low-value goods can also involve GST. Check current ATO and ABF information together with the carrier’s terms.' },
      { q: 'Can tea be shipped to Australia?', a: 'It can be possible, but tea attracts biosecurity attention. Declare it accurately, meet packaging requirements and check the current biosecurity rules or ask the carrier before shipping.' },
      { q: 'Can wooden furniture be held?', a: 'Yes. It can require biosecurity inspection or treatment. Use compliant timber, declare it accurately and allow time for clearance.' }
    ],
    related: ['customs-documents', 'prohibited-items-list', 'australia-route-comparison'],
    code: 'AUONLY'
  },
  {
    slug: 'canada-customs-and-duties',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Canada customs duties personal imports',
    keywords: ['Canada Post processes', 'commercial couriers', 'CBSA prohibited and restricted goods'],
    title: 'Shipping to Canada: How Customs and Taxes Differ Between Post and Couriers',
    h1: 'Shipping to Canada: Understand Postal and Commercial-Courier Clearance First',
    desc: 'Canadian customs guidance: duties and GST/HST, postal versus courier clearance, declared value, restricted products and carrier document requirements.',
    lead: "For Canada customs duties personal imports, the channel is a key variable. Postal and commercial-courier shipments can differ in declaration, tax collection and handling fees, so two identical parcels can produce very different clearance experiences.",
    takeaways: [
      'Postal and commercial-courier channels differ in clearance workflow and collected service fees; ask before booking.',
      'Declare the actual value, because under-declaration can lead to reassessment and additional taxes.',
      'Food, animal and plant products, and medicines face import restrictions; check CBSA rules first.'
    ],
    sections: [
      {
        h: 'What makes up the charges',
        p: [
          'An import can involve customs duty, GST/HST and a clearance service fee charged by the carrier. The applicable rate depends on product category, origin and value.',
          'A single fixed duty-free number would be misleading because postal and courier, personal and commercial treatments differ and rules change. Use current CBSA and carrier information. Ask whether the quoted amount is freight alone or includes tax advancement and clearance administration.'
        ]
      },
      {
        h: 'Postal channel versus commercial courier',
        p: [
          'Postal shipments are normally cleared through Canada Post processes, and the way taxes and handling fees are communicated differs from commercial couriers. Large international couriers tend to provide more proactive clearance services but can charge an advancement fee or brokerage fee.',
          'Before paying, ask which channel is used, who clears the parcel, whether the carrier advances duties and taxes and what additional service fees apply. Use {{guide:customs-documents}} to prepare the records either channel can request.'
        ],
        table: {
          caption: 'Common differences between the two channels',
          head: ['Dimension', 'Postal channel', 'Commercial courier'],
          rows: [
            ['Clearance party', 'Postal operator and customs', 'The courier’s clearance department'],
            ['Tax notification', 'At delivery or by mail/email', 'Usually proactive contact'],
            ['Service fee', 'Comparatively simple', 'A brokerage fee can apply'],
            ['Timing', 'More variable', 'More predictable'],
            ['Typical fit', 'Ordinary personal parcels', 'High-value or urgent shipments']
          ]
        }
      },
      {
        h: 'Declarations and evidence',
        p: [
          'Keep the declared value consistent with the amount paid and retain order and payment records. List every item in a mixed parcel and use specific product names.',
          'If you receive a reassessment notice, provide evidence through the official process rather than transferring money privately to a supposed clearance agent. Record the notice reference and use the contact details supplied by the carrier or authority so the response reaches the correct case.'
        ]
      },
      {
        h: 'Prohibited and restricted goods',
        p: [
          'Food, animal and plant products, medicines, weapons and some electronic products can face import restrictions. Counterfeit branded goods carry substantial risk. Consult the CBSA prohibited and restricted goods information before shipping.',
          'Wood packaging can need to meet requirements such as ISPM 15, which is particularly relevant to large furniture. The general screening in {{guide:prohibited-items-list}} is a starting point; the product must also satisfy Canadian import rules and the selected carrier’s acceptance conditions.'
        ]
      },
      {
        h: 'Pre-dispatch checks',
        p: [
          'Channel → responsibility for taxes → declaration evidence → prohibited goods → recipient details. Confirm all five before paying the international freight.',
          'Compare route choices in {{guide:canada-route-comparison}}. Keep the written quotation and clearance terms together, because a low line-haul rate can look different after brokerage or tax-advancement charges are included.'
        ]
      }
    ],
    faq: [
      { q: 'Will every parcel to Canada be taxed?', a: 'Not necessarily. Assessment depends on the product, value, channel and customs decision. Establish how any charges would be collected before dispatch.' },
      { q: 'Is the postal channel always cheaper?', a: 'No. Postal service fees can be lower, but timing is more variable. Commercial couriers can be faster while adding brokerage fees. Compare the total cost and service.' },
      { q: 'Can I clear the parcel myself?', a: 'Some channels permit recipient self-clearance, although the process is more involved. Ask the carrier whether it is available and which documents are required.' }
    ],
    related: ['customs-documents', 'prohibited-items-list', 'canada-route-comparison'],
    code: 'CAONLY'
  },
  {
    slug: 'japan-customs-and-duties',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Japan customs personal import rules',
    keywords: ['Japan Customs', 'personal imports', 'food and supplements'],
    title: 'Shipping to Japan: Customs, Duties and Personal-Import Considerations',
    h1: 'Shipping to Japan: Declarations, Consumption Tax and Food or Medicine Restrictions',
    desc: 'Japanese customs guidance for consolidated parcels: personal imports, consumption tax, duties, food and medicine limits, documents and common holds.',
    lead: "Japan customs personal import rules pay close attention to product descriptions and quantities, especially for food, supplements, cosmetics and repeated units of the same item. Keep the boundary between personal use and commercial import clear.",
    takeaways: [
      'Use specific product descriptions and reasonable quantities to reduce the chance of treatment as a commercial import.',
      'Food, supplements, cosmetics and medicines have import restrictions; check Ministry of Health, Labour and Welfare rules first.',
      'Follow Japan Customs and carrier notices on taxes and clearance rather than assuming that any parcel is automatically tax free.'
    ],
    sections: [
      {
        h: 'The basic logic of personal imports',
        p: [
          'Japan has duty-free allowances and assessment standards for personal imports, but their application depends on product category, value and quantity. Food, alcohol, medicines and cosmetics are also governed by separate rules.',
          'No single fixed amount fits every category, and rules change. Check Japan Customs before dispatch or ask the carrier for the current treatment on its route. Organise invoices and payment records with {{guide:customs-documents}} so the declaration can be supported if questions arise.'
        ]
      },
      {
        h: 'Quantity and intended use',
        p: [
          'Large quantities of identical products that clearly exceed personal use can be treated as commercial imports, requiring additional formalities or a different tax treatment.',
          'Retain order and payment records even for personal-use goods so you can explain their purpose if asked. Avoid adding many duplicate units to a consolidated parcel simply to share freight; the saving needs to be considered alongside the import classification and documentation burden.'
        ]
      },
      {
        h: 'Food, medicines and cosmetics',
        p: [
          'Food and supplements can be subject to quarantine and ingredient restrictions. Medicines and medical devices are regulated under pharmaceutical affairs law, while cosmetics involve ingredient and labelling requirements. Before shipping, establish whether personal import is allowed and what quantity limits apply.',
          'Do not use “gift” to disguise commercial activity. A declaration that conflicts with the actual contents creates a more serious problem during inspection. Review {{guide:prohibited-items-list}} as well as the Japanese category-specific rules.'
        ],
        note: { type: 'warn', text: 'Foods containing meat, egg or dairy and some traditional Chinese medicine ingredients carry higher risk. Check Ministry of Health, Labour and Welfare and Animal Quarantine Service rules before dispatch.' }
      },
      {
        h: 'Clearance documents and delivery',
        p: [
          'The carrier can request the recipient’s name, address and telephone, and in some cases identification or purchase evidence. Submit what the notice asks for and avoid creating confusion with duplicate submissions.',
          'Japanese addresses require precise formatting. Include the block and lot details, building name and room number; otherwise, last-mile delivery can fail. Keep the name and contact details consistent between the import documents and the delivery label.'
        ]
      },
      {
        h: 'Pre-dispatch checklist',
        p: [
          'Is the category permitted → is the quantity consistent with personal use → who pays taxes → is the address complete → what documents does the carrier require?',
          'Use {{guide:japan-route-comparison}} to assess the available routes. Check the restricted items before consolidating them with ordinary goods, so one questionable food or cosmetic product does not delay the whole shipment.'
        ]
      }
    ],
    faq: [
      { q: 'Can consumption tax be charged on a shipment to Japan?', a: 'Yes. Assessment depends on the product, value and current rules. Follow the notice from Japan Customs or the carrier.' },
      { q: 'Can supplements be shipped to Japan?', a: 'Some can, subject to ingredient and quantity restrictions. Check Ministry of Health, Labour and Welfare rules and confirm that the carrier accepts the product.' },
      { q: 'Can several units of the same product be treated as a commercial import?', a: 'Yes. Quantities clearly beyond personal use can prompt questions about intended use or additional import formalities.' }
    ],
    related: ['customs-documents', 'prohibited-items-list', 'japan-route-comparison'],
    code: 'JPONLY'
  },
  {
    slug: 'prohibited-items-list',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'prohibited items for parcel forwarding',
    keywords: ['lithium batteries and power banks', 'sensitive goods', 'specialist route'],
    title: 'Prohibited Items for Parcel Forwarding: What Cannot Be Shipped',
    h1: 'Better Packaging Does Not Make a Prohibited Item Shippable: Check Before Buying',
    desc: 'A parcel-forwarding prohibited-items guide covering batteries, liquids, food, medicines, counterfeits and controlled devices, plus pre-shipment checks.',
    lead: "A list of prohibited items for parcel forwarding varies by route and destination. Someone else’s successful shipment does not establish that yours is permitted, and acceptance on a previous shipment does not establish acceptance today.",
    takeaways: [
      'Assess prohibited goods using both the route and the destination, not just a platform-wide generic list.',
      'Batteries, liquids, food, medicines and counterfeit branded products are high-risk categories.',
      'When uncertain, send customer service the product link and ingredients, and retain the written reply.'
    ],
    sections: [
      {
        h: 'Common high-risk categories',
        p: ['The following categories are frequently restricted in cross-border transport. The selected route’s current rules are decisive.'],
        table: {
          caption: 'High-risk categories and common restrictions',
          head: ['Category', 'Risk', 'Recommended action'],
          rows: [
            ['Lithium batteries and power banks', 'Dangerous goods in air transport', 'Check route acceptance and declare separately'],
            ['Liquids, sprays and alcohol', 'Flammability or leakage', 'Check ingredients and capacity limits'],
            ['Food, meat and dairy products', 'Quarantine and import permits', 'Many countries impose strict restrictions'],
            ['Medicines and supplements', 'Prescription and ingredient controls', 'Check the destination’s medicines regulator'],
            ['Counterfeit branded products', 'Intellectual-property infringement', 'Do not buy them; the risk is extremely high'],
            ['Knives, lasers and radio equipment', 'Controlled devices', 'Check destination law'],
            ['Seeds, soil, plants and animals', 'Biosecurity', 'Most countries require quarantine']
          ]
        }
      },
      {
        h: 'Why the list changes',
        p: [
          'Airline dangerous-goods rules, destination customs policies and carrier channel qualifications all change. During peak seasons or policy transitions, a category that was previously accepted can be suspended temporarily.',
          'Do not save one checklist and treat it as permanent. Read the current route notes before every shipment. If a product’s composition or packaging has changed since the last order, check it again even when the product name is familiar.'
        ]
      },
      {
        h: 'How to confirm whether an item can travel',
        p: [
          'Provide the exact product link, ingredient list, capacity and battery details. Ask customer service whether this product is accepted on this route to this country, rather than asking the broad question “can cosmetics be shipped?”',
          'Keep a screenshot of the reply. If different agents give conflicting answers, follow the route’s written rules. For battery and liquid products, use the declaration process in {{guide:declare-sensitive-goods}} so the product description matches the actual contents.'
        ]
      },
      {
        h: 'Consequences of shipping a restricted item',
        p: [
          'The result can range from return of the entire shipment and delays to customs seizure or penalties, with possible effects on future shipments from the account. When goods are mixed, every other product in the same shipment can be affected.',
          'Keep sensitive goods in a separate shipment where practical to contain that exposure. Separate packing does not make a prohibited product acceptable; it simply prevents one accepted sensitive category from unnecessarily implicating unrelated ordinary goods.'
        ]
      },
      {
        h: 'Alternatives when a route declines the product',
        p: [
          'Consider a specialist route that accepts the relevant sensitive goods, buy the product locally or abandon the purchase. Never disguise the contents under a false product name.',
          'Compare suitable options in {{guide:sensitive-goods-channels}}, and use {{guide:customs-documents}} to prepare an accurate description and evidence. A carrier’s acceptance addresses transport, while the destination’s import rules still need to be satisfied.'
        ]
      }
    ],
    faq: [
      { q: 'Can a small quantity of medicine for personal use be shipped?', a: 'Many routes impose strict restrictions, and some countries require a prescription or import permit. Check the destination’s medicines regulator and the carrier before assuming it can travel.' },
      { q: 'Can earphones with a built-in battery be shipped?', a: 'Some routes accept them, commonly requiring an installed battery, a powered-off device and a separate declaration. Power banks face tighter restrictions.' },
      { q: 'If the seller says it can be shipped, is that sufficient?', a: 'No. The seller controls only the domestic leg. The international carrier and destination customs determine onward transport and import treatment, so follow the route rules.' }
    ],
    related: ['declare-sensitive-goods', 'sensitive-goods-channels', 'customs-documents']
  },
  {
    slug: 'returns-and-refunds',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Taobao returns from overseas',
    keywords: ['international return freight', 'domestic consolidation warehouse', 'unboxing video'],
    title: 'Returns and Refunds for Reverse Shopping: What to Do When the Parcel Is Overseas',
    h1: 'The Product Arrived Overseas and Is Wrong. Can You Still Return It?',
    desc: 'A guide to Taobao returns from overseas: returns after delivery, warehouse returns, platform deadlines, international return costs and alternatives.',
    lead: "With Taobao returns from overseas, international return freight can exceed the item’s value. Decide whether returning makes financial sense before choosing among sending it back, reselling it locally or accepting the defect.",
    takeaways: [
      'Returns are cheapest while the parcel is still at the domestic consolidation warehouse, so resolve problems at that stage whenever possible.',
      'After overseas delivery, international return shipping is often uneconomic; check whether the platform provides a local return route.',
      'Keep an unboxing video and supporting documents, which are more useful than a verbal description when responsibility is assessed.'
    ],
    sections: [
      {
        h: 'First decide whether a return is worthwhile',
        p: [
          'Calculate three costs: international return freight, a second domestic delivery and the time involved. If the total approaches or exceeds the product value, returning it may not be rational.',
          'A high-value product, something resaleable or an item with a local buyer makes a return or resale more worthwhile. For low-value household goods, accepting a minor defect or giving the item away can involve less effort. Include any return handling fee and the likelihood that the original international freight will not be recovered.'
        ]
      },
      {
        h: 'Different handling at three stages',
        p: ['Return difficulty changes with the parcel’s location:'],
        table: {
          caption: 'Choose a solution by parcel location',
          head: ['Stage', 'Available approach', 'Cost'],
          rows: [
            ['At the domestic consolidation warehouse', 'Return to the seller or exchange', 'Domestic freight; the lowest-cost stage'],
            ['In international transit', 'Return is generally unavailable', 'Wait for delivery, then address the problem'],
            ['Signed for overseas', 'Local return, resale or keep for use', 'International return freight is high'],
            ['Platform supports local returns', 'Follow the platform process', 'Determined by the platform’s rules']
          ]
        }
      },
      {
        h: 'How to use the platform’s after-sales process',
        p: [
          'Start a refund or return-with-refund request on the order page, select the reason and upload photographs or video. Track the platform’s receipt-confirmation and after-sales deadlines so the case does not close automatically.',
          'If the seller refuses, request platform intervention. Keep the chat history, unboxing video and proof of delivery. {{guide:return-and-exchange-warehouse}} explains the domestic warehouse stage, where prompt action can prevent an unnecessary international leg.'
        ]
      },
      {
        h: 'The pitfalls of an international return',
        p: [
          'A return requires a new customs declaration, and some countries require export documents from the sender. The buyer usually bears the freight, which can exceed the outbound cost. Loss or damage during the return is handled under the carrier’s terms.',
          'Before sending anything, confirm that the seller accepts the return, the address is valid and whether a return fee applies. Do not ship it back without communication. Agree on the product condition, included accessories and the refund trigger so both sides know when the case is complete.'
        ],
        note: { type: 'warn', text: 'Do not send a product to an unknown individual offering an informal return service. Use the platform or an established carrier and retain the tracking number for every leg.' }
      },
      {
        h: 'Selection habits that reduce returns',
        p: [
          'Read the size chart rather than judging by model photographs, examine customer images, confirm voltage and plug standards, and ask about materials. Request additional protection for fragile goods.',
          'The price and listing checks in {{guide:avoid-fake-discounts}} reduce another source of disappointment. For the overseas delivery stage, {{guide:delivery-and-signing}} explains how to document visible damage and receipt before the evidence becomes harder to reconstruct.'
        ]
      }
    ],
    faq: [
      { q: 'Does seven-day unconditional return still apply after overseas delivery?', a: 'It usually cannot be handled like a domestic seven-day unconditional return, and cross-border return freight is high. Check for local return support and whether the seller accepts the return.' },
      { q: 'Who pays return freight?', a: 'The buyer usually pays for an unconditional return. For a quality problem or incorrect item, ask the seller to bear it, subject to the platform’s decision on responsibility.' },
      { q: 'Can I return a parcel directly from the consolidation warehouse?', a: 'Yes. Ask the warehouse to return it to the seller under the domestic return process. This is the lowest-cost and fastest stage at which to act.' }
    ],
    related: ['return-and-exchange-warehouse', 'delivery-and-signing', 'avoid-fake-discounts']
  },
  {
    slug: 'double-11-shopping-guide',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Double 11 international shipping guide',
    keywords: ['presale balance payments', 'warehouse congestion', 'shopping budget'],
    title: 'Double 11 Shopping and International Shipping: Presales, Balances and Warehouse Schedules',
    h1: 'Double 11 Overseas Shopping: Plan the Logistics Before Chasing Bundle Discounts',
    desc: 'A Double 11 international shipping guide: presales and final payments, stacked offers, warehouse congestion, consolidation schedules and delivery planning.',
    lead: "This Double 11 international shipping guide recognises both sides of the event: the price advantages are real, and so is the logistics pressure. Warehouse congestion and tight transport capacity after the sale can add time beyond a normal shipment.",
    takeaways: [
      'Write a shopping list before paying deposits so a minimum-spend discount does not push you into unnecessary purchases.',
      'Warehouse processing slows after a major sale; do not schedule urgent goods to ship immediately after it.',
      'Presale balance payments and dispatch happen at different times, so pre-alert and track each parcel individually.'
    ],
    sections: [
      {
        h: 'The Double 11 timeline',
        p: [
          'The event commonly has presale, opening and peak phases, each with different offers and dispatch arrangements. Presale products can ship later, and the seller still needs to release the goods after the balance is paid.',
          'Record each order’s balance-payment time, expected dispatch time and domestic tracking number in a spreadsheet. This prevents missed payments and missed warehouse pre-alerts. When one order contains products with different release dates, track the actual domestic parcels rather than assuming everything will arrive together.'
        ]
      },
      {
        h: 'How offers stack',
        p: [
          'The rules for platform threshold discounts, shop coupons, cross-shop coupons and red packets change from year to year. Read the event page’s discount-calculation explanation and test the actual basket at checkout.',
          'Do not buy an unwanted item merely to use a coupon. The saving on the threshold can be smaller than the cost of the extra product, and its weight also enters the international freight. Compare the final payable amount with the planned list, not with the nominal value of the coupons displayed.'
        ]
      },
      {
        h: 'Logistics scheduling',
        p: [
          'After the sale, domestic couriers and consolidation warehouses both develop queues. Warehouse arrival processing, consolidation and dispatch can take longer, while international capacity also becomes tighter.',
          'Buy urgent items before the sale or use a route with more predictable timing; flexible parcels can wait for the schedule to clear. The consolidation decisions in {{guide:combine-parcels}} become especially important when parcels arrive in waves rather than on the same day.'
        ],
        note: { type: 'tip', text: 'Ask the warehouse for its current processing estimate during the sale, then work backward from your delivery deadline. Do not plan using normal-season processing times.' }
      },
      {
        h: 'Consolidation strategy',
        p: [
          'With many sale orders, combine what has arrived rather than waiting indefinitely for every parcel. Dispatch one batch and consolidate the remainder later, reducing storage overruns and exposure to warehouse congestion.',
          'Handle sensitive and oversized goods separately so they do not hold up the entire shipment. Check whether splitting into two batches costs less than the extra storage and delay before deciding, and keep each pre-alert matched to its actual domestic tracking number.'
        ]
      },
      {
        h: 'The pre-order checklist',
        p: [
          'Is the product genuinely needed → can it go through consolidation → is it sensitive → when should it reach the warehouse → is it urgent → what is the budget ceiling? Answer all six before paying a deposit.',
          'Build the numbers with {{guide:shipping-budget-worksheet}} and use {{guide:avoid-fake-discounts}} to check whether the event price is genuinely attractive. A disciplined list protects both the shopping budget and the shipment schedule.'
        ]
      }
    ],
    faq: [
      { q: 'When will Double 11 purchases arrive overseas?', a: 'It depends on seller dispatch, warehouse queues, the route and customs. Processing is generally slower after the sale, so allow more time than during a normal period.' },
      { q: 'Can presale products go to a consolidation warehouse?', a: 'Yes. Pre-alert them after the balance is paid and the seller dispatches. Delayed presale dispatch will affect the consolidation schedule.' },
      { q: 'Can freight rates rise during the sale?', a: 'Yes. Some routes can adjust prices or add surcharges when capacity is tight. Check the quotation in force when you book.' }
    ],
    related: ['618-shopping-guide', 'spring-festival-shopping', 'shipping-budget-worksheet']
  },
  {
    slug: '618-shopping-guide',
    lang: 'en',
    pillar: 'reverse',
    keyword: '618 shopping festival shipping guide',
    keywords: ['mid-year opportunities', 'large-item route quotation', 'free storage period'],
    title: '618 Shopping Festival: How to Make the Mid-Year Sale Work for Overseas Buyers',
    h1: '618 Overseas Shopping: Use the Discounts on Things You Actually Need',
    desc: 'A 618 shopping festival shipping guide: sale phases, stacked discounts, appliances and homeware, consolidation, peak logistics and budget control.',
    lead: "This 618 shopping festival shipping guide focuses on the mid-year opportunities in appliances, homeware and electronics. Discounts can be more pronounced than on ordinary days, but international freight for large products is also higher, so calculate the total cost first.",
    takeaways: [
      'Calculate international freight for large products before deciding whether the discount is worthwhile.',
      'The sale runs in phases, so do not exhaust the entire budget on the first day.',
      'Consolidation schedules lengthen during the peak; buy urgent items early.'
    ],
    sections: [
      {
        h: 'Categories worth watching',
        p: [
          'Small appliances, kitchenware, organisers, bedding and textiles, electronic accessories and camping equipment offer broad domestic selection and meaningful price differences. For large furniture, resolve freight and installation questions before being attracted by the discount.',
          'For branded products, check authenticity and warranty arrangements. Cross-border warranty service is commonly unavailable. {{guide:high-value-categories-to-buy}} explains how protection, evidence and repair options change the calculation for expensive electronics.'
        ]
      },
      {
        h: 'The order in which discounts stack',
        p: [
          'Collect platform and shop coupons first, then use cross-shop threshold discounts, and finally check red packets and payment offers. The sequence differs by platform, so rely on the checkout calculation.',
          'Add desired products to the basket before the event and compare their earlier prices to detect an increase followed by a supposed reduction. Keep a simple record of the product configuration as well as its price, because a different bundle or accessory set can make two listings look directly comparable when they are not.'
        ]
      },
      {
        h: 'The logistics calculation for large items',
        p: [
          'Furniture and appliances are billed using volumetric weight, and packaging or wooden bracing increases their dimensions further. Obtain a large-item route quotation before deciding whether to buy.',
          'Prioritise products that can be disassembled or flat-packed. If they cannot, confirm lift access, door widths and the delivery method. {{guide:large-furniture-shipping}} covers those operational constraints, which can matter as much as the product discount.'
        ]
      },
      {
        h: 'Consolidation and scheduling',
        p: [
          'Warehouses also become busy after 618. Sort orders by expected arrival and consolidate the earliest arrivals. Use a faster route for urgent items and an economy route for flexible ones.',
          'Track the free storage period. Do not allow every other parcel to exceed it while waiting for one late product. If the storage charges and delayed delivery outweigh the saving from a single shipment, dispatch the available goods and handle the late item separately.'
        ]
      },
      {
        h: 'Budget control',
        p: [
          'Set a total budget that includes products, domestic freight, international freight, duties and taxes, and reinforcement. If the basket exceeds it, remove products instead of persuading yourself that everything is acceptable because it is discounted.',
          'Use {{guide:shipping-budget-worksheet}} for the full calculation and {{guide:avoid-fake-discounts}} to validate the offer. The correct comparison is landed cost against a genuinely equivalent local product, including any difference in warranty or installation.'
        ]
      }
    ],
    faq: [
      { q: 'Is 618 or Double 11 cheaper?', a: 'There is no fixed answer; it depends on the category and shop. The 618 event is mid-year and Double 11 is year-end, so advance price comparison is more useful than a general rule.' },
      { q: 'Is large furniture worth buying overseas?', a: 'It can be considered when the domestic price advantage is substantial and you accept volumetric-weight and clearance exposure. Obtain a large-item route quotation first.' },
      { q: 'Is every sale price lower than usual?', a: 'No. Some products are increased in price before being discounted. Record prices in advance or use a comparison tool to assess the offer.' }
    ],
    related: ['double-11-shopping-guide', 'large-furniture-shipping', 'avoid-fake-discounts']
  },
  {
    slug: 'spring-festival-shopping',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'Chinese New Year international shipping deadlines',
    keywords: ['factory holidays', 'consolidation warehouse cutoff', 'festival food'],
    title: 'Shopping Before Chinese New Year: Shutdowns, Festival Goods and Stocking Up',
    h1: 'Ordering Before Chinese New Year? Read the Factory and Logistics Shutdown Calendar First',
    desc: 'Plan Chinese New Year international shipping deadlines around factory holidays, courier slowdowns, warehouse cutoffs and seasonal goods, with a backward timeline.',
    lead: "Chinese New Year international shipping deadlines overlap with a low-capacity period for Chinese factories and logistics. Order too late and production stops, couriers reduce collections or the warehouse closes its cutoff, leaving the goods until after the holiday.",
    takeaways: [
      'Place orders three to four weeks before Chinese New Year rather than waiting until the holiday is close.',
      'Confirm the seller’s dispatch schedule, domestic courier slowdown or shutdown and the consolidation warehouse cutoff.',
      'For time-sensitive festival food and decorations, prioritise products already in stock.'
    ],
    sections: [
      {
        h: 'Three separate shutdown points',
        p: ['Chinese New Year logistics is not one shutdown; three stages overlap:'],
        ol: [
          '**Factory holidays:** Sellers stop production or dispatch, with made-to-order products often stopping earliest.',
          '**Domestic courier shutdowns or slowdowns:** Some routes stop accepting parcels, while others deliver but stop collecting.',
          '**Consolidation warehouse cutoffs:** The warehouse stops receiving, packing or dispatching shipments and resumes after the holiday.'
        ]
      },
      {
        h: 'Work backward from the delivery date',
        p: [
          'Start with the date you want delivery and work backward through international transport and customs with the longest allowance, warehouse processing, domestic delivery and seller preparation. Add a buffer to every stage, especially for customised goods.',
          'If only two weeks remain, prioritise in-stock products and a faster route, while accepting that arrival after the holiday is possible. {{guide:air-vs-sea-freight}} explains the route trade-offs, but no route can recover time already lost at a closed factory or warehouse.'
        ],
        note: { type: 'tip', text: 'Treat “must arrive before Chinese New Year” as a high-risk target. Buy important gifts a month ahead or purchase them locally.' }
      },
      {
        h: 'Festival food and seasonal products',
        p: [
          'Spring couplets, red envelopes, decorations, dried foods and tea sets offer broad selection and low domestic prices. Food remains subject to destination import restrictions, so consult {{guide:prohibited-items-list}} before ordering.',
          'Seasonal products lose much of their value if they arrive after the celebration, making an early purchase preferable. Check ingredients on dried-food gift boxes rather than treating the whole assortment as one generic product; one restricted component can affect the parcel.'
        ]
      },
      {
        h: 'Warehouse and consolidation arrangements',
        p: [
          'Warehouses normally set a pre-holiday cutoff, after which shipments wait until operations resume. Consolidate and pay early rather than leaving everything until the final day.',
          'If a parcel reaches the warehouse before the holiday but cannot depart, confirm the storage period and the order in which backlog shipments will be handled. Retain the cutoff announcement and your payment record so the shipment’s position in that backlog is clear.'
        ]
      },
      {
        h: 'Backup plans',
        p: [
          'When there is not enough time, buy locally at the destination or ask a friend or relative in China to send the goods after the holiday. Do not turn to an unknown channel simply to save a few days.',
          'For essential items, separate what must travel with you from what can arrive later. The broader timing framework in {{guide:student-back-to-school-shipping}} is also useful when a festival shipment coincides with a fixed move-in or travel date.'
        ]
      }
    ],
    faq: [
      { q: 'How far before Chinese New Year should I order?', a: 'For ordinary products, allow at least three to four weeks; customised and large products need longer. Check the seller’s dispatch schedule and warehouse cutoff.' },
      { q: 'Do consolidation warehouses receive parcels during the holiday?', a: 'Many close or maintain only limited staffing, slowing both inbound processing and dispatch. Follow the warehouse’s current announcement.' },
      { q: 'Can festival food be shipped?', a: 'It depends on destination quarantine rules. Meat, dairy and egg-containing foods commonly face strict restrictions. Check the prohibited-items information before shipping.' }
    ],
    related: ['double-11-shopping-guide', 'prohibited-items-list', 'warehouse-storage-overdue']
  },
  {
    slug: 'overseas-chinese-goods-list',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'best Chinese products to buy overseas',
    keywords: ['Hanfu and Chinese-style clothing', 'small appliances', 'volumetric weight'],
    title: 'Chinese Products Overseas Buyers Commonly Order: What Is Worth Shipping?',
    h1: 'Which Chinese Products Are Worth Sending Overseas? Filter by Price Gap, Weight and Risk',
    desc: 'A list of the best Chinese products to buy overseas: seasonings, stationery, homeware, Hanfu and small appliances, assessed by price, weight and risk.',
    lead: "Not every product belongs on a list of the best Chinese products to buy overseas. The strongest candidates have a large price gap, low weight, no sensitive-goods issue and limited local availability.",
    takeaways: [
      'Prioritise products with a large price difference, low weight, no sensitive-goods restrictions and poor local availability.',
      'Food and medicines face import restrictions, so check the rules before buying.',
      'Calculate volumetric weight for large products, because freight can consume the entire price advantage.'
    ],
    sections: [
      {
        h: 'A product-selection formula',
        p: [
          'Worth shipping = price difference × frequency of use ÷ (actual weight + volumetric weight + risk). Even a large price difference can lose its value when the item is bulky, fragile or difficult to clear.',
          'Test with a small parcel and scale up gradually. Keep the formula comparative rather than treating it as a precise financial model: its purpose is to force weight and risk into a decision that would otherwise focus only on the product discount.'
        ]
      },
      {
        h: 'Analysis of common categories',
        p: ['Ordered by how friendly they are to international transport:'],
        table: {
          caption: 'Categories and transport friendliness',
          head: ['Category', 'Price difference', 'Transport risk', 'Recommendation'],
          rows: [
            ['Stationery and journaling supplies', 'Medium', 'Low', 'Suitable for consolidation'],
            ['Home organisers', 'Medium to high', 'Low', 'Watch the volume'],
            ['Hanfu and Chinese-style clothing', 'High', 'Low', 'Suitable for consolidation'],
            ['Small appliances', 'High', 'Medium', 'Check voltage and plug type'],
            ['Seasonings and food', 'High', 'High', 'Check quarantine rules first'],
            ['Beauty and skincare', 'Medium to high', 'Medium to high', 'Liquids are restricted'],
            ['Furniture', 'High', 'High', 'Ask about a large-item route first'],
            ['Pet supplies', 'Medium', 'Low', 'Check the materials']
          ]
        }
      },
      {
        h: 'Red lines for food and medicines',
        p: [
          'Meat, dairy, egg-containing foods, seeds and some traditional Chinese medicine ingredients face strict restrictions in many countries. Do not assume a small quantity for personal use can automatically be shipped.',
          'During inspection, a declaration that differs from the contents creates a more difficult problem than simply paying an additional tax. Use {{guide:prohibited-items-list}} and the destination’s own food or medicines rules before adding these products to an otherwise ordinary parcel.'
        ]
      },
      {
        h: 'Voltage, plugs and warranty',
        p: [
          'For small appliances, confirm the destination’s voltage and plug standard and obtain an appropriate converter where needed. Cross-border warranty service is commonly unavailable, leaving local repair or disposal if the product fails.',
          'For an expensive appliance, check the local price and after-sales support before deciding to import it. A plug adapter changes only the physical connection; it does not by itself resolve a voltage or power requirement.'
        ]
      },
      {
        h: 'How to combine the shipment',
        p: [
          'Consolidate small, light products, send large items separately, isolate sensitive goods in their own shipment and add declared-value protection to high-value products. This saves freight while limiting the exposure of the whole parcel.',
          'Use {{guide:combine-parcels}} for parcel building and {{guide:split-shipment-strategy}} for deciding when separation is the better choice. The objective is not to fit everything into one carton; it is to give each category the packaging, declaration and route it needs.'
        ]
      }
    ],
    faq: [
      { q: 'Can seasonings be shipped overseas?', a: 'Some can, but powders, products containing meat or egg, and liquids can be restricted. Check destination quarantine rules and the carrier’s prohibited-items list.' },
      { q: 'What if a small appliance has the wrong voltage?', a: 'Check whether it supports dual voltage or use a suitable transformer or plug adapter. High-power appliances are poor candidates for long-term use through a converter.' },
      { q: 'Is Hanfu worth shipping from China?', a: 'Often yes when local selection is limited, the price gap is large and the garment is light. Check fabric and measurements carefully because returns are expensive.' }
    ],
    related: ['high-value-categories-to-buy', 'prohibited-items-list', 'combine-parcels']
  },
  {
    slug: 'student-back-to-school-shipping',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'shipping to student dormitory internationally',
    keywords: ['residence building', 'books and bedding', 'three to four weeks'],
    title: 'Back-to-School Shipping for International Students: Luggage, Books and Essentials',
    h1: 'International Student Shipping: What Is Worth Sending from Home for the New Term?',
    desc: 'Back-to-school consolidation for international students: luggage, books, bedding and cookware, delivery timing, restricted goods and dormitory addresses.',
    lead: "When shipping to student dormitory internationally, the worst outcome is arriving yourself while your essentials are still in transit. For international students, the priority is not simply saving money but timing the arrival of necessities correctly.",
    takeaways: [
      'Carry documents, medicines and urgently needed clothing with you rather than placing them in a consolidated shipment.',
      'Books and bedding can be expensive to ship because of actual or volumetric weight; calculate first.',
      'A dormitory address needs the building, room number and the front desk’s parcel-acceptance rules.'
    ],
    sections: [
      {
        h: 'Carry-on luggage versus consolidation',
        p: [
          'Carry identification documents, prescription medicines, valuable electronics and clothing needed within the first few days. Consolidation suits bulky, heavy and non-urgent items such as quilts, books, cookware and out-of-season clothing.',
          'Do not send your entire household through consolidation. During your first two weeks, you may have little time to collect or troubleshoot a parcel. Keep enough essentials with you to function while orientation, banking, telephone setup and classes compete for your attention.'
        ]
      },
      {
        h: 'How to write a dormitory address',
        p: [
          'Include the institution, residence building, room number, postcode and telephone. Some residence front desks accept parcels; confirm whether they accept international deliveries and whether an appointment or recipient registration is needed.',
          'Parcel volume is high at the start of term and delivery can be delayed. Ask the residence front desk and local delivery provider about their process. The general formatting checks in {{guide:shipping-address-format}} apply alongside the university’s own addressing instructions.'
        ]
      },
      {
        h: 'Actual and volumetric weight for books and bedding',
        p: [
          'Books are heavy and commonly billed by actual weight. Quilts are light but bulky and commonly billed by volumetric weight. Neither category is automatically cheap to ship.',
          'Books can suit sea freight or an economy route, while quilts can be packed in vacuum-compression bags. Calculate before deciding whether to buy locally. The mode comparison in {{guide:air-vs-sea-freight}} helps distinguish a lower-cost flexible shipment from items that must arrive sooner.'
        ]
      },
      {
        h: 'Prohibited goods and entry rules',
        p: [
          'Food, medicines, plant products and meat products commonly face restrictions. Some countries have additional rules relevant to student visa holders, so check the official customs website before dispatch.',
          'Do not carry or receive an unknown parcel as a favour for another student. The recipient bears the consequences of its contents. Review {{guide:prohibited-items-list}} and keep prescription or ingredient documentation where the applicable entry rules call for it.'
        ]
      },
      {
        h: 'Timing the shipment',
        p: [
          'Dispatching three to four weeks before the term starts is a sound baseline and avoids part of the back-to-school peak. Carry urgent items with you and consolidate only things whose late arrival you can tolerate.',
          'Build in time for the seller, domestic delivery, warehouse processing, international transport, customs and residence delivery. If the shipment is intended for a fixed move-in date, check that the dormitory can receive it when it arrives rather than assuming an earlier dispatch automatically means earlier access.'
        ]
      }
    ],
    faq: [
      { q: 'How early should students ship for the new term?', a: 'Allow three to four weeks and longer during peak periods. Timing depends on the route and customs, so do not use a normal-season estimate without a buffer.' },
      { q: 'Is a quilt worth shipping from home?', a: 'It can be when the price gap is substantial and you accept the volumetric-weight charge. Compress it first or compare the cost with buying locally.' },
      { q: 'Can medicines be shipped?', a: 'Many countries impose strict controls, especially on prescription medicines. Carrying them in compliance with the applicable entry rules is the sounder approach.' }
    ],
    related: ['shipping-address-format', 'prohibited-items-list', 'air-vs-sea-freight']
  },
  {
    slug: 'high-value-categories-to-buy',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'shipping high value items from China',
    keywords: ['declared-value protection', 'cross-border warranty', 'jewellery and watches'],
    title: 'High-Value Products from China: What Is Worth Shipping and How to Control Risk',
    h1: 'Shipping High-Value Products Overseas: Resolve Protection and After-Sales Support First',
    desc: 'A guide to shipping high-value items from China: electronics, instruments, collectibles, jewellery and designer fashion, with protection, customs and repairs.',
    lead: "When shipping high value items from China, a large price advantage can be erased by one lost parcel. Declared-value protection, packaging and after-sales support deserve more attention than another small reduction in the purchase price.",
    takeaways: [
      'Ship and protect high-value products separately rather than mixing them with general household goods.',
      'Set the protected value using replacement cost and retain the purchase evidence.',
      'Cross-border warranty coverage is commonly unavailable, so establish where local repairs could be performed.'
    ],
    sections: [
      {
        h: 'What counts as high value?',
        p: [
          'This includes products with a high unit price, a serious loss if they disappear, difficult repairs or substantial resale depreciation: electronics, camera lenses, musical instruments, jewellery, watches, collectible toys and designer clothing.',
          'Value is not only the price paid. It also reflects how disruptive loss would be. A rare replacement part or a personally important collectible can require the same careful handling as a more expensive but easily replaced product.'
        ]
      },
      {
        h: 'Transport risks, ranked from highest to lowest',
        p: ['From highest to lowest:'],
        ul: [
          '**Fragile and high value:** Instruments, ceramics and lenses, where both breakage and loss are severe.',
          '**Small and high value:** Jewellery and watches, which are exposed to theft and loss.',
          '**Battery-powered products:** Numerous transport restrictions, with some routes declining them.',
          '**Large and high value:** Furniture and instrument cases, with high volumetric weight and impact exposure.'
        ]
      },
      {
        h: 'Declared-value protection and evidence',
        p: [
          'Set protection using replacement cost and retain the order, payment record and product photographs. For a claim, provide outer-carton photographs, an unboxing video and proof of purchase.',
          'Declared-value protection is not the same as unrestricted full-value insurance. Read the compensation ceiling and exclusions. {{guide:insurance-and-claims}} explains the evidence chain, including why packaging condition should be documented before the parcel is opened.'
        ]
      },
      {
        h: 'Customs and compliance',
        p: [
          'High-value products are more likely to be inspected, and the declared value must be accurate. Retain purchase evidence for branded goods to reduce disputes over infringement or commercial-import classification.',
          'Some categories require certification or permits, so check destination rules before shipping. Use {{guide:customs-documents}} to keep the declaration, product evidence and payment records aligned. Do not split invoices or descriptions in a way that misrepresents what is actually being imported.'
        ]
      },
      {
        h: 'The reality of after-sales support',
        p: [
          'Cross-border warranty coverage is commonly unavailable, and repair can require sending the product back to its country of origin. Before buying, check for a local repair facility and whether replacement parts are standardised.',
          'When reliable local support matters, the import saving can be smaller than the cost of one repair. Compare the total exposure: purchase price, international freight, potential duties, protection, return transport and the practical value of a local warranty.'
        ]
      }
    ],
    faq: [
      { q: 'Should every high-value product have declared-value protection?', a: 'Protection is strongly advisable. An unprotected parcel is commonly compensated only against freight or a relatively low ceiling, leaving a substantial loss if it disappears.' },
      { q: 'Can jewellery be shipped?', a: 'Some routes accept it, but restrictions are extensive and protection can be expensive. Confirm route acceptance, declaration requirements and the compensation ceiling first.' },
      { q: 'Can a cross-border warranty be used?', a: 'Many brands do not support warranty service across countries, or require purchase evidence and local authorisation. Check the brand’s policy before buying.' }
    ],
    related: ['insurance-and-claims', '1688-wholesale-shopping', 'customs-documents']
  },
  {
    slug: 'avoid-fake-discounts',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'how to spot fake Taobao discounts',
    keywords: ['historical-price tool', 'free-shipping claims', 'official checkout page'],
    title: 'Avoid Fake Discounts: Price Rises Before Sales, Misleading Free Shipping and Fake Codes',
    h1: 'Do Not Be Misled by “Lowest Price Ever”: How to Verify an Overseas Shopping Deal',
    desc: 'Learn how to spot fake Taobao discounts, misleading free shipping, fake promo codes, manipulated reviews and counterfeit shops, with evidence and complaint steps.',
    lead: "Knowing how to spot fake Taobao discounts matters because the most expensive part of a sale can be the bargain you only think you found. Prices, free-shipping claims and promo codes all deserve a second look.",
    takeaways: [
      'Use a historical-price tool or your own earlier records to determine whether a discount is real.',
      'Free shipping usually covers only the domestic leg; international transport is charged separately.',
      'Enter a promo code on the official checkout page and verify the actual reduction in your own order total.'
    ],
    sections: [
      {
        h: 'A price rise followed by a discount',
        p: [
          'Some shops increase the displayed price before an event and then use a large coupon to create an apparently low deal. Add the item to your basket early and record its price, inspect a historical-price curve and compare the same product at other shops.',
          'If the discount looks implausibly large, investigate before ordering. Compare the exact model, size, accessories and seller type so a lower-priced but materially different listing does not distort your conclusion.'
        ]
      },
      {
        h: 'Misleading free-shipping claims',
        p: [
          'Free shipping usually means free domestic delivery. International transport, remote areas and overweight portions are separate charges. Read the scope and exclusions before buying.',
          'Consolidation freight is charged on the shipment, not erased by a seller’s free-delivery offer on an order. When comparing baskets, include the warehouse-to-destination cost and any packaging changes that affect billable weight.'
        ]
      },
      {
        h: 'Fake promo codes',
        p: [
          'Enter a code on the official checkout page. If the total falls, the code has produced an actual reduction on that order. A supposed internal code in a screenshot or chat message is not evidence of a discount.',
          'Any offer that asks you to leave the official page and pay privately can be a scam. Follow {{guide:use-promo-code-at-checkout}} for the application check and retain a screenshot of the payable total before and after applying the code.'
        ]
      },
      {
        h: 'Reviews and shop quality',
        p: [
          'Read critical and neutral reviews with photographs or video rather than only positive comments. Look for follow-up reviews and long-term-use feedback, and inspect shop credentials and return patterns. Uniform praise and repeated images can indicate manipulated reviews.',
          'For branded products, prioritise official flagship shops and treat an exceptionally low price as a counterfeit warning. Keep the listing record so the promised brand, model and product specifications can be compared with what arrives.'
        ]
      },
      {
        h: 'How to pursue a complaint',
        p: [
          'Retain product-page screenshots, chats, order details and payment evidence. Price deception can be reported to the platform; suspected counterfeit goods can be raised for platform intervention or with the appropriate regulator.',
          'Do not abandon a complaint only because the amount is small. Records help a platform identify a problematic shop. If the issue becomes a return, {{guide:returns-and-refunds}} explains the cost and evidence considerations at the warehouse and overseas stages.'
        ]
      }
    ],
    faq: [
      { q: 'How can I tell whether this is the lowest historical price?', a: 'Use a comparison tool to inspect the price curve or record the price for several weeks yourself. The original price displayed on an event page is not enough.' },
      { q: 'Is free shipping all the way overseas real?', a: 'A small number of merchants offer it, but most free-shipping claims cover only domestic delivery. Read the delivery terms on the product page or ask customer service directly.' },
      { q: 'Can I complain if a promo code does not work?', a: 'If the promotion was misrepresented, report it to the platform. First retain the event-page screenshot and the message shown at checkout.' }
    ],
    related: ['use-promo-code-at-checkout', 'returns-and-refunds', 'double-11-shopping-guide']
  },
  {
    slug: 'shipping-budget-worksheet',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'international shipping cost worksheet',
    keywords: ['landed-cost worksheet', 'volumetric weight', 'return exposure'],
    title: 'International Shipping Cost Worksheet: Include Every Hidden Cost',
    h1: 'Build an International Shipping Worksheet Before Freight Makes the Order Too Expensive',
    desc: 'An international shipping cost worksheet for product price, domestic and global freight, volumetric weight, taxes, packing, protection and returns.',
    lead: "An international shipping cost worksheet reveals the real cost of reverse shopping: not the product-page price, but the landed cost. List all seven cost areas to decide whether the order is genuinely worthwhile.",
    takeaways: [
      'Landed cost = product price + domestic freight + international freight + duties and taxes + reinforcement/protection + return exposure.',
      'Estimate international freight using billable weight rather than actual weight alone.',
      'Weight the return cost by its likelihood, especially for high-value products.'
    ],
    sections: [
      {
        h: 'The seven fields in the worksheet',
        p: ['A spreadsheet or notes app is enough. The important part is completing every field.'],
        table: {
          caption: 'Overseas-shopping landed-cost worksheet',
          head: ['Item', 'How to estimate it', 'Notes'],
          rows: [
            ['Product price', 'Amount actually paid', 'Price after shop discounts'],
            ['Domestic freight', 'Seller to warehouse', 'Usually free; sometimes charged separately'],
            ['International freight', 'Billable weight × unit rate + initial weight', 'Estimate from the selected route'],
            ['Duties and taxes', 'Destination rules', 'Reserve the upper end when uncertain'],
            ['Reinforcement and protection', 'Value-added service fees', 'Essential for fragile or high-value products'],
            ['Storage and handling', 'Consolidation and overdue-storage fees', 'Do not overlook these'],
            ['Return exposure', 'Product value × probability', 'Cross-border returns are expensive']
          ]
        }
      },
      {
        h: 'A worked example',
        p: [
          'Assume products cost RMB 300, domestic delivery is free, international freight uses a 5 kg billable weight at an estimated RMB 60/kg for RMB 300, reinforcement costs RMB 30 and RMB 100 is reserved for duties and taxes. The estimated landed total is about RMB 730.',
          'If the local price is RMB 800, the difference is only RMB 70, while you still carry transport and after-sales exposure; the import may not be worthwhile. If the local price is RMB 1,200, the advantage is clear. Compare equivalent models and warranty terms before treating that difference as a saving.'
        ],
        note: { type: 'tip', text: 'These figures demonstrate the calculation structure only; they do not represent any carrier’s actual quotation. Recalculate using the unit rate and billable weight shown for your route.' }
      },
      {
        h: 'Include volumetric weight',
        p: [
          'Light, bulky goods are billed by volumetric weight. For the budget, estimate length × width × height ÷ the route’s volumetric divisor, then use the greater of that result and actual weight. A carton one size smaller can save hundreds of yuan.',
          'Follow {{guide:volumetric-weight-calculation}} for the measurement method. Use the packed dimensions rather than the bare product dimensions, because the outer carton, protective material and any reinforcement determine what the carrier measures.'
        ]
      },
      {
        h: 'Duties, taxes and return exposure',
        p: [
          'Reserve duties and taxes according to destination rules rather than assuming an exemption. Estimate return exposure by category: fragile products, uncertain sizing and goods with questionable brand authenticity have a higher probability of return.',
          'When return cost approaches the product value, buying locally or using a platform with local return support is the better option. {{guide:returns-and-refunds}} explains how the parcel’s location changes both the available process and the cost.'
        ]
      },
      {
        h: 'When to abandon the purchase',
        p: [
          'Walking away is rational when landed cost approaches or exceeds the local price, transport exposure is high or after-sales support cannot cover the problem. The purpose is to save money or obtain something unavailable locally, not to force an order through.',
          'Compare route and timing choices in {{guide:air-vs-sea-freight}} and parcel-scale choices in {{guide:small-parcel-vs-bulk-shipping}}. Recalculate whenever quantity or packaging changes; a worksheet for one product cannot simply be reused unchanged for a bulk order.'
        ]
      }
    ],
    faq: [
      { q: 'Is a worksheet always necessary?', a: 'It is strongly advisable for large, high-value or multi-parcel orders. A small, light purchase can use a simplified version, but international freight should still be included.' },
      { q: 'How should I estimate duties and taxes?', a: 'Check destination customs rules and estimate from product category and value. When uncertain, reserve the upper end so the delivery does not break the budget.' },
      { q: 'Why is landed cost so different from the product-page price?', a: 'The listing usually excludes international freight, duties and taxes, reinforcement and declared-value protection. Adding those items produces the real cost.' }
    ],
    related: ['volumetric-weight-calculation', 'small-parcel-vs-bulk-shipping', 'avoid-fake-discounts']
  },
  {
    slug: 'small-parcel-vs-bulk-shipping',
    lang: 'en',
    pillar: 'reverse',
    keyword: 'small parcel vs bulk freight shipping',
    keywords: ['small parcels and bulk freight', 'palletising standard', 'commercial clearance'],
    title: 'Small Parcels vs Bulk Freight: When Should You Change Shipping Methods?',
    h1: 'The Line Between Small Parcels and Bulk Freight: Weight, Volume and Risk',
    desc: 'Compare small parcel vs bulk freight shipping by weight, volume, sensitive goods, timing and customs, and learn when to change to a freight channel.',
    lead: "The decision between small parcel vs bulk freight shipping is about more than a lower unit rate. Parcels are flexible and freight can be cheaper per unit, but their thresholds and rules differ; the wrong channel can create surcharges or make dispatch impossible.",
    takeaways: [
      'Small parcels suit light goods, trial orders and urgent items; bulk freight suits heavy, high-volume and frequent replenishment shipments.',
      'Bulk freight commonly uses volumetric weight and pallet-based charging, making packaging design important.',
      'A shipment exceeding the route’s weight or dimension limits must move to a freight channel or be split appropriately.'
    ],
    sections: [
      {
        h: 'How small parcels and bulk freight differ',
        p: ['The distinction is not simply a number of kilograms. It involves the channel, customs treatment and operating method.'],
        table: {
          caption: 'Small parcels and bulk freight compared',
          head: ['Dimension', 'Small parcel', 'Bulk freight'],
          rows: [
            ['Best fit', 'Light goods, trials and urgent items', 'Heavy goods, volume orders and replenishment'],
            ['Charging', 'Initial plus additional weight; volumetric weight applies', 'Per kg or cubic metre; pallet fees can apply'],
            ['Handling', 'Consolidation and repacking', 'Palletising, full-container or less-than-container loads'],
            ['Customs', 'Primarily personal shipments', 'Commercial clearance can be involved'],
            ['Timing', 'Faster but variable', 'Slower but steadier']
          ]
        }
      },
      {
        h: 'When to upgrade',
        p: [
          'Consider bulk freight when one item exceeds the parcel route’s weight or size limits, the shipment’s volumetric weight substantially exceeds actual weight, palletising is required, replenishment is frequent or a commercial invoice and formal clearance are needed.',
          'Do not force a large order into numerous small parcels. Splitting can repeat the initial weight charge and lead customs to examine related shipments together. Use {{guide:split-shipment-strategy}} to distinguish an operational split from an attempt to force an unsuitable order through a parcel product.'
        ]
      },
      {
        h: 'Packaging for bulk freight',
        p: [
          'Pallets, stretch film and corner protectors add volume and weight but reduce cargo damage. Confirm the warehouse’s palletising standard before calculating the total cost.',
          'Flat-pack knock-down furniture and use uniform carton sizes to improve loading efficiency. Ask whether quoted dimensions include the pallet and overhang, and retain the final packing measurements so the freight invoice can be reconciled with the agreed method.'
        ]
      },
      {
        h: 'Differences in customs clearance',
        p: [
          'Bulk freight is more likely to be treated as a commercial import and require a commercial invoice, packing list, tax identifier and certification documents. Personal parcels are usually declared as personal shipments, but that does not permit under-declaration.',
          'Before a volume import, consult the carrier or customs broker about destination requirements. {{guide:customs-documents}} provides the document-preparation framework, while the broker or carrier confirms the route-specific commercial formalities.'
        ]
      },
      {
        h: 'A trial-order strategy',
        p: [
          'Test a new category with a small parcel to validate quality, packaging and clearance. Move to bulk freight after the process is stable rather than committing to a large order immediately.',
          'Use {{guide:shipping-budget-worksheet}} to compare the complete costs, and {{guide:1688-wholesale-shopping}} to structure samples and small trial orders with the supplier. Include pallet, handling and clearance expenses so a lower freight unit rate does not hide a higher shipment total.'
        ]
      }
    ],
    faq: [
      { q: 'How many kilograms count as bulk freight?', a: 'There is no universal threshold; it depends on the route. Consider freight when the parcel channel’s weight or size limits are exceeded, palletising is needed or commercial clearance applies.' },
      { q: 'Can splitting a small-parcel shipment save money?', a: 'Not necessarily. Every parcel has an initial weight charge, and multiple parcels to one recipient in a short period can be examined together. Compare total prices first.' },
      { q: 'Does bulk freight always require a customs broker?', a: 'Commercial imports commonly require formal clearance, so consult the carrier or a customs broker. Personal effects declared as personal shipments also remain subject to the applicable rules.' }
    ],
    related: ['1688-wholesale-shopping', 'shipping-budget-worksheet', 'split-shipment-strategy']
  }
];
