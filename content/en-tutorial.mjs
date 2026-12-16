// Consolidated shipping tutorials — 20 English articles
// Practical steps and decision methods only; no invented prices, transit times or reviews.
export default [
  {
    slug: 'what-is-consolidated-shipping',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'what is consolidated shipping',
    keywords: ['Cainiao consolidated shipping', 'parcel consolidation', 'chargeable weight'],
    title: 'What Is Consolidated Shipping? Combining Parcels, Billing and Best Uses',
    h1: 'What consolidated shipping means: combine domestic parcels into one international shipment',
    desc: 'Learn how consolidated shipping combines domestic parcels for international delivery, how chargeable weight works, typical stages and who benefits most.',
    lead: 'If you place separate orders on Taobao, 1688 and Pinduoduo, paying international delivery for every parcel quickly becomes repetitive. The answer to “what is consolidated shipping” is practical: send those orders to one consolidation warehouse first, then ship the selected parcels together.',
    takeaways: [
      'The core of parcel consolidation is combining several small parcels into one shipment, reducing repeated base-weight charges and repeated handling.',
      'Chargeable weight drives the shipping fee: the carrier uses the greater of actual weight and volumetric weight, so light but bulky parcels are especially affected.',
      'Combining more parcels is not always better. Sensitive goods, oversized items and high-value products often warrant separate shipments.'
    ],
    sections: [
      {
        h: 'How consolidation differs from direct shipping and shopping agents',
        p: [
          'With direct shipping, the merchant sends an individual order straight to your overseas address. It suits a single purchase when the merchant supports international delivery. Cainiao consolidated shipping adds a domestic warehouse stage: each seller delivers to that warehouse, which receives, weighs and shelves the parcels. You then choose which items to combine and which route to use.',
          'A shopping agent solves the problems of being unable to buy or pay on a Chinese platform. Consolidation solves the problem of sending multiple parcels efficiently and with clearer control. The two can work together: an agent places the order, and the goods still go through consolidated shipping after reaching the warehouse.'
        ],
        table: {
          caption: 'The core differences between three methods; use the checkout page for current prices and transit times',
          head: ['Method', 'Best for', 'Main advantage', 'Main limitation'],
          rows: [
            ['Merchant direct shipping', 'One or two items from a merchant that ships overseas', 'Shortest process; delivery issues stay with the merchant', 'Usually priced per order; product choice depends on direct-shipping support'],
            ['Parcel consolidation', 'Multiple shops and parcels where base-weight charges can be shared', 'Packaging removal, consolidated base weight and unified tracking', 'You must pre-register inbound parcels and make consolidation decisions'],
            ['Shopping agent plus consolidation', 'Buyers unable to register or pay on domestic platforms', 'The agent handles payment and consolidation handles the international leg', 'An additional service fee and a longer communication chain']
          ]
        }
      },
      {
        h: 'The stages from ordering to delivery',
        p: ['Breaking the journey into stages makes it easier to locate a problem. Most consolidation providers use similar milestones, although their labels vary.'],
        ol: [
          '**Domestic leg**: the seller ships to your assigned warehouse address, and the domestic tracking number enters the warehouse process.',
          '**Inbound processing**: the warehouse signs for, weighs, measures, photographs or shelves the parcel, creating an inbound record.',
          '**Pre-registration and claiming**: you link the domestic tracking number to your account so the parcel does not remain unclaimed.',
          '**Consolidation**: select the parcels to ship, then choose a route and optional services such as reinforcement, packaging removal or declared-value protection.',
          '**International leg**: the warehouse packs and dispatches the shipment by air, sea or a dedicated route.',
          '**Customs and final delivery**: after destination customs clearance, a local carrier delivers the parcel to the recipient or a collection point.'
        ],
        note: { type: 'tip', text: 'For your first shipment, use only 2–3 parcels that you do not need urgently. Complete the full pre-registration, consolidation, payment and tracking cycle before considering a large shipment.' }
      },
      {
        h: 'Chargeable weight: why a parcel can cost more than expected',
        p: [
          'International shipping considers both actual weight and volumetric weight. A common volumetric formula is length × width × height ÷ volumetric divisor, with the divisor varying by route. The carrier charges the greater result. A carton of tissues, a cushion or a floor lamp can therefore be billed by size rather than scale weight.',
          'This is where consolidation deserves attention. Removing unnecessary shoe boxes, compressing soft goods and sending large items separately can save more than searching for another promo code. Use the selected route page for its actual divisor and rounding rules.'
        ]
      },
      {
        h: 'Who should use consolidation, and who should not',
        p: ['Consolidation is not the economical answer in every situation. This comparison helps you decide quickly.'],
        ul: [
          '**A good fit**: shoppers buying from several stores, shipping a meaningful combined weight, removing excess packaging, sharing base-weight charges or wanting one place for after-sales coordination.',
          '**A good fit**: buyers of furniture, camping equipment or fitness gear whose domestic price advantage remains attractive and who are prepared to plan a separate bulky-item shipment.',
          '**A poor fit**: a single small accessory, an extremely urgent order, or goods whose value is lower than the international shipping fee.',
          '**A poor fit**: anyone unwilling to pre-register an inbound parcel or unable to accommodate the uncertainty inherent in international transport.'
        ]
      },
      {
        h: 'Three rules to remember before your first shipment',
        p: [
          'First, pre-register every parcel instead of waiting for the warehouse to ask who owns it. Second, check chargeable weight before consolidating rather than looking only at actual weight. Third, read the route, prohibited-item list and claims terms before paying, especially the rules for sensitive goods and declared-value protection.',
          'If you are still choosing a provider, continue with {{guide:official-consolidation-vs-forwarder}} and {{guide:weight-and-billing-rules}} for the service-model and billing comparisons.'
        ]
      }
    ],
    faq: [
      { q: 'Do I need many parcels for consolidation to be worthwhile?', a: 'No. Consolidation mainly spreads base-weight and handling charges, but buying unwanted items just to fill a shipment costs more. Two or three parcels with a sensible total weight can already justify combined shipping.' },
      { q: 'How should I estimate consolidated shipping time?', a: 'Assess the domestic leg, warehouse processing, international transport, customs clearance and final delivery separately. Warehouse handling commonly takes several days, while the international leg and clearance vary most. Use the checkout page and current service notices for any stated delivery timeframe.' },
      { q: 'Who is responsible if a consolidated parcel is lost?', a: 'Start with the carrier’s claims terms: whether declared-value protection applies, whether compensation follows declared value, and what deductible or cap applies. Basic compensation is often tied to freight or a lower cap, so arrange separate protection for high-value goods.' }
    ],
    related: ['first-consolidation-step-by-step', 'weight-and-billing-rules', 'official-consolidation-vs-forwarder'],
    cta: { h: 'Preparing your first shipment? Save your destination code', p: 'Each of the {{dest_count}} destinations has its own promo code. Copy the matching code and try it at checkout to see whether it reduces the total.' }
  },
  {
    slug: 'first-consolidation-step-by-step',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'first time consolidated shipping guide',
    keywords: ['consolidation warehouse', 'pre-register an inbound parcel', 'consolidate parcels'],
    title: 'Using Consolidated Shipping for the First Time: Every Step from Registration to Delivery',
    h1: 'First-time consolidated shipping: follow this order to keep every parcel organised',
    desc: 'A first-time consolidated shipping guide covering registration, warehouse addresses, inbound pre-registration, consolidation, payment, customs and delivery.',
    lead: 'This first time consolidated shipping guide focuses on sequence, because the most common beginner mistake is not clicking the wrong button. It is ordering before you have a warehouse address, or receiving an inbound parcel without pre-registering it. The steps below follow the real operating order.',
    takeaways: [
      'Register and obtain your dedicated consolidation warehouse address before placing any shopping orders.',
      'Pre-register every domestic tracking number, then verify inbound quantities and weights.',
      'Estimate chargeable weight before deciding whether to remove packaging, split cartons or use a bulky-goods route.'
    ],
    sections: [
      {
        h: 'Step 1: Register and confirm which routes you can use',
        p: [
          'After registering with a mobile number or email, do not shop immediately. Open the shipping-rate or route information and confirm three things: whether your destination country is served, which transport methods are available, and which products are prohibited or sensitive. Restrictions on batteries, liquids, powders and food differ substantially between routes.',
          'With a platform service such as Cainiao consolidated shipping, the relevant guidance is commonly available through the logistics or consolidation area of the Taobao app. Third-party forwarders generally provide their own mini-program or account dashboard. The entry point differs, but the checks remain the same. {{guide:official-consolidation-vs-forwarder}} explains how these service models differ.'
        ]
      },
      {
        h: 'Step 2: Obtain the warehouse address and recipient details',
        p: [
          'Registration generates a dedicated warehouse address, normally containing a warehouse code, recipient name and identification string. Copy the complete information into the Taobao or 1688 delivery address. The identification code is particularly important: omitting it prevents reliable automatic assignment to your account.',
          'Save the address as a separate recipient on the shopping platform and label it with the last four characters of the identification code. Selecting that saved recipient on later orders reduces manual-entry errors.'
        ],
        note: { type: 'warn', text: 'Do not substitute a seller’s collection-point address or change the recipient name at the last minute. The warehouse uses the identification code to claim parcels, and inconsistent details increase manual processing.' }
      },
      {
        h: 'Step 3: Order, obtain domestic tracking and pre-register the parcel',
        p: [
          'Place your Taobao, 1688 or Pinduoduo order normally, using the warehouse as the delivery address. Once the seller dispatches it, you will receive the domestic courier and tracking number. At that point, pre-register an inbound parcel in the consolidation dashboard by entering the tracking number, product name, quantity and approximate value.',
          'Pre-registration is an operational matching step, not a formality. Warehouses receive large parcel volumes, and an unannounced item may be held as unclaimed or incur storage charges. Once pre-registered, the system can match it at sign-off, and you can see its weight and inbound photographs promptly.'
        ]
      },
      {
        h: 'Step 4: Check the inbound record before consolidating',
        p: ['When a parcel is marked as received, complete these three checks before you consolidate parcels:'],
        ul: [
          '**Check quantity**: one shopping order often arrives as several parcels, so confirm that every component is present.',
          '**Check weight and dimensions**: compare them with the seller’s stated weight and request a reweigh if the difference is abnormal.',
          '**Check the goods**: where photographs are available, look for incorrect items, damage or missing components; contact the seller or warehouse promptly about any problem.'
        ]
      },
      {
        h: 'Step 5: Consolidate, choose a route and select optional services',
        p: [
          'After selecting the parcels, the system presents an estimated chargeable weight and shipping fee. Now decide whether to remove packaging, reinforce the shipment, add declared-value protection or split cartons. Reinforce fragile goods and protect high-value products; unnecessary shoe boxes and excessive packaging can be removed if the goods remain suitable for transport afterward.',
          'Do not select a route on price alone. Compare the stated transit estimate, volumetric-weight treatment, prohibited-item scope and compensation cap together. A cheaper route with narrow restrictions can become the more expensive choice when a problem occurs. {{guide:weight-and-billing-rules}} provides the billing checks.'
        ]
      },
      {
        h: 'Step 6: Pay, dispatch, clear customs and accept delivery',
        p: [
          'After payment, the warehouse packs and dispatches the shipment and supplies an international tracking number. Tracking updates commonly become less frequent during international transport. At the destination, customs may request identity details, a tax number or proof of purchase.',
          'Keep your phone available on delivery day. If you chose a collection point, observe its pickup deadline. Inspect the outer packaging before accepting the parcel; photograph any problem immediately and contact the carrier before opening it.'
        ]
      }
    ],
    howto: {
      name: 'The complete first-time consolidated shipping process',
      description: 'Six steps from registration to delivery for most consolidation services departing China.',
      steps: [
        { name: 'Register and confirm routes', text: 'Create an account and confirm the destination country, available routes and prohibited-item list.' },
        { name: 'Obtain the warehouse address', text: 'Copy the dedicated warehouse address and identification code, then save them as a shopping-platform recipient.' },
        { name: 'Order and pre-register', text: 'After seller dispatch, pre-register the inbound parcel with its domestic tracking number in the consolidation dashboard.' },
        { name: 'Check inbound details', text: 'Verify quantity, weight, dimensions and product condition, and report abnormalities promptly.' },
        { name: 'Consolidate and pay', text: 'Select parcels, a route and optional services, then confirm chargeable weight before payment.' },
        { name: 'Clear customs and accept delivery', text: 'Provide requested customs documents and inspect the outer packaging on delivery, retaining photographs of any issue.' }
      ]
    },
    faq: [
      { q: 'Can I use someone else’s warehouse address first?', a: 'Use your own address. The warehouse address is tied to an account identification code, so another person’s address assigns the parcel to that person’s account and complicates consolidation, payment and after-sales responsibility.' },
      { q: 'How long can a parcel remain in the warehouse?', a: 'Warehouses generally provide a limited free storage period and then charge by the day. Follow the provider’s stated period and decide promptly whether to consolidate or return the goods.' },
      { q: 'How much should I send on my first shipment?', a: 'Start with 2–3 non-urgent, non-sensitive parcels of moderate combined weight. After learning the billing and tracking rhythm, move on to bulky or high-value products.' }
    ],
    related: ['register-and-verify-account', 'get-warehouse-address', 'parcel-arrival-notice'],
    cta: { h: 'For your first shipment, review the code and rules together', p: 'Copy the code for your destination first, then check whether it applies at shipping checkout.' }
  },
  {
    slug: 'register-and-verify-account',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'consolidation account registration and verification',
    keywords: ['real-name verification', 'recipient’s customs details', 'consolidation account'],
    title: 'Consolidation Account Registration and Real-Name Verification: What to Prepare',
    h1: 'Register a consolidation account: mobile number, identity and recipient details',
    desc: 'Prepare your mobile number, email, identity verification and recipient details for a consolidation account, and resolve common verification failures early.',
    lead: 'Successful consolidation account registration and verification involves more than entering a mobile number. Real-name information, the recipient’s name and destination-country settings affect later customs clearance and consolidation. An error in any one can stop the shipment at a critical stage.',
    takeaways: [
      'Confirm which routes serve the destination before registering and shipping goods to the warehouse.',
      'Real-name details should agree with customs documents, especially the destination recipient’s name and identification.',
      'One account can manage many parcels, but shared logins make after-sales responsibility difficult to establish.'
    ],
    sections: [
      {
        h: 'Answer three questions before registering',
        p: ['Registration itself takes only a few minutes; the later dependencies require more thought. Answering these questions first avoids rework.'],
        ul: [
          '**Where will it go**: the destination country determines available routes, prohibited-item lists and customs requirements.',
          '**Who will receive it**: the recipient name should match destination identification or local delivery practice, rather than an online nickname.',
          '**What will you ship**: general goods, sensitive goods and bulky goods can have different registration and verification requirements.'
        ]
      },
      {
        h: 'Common registration methods and required information',
        p: [
          'Most consolidation providers support mobile-number registration, while some accept email or a third-party account. Domestic platform services commonly use the Taobao or Alipay account system, linking orders and logistics but making a future phone-number change less convenient. Third-party forwarders generally require a separate consolidation account.',
          'Real-name verification usually requires a name and identification number, and some routes also request an identification-document image. Destination customs may require the recipient’s tax number; some countries require a local tax number or identity evidence for imports. Follow the exact route-page requirements.'
        ],
        table: {
          caption: 'Information to prepare before registration',
          head: ['Information', 'Purpose', 'Common mistake'],
          rows: [
            ['Mobile number or email', 'Login and inbound or international notifications', 'Using an unchecked email and missing a customs notice'],
            ['Name and identification', 'Real-name verification and customs clearance', 'Mismatch with the recipient, causing clearance rejection'],
            ['Destination address', 'Delivery and route eligibility', 'Incomplete postcode, state or province, and street number'],
            ['Tax number, where applicable', 'Import clearance in some countries', 'Entering a personal ID number as a business tax number']
          ]
        }
      },
      {
        h: 'Why real-name verification fails',
        p: ['The common causes are straightforward. Check them in this order.'],
        ol: [
          'The document image has glare, missing corners or obscured information.',
          'Rare characters, spaces or simplified-versus-traditional character differences make the name differ from the document.',
          'The mobile number’s registered identity does not match the name entered.',
          'The destination route does not support the current document type.'
        ],
        note: { type: 'tip', text: 'When verification is rejected, read the stated reason instead of repeatedly uploading the same image. Platforms generally identify the problematic field; correcting that field is more effective than taking ten new photographs.' }
      },
      {
        h: 'Account security and shared use',
        p: [
          'A consolidation account links delivery addresses, parcels and payment methods, making it a small logistics account. Never give its password to a seller or purchasing agent, and do not leave the session saved on a public device.',
          'When family members ship together, maintain several recipients within the account rather than sharing one login. Parcel ownership, payment records and after-sales responsibility then remain clear. For the customs side of recipient matching, see {{guide:customs-documents}}.'
        ]
      },
      {
        h: 'Three things to do immediately after registration',
        p: [
          'First, complete the delivery address and set it as the default. Second, save the warehouse address and identification code. Third, read the destination’s prohibited-item list. Start shopping only after these three steps.',
          'If you have not decided between a platform service and a third-party provider, review {{guide:official-consolidation-vs-forwarder}} before choosing.'
        ]
      }
    ],
    faq: [
      { q: 'Can I register without a mainland Chinese mobile number?', a: 'Some platforms support email or overseas mobile numbers, although available functions can differ. Use the options actually offered on the registration page and confirm account access before sending goods to the warehouse.' },
      { q: 'Can real-name information be changed later?', a: 'Most platforms permit edits, but an order already dispatched generally cannot change recipients. Confirm customs-related information before consolidation to avoid rework after dispatch.' },
      { q: 'Can one account ship to multiple recipients?', a: 'Generally yes, by maintaining several recipients in the address book. Keep each recipient’s customs details matched to that person rather than mixing documents.' }
    ],
    related: ['get-warehouse-address', 'customs-documents', 'first-consolidation-step-by-step']
  },
  {
    slug: 'get-warehouse-address',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to fill in a consolidation warehouse address',
    keywords: ['warehouse identification code', 'warehouse address fields', 'unclaimed parcel'],
    title: 'How to Fill In a Consolidation Warehouse Address: Codes, Recipients and Errors',
    h1: 'Enter the warehouse address correctly so every parcel reaches your account',
    desc: 'Learn how to fill in a consolidation warehouse address, including identification codes, recipient names, phone numbers, postcodes and missing-parcel checks.',
    lead: 'A warehouse may handle thousands of parcels each day, and it identifies yours primarily by its code rather than your name. Learning how to fill in a consolidation warehouse address matters because one wrong character can turn a delivery into an unclaimed parcel.',
    takeaways: [
      'The warehouse identification code, also called a member or inbound code, is more important than the name and must be copied in full.',
      'Enter the recipient name and telephone number exactly in the warehouse’s requested format.',
      'If tracking shows delivery but no inbound record, check the signatory first and then ask the seller for the shipping-label evidence.'
    ],
    sections: [
      {
        h: 'The components of a warehouse address',
        p: ['Formats differ between providers, but they normally include the following fields. Compare each field with your account instead of relying on memory.'],
        table: {
          caption: 'Warehouse address fields explained',
          head: ['Field', 'How to enter it', 'Important point'],
          rows: [
            ['Recipient name', 'Use the warehouse’s specified format, often including the member number', 'Do not replace it with a nickname or English name'],
            ['Mobile number', 'The domestic number requested by the warehouse', 'Keep it reachable; some warehouses confirm by text message'],
            ['Province, city and district', 'The warehouse’s actual administrative location', 'Do not enter your own home location'],
            ['Street address', 'Warehouse street, building and unit number', 'The identification code often belongs at the end or in notes'],
            ['Postcode', 'The warehouse postcode', 'An error can disrupt sorting']
          ]
        }
      },
      {
        h: 'Where exactly does the identification code go',
        p: [
          'Some warehouses place the code after the recipient name, others on the second address line, and others in the remarks field. Follow the example shown in your own account rather than copying another customer’s format.',
          'If the shopping platform limits address length, preserve the identification code and warehouse unit number while removing unnecessary punctuation. After ordering, send the seller a screenshot of the complete address and ask for the shipping label to reproduce it exactly.'
        ],
        note: { type: 'warn', text: 'Do not abbreviate the recipient name for privacy. The warehouse claims parcels from shipping-label information, and an abbreviation can prevent inbound matching.' }
      },
      {
        h: 'What if the seller changes the address or uses the wrong warehouse',
        p: [
          'Occasionally a seller calls an address incomplete and substitutes its own partner warehouse, or sends separate parcels to different warehouses. Message the seller immediately after ordering: “Please ship to the order address exactly as entered, without changing the recipient or identification code.”',
          'If the goods have already gone to the wrong place, obtain the new tracking number and add a pre-registration in the consolidation dashboard. Transfers between warehouses usually require extra time and fees, and some transfers cannot be arranged. Correct account setup begins with {{guide:register-and-verify-account}}.'
        ]
      },
      {
        h: 'Tracking says delivered, but the parcel is not inbound',
        p: ['Check in this order to locate the issue efficiently, often within ten minutes.'],
        ol: [
          'Review the courier tracking for the signatory and delivery time, and determine whether a warehouse reception desk, parcel locker or gatekeeper accepted it.',
          'Search the domestic tracking number in the consolidation dashboard to see whether it is inbound but not linked to your account.',
          'Ask the seller for the courier proof and shipping-label photograph, then check whether the full identification code was printed.',
          'Contact warehouse support with the tracking number, label photograph and delivery screenshot, and request a manual search.'
        ]
      },
      {
        h: 'Two address-management habits worth adopting',
        p: [
          'Save the warehouse as a separate shopping-platform recipient whose label includes the last four characters of the identification code. Keep each order number and domestic tracking number in the same spreadsheet. These two habits save substantial reconciliation time when parcel counts grow.',
          'Next, read {{guide:parcel-arrival-notice}} to learn what to verify after the warehouse receives each parcel.'
        ]
      }
    ],
    faq: [
      { q: 'Can several sellers use the same warehouse address?', a: 'Yes. The address for one account is designed for multiple shopping orders. Pre-register every parcel so each inbound item can be claimed promptly.' },
      { q: 'Can a warehouse address be corrected after ordering?', a: 'It can be changed before seller dispatch. After dispatch, contact the courier for redirection or ask the seller to intercept it. A parcel delivered to the wrong address usually needs manual forwarding, with additional time and cost.' },
      { q: 'Why does one warehouse service show two addresses?', a: 'They may represent different warehouses, different routes or current and former addresses. Use the address currently displayed in your account because an older address may have been withdrawn.' }
    ],
    related: ['parcel-arrival-notice', 'register-and-verify-account', 'first-consolidation-step-by-step']
  },
  {
    slug: 'parcel-arrival-notice',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to pre-register an inbound parcel',
    keywords: ['inbound parcel checklist', 'warehouse reweigh request', 'delivered but not checked in'],
    title: 'Inbound Parcel Pre-Registration and Receipt Checks: Prevent Unclaimed Parcels',
    h1: 'How to pre-register an inbound parcel and what to check after warehouse receipt',
    desc: 'Learn how to pre-register an inbound parcel, which details to supply, how to resolve delivered-but-not-checked-in status and dispute weight errors.',
    lead: 'Knowing how to pre-register an inbound parcel is one of the least visible but most important consolidation skills. Two careful minutes at this stage can prevent days of follow-up after the parcel reaches the warehouse.',
    takeaways: [
      'Pre-register at least the tracking number, product name, quantity and value, with additional labels for sensitive goods.',
      'Check inbound weight and dimensions before consolidation, and resolve discrepancies during the free storage period.',
      'For delivered-but-not-checked-in status, identify who accepted the parcel and obtain the seller’s shipping-label evidence.'
    ],
    sections: [
      {
        h: 'What pre-registration requires and why it matters',
        p: [
          'Pre-registration tells the warehouse, before arrival, who owns a tracking number and broadly what the parcel contains. Most systems request the domestic tracking number, product name, quantity and declared value; some also request category and battery information.',
          'Accurate information speeds inbound matching and supports consistent customs declarations. Calling household goods “gifts” or recording several products as one creates additional problems if the shipment is inspected. The process starts with a correctly copied address, so keep {{guide:get-warehouse-address}} alongside your inbound checklist.'
        ]
      },
      {
        h: 'The inbound parcel checklist',
        p: ['Once the status changes to “received,” work through this inbound parcel checklist item by item:'],
        ul: [
          '**Quantity**: when an order is split for dispatch, confirm that all component parcels have arrived.',
          '**Weight**: compare it with the seller’s listing or previous examples of the same product, and request a reweigh for a large discrepancy.',
          '**Dimensions**: especially important for bulky goods because size directly determines volumetric weight.',
          '**Exterior**: where photographs are available, check for carton damage or signs of resealing.',
          '**Product**: for high-value goods, add opening photographs or an inspection service.'
        ]
      },
      {
        h: 'How to challenge an incorrect weight or measurement',
        p: [
          'Do not consolidate immediately. Submit a warehouse reweigh request or remeasurement request in the dashboard, attaching the seller’s page screenshot, order weight and a precise description of your concern. The warehouse commonly weighs the parcel again and returns photographs.',
          'If the discrepancy comes from packaging such as a wooden frame, filler or shoe box, choose removal or repacking. If it results from a seller’s missing or incorrect items, use the shopping platform’s after-sales process rather than debating product contents with the warehouse.'
        ],
        note: { type: 'tip', text: 'Reweigh requests have deadlines and generally must be raised within several days of inbound receipt. A request made after the free storage period can also generate extra charges.' }
      },
      {
        h: 'Four common reasons for delivered but not checked in',
        p: [
          'First, the courier left the parcel at reception, in a locker or with a gatekeeper, so tracking says delivered before the warehouse scans it. Second, the label’s identification code is blurred or missing. Third, the seller entered the wrong recipient. Fourth, the parcel was sorted to another warehouse.',
          'The corresponding actions are to check again after half a day to one day, obtain a label photograph from the seller, request a manual warehouse search, or apply for an inter-warehouse transfer. Retain every screenshot for the subsequent case.'
        ]
      },
      {
        h: 'Make pre-registration a repeatable habit',
        p: [
          'Create a fixed phone-note template with order number, store, domestic courier, tracking number, product, quantity, declared value and sensitivity. Add one line for each order and fill in tracking after dispatch. This remains manageable even when parcel volume increases.',
          'Once the inbound checks are complete, move on to {{guide:combine-parcels}} for the consolidation decisions.'
        ]
      }
    ],
    faq: [
      { q: 'What happens without pre-registration?', a: 'The parcel may still be checked in, but matching can take longer and it may be treated as unclaimed. Some warehouses charge a manual-processing fee or request additional ownership evidence for parcels without pre-registration.' },
      { q: 'Can pre-registration details be edited?', a: 'They can generally be changed before inbound receipt, while some fields lock afterward. Quantity and value affect customs declarations, so contact support promptly about an error.' },
      { q: 'Can inbound photographs show product condition?', a: 'Standard inbound photographs primarily show the outer carton and shipping label and may not involve opening it. Add opening photographs or inspection when you need to verify the product itself.' }
    ],
    related: ['get-warehouse-address', 'combine-parcels', 'weight-and-billing-rules']
  },
  {
    slug: 'combine-parcels',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to consolidate parcels',
    keywords: ['parcel consolidation grouping', 'combine parcels into one shipment', 'sensitive goods consolidation'],
    title: 'How to Consolidate Parcels: What to Ship Together and What to Separate',
    h1: 'More is not always better: a practical checklist for combining parcels',
    desc: 'Learn how to consolidate parcels by route, product type, size and value, estimate chargeable weight first and manage sensitive-goods mixing risks.',
    lead: 'Learning how to consolidate parcels means sharing base-weight charges and reducing repeated handling, not forcing every purchase into one carton. The wrong combination can increase both the shipping fee and the transport risk.',
    takeaways: [
      'Parcels suit one shipment when they use the same route, contain similar product types and have similar urgency.',
      'Assess sensitive goods, oversized items and high-value products separately instead of mixing them with general goods.',
      'Calculate volumetric weight first; compressing soft goods and separating bulky items often saves more than adding weight.'
    ],
    sections: [
      {
        h: 'Start with these four grouping dimensions',
        p: ['List every parcel awaiting shipment and tag it with the four dimensions below before choosing a parcel consolidation grouping.'],
        table: {
          caption: 'Dimensions for grouping consolidated parcels',
          head: ['Dimension', 'Ship together', 'Ship separately'],
          rows: [
            ['Destination and route', 'Same country and transport method', 'Different countries or routes'],
            ['Urgency', 'All non-urgent and suitable for an economy route', 'An urgent item sent alone on a faster route'],
            ['Product attributes', 'General goods and similar materials', 'Sensitive goods containing batteries, liquids, powders or food'],
            ['Size and value', 'Small or medium items of moderate value', 'Overlength or overweight items and high-value goods needing protection']
          ]
        }
      },
      {
        h: 'Calculate chargeable weight before you combine parcels into one shipment',
        p: [
          'Calculate each parcel’s actual and volumetric weight, take the greater value for each, and compare their sum with the overall volumetric weight after consolidation. Two small cartons placed in a large carton with substantial empty space can produce a higher rather than lower volumetric weight.',
          'Soft goods such as clothing, bedding and plush toys can be compressed. Shoe boxes, gift boxes and wooden frames can be removed where appropriate. Large furniture generally needs its own bulky-goods route. Use the route page for its volumetric divisor.'
        ],
        note: { type: 'warn', text: 'Do not buy unwanted products merely to reach a base-weight threshold. Consolidation saves on shipping structure, not on the price of unnecessary goods.' }
      },
      {
        h: 'Combinations that require extra care',
        p: ['Sensitive goods consolidation requires particular care. These combinations are not universally prohibited, but their route rules must be confirmed first.'],
        ul: [
          '**Battery-powered electronics plus ordinary clothing**: batteries are sensitive goods, and some routes reject them or require separate declaration.',
          '**Liquid cosmetics plus food**: both can be restricted, and mixing them increases inspection exposure.',
          '**High-value products plus low-value sundries**: compensation by whole shipment versus individual item can differ substantially after a loss.',
          '**Overlength items plus small items**: the long item can trigger an oversize fee and enlarge the entire shipment’s volume.'
        ]
      },
      {
        h: 'The consolidation operating sequence',
        p: ['After selecting parcels in the dashboard, confirm the following in order:'],
        ol: [
          'Choose a route and review estimated chargeable weight and freight.',
          'Choose optional services: packaging removal, reinforcement, declared-value protection, photographs or wooden framing.',
          'Complete declarations, using the actual category for sensitive goods.',
          'Confirm the delivery address and customs documents.',
          'Review the total and stated transit estimate once more before paying and submitting.'
        ]
      },
      {
        h: 'Checks after consolidation',
        p: [
          'Before dispatch, the dashboard generally displays final weight and packing photographs. Check that they match your selections, particularly whether packaging removal actually reduced weight. Correct an abnormality before dispatch, when changes are much easier. For combinations that should travel separately, compare the approach with {{guide:split-shipment-strategy}}.',
          'If you are still weighing route options, consult {{guide:weight-based-vs-volume-based}} for the billing comparison.'
        ]
      }
    ],
    faq: [
      { q: 'Can I add another parcel after consolidation?', a: 'Many systems permit additions before payment or dispatch, but usually not after payment or packing. Follow the current order status.' },
      { q: 'Does consolidation always cost less?', a: 'No. It reduces repeated base-weight and handling charges, but higher volumetric weight, an oversize fee or extra reinforcement can make the total higher. Estimate before combining.' },
      { q: 'Can parcels from different stores be consolidated?', a: 'Yes, provided all are inbound and linked to your account. The warehouse needs parcel ownership, route and declaration information rather than a common store.' }
    ],
    related: ['weight-and-billing-rules', 'split-shipment-strategy', 'remove-shoe-boxes-and-extra-weight']
  },
  {
    slug: 'weight-and-billing-rules',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'consolidated shipping chargeable weight rules',
    keywords: ['actual weight versus volumetric weight', 'base weight and additional weight', 'shipping weight rounding'],
    title: 'Consolidated Shipping Billing: Actual Weight, Volumetric Weight and Base Rates',
    h1: 'How shipping fees are calculated: actual weight, volumetric weight and rounding',
    desc: 'Understand consolidated shipping chargeable weight rules, base and additional weight, rounding units, surcharges and practical billing-dispute checks.',
    lead: 'Many shoppers assume freight depends only on scale weight, then discover that a carton of cushions is billed by volume at twice the expected cost. These consolidated shipping chargeable weight rules provide the basis for judging whether a quote is reasonable.',
    takeaways: [
      'Chargeable weight is the greater of actual and volumetric weight, so low-density cargo is billed by size.',
      'Base weight, additional weight, rounding units and surcharges jointly determine the total; a per-kilogram rate is not enough.',
      'Requesting weight and dimension photographs before dispatch is the strongest defence against billing disputes.'
    ],
    sections: [
      {
        h: 'Actual weight versus volumetric weight and chargeable weight',
        p: [
          'Actual weight is the parcel’s weight on a scale. Volumetric weight converts the outer carton’s length, width and height into a weight, commonly using length × width × height ÷ volumetric divisor. The carrier compares actual weight versus volumetric weight and charges the larger result.',
          'The volumetric divisor varies by route. Common formulas use 5000, 6000 or 8000, while some routes charge a fixed rate per unit of volume. Use the number on the route page at the time of ordering rather than borrowing another provider’s formula.'
        ]
      },
      {
        h: 'Base weight and additional weight, plus rounding',
        p: [
          'Base weight and additional weight describe the starting weight covered by the entry price and the units added beyond it. Two common shipping weight rounding methods are charging any partial unit as a full unit, or rounding upward to 0.5kg or 1kg. A difference of 0.1kg can therefore add another billing unit.',
          'There can also be handling, consolidation, overlength or overweight, remote-area, declared-value-protection and reinforcement fees. Add every charge when comparing quotes instead of comparing headline rates alone.'
        ],
        table: {
          caption: 'Charges that are easy to overlook in a quote',
          head: ['Charge', 'Trigger', 'How to verify'],
          rows: [
            ['Base or additional weight', 'Every parcel', 'Check units and rounding on the route page'],
            ['Volumetric weight', 'Low-density cargo', 'Measure the outer carton and calculate it yourself'],
            ['Overlength or overweight', 'A side or total weight exceeds a limit', 'Check route limits and split cartons in advance'],
            ['Remote-area surcharge', 'The delivery address is remote', 'Check by postcode or ask support'],
            ['Protection or reinforcement', 'Optional selection', 'Confirm the rate and compensation cap']
          ]
        }
      },
      {
        h: 'A simple self-check example',
        p: [
          'Suppose an outer carton measures 50×40×40cm, weighs 8kg and uses a volumetric divisor of 6000. Volumetric weight is approximately 13.3kg, so chargeable weight is 13.3kg, or 13.5kg or 14kg after applicable rounding. Even though the contents weigh 8kg, the shipment is billed by volume.',
          'Reduce the dimensions to 45×35×30cm and volumetric weight falls to approximately 7.9kg, bringing chargeable weight back near actual weight. This demonstrates the value of packaging removal, carton changes and soft-goods compression.'
        ],
        note: { type: 'tip', text: 'This example demonstrates the arithmetic only. Recalculate with the actual divisor shown for your route.' }
      },
      {
        h: 'How to handle a billing dispute',
        p: [
          'First request the dispatch scale photograph and dimension-measurement photographs. Check whether packaging is included and whether any measurement was counted twice. Then review the route page’s rounding rules and surcharge descriptions.',
          'If the difference originates in warehouse measurement, request a recheck. If it comes from an overlooked surcharge, review that term. If it comes from volumetric weight, consider packaging removal or another route next time. Retain chat records and order screenshots throughout.'
        ]
      },
      {
        h: 'How to reduce chargeable weight',
        p: [
          'Three actions are most effective: remove unnecessary packaging, compress soft goods and convert large items into flat-pack components where their design permits. See {{guide:remove-shoe-boxes-and-extra-weight}} and {{guide:volumetric-weight-calculation}} for the detailed operations and calculations.'
        ]
      }
    ],
    faq: [
      { q: 'Why is a parcel with actual weight of 5kg billed as 10kg?', a: 'Its volumetric weight is probably greater. Low-density cargo is commonly billed by volume, so measure the outer carton and apply the route divisor yourself.' },
      { q: 'Can rounding rules make a material difference?', a: 'Yes. Rounding to 0.5kg versus 1kg can add a unit near a threshold. Compare billing units as well as headline prices.' },
      { q: 'Can I ask the warehouse to reweigh a parcel?', a: 'Generally yes, and the request should be made before dispatch. Once the shipment is in transit, arranging and reconciling another measurement becomes more difficult.' }
    ],
    related: ['volumetric-weight-calculation', 'remove-shoe-boxes-and-extra-weight', 'combine-parcels'],
    code: 'USONLY'
  },
  {
    slug: 'volumetric-weight-calculation',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'volumetric weight calculation for shipping',
    keywords: ['volumetric divisor', 'low-density cargo', 'reduce volumetric weight'],
    title: 'Volumetric Weight Calculation: Formula, Divisors and Ways to Reduce Freight',
    h1: 'How to calculate volumetric weight and why it can matter more than actual weight',
    desc: 'Use the volumetric weight calculation for shipping, measure outer cartons, compare divisors and reduce freight through better cartons and compression.',
    lead: 'Volumetric weight is one of the most underestimated costs in consolidation. A 3kg cushion can be billed as 9kg when its carton is large enough. This guide explains volumetric weight calculation for shipping before you choose packaging or a route.',
    takeaways: [
      'Volumetric weight = length × width × height ÷ volumetric divisor, with dimensions consistently measured in centimetres.',
      'Chargeable weight uses the greater of actual and volumetric weight, so low-density cargo is usually billed by volume.',
      'A smaller carton, compressed soft goods and removed gift packaging usually save more than searching for a promo code.'
    ],
    sections: [
      {
        h: 'Formula and units',
        p: [
          'The common formula is volumetric weight in kilograms = length in centimetres × width in centimetres × height in centimetres ÷ volumetric divisor. The carrier sets the divisor; 5000, 6000 and 8000 are common, while some routes price by cubic metre.',
          'Measure the most protruding parts of the outer carton, including tape and reinforcement. The warehouse measures the carton after final packing, not the retail packaging dimensions shown when you bought the product. The broader billing treatment is covered in {{guide:weight-and-billing-rules}}.'
        ]
      },
      {
        h: 'Why volumetric divisors differ',
        p: [
          'The divisor reflects the cost of space in the transport system. Air capacity is expensive, so the divisor is often smaller and the same volume converts to more weight. Sea and rail have relatively more space, so their divisors can be larger. The smaller the divisor, the higher the volumetric weight.',
          'This is why the same small carton can have very different chargeable weights by air and sea. Compare more than the per-kilogram price when choosing a route.'
        ]
      },
      {
        h: 'Quickly determine whether your parcel is low-density cargo',
        p: ['Use this simple method to estimate low-density cargo:'],
        ol: [
          'Measure outer length, width and height, then calculate volume in cm³.',
          'Divide that volume by the route’s volumetric divisor to obtain volumetric weight.',
          'Compare it with actual weight; substantially larger volumetric weight identifies low-density cargo.',
          'If volumetric weight is at least 1.5 times actual weight, prioritise a carton change or compression.'
        ],
        note: { type: 'tip', text: 'If the divisor is unknown, use 6000 for an initial estimate and then confirm it on the route page. Use the estimate for decisions and the warehouse’s final packed measurement for billing.' }
      },
      {
        h: 'Five actions that reduce volumetric weight',
        p: ['To reduce volumetric weight, consider these actions in descending order of likely effect:'],
        ul: [
          '**Use a smaller carton**: ask the warehouse for a carton that fits the product more closely and leaves less empty space.',
          '**Compress soft goods**: use vacuum bags or firm compression for clothing, bedding and plush toys.',
          '**Remove gift or shoe boxes**: a shoe box consumes space without protecting the shoe itself and can often be removed.',
          '**Disassemble bulky goods**: flat-pack suitable furniture so its longest packed side produces a more efficient shipment.',
          '**Reduce filler**: excessive bubble wrap expands volume; use enough protection without overfilling.'
        ]
      },
      {
        h: 'When you should not compress the parcel',
        p: [
          'Fragile goods, precision instruments and musical instruments need buffer space. Forced compression increases breakage exposure, and high-value products also warrant declared-value protection. Freight savings should never come at the cost of a higher probability of damage.',
          'If you are choosing a route, compare the total-price effect of volumetric weight with {{guide:air-vs-sea-freight}}.'
        ]
      }
    ],
    faq: [
      { q: 'Which is billed, volumetric or actual weight?', a: 'The greater value is billed. Low-density cargo follows volumetric weight and dense cargo follows actual weight. The final chargeable weight uses the warehouse’s post-packing measurements.' },
      { q: 'Is measuring the parcel yourself useful?', a: 'Yes. Pre-order estimates help you decide whether to change cartons, remove packaging or switch routes. After dispatch, your measurements also provide a reference in a dispute.' },
      { q: 'Do all routes charge volumetric weight?', a: 'Most international routes do, with different divisors and rounding methods, while a minority use a fixed price per volume unit. Follow the route page.' }
    ],
    related: ['weight-and-billing-rules', 'remove-shoe-boxes-and-extra-weight', 'air-vs-sea-freight']
  },
  {
    slug: 'pay-shipping-fee',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to pay consolidated shipping fees',
    keywords: ['shipping payment methods', 'exchange-rate conversion', 'pre-payment shipping checklist'],
    title: 'How to Pay Consolidated Shipping Fees: Payment Methods, Exchange Rates and Checks',
    h1: 'Check these five items before you pay the consolidated shipping fee',
    desc: 'Learn how to pay consolidated shipping fees, compare payment and exchange-rate costs, check five pre-payment items and apply promo codes correctly.',
    lead: 'Payment is the stage where anyone learning how to pay consolidated shipping fees should slow down. Address, route, chargeable weight, surcharges and promo codes all need verification; an unchecked item takes time to correct afterward.',
    takeaways: [
      'Check the delivery address, route, chargeable weight, surcharges and final total before payment.',
      'Test the promo code before paying and confirm it applies; adding it afterward is generally difficult.',
      'Retain order screenshots and payment evidence because they are the most direct records in a dispute.'
    ],
    sections: [
      {
        h: 'Common shipping payment methods',
        p: [
          'Platform services commonly support Alipay, WeChat or a platform balance. Third-party forwarders may support bank cards, PayPal, credit cards or local transfers. Cross-border payment involves exchange rates and fees, so the amount debited can differ slightly from the displayed renminbi amount.',
          'With a credit card, check for a currency-conversion fee. With third-party payment, confirm when funds arrive so a “pending payment” status does not leave the parcel waiting. For code entry specifically, use {{guide:use-promo-code-at-checkout}} before completing this review of checkout, exchange-rate and payment fees.'
        ]
      },
      {
        h: 'The five-item pre-payment shipping checklist',
        p: ['This pre-payment shipping checklist normally takes about two minutes:'],
        ol: [
          '**Delivery address**: country, state or province, city, postcode, street number and telephone.',
          '**Route**: the selected transit option supports the product category.',
          '**Chargeable weight**: actual weight, volumetric weight and rounded weight are reasonable.',
          '**Surcharges**: overlength or overweight, remote area, reinforcement, declared-value protection and consolidation charges.',
          '**Discount**: the promo code is applied and the reduction appears in the total.'
        ]
      },
      {
        h: 'The correct order for using a promo code',
        p: [
          'Select all parcels, the route and optional services first so the system can calculate the amount due. Then enter the promo code. Most systems place an “Apply” button beside the field; the total must change after you click it for the code to be active.',
          'If it is rejected, check destination matching, minimum spend and conflicts with other promotions. Test offers separately rather than abandoning all discounts because one code fails.'
        ],
        note: { type: 'warn', text: 'Treat any “discount” that asks you to leave the official checkout and pay in a chat window as unsafe. Complete payment only on the official page.' }
      },
      {
        h: 'Can an order be changed after payment',
        p: [
          'Before dispatch, some orders permit address or optional-service changes or cancellation, sometimes with a handling fee. After dispatch, the route generally cannot be changed and an address change can also generate a fee.',
          'If you find a billing abnormality, do not confirm receipt prematurely. Retain scale photographs and chat records, and follow the platform’s dispute process.'
        ]
      },
      {
        h: 'Turn each payment into a reusable record',
        p: [
          'After each payment, save the order number, route, chargeable weight, total, promo code and stated-transit-estimate screenshot. When shipping similar goods again, compare directly and judge whether the new total is higher.',
          'For a systematic approach to total shipping cost, use {{guide:shipping-budget-worksheet}}.'
        ]
      }
    ],
    faq: [
      { q: 'Can a promo code be added after payment?', a: 'Generally no. Codes normally need to be applied before payment, after which the order amount is locked. Follow the platform’s checkout rules.' },
      { q: 'Why does the debit differ from the displayed amount?', a: 'Exchange-rate conversion, cross-border fees or payment-channel charges can explain the difference. Pricing in renminbi and retaining screenshots reduces reconciliation disputes.' },
      { q: 'How soon after payment does the warehouse dispatch?', a: 'It depends on the warehouse schedule and optional services. Ordinary orders commonly leave within several working days, while peak periods or custom reinforcement take longer. Follow the order status.' }
    ],
    related: ['use-promo-code-at-checkout', 'weight-and-billing-rules', 'shipping-budget-worksheet'],
    code: 'AUONLY'
  },
  {
    slug: 'track-international-parcel',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to track an international consolidated parcel',
    keywords: ['international tracking not updating', 'parcel customs clearance status', 'formal parcel trace request'],
    title: 'How to Track an International Consolidated Parcel and Understand Stalled Updates',
    h1: 'Parcel tracking has stopped moving? Identify which kind of delay you are seeing',
    desc: 'Learn how to track an international consolidated parcel through warehouse, dispatch, international transit, customs and delivery, including stalled-update checks.',
    lead: 'International tracking does not update every half-day. Often the parcel is not lost; it has entered a stage without public scans. Knowing how to track an international consolidated parcel by milestone reduces unnecessary anxiety and helps you contact the right party.',
    takeaways: [
      'The most common stalls occur while awaiting a flight, vessel or train after dispatch, during international transfers and during customs clearance.',
      'Read the last milestone and carrier before deciding whether to contact the warehouse, forwarder or destination delivery company.',
      'Open a formal parcel trace request after the route’s stated exceptional threshold, supplying tracking numbers and screenshots.'
    ],
    sections: [
      {
        h: 'The milestones in a typical international tracking history',
        p: ['Carrier terminology varies, but the underlying logic is similar.'],
        table: {
          caption: 'Common milestones and what they mean',
          head: ['Milestone', 'Meaning', 'How long a stall can be normal'],
          rows: [
            ['Received at warehouse', 'Warehouse signed for and shelved the parcel', 'It awaits consolidation and can remain for the storage period'],
            ['Dispatched or handed to carrier', 'Warehouse packed and transferred the shipment', 'Awaiting a flight, vessel or train; variation can be substantial'],
            ['International transport', 'Departed origin and is in transfer', 'Route-dependent; several days without updates are possible'],
            ['Customs clearance', 'Declared to destination customs', 'Several days to weeks depending on inspection'],
            ['Out for delivery', 'Transferred to the local delivery carrier', 'Usually delivered within several days'],
            ['Delivered', 'Signed for by recipient or collection point', 'Complete']
          ]
        }
      },
      {
        h: 'Why international tracking not updating is common',
        p: [
          'First, not every international transfer point scans the parcel, especially on economy routes. Second, a delayed flight or sailing leaves it waiting at an airport or port. Third, customs needs additional documents but sends the notice by email or text. Fourth, the destination carrier has not yet taken over, so no new local number exists.',
          'If the last milestone is “handed to carrier,” the parcel is probably awaiting capacity. If it says “customs clearance,” check email and text messages. If it says “out for delivery,” contact the local carrier directly.'
        ]
      },
      {
        h: 'Contact the right party for each milestone',
        p: ['Do not automatically start with the seller. The fastest approach assigns the question to the party controlling the current milestone.'],
        ul: [
          '**Before inbound receipt**: ask the seller or domestic courier whether it was delivered and who signed.',
          '**Inbound but not dispatched**: ask the consolidation warehouse about consolidation, packing and payment status.',
          '**Dispatched but not yet in international transit**: ask consolidation support for the flight or sailing and handover record.',
          '**In customs clearance**: supply the requested documents once and contact the carrier’s customs team rather than submitting duplicates.',
          '**Out for delivery**: query the destination delivery company with the local tracking number.'
        ]
      },
      {
        h: 'When to open a formal parcel trace request',
        p: [
          'Check the route page’s reference transit range and initiate the query after its upper limit. Provide the international tracking number, domestic tracking number, recipient details, last-milestone screenshot and product value. Complete information speeds handling.',
          'If loss is confirmed, submit a claim under the compensation terms rather than remaining in an informal support chat. Retain the order page, payment record and every communication screenshot.'
        ],
        note: { type: 'tip', text: 'Tracking updates slow noticeably in peak periods, including after major sales and before holidays. Adjust expectations to the season instead of repeatedly requesting the same status.' }
      },
      {
        h: 'Two practical tracking habits',
        p: [
          'Save both domestic and international tracking numbers because many query tools accept only one. Record each parcel’s last milestone and query date in a spreadsheet to avoid repeating the same question. A parcel customs clearance status should be read alongside {{guide:customs-documents}} so missing documents are handled correctly.',
          'If the parcel remains undelivered, follow {{guide:insurance-and-claims}} for the claims process.'
        ]
      }
    ],
    faq: [
      { q: 'How long without an update counts as abnormal?', a: 'There is no universal threshold; it depends on the route. Check its reference range and query after the upper limit. Several days without a transfer scan is common on economy routes.' },
      { q: 'Why does the international tracking number return no result?', a: 'It may be newly dispatched and not yet scanned, or supported only on a particular website. Use the warehouse’s supplied tracking page and wait 24–48 hours.' },
      { q: 'Must I handle customs clearance myself?', a: 'It depends on the route. Some carriers clear customs on the recipient’s behalf, while others require identity documents, a tax number or purchase evidence from the recipient. Monitor text and email notices.' }
    ],
    related: ['customs-documents', 'delivery-and-signing', 'insurance-and-claims']
  },
  {
    slug: 'customs-documents',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'customs documents for consolidated shipping',
    keywords: ['customs declared value', 'recipient tax number', 'customs additional documents'],
    title: 'Customs Documents for Consolidated Shipping: ID, Tax Numbers and Declared Value',
    h1: 'Which customs documents are required? Prepare before the parcel is held',
    desc: 'Prepare customs documents for consolidated shipping: recipient ID, tax numbers, purchase evidence, declared value, inspections and additional-document requests.',
    lead: 'Customs clearance is not controlled by the consolidation provider alone. Missing customs documents for consolidated shipping or inconsistent declarations can hold a parcel at the border, generate storage charges and lead to return shipping.',
    takeaways: [
      'Customs requirements differ substantially by country, so check destination rules before ordering.',
      'The customs declared value must be genuine and reasonable; undervaluation can trigger inspection, back taxes or penalties.',
      'When customs additional documents are requested, submit each item in the notice without duplication or fabrication.'
    ],
    sections: [
      {
        h: 'A common customs-document checklist',
        p: ['Follow destination customs and carrier notices for exact requirements, including whether a recipient tax number is required. These are common items.'],
        table: {
          caption: 'Common customs documents',
          head: ['Document', 'Purpose', 'Important point'],
          rows: [
            ['Recipient identification', 'Clearance for a personal shipment', 'Name must match the waybill'],
            ['Tax or identity number', 'Import declarations in some countries', 'Do not mix personal and business tax numbers'],
            ['Proof of purchase', 'Supports declared value', 'Order screenshots and payment records'],
            ['Product list', 'Name, quantity, material and intended use', 'Match the actual goods and avoid vague categories'],
            ['Letter of authorisation', 'Allows the carrier to clear customs', 'Sign using the supplied template']
          ]
        }
      },
      {
        h: 'How to write the customs declared value',
        p: [
          'The declared value should broadly agree with the amount actually paid. Undervaluation may reduce immediate tax but can lead to back taxes, penalties, return shipping and consequences for later imports if inspected. Overvaluation unnecessarily increases taxes.',
          'List multiple products separately rather than calling the whole shipment “gifts” or “samples.” Clear intended use, material and brand information reduces the explanation required during inspection.'
        ],
        note: { type: 'warn', text: 'Treat “tax-inclusive” and “no declaration required” as different concepts. Tax-inclusive service normally means the carrier bears agreed taxes within a defined scope; declarations must still describe the goods truthfully.' }
      },
      {
        h: 'What to do after an inspection or request for additional documents',
        p: [
          'Confirm that the notice comes from a genuine source, then submit every listed item. Common requests include order screenshots, payment records, product links, identity documents and a statement of intended use. Retain the submission receipt.',
          'Pay any taxes through official channels and retain the payment evidence. Never transfer money to a personal account or send identification images to a support contact whose identity you have not confirmed through the official app or website. The {{guide:prohibited-items-list}} guide also helps separate a document request from an import restriction.'
        ]
      },
      {
        h: 'Circumstances that commonly trigger inspection',
        p: [
          'Triggers include a declared value clearly below market price, product names inconsistent with contents, many shipments to one recipient in a short period, mixed sensitive categories, and prominent brand packaging whose brand was not declared.',
          'The effective way to reduce problems is accurate declaration, sensible shipment splitting and avoidance of prohibited goods, not concealment.'
        ]
      },
      {
        h: 'Ask before shipping rather than repairing the problem later',
        p: [
          'Before ordering, ask support three questions: what customs documents does this route require, how are taxes calculated, and who handles a customs hold? Save the answers as screenshots.',
          'For destination-specific context, compare {{guide:us-customs-and-duties}} and {{guide:australia-customs-and-duties}}, while using the relevant official customs pages for the governing rules.'
        ]
      }
    ],
    faq: [
      { q: 'Who pays customs duties and taxes?', a: 'It depends on the route and trade terms. Some quotes include tax and others require separate recipient payment. Before ordering, confirm whether tax is included, which taxes are covered and who bears any excess.' },
      { q: 'Can I clear customs using another person’s ID?', a: 'No. Recipient, waybill and identity information should agree. Borrowed identification can result in a customs hold or return.' },
      { q: 'What happens if value is underdeclared?', a: 'Inspection, back taxes, penalties or return shipping can follow, with serious cases affecting later import records. Accurate declaration is the lowest-cost approach.' }
    ],
    related: ['prohibited-items-list', 'declare-sensitive-goods', 'us-customs-and-duties']
  },
  {
    slug: 'delivery-and-signing',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'international parcel delivery and signing guide',
    keywords: ['outer-carton damage', 'missing items after delivery', 'parcel collection point'],
    title: 'International Parcel Delivery and Signing: Damage, Missing Items and Collection',
    h1: 'Do not open the parcel immediately: the correct order for damage and missing items',
    desc: 'An international parcel delivery and signing guide covering delivery options, collection points, carton checks, damage photographs and missing-item claims.',
    lead: 'International parcels pass through multiple transfers, and outer-carton damage is not unusual. This international parcel delivery and signing guide focuses on the actions at receipt because they determine whether subsequent claim evidence remains usable.',
    takeaways: [
      'Inspect the outer carton before signing; photograph damage immediately and ask the delivery driver to record it.',
      'Do not remove the outer packaging before photographing it, because packaging is important claims evidence.',
      'For missing or incorrect items, compare inbound records and packing photographs before assigning the claim to the responsible party.'
    ],
    sections: [
      {
        h: 'Common delivery methods',
        p: [
          'Destination delivery commonly means home delivery, a parcel locker, a parcel collection point or post-office pickup. Some routes require a signature, while others permit leaving the parcel at the door. You can note a delivery preference when ordering, but the local carrier determines availability.',
          'For an apartment, confirm access-control and reception acceptance rules. If you will be away for an extended period, a collection point provides a more controlled handover.'
        ]
      },
      {
        h: 'Three actions before signing',
        p: ['The order matters:'],
        ol: [
          '**Inspect the outer carton**: look for holes, water stains, resealing and obvious crushing.',
          '**Photograph or record video**: capture the whole parcel, shipping label and close-ups of damage, preferably in one continuous recording.',
          '**Ask the driver to record it**: add “outer carton damaged” where possible; otherwise retain any conversation recording or chat record.'
        ],
        note: { type: 'tip', text: 'For severe outer-carton damage, photograph it first, then refuse acceptance and contact the carrier before opening or signing.' }
      },
      {
        h: 'Who handles missing items, incorrect items and damage',
        p: [
          '**Missing items after delivery**: compare warehouse inbound quantities and packing photographs to distinguish seller short-shipment, warehouse omission and transport loss. Use marketplace after-sales for the seller, consolidation support for the warehouse and a transport claim for the carrier.',
          '**Incorrect items**: compare the shipping label and products and retain photographs. Contact the seller for a seller error and the consolidation provider for an incorrectly attached warehouse label.',
          '**Damage**: check declared-value protection and reinforcement. Basic compensation is often limited, which is why high-value products warrant separate protection.'
        ]
      },
      {
        h: 'Evidence needed for a claim',
        p: ['Prepare this evidence promptly to make the claim substantially easier to assess.'],
        ul: [
          'Photographs of all six sides of the outer carton and close-ups of the damage.',
          'A shipping-label photograph showing the tracking number and recipient clearly.',
          'An unboxing video beginning with the intact outer carton.',
          'Product purchase evidence, order screenshots and payment records.',
          'Communication records with the seller, warehouse and delivery carrier.'
        ]
      },
      {
        h: 'The 48 hours after signing',
        p: [
          'Claims generally have deadlines, often requiring submission within several days of receipt. Contact support on the day you discover the problem rather than waiting until you have spare time. Packaging choices made earlier also matter; {{guide:reinforced-packaging}} explains the relevant protection for each product type.',
          'If transport responsibility is established, follow {{guide:insurance-and-claims}} rather than repeatedly describing the problem only in a chat window.'
        ]
      }
    ],
    faq: [
      { q: 'Can I ask for the parcel to be left at the door?', a: 'Some routes support it, but loss after unattended placement commonly falls outside compensation. Use personal receipt or a collection point for high-value parcels.' },
      { q: 'What if the carton is intact but the product is damaged?', a: 'Insufficient internal packaging or transport vibration may be responsible. Retain the unboxing video and claim under the protection terms; also assess whether the product itself has a quality defect.' },
      { q: 'Who is responsible after a collection point signs?', a: 'It is generally treated as delivered. Check parcel condition during pickup, photograph any abnormality on the spot and contact the delivery carrier.' }
    ],
    related: ['insurance-and-claims', 'reinforced-packaging', 'track-international-parcel']
  },
  {
    slug: 'insurance-and-claims',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'shipping insurance and claims for consolidation',
    keywords: ['declared-value protection', 'shipping compensation cap', 'parcel claim evidence'],
    title: 'Shipping Insurance and Claims for Consolidation: Coverage, Limits and Evidence',
    h1: 'Declared-value protection has limits: understand compensation caps and exclusions first',
    desc: 'Understand shipping insurance and claims for consolidation, including protection fees, compensation caps, deductibles, claim steps and common rejection reasons.',
    lead: 'Shipping insurance and claims for consolidation concern compensation under agreed terms after loss or damage. Coverage and compensation methods differ substantially between routes, so read the terms before selecting declared-value protection.',
    takeaways: [
      'Basic compensation commonly follows a multiple of freight or a relatively low cap when no declared-value protection is selected.',
      'The protected amount should match actual product value; a higher declaration still requires evidence and remains subject to the terms.',
      'A claim needs the outer carton, shipping label, unboxing video and purchase evidence as a complete chain.'
    ],
    sections: [
      {
        h: 'Declared-value protection and commercial insurance are different',
        p: [
          'Declared-value protection is an optional carrier service that charges a proportion of declared value and pays under its terms after a covered event. Commercial insurance is underwritten by an insurer and has a different process and exclusions. Most consolidation providers offer declared-value protection rather than a separate insurance policy.',
          'Before buying, establish the fee rate, shipping compensation cap, deductible, coverage for damage and loss, and whether compensation follows declared value or a multiple of freight.'
        ]
      },
      {
        h: 'How to choose the protected amount',
        p: [
          'Use the product’s genuine replacement cost rather than an inflated retail figure. Excess declarations generally still require proof of actual value and purchase evidence. A low declaration can limit compensation to that lower amount.',
          'When consolidating multiple products, list each item’s value. A single total for the whole shipment makes responsibility and loss allocation difficult to separate. For the receipt-stage evidence that supports this process, follow {{guide:delivery-and-signing}}.'
        ],
        table: {
          caption: 'Terms to confirm before selecting protection',
          head: ['Term', 'Why it matters'],
          rows: [
            ['Compensation cap', 'Determines the maximum recoverable amount in the worst case'],
            ['Deductible', 'Small losses may fall below the payable threshold'],
            ['Compensation basis', 'Declared value, purchase evidence or a multiple of freight'],
            ['Exclusions', 'Fragile goods, liquids and prohibited items may be excluded'],
            ['Claim deadline', 'Late submissions generally fall outside the acceptance period']
          ]
        }
      },
      {
        h: 'The claims process',
        p: ['Follow the sequence without skipping evidence stages:'],
        ol: [
          'Submit the claim within the deadline, including the waybill number and product information.',
          'Upload parcel claim evidence: outer-carton photographs, shipping label, unboxing video and purchase evidence.',
          'Wait for the carrier to determine responsibility and the compensation amount.',
          'Confirm the compensation proposal and retain a written record.',
          'If you dispute the result, escalate through the platform’s appeal channel.'
        ]
      },
      {
        h: 'Common reasons claims are rejected',
        p: [
          'Common reasons include missing the deadline, packaging that fails requirements, fragile goods shipped without reinforcement, declared value inconsistent with evidence, prohibited goods seized by authorities, and an incorrect recipient address preventing delivery.',
          'Many rejected claims have an incomplete evidence chain. An extra video at signing is more useful than a later verbal explanation.'
        ],
        note: { type: 'warn', text: 'Never fabricate purchase evidence or inflate value for a claim. A finding of fraud can remove eligibility for compensation permanently.' }
      },
      {
        h: 'Which products warrant declared-value protection',
        p: [
          'High-value electronics, musical instruments, collectibles and custom products warrant protection. For low-value household goods, weigh the freight exposure and protection cost yourself.',
          'If you regularly ship high-value products, review {{guide:high-value-categories-to-buy}} for category-specific considerations.'
        ]
      }
    ],
    faq: [
      { q: 'Does declared-value protection always produce full compensation?', a: 'Compensation follows the cap, deductible, exclusions and evidence. The service commits to payment under its terms rather than unconditional full reimbursement.' },
      { q: 'Can the shipping fee be refunded after loss?', a: 'Some routes refund freight after loss while others compensate only the goods value. Check the terms and include this question in the claim.' },
      { q: 'How soon after signing must a claim be submitted?', a: 'Deadlines differ by route and commonly fall within several days of signing. Submit on the day the issue is discovered and retain all packaging.' }
    ],
    related: ['delivery-and-signing', 'reinforced-packaging', 'prohibited-items-list']
  },
  {
    slug: 'reinforced-packaging',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'reinforced packaging for international shipping',
    keywords: ['fragile item cushioning', 'liquid parcel leak protection', 'bulky item corner protection'],
    title: 'Reinforced Packaging for Consolidation: Fragile Goods, Liquids and Bulky Items',
    h1: 'Reinforcement is more than extra tape: packaging priorities by product type',
    desc: 'Choose reinforced packaging for international shipping by product: fragile goods, liquids, electronics and furniture, with sensible protection and volume control.',
    lead: 'Reinforced packaging for international shipping helps a parcel withstand repeated transfers; it does not mean wrapping it into an impossible-to-open ball of tape. Each product category needs a different balance of cushioning, sealing and volume control.',
    takeaways: [
      'Fragile goods depend on cushioning and compartment separation rather than tape thickness.',
      'Liquids need leak prevention, pressure protection and individual sealing to avoid contaminating the whole shipment.',
      'Bulky goods need corner protection and suitable disassembly, while excessive wooden framing increases volumetric weight.'
    ],
    sections: [
      {
        h: 'Identify the product category first',
        p: ['Each category has a different reinforcement strategy. Classify the goods before selecting an optional service.'],
        table: {
          caption: 'Product categories and reinforcement priorities',
          head: ['Category', 'Exposure', 'Reinforcement priority'],
          rows: [
            ['Glass or ceramics', 'Breakage', 'Bubble wrap, foam and compartment dividers'],
            ['Liquids or pastes', 'Leakage and contamination', 'Seal the opening, use an individual plastic bag and keep upright'],
            ['Electronics', 'Crushing or static', 'Retail box, anti-static bag and rigid carton'],
            ['Clothing or textiles', 'Moisture or staining', 'Waterproof bag and compression to reduce volume'],
            ['Furniture or bulky goods', 'Impact or deformation', 'Corner guards, stretch film and suitable disassembly']
          ]
        }
      },
      {
        h: 'Fragile goods: fragile item cushioning matters more than thickness',
        p: [
          'The correct structure is internal cushioning, a rigid outer carton and no hard contact between individual products. Every corner and face needs buffer material, and nothing should move inside the carton. Add dividers between multiple fragile objects so they cannot strike each other.',
          'Large amounts of tape can harden the exterior while the contents continue moving inside, leaving the same breakage exposure. For high-value fragile products, pair this packing plan with {{guide:insurance-and-claims}}.'
        ]
      },
      {
        h: 'Liquids: liquid parcel leak protection comes before pressure protection',
        p: [
          'Wrap the bottle opening tightly with plastic film or sealing film, place the container in an individual zip bag and immobilise it with cushioning. Do not mix liquids with clothing or paper products because one leak can contaminate the entire shipment.',
          'Some routes impose additional liquid restrictions, so confirm acceptance before consolidation.'
        ],
        note: { type: 'warn', text: 'Pressure cans, sprays and alcohol can be dangerous goods. Better packing does not make them eligible; check the prohibited-item list first.' }
      },
      {
        h: 'Bulky goods: disassembly, bulky item corner protection and volume control',
        p: [
          'Flat-packing suitable furniture can significantly reduce volumetric weight. Add corner guards to fixed edges and use stretch film to protect surfaces from scratches. Wooden framing adds strength but also weight and volume, so calculate whether its protection justifies the larger shipment.',
          'Bulky goods generally need a dedicated bulky-item route. Ordinary routes may reject them or apply an oversize fee.'
        ]
      },
      {
        h: 'Avoid excessive packaging',
        p: [
          'Reinforcement materials also occupy volume. Three layers of bubble wrap may provide little extra protection over one while creating a substantial size difference. Ask the warehouse for protection matched to product exposure rather than automatically choosing the thickest option.',
          'Useful order notes include cushioning for fragile goods, compression for clothing and permission to remove shoe boxes. Follow the platform’s actual service names. More weight-reduction methods appear in {{guide:remove-shoe-boxes-and-extra-weight}}.'
        ]
      }
    ],
    faq: [
      { q: 'How is reinforcement usually charged?', a: 'It may be charged per item, by materials or labour, or included in the route fee. Read the optional-service description before ordering rather than assuming it is free.' },
      { q: 'Can goods still break after warehouse reinforcement?', a: 'Reinforcement reduces breakage exposure but transport handling still matters. Protect high-value fragile goods with declared-value coverage and retain an unboxing video for any claim.' },
      { q: 'Can I ask the warehouse to keep the original packaging?', a: 'Yes, but large retail packaging increases volumetric weight. Keep it for collectibles and gift boxes; ordinary product packaging can often be removed.' }
    ],
    related: ['volumetric-weight-calculation', 'insurance-and-claims', 'large-furniture-shipping']
  },
  {
    slug: 'remove-shoe-boxes-and-extra-weight',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'remove shoe boxes to reduce shipping weight',
    keywords: ['packaging removal decision', 'gift box retention', 'reduce volumetric weight'],
    title: 'Packaging Removal to Reduce Shipping Weight: Shoe Boxes, Gift Boxes and Filler',
    h1: 'A packaging-removal checklist: what to discard and what must stay',
    desc: 'Decide when to remove shoe boxes to reduce shipping weight, which gift boxes and tags to retain, and how packaging changes affect volumetric weight.',
    lead: 'Choosing to remove shoe boxes to reduce shipping weight is one of consolidation’s highest-value cost actions, but the wrong removal can affect returns, resale value or transport safety. Separate transport packaging from packaging that forms part of the product.',
    takeaways: [
      'Ordinary shoe boxes, courier cartons and excessive filler can usually be removed to reduce volumetric weight.',
      'Retain gift boxes, collectible packaging and warranty cards because removal can affect value or after-sales service.',
      'Request packaging removal during consolidation; it cannot be added after dispatch.'
    ],
    sections: [
      {
        h: 'Distinguish protective packaging from part of the product',
        p: [
          'Protective packaging exists for transport: courier cartons, ordinary shoe boxes, bubble wrap and filler paper. Packaging that forms part of the purchased value includes gift boxes, collectible boxes, limited-edition packaging and warranty cards. The first group is generally removable; handle the second conservatively.',
          'Use three questions for this packaging removal decision: will removal reduce the product’s value, affect returns or exchanges, or make damage more likely? The overall arithmetic is explained in {{guide:volumetric-weight-calculation}}.'
        ]
      },
      {
        h: 'The packaging-removal decision table',
        p: ['Make a quick decision by category:'],
        table: {
          caption: 'Recommendations for common packaging',
          head: ['Packaging', 'Recommendation', 'Reason'],
          rows: [
            ['Courier outer carton', 'Remove', 'Replace with a closer-fitting carton to reduce volumetric weight'],
            ['Ordinary shoe box', 'Can remove', 'The shoes have their own structure and the box occupies space'],
            ['Limited-edition shoe box', 'Retain', 'It forms part of the collectible value'],
            ['Gift or jewellery box', 'Retain', 'Needed for gifting or collecting'],
            ['Excessive bubble wrap', 'Reduce', 'Use sufficient protection without expanding volume'],
            ['Product tags', 'Retain', 'They affect returns, exchanges and resale'],
            ['Warranty card or manual', 'Retain', 'Needed for after-sales support']
          ]
        }
      },
      {
        h: 'How much packaging removal can save',
        p: [
          'The saving comes from volumetric rather than actual weight. One shoe box occupies several litres, and several boxes can enlarge the required outer carton substantially. Convert the dimensional change with the route’s volumetric divisor to estimate the chargeable-weight saving.',
          'If the outer-carton dimensions remain unchanged after removal, there is no freight saving. The effect becomes meaningful when the outer carton can drop a size, so combine packaging removal with a carton change.'
        ]
      },
      {
        h: 'How to write notes the warehouse can follow',
        p: [
          'In the consolidation remarks or optional-service fields, specify: remove shoe boxes, remove courier outer cartons, compress clothing, retain gift boxes and add cushioning to fragile goods. Precise instructions work better than “make it smaller.”',
          'Packaging removal commonly carries no separate fee, while replacement cartons or compression bags may be chargeable. Follow the platform description. The protective side of these decisions is covered in {{guide:reinforced-packaging}}.'
        ],
        note: { type: 'tip', text: 'When using a warehouse for the first time, test packaging removal with a low-value shipment and compare final weight and packing photographs with your request.' }
      },
      {
        h: 'Packaging you should never remove',
        p: [
          'Do not remove packaging from high-value collectibles, musical instruments, precision instruments or electronics with tamper-evident seals. Opening them can affect warranty coverage or authenticity assessment.',
          'For a gift, retain the gift box and carrier bag. The small freight saving is rarely worth compromising the presentation. Gift box retention is part of protecting what you actually purchased.'
        ]
      }
    ],
    faq: [
      { q: 'Can shoe-box removal affect returns or exchanges?', a: 'Yes. Some platforms require complete original packaging. Leave it intact for any product you may return or exchange.' },
      { q: 'Who is responsible if goods are damaged after packaging removal?', a: 'Assess whether the warehouse performed the removal and followed your instructions. Retain remarks and packing photographs so responsibility can be established.' },
      { q: 'Is every parcel suitable for packaging removal?', a: 'No. Use caution with fragile, high-value, collectible and gift products. Remove packaging that adds no useful protection rather than stripping every layer.' }
    ],
    related: ['volumetric-weight-calculation', 'reinforced-packaging', 'combine-parcels']
  },
  {
    slug: 'split-shipment-strategy',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'when to split a consolidated shipment',
    keywords: ['oversize parcel surcharge', 'split sensitive goods shipment', 'separate high value parcels'],
    title: 'When to Split a Consolidated Shipment into Two Parcels',
    h1: 'One shipment or two? Compare the full price and the risk first',
    desc: 'Learn when to split a consolidated shipment for size limits, sensitive goods, high-value products and urgency, balancing extra base fees against reduced risk.',
    lead: 'Consolidation saves repeated base-weight charges, but there are cases when splitting is cheaper and safer. The key to when to split a consolidated shipment is comparing the additional base charge with the surcharges and exposure avoided.',
    takeaways: [
      'Overlength or overweight items, sensitive goods, high-value products and different delivery urgency are the four main reasons to split.',
      'Splitting adds base-weight and handling charges, so compare full totals first.',
      'Sending urgent items on a faster route and the rest by economy often costs less than putting the whole shipment on the faster route.'
    ],
    sections: [
      {
        h: 'Four situations that call for a split',
        p: ['Not every parcel belongs in the same shipment. Prioritise a split assessment in these situations:'],
        ul: [
          '**Oversize or overweight**: one item triggers an oversize parcel surcharge, while separation may return the shipment to ordinary rates.',
          '**Mixed sensitive goods**: separate batteries, liquids and food from general goods to reduce inspection exposure across the entire shipment.',
          '**High-value products**: separate high value parcels for individual declared-value protection and tracking, making responsibility clearer after loss.',
          '**Different urgency**: send urgent items on a faster route and the rest by economy instead of delaying or upgrading the whole shipment.'
        ]
      },
      {
        h: 'The cost calculation for splitting',
        p: [
          'A split shipment means another base-weight charge and potentially another handling or consolidation fee. If both resulting shipments are billed mainly at their base weights, the combined total can exceed one shipment.',
          'Splitting becomes worthwhile when it avoids an oversize fee, a remote-area surcharge or a high declared-value charge, or delivers urgent goods earlier. Compare total price and timing together.'
        ],
        table: {
          caption: 'Split-shipment decision reference',
          head: ['Situation', 'Leans toward consolidation', 'Leans toward splitting'],
          rows: [
            ['Ordinary small or medium items', '✓', ''],
            ['Contains sensitive goods', '', '✓ Use an accepting route separately'],
            ['One item is overlength or overweight', '', '✓ Avoid surcharges'],
            ['High-value plus low-value goods', '', '✓ Protect the high-value parcel separately'],
            ['Urgent plus non-urgent goods', '', '✓ Separate faster and economy routes']
          ]
        }
      },
      {
        h: 'How to split sensibly',
        p: [
          'Split according to route limits rather than dividing product quantities evenly. Check the maximum longest side, individual-parcel weight and whole-shipment weight limit, then remove the items that exceed them.',
          'For a split sensitive goods shipment, group batteries, liquids and food by category and confirm an accepting route for each. Do not mix them merely to reduce administrative work. {{guide:declare-sensitive-goods}} explains the declaration categories.'
        ]
      },
      {
        h: 'Declarations after splitting',
        p: [
          'Declare each shipment separately, with product names, quantities and values matching the contents. Never use different recipients to make two shipments appear to be personal purchases; false declarations create much greater exposure than the freight saved.',
          'If both shipments arrive together, destination customs may combine them when assessing a duty-free allowance. Understand that destination treatment in advance.'
        ]
      },
      {
        h: 'A simple decision sequence',
        p: [
          'Check first for items beyond size or weight limits, then sensitive goods, then value differences and finally urgency. After those four checks, the answer is usually clear.',
          'Compare route limits with {{guide:weight-based-vs-volume-based}} and {{guide:sensitive-goods-channels}} before making the final split.'
        ]
      }
    ],
    faq: [
      { q: 'Does splitting add charges?', a: 'It generally adds another base-weight and handling charge, and some routes add a consolidation fee. Compare full totals rather than unit rates alone.' },
      { q: 'Must sensitive goods always travel separately?', a: 'It depends on the route. Routes accepting sensitive goods commonly require separate declarations, and mixing can lead to rejection of the whole shipment. Confirm the route rules first.' },
      { q: 'Can two simultaneous shipments be combined for tax assessment?', a: 'Some countries assess multiple shipments to the same recipient at the same time together. Follow destination customs rules.' }
    ],
    related: ['combine-parcels', 'sensitive-goods-channels', 'weight-and-billing-rules']
  },
  {
    slug: 'declare-sensitive-goods',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to declare sensitive goods for shipping',
    keywords: ['battery shipping declaration', 'liquid cosmetics shipping', 'sensitive goods route'],
    title: 'How to Declare Sensitive Goods: Batteries, Liquids, Food and Cosmetics',
    h1: 'Sensitive goods need the correct route and declaration, not a vague product name',
    desc: 'Learn how to declare sensitive goods for shipping, including batteries, liquids, powders, food, cosmetics and branded products, plus return triggers.',
    lead: 'The main issue with sensitive goods is that an incorrect declaration can cause rejection of the entire shipment. Learning how to declare sensitive goods for shipping starts with identifying the actual category and then choosing an accepting route.',
    takeaways: [
      'Declare the genuine product category rather than substituting a vague name.',
      'Batteries, liquids, food and cosmetics commonly require a dedicated sensitive goods route; ordinary routes may reject them.',
      'Retain purchase evidence for branded products to address intellectual-property or commercial-use questions.'
    ],
    sections: [
      {
        h: 'Which products count as sensitive goods',
        p: ['There is no single worldwide sensitive-goods list. The term generally covers products restricted in air or sea transport, requiring special declaration or controlled by the destination. Common examples include:'],
        ul: [
          '**Batteries**: lithium batteries, power banks and electronics containing batteries.',
          '**Liquids or pastes**: perfume, nail polish, alcohol and some skincare products.',
          '**Powders**: protein powder, some foods and chemical ingredients.',
          '**Food or medicines**: meat, dairy products, supplements and prescription medicines.',
          '**Branded or imitation-branded goods**: intellectual-property considerations create higher inspection exposure.',
          '**Controlled articles**: knives, lasers and radio equipment.'
        ]
      },
      {
        h: 'How to write the declaration',
        p: [
          'Describe the actual category, material and use rather than grouping everything under “household goods,” “gifts” or “samples.” A battery shipping declaration should state the battery type and whether it is installed. Give capacity for liquids, and ingredients and shelf life for food.',
          'For branded goods, state the brand and purchase channel and retain the order screenshot. Clear evidence makes inspection easier to answer. Check product-level prohibitions in {{guide:prohibited-items-list}} before choosing the route.'
        ],
        note: { type: 'warn', text: 'False or omitted declarations can lead to return of the entire shipment, penalties or blacklisting. The small administrative saving is not worth those consequences.' }
      },
      {
        h: 'How to determine whether a sensitive goods route accepts the item',
        p: [
          'Search the route’s prohibited-item list for the category keyword. When asking support, provide the exact product link and ingredients rather than only asking whether “cosmetics” can ship.',
          'Different forms within one category can have different restrictions. Solid soap and perfume, dry-cell and lithium batteries, and ordinary face cream and alcohol-containing toner may require different routes. This distinction is central to liquid cosmetics shipping.'
        ]
      },
      {
        h: 'Common reasons for return or customs holds',
        p: [
          'Common causes include a declared category inconsistent with contents, missing required certification, a destination import ban, packaging that fails dangerous-goods requirements and a recipient unable to provide customs documents.',
          'After a hold, read the notice first. Supply any documents that can resolve it; where they cannot, compare the return cost with the goods value before deciding.'
        ]
      },
      {
        h: 'Consolidation advice for sensitive goods',
        p: [
          'Ship sensitive goods separately where practical rather than mixing them with general goods, so an inspection does not affect the other parcels. Add declared-value protection to high-value sensitive goods only after confirming that the category is covered.',
          'For route selection, consult {{guide:sensitive-goods-channels}}.'
        ]
      }
    ],
    faq: [
      { q: 'Can a phone containing a battery be shipped?', a: 'Some routes accept it, commonly requiring an installed battery, a powered-off device and separate declaration. Power banks face tighter restrictions, so check the route list first.' },
      { q: 'Are cosmetics always prohibited?', a: 'No. Solid and non-alcohol products may be accepted, while liquids, sprays and alcohol-containing products face more restrictions. Give support the exact product and ingredients.' },
      { q: 'Does declaring goods as “gifts” make clearance easier?', a: 'No. Vague declarations can trigger inspection and do not establish value. Declare the actual category.' }
    ],
    related: ['prohibited-items-list', 'sensitive-goods-channels', 'customs-documents']
  },
  {
    slug: 'return-and-exchange-warehouse',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'warehouse returns for consolidated shipping',
    keywords: ['return parcel to seller', 'warehouse inspection service', 'domestic return shipping fee'],
    title: 'Warehouse Returns for Consolidated Shipping: Send Goods Back Before Export',
    h1: 'Returning a parcel from the warehouse: operating order, costs and responsibility',
    desc: 'Manage warehouse returns for consolidated shipping after damage, incorrect items or quality problems, including seller returns, domestic freight and evidence.',
    lead: 'A parcel at the consolidation warehouse does not have to leave China. Warehouse returns for consolidated shipping let you send a problematic item back to the seller while it is still domestic, usually at far lower cost than returning it from overseas.',
    takeaways: [
      'Inspect promptly after inbound receipt because return and exchange deadlines become harder to manage after consolidation.',
      'The buyer commonly pays the domestic return shipping fee unless the seller accepts collection freight or bears responsibility for the problem.',
      'Retain inbound photographs, seller chats and the return tracking number to avoid losing both the product and refund evidence.'
    ],
    sections: [
      {
        h: 'When a warehouse return makes sense',
        p: [
          'Use a warehouse return for an incorrect item, obvious damage, missing components, a serious mismatch with the description or a product-quality problem. The parcel is still domestic, so the return parcel to seller costs far less than an international round trip.',
          'If the reason is simply dislike or over-ordering, check whether the seller offers seven-day no-reason returns and who pays return freight.'
        ]
      },
      {
        h: 'The operating steps',
        p: ['Follow this order to prevent the parcel from being consolidated automatically:'],
        ol: [
          'Mark the parcel “pending return” or “do not consolidate” in the consolidation dashboard to prevent an accidental shipment.',
          'Open a return and refund on the shopping platform, choose “return and refund,” and enter the domestic return address.',
          'Contact warehouse support and request “return to seller,” providing the return address and platform return order number.',
          'Confirm the return freight and payment method, and retain the warehouse dispatch photographs.',
          'After the seller signs, enter the return tracking number on the platform and await the refund.'
        ]
      },
      {
        h: 'Costs and responsibility',
        p: [
          'The buyer commonly bears domestic return freight to the seller. For seller error or quality problems, negotiate seller payment or reimbursement. The warehouse may charge a handling fee under its service rules.',
          'A consolidated and paid parcel that has not been dispatched may still be intercepted. After dispatch, a warehouse return is generally impractical and the goods must be returned from the destination at much higher cost. General return rules are covered in {{guide:returns-and-refunds}}.'
        ],
        table: {
          caption: 'Return difficulty at each stage',
          head: ['Stage', 'Can it be returned', 'Cost'],
          rows: [
            ['Inbound but not consolidated', 'Easiest', 'Domestic return freight plus handling fee'],
            ['Consolidated but unpaid', 'Usually cancellable', 'A handling fee may apply'],
            ['Paid but not dispatched', 'Interception can be attempted', 'Depends on warehouse rules'],
            ['Dispatched', 'Very difficult', 'Destination return required at high cost']
          ]
        }
      },
      {
        h: 'How to retain evidence',
        p: [
          'Keep inbound photographs, unboxing video, seller chat records, return tracking and refund records. Missing any one weakens your position when the platform assigns responsibility.',
          'If the seller refuses the return or delays, request platform intervention promptly rather than waiting for automatic order confirmation.'
        ]
      },
      {
        h: 'Shopping habits that reduce returns',
        p: [
          'Check size charts, materials and real-product photographs before ordering rather than relying only on model images. Ask sellers to reinforce fragile goods and add a warehouse inspection service for high-value products; confirm whether inspection covers appearance and quantity only or functional testing.',
          'For further shopping checks, see {{guide:avoid-fake-discounts}}.'
        ]
      }
    ],
    faq: [
      { q: 'Can the warehouse inspect goods for me?', a: 'Some warehouses offer opening photographs or inspection as optional services, covering appearance and quantity but not necessarily powered-on testing. Confirm the service scope before ordering.' },
      { q: 'Who pays return freight?', a: 'It depends on responsibility and platform rules. Buyers commonly pay for no-reason returns; sellers can be asked to pay for quality problems or incorrect items.' },
      { q: 'Can I return an item after consolidation?', a: 'An unpaid consolidation can usually be cancelled. A paid but undispatched shipment may be intercepted; after dispatch, use the destination return process.' }
    ],
    related: ['parcel-arrival-notice', 'returns-and-refunds', 'combine-parcels']
  },
  {
    slug: 'warehouse-storage-overdue',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'consolidation warehouse free storage period',
    keywords: ['warehouse overdue storage fee', 'parcel storage deadline', 'plan consolidation timing'],
    title: 'Consolidation Warehouse Free Storage Period and Overdue Fees',
    h1: 'How long can a parcel stay in the warehouse, and how do you avoid overdue fees',
    desc: 'Understand the consolidation warehouse free storage period, overdue fees, common delays and consolidation timing that prevents unnecessary storage charges.',
    lead: 'A warehouse is not a free long-term storage service. The consolidation warehouse free storage period commonly ranges from several days to several dozen days, after which daily charges apply and long-unhandled parcels can be returned or disposed of under warehouse rules.',
    takeaways: [
      'The free storage period starts on the inbound-receipt date, not the shopping-order date.',
      'With multi-store orders, the earliest parcel can become overdue first, so plan consolidation timing in advance.',
      'Overdue charges commonly apply per parcel per day, and long-unhandled items can be returned or otherwise handled under the rules.'
    ],
    sections: [
      {
        h: 'How the storage period is calculated',
        p: [
          'Most warehouses provide a free storage period beginning when the parcel is signed into the warehouse. Afterward, charges apply by day or week, and some warehouses charge more for oversized items.',
          'Use the provider’s rules for the exact days, billing unit and cap. Major sales periods can bring shorter or longer periods, so monitor service announcements.'
        ]
      },
      {
        h: 'Why parcels remain in storage',
        p: ['The common cause is a stalled workflow rather than simple forgetfulness:'],
        ul: [
          'You are waiting for the remaining parcels in the same shopping order.',
          'An inbound abnormality remains unresolved and the parcel is pending confirmation.',
          'A consolidated order has not been paid and is suspended.',
          'Customs documents have not been submitted, preventing dispatch.',
          'You waited for a promotion and passed the parcel storage deadline.'
        ]
      },
      {
        h: 'How to plan consolidation timing and avoid overdue charges',
        p: [
          'Record estimated arrival times when ordering. Consolidate earlier arrivals first instead of waiting for every store. Separate urgent and non-urgent parcels so one group does not delay the other.',
          'If waiting is necessary, compare the warehouse overdue storage fee with the additional cost of shipping twice and choose the lower total. {{guide:combine-parcels}} explains which earlier arrivals belong together.'
        ],
        note: { type: 'tip', text: 'The free storage period is not a benefit that must be fully consumed. Early consolidation and dispatch generally require less management than waiting until the deadline.' }
      },
      {
        h: 'What to do after a parcel becomes overdue',
        p: [
          'Review the charge breakdown first, confirming start and end dates and parcel count. Then choose immediate consolidation, return to seller or any available special-handling process. Ask whether the warehouse offers a first-time overdue reduction and follow its published review process.',
          'If the goods have low value and overdue charges approach that value, returning or formally abandoning them under the warehouse process may be the more rational decision.'
        ]
      },
      {
        h: 'Include storage in the shipping budget',
        p: [
          'Total consolidation cost includes more than freight: storage, handling, reinforcement and potential return shipping all belong in the calculation. Add them to your budget using {{guide:shipping-budget-worksheet}}.'
        ]
      }
    ],
    faq: [
      { q: 'How long is the free storage period?', a: 'It differs by warehouse and commonly ranges from several days to one month. Use the rule in your account and monitor adjustments during major sales.' },
      { q: 'How are overdue fees calculated?', a: 'They commonly apply per parcel per day, with higher charges for oversized items. Check the provider’s rate and cap.' },
      { q: 'Will the warehouse return a parcel automatically?', a: 'After prolonged inaction, some warehouses return it to the sender or process it as abandoned. Do not assume indefinite storage.' }
    ],
    related: ['combine-parcels', 'shipping-budget-worksheet', 'parcel-arrival-notice']
  },
  {
    slug: 'use-promo-code-at-checkout',
    lang: 'en',
    pillar: 'tutorial',
    keyword: 'how to use a consolidated shipping promo code',
    keywords: ['promo code destination mismatch', 'promo code minimum spend', 'checkout discount applied'],
    title: 'How to Use a Consolidated Shipping Promo Code: Entry, Verification and Errors',
    h1: 'Promo code entered but nothing changed? Follow these five checks',
    desc: 'Learn how to use a consolidated shipping promo code, verify the checkout discount applied and fix destination, minimum-spend and exclusion errors.',
    lead: 'A promo code does not reduce freight merely because it was entered. Destination, route, account eligibility, minimum spend and campaign timing all affect application. This guide explains how to use a consolidated shipping promo code and verify the result before payment.',
    takeaways: [
      'Match the code to the destination first, then locate the Promo Code field at checkout.',
      'The code is active only when the total visibly changes after entry.',
      'For a failure, check destination, threshold, exclusions and timing instead of repeatedly submitting the order.'
    ],
    sections: [
      {
        h: 'Where to enter the promo code',
        p: [
          'There are three common locations: the “Promo Code” field on the freight checkout page, a “Use offer” entry on order confirmation, or the fee-details page before payment. Labels differ by platform; if you cannot find it, check the page footer or “More offers.”',
          'If the entire flow has no code field, the current route, region or account may not support codes. That does not establish that the code itself is invalid. The complete payment sequence is covered in {{guide:pay-shipping-fee}}.'
        ]
      },
      {
        h: 'How to verify the checkout discount applied',
        p: [
          'After entering the code, click “Apply” or “Use” and watch for a discount line in the fee details and a lower total. An “entered” status alone is not the checkout discount applied.',
          'Screenshot the totals before and after application. If the paid amount differs, these images provide the most direct record.'
        ]
      },
      {
        h: 'Five checks when a code fails',
        p: ['Work through these checks in order to locate the cause:'],
        ol: [
          '**Destination**: does the code correspond to the recipient country, as AUONLY corresponds to Australia? This identifies a promo code destination mismatch.',
          '**Route**: is the campaign limited to a particular transport method or parcel type?',
          '**Threshold**: is there a promo code minimum spend, minimum weight or new-user requirement?',
          '**Exclusions**: does it conflict with another discount, coupon or campaign price?',
          '**Time and availability**: has the campaign ended or reached its allocation?'
        ],
        note: { type: 'warn', text: 'If the page says “invalid,” do not create repeated orders just to test the code. Read the campaign rules first or try again in a different checkout session.' }
      },
      {
        h: 'Codes for {{dest_count}} destinations',
        p: [
          'The destination codes collected on this site are {{codes:en}}.',
          'Copy the code matching your destination and paste it into the “Promo Code” field at checkout; check whether the amount due changes.'
        ],
        codeTable: {
          caption: 'Destinations and promo codes'
        }
      },
      {
        h: 'The final check before payment',
        p: [
          'Confirm that the discount appears in the total, the address is correct, chargeable weight is reasonable and no unexpected surcharge remains. Pay only after all four checks pass.',
          'To compare total costs systematically across different shipment plans, use {{guide:shipping-budget-worksheet}}.'
        ]
      }
    ],
    faq: [
      { q: 'Can promo codes be stacked?', a: 'Checkout shows which campaigns can stack with the code and any discount cap. Follow those displayed rules to receive every eligible discount.' },
      { q: 'Does a code work on every route?', a: 'Some campaigns apply only to specified routes, parcel types or accounts. Confirm the scope in the campaign rules and then apply the code at checkout.' },
      { q: 'What if I notice after payment that the code was not used?', a: 'Most platforms require application before payment rather than retroactively. Confirm the final total before paying so no discount is missed.' }
    ],
    related: ['pay-shipping-fee', 'shipping-budget-worksheet', 'avoid-fake-discounts'],
    code: 'SG5BSE'
  }
];
