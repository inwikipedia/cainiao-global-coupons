export default {
  zh: {
    slug: 'japan-shopping-festival-calendar',
    lang: 'zh',
    pillar: 'reverse',
    code: 'JPONLY',
    title: '日本购物节日历：新年初卖、连休与年末赠礼排期',
    h1: '日本购物节日历：把促销、礼赠和集运截单放在同一张表里',
    desc: '日本购物节日历完整整理新年初卖、福袋、黄金周、夏季促销、御岁暮与圣诞，并说明跨境下单、库存确认和集运排期。',
    lead: '在日本购物或从中国网购寄往日本，真正需要管理的是三条时间线：当地节日与零售节奏、卖家库存和发货、集运与国际派送。新年福袋、情人节礼物、黄金周出行用品和御岁暮礼品各有不同的到货期限，不能只记一个促销日期。下面先列出完整日历，再给出可重复使用的排期方法。',
    takeaways: [
      '一月同时包含新年、初卖和福袋三个节点，购买目标与库存逻辑并不相同。',
      '黄金周、盂兰盆节和白银周要单独核对商家营业、仓库处理及承运安排。',
      '情人节、白色情人节、御岁暮和圣诞礼物应从使用日倒推，并给晚到包裹设置分票方案。'
    ],
    sections: [
      {
        h: '日本全年购物节日历',
        p: ['下表保留固定日期、月份窗口和大致时段三种表达方式。类型用于区分促销、传统节庆、商业赠礼和假期活动；商业活动的具体开始与结束时间，每年以主办方公布为准。'],
        table: {
          caption: '日本购物与礼赠节点总表',
          head: ['时间', '节日或活动', '英文名称', '类型'],
          rows: [
            ['1月1—3日', '日本新年', 'Japanese New Year', '重点促销'],
            ['1月', '新年初卖', 'Hatsuuri', '重点促销'],
            ['1月', '福袋节', 'Fukubukuro', '特色购物节'],
            ['2月14日', '情人节', "Valentine's Day", '商业节日'],
            ['3月14日', '白色情人节', 'White Day', '商业节日'],
            ['4月底—5月初', '黄金周', 'Golden Week', '重点促销'],
            ['6—7月', '夏季促销', 'Summer Sale', '电商促销'],
            ['8月13—16日左右', '盂兰盆节', 'Obon', '传统节日'],
            ['9月', '白银周', 'Silver Week', '假期活动'],
            ['11月', '黑色星期五', 'Black Friday', '电商促销'],
            ['12月', '年末赠礼季', 'Oseibo', '礼品消费'],
            ['12月25日', '圣诞节', 'Christmas', '商业节日']
          ]
        }
      },
      {
        h: '读懂日本零售节奏：同一月份也有不同任务',
        p: [
          '一月要拆成三件事：日本新年对应节庆消费，新年初卖是零售开年节点，福袋节则强调组合商品与数量有限。福袋可能无法逐件挑选，购买前应确认商品说明、内容范围、退换安排和运输限制，不要把它当作普通单品补货。',
          '二月与三月形成连续赠礼节奏，适合分别建立收礼人、商品和到货日清单。四月底至五月初的黄金周、八月盂兰盆节与九月白银周更偏向假期和营业安排管理；六至七月夏季促销、十一月黑色星期五以及十二月赠礼消费，则应把选品和物流高峰一起看。'
        ],
        note: { type: 'tip', text: '把“节日当天”“零售活动期”“卖家承诺发货期”分成三列记录，避免用一个日期代替整个流程。' }
      },
      {
        h: '固定日期、月份窗口和浮动假期怎么管理',
        p: ['日历中的日期精度不同，计划方法也应不同。可以用{{guide:annual-shopping-calendar-date-rules}}建立年度维护表，并按下面顺序更新。'],
        ol: [
          '固定日期先建档：2月14日、3月14日和12月25日可直接设为礼物使用日，再另设内部下单截止日。',
          '月份窗口只作提醒：新年初卖、福袋节、夏季促销、黑色星期五和御岁暮不应被改写成未经主办方确认的某一天。',
          '连休与大致时段单独复核：黄金周、盂兰盆节和白银周要查看当年的营业、放假与物流公告。',
          '每次下单前再核对商品库存、预计发货和仓库截单，用最新信息覆盖早期计划。'
        ]
      },
      {
        h: '从礼物使用日倒推跨境购买与集运',
        p: [
          '先确定“必须送达”的日期，再依次倒推日本末端派送与清关、国际运输、集运仓合单出库、中国国内快递和卖家备货。每个环节使用当期可查的参考时效，并另留缓冲；礼物包装、贺卡或定制刻字还要作为卖家备货的一部分，而不是下单后的附加事项。',
          '多店铺订单不要因为等待一件晚发商品而拖住全部礼物。已到仓且期限近的可以先出库，其余商品另做一票；分票逻辑可参考{{guide:split-shipment-strategy}}。若最终期限已无法覆盖全链路，直接改用日本本地现货，比压缩清关和派送缓冲更合理。'
        ]
      },
      {
        h: '库存、礼盒与禁运检查要在付款前完成',
        p: [
          '新年初卖和福袋阶段先确认是否现货、是否限购以及内容是否随机；夏季促销和黑色星期五则记录同一型号在不同店铺的配置，避免把不同套装当成同款比较。节庆食品、液体、含电池礼物和易碎礼盒要分别核对线路接受条件与目的地进口要求，先查{{guide:prohibited-items-list}}再付款。',
          '库存紧张时，最重要的不是把更多商品塞进同一箱，而是保护关键礼物。普通服饰和日用品可以合单摊薄操作成本；易碎、敏感或有独立截止日的商品应单独评估包装、申报与线路。总预算可用{{guide:shipping-budget-worksheet}}计算，避免只看商品活动价。'
        ]
      },
      {
        h: '旺季集运：按截止日分批，而不是按节日分批',
        p: [
          '十一月至十二月的黑色星期五、御岁暮和圣诞相距很近，卖家发货、国内入库、仓库合单与国际运力可能连续承压。应为每个包裹记录实际单号和入库状态，不要把同一活动下单误认为同一天到仓，也不要按平日处理速度安排年末礼物。',
          '执行时把商品分成“固定日必须到”“月份内到即可”“晚到也可使用”三组。第一组优先现货并尽早出库，第二组按入库情况合单，第三组再考虑经济线路。把这份日本日历与{{guide:global-shopping-festival-calendar}}一起使用，可以提前识别与中国电商大促重叠的月份，减少库存和仓库高峰叠加。'
        ]
      }
    ],
    faq: [
      { q: '新年初卖和福袋节是同一个活动吗？', a: '不是。日历将两者分别列为一月节点：初卖是开年零售活动，福袋节以组合商品为特色。具体品牌是否参加、销售时间和商品规则分别以当年主办方及店铺说明为准。' },
      { q: '白银周可以直接套用上一年的日期吗？', a: '不建议。它属于需要按当年日历和假期安排复核的九月节点。购买假期用品或安排集运时，还应另外确认卖家、仓库和承运方的营业计划。' },
      { q: '御岁暮礼物最晚什么时候从中国下单？', a: '不使用统一的最晚日期。从实际必须使用日倒推卖家备货、国内运输、仓库处理、国际段、清关和日本派送，并按当前公告加入缓冲。期限过近时选择日本本地现货更稳。' },
      { q: '福袋适合和其他包裹一起集运吗？', a: '先看内容范围、体积、是否含敏感品和退换条件。普通耐运输商品可以合单；含液体、电池或易碎内容时，应先确认线路，必要时单独处理。' }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'split-shipment-strategy']
  },
  en: {
    slug: 'japan-shopping-festival-calendar',
    lang: 'en',
    pillar: 'reverse',
    code: 'JPONLY',
    keyword: 'Japan shopping festival calendar',
    keywords: ['Hatsuuri and Fukubukuro', 'Golden Week shipping schedule', 'Oseibo gift planning'],
    title: 'Japan Shopping Festival Calendar: New Year Sales, Gift Seasons and Shipping',
    h1: 'Japan Shopping Festival Calendar: Coordinate Sales, Gifts and Consolidation Deadlines',
    desc: 'Use this Japan shopping festival calendar to plan Hatsuuri, Fukubukuro, Golden Week, Oseibo, gift orders, stock checks and cross-border consolidation.',
    lead: 'This Japan shopping festival calendar is designed for shoppers buying in Japan or ordering from Chinese stores for delivery there. Three timelines must work together: local retail and gift occasions, seller stock and dispatch, and warehouse consolidation followed by international delivery. A lucky bag, a White Day gift and an Oseibo parcel have different inventory rules and arrival deadlines, so a sale date alone is not a complete plan.',
    takeaways: [
      'Treat Japanese New Year, Hatsuuri and Fukubukuro as separate January checkpoints with different shopping and stock considerations.',
      'For Golden Week, Obon and Silver Week, check business holidays and warehouse or carrier schedules as well as the retail opportunity.',
      'Work backward from the gift-use date for Valentine’s Day, White Day, Oseibo and Christmas, with a separate shipment option for late parcels.'
    ],
    sections: [
      {
        h: 'The complete Japan shopping festival calendar',
        p: ['The table preserves fixed dates, month-only windows and approximate periods. Its type column distinguishes major promotions, traditional observances, commercial gift occasions and holiday activity. Organisers publish the exact start and end of commercial campaigns each year.'],
        table: {
          caption: 'Japan retail, gifting and holiday checkpoints',
          head: ['Time', 'Festival or event', 'English name', 'Type'],
          rows: [
            ['January 1–3', 'Japanese New Year', 'Japanese New Year', 'Major promotion'],
            ['January', 'Hatsuuri (first sale of the year)', 'Hatsuuri', 'Major promotion'],
            ['January', 'Fukubukuro lucky-bag event', 'Fukubukuro', 'Special shopping event'],
            ['February 14', 'Valentine’s Day', "Valentine's Day", 'Commercial occasion'],
            ['March 14', 'White Day', 'White Day', 'Commercial occasion'],
            ['Late April to early May', 'Golden Week', 'Golden Week', 'Major promotion'],
            ['June–July', 'Summer Sale', 'Summer Sale', 'E-commerce promotion'],
            ['Around August 13–16', 'Obon', 'Obon', 'Traditional festival'],
            ['September', 'Silver Week', 'Silver Week', 'Holiday activity'],
            ['November', 'Black Friday', 'Black Friday', 'E-commerce promotion'],
            ['December', 'Oseibo year-end gifting season', 'Oseibo', 'Gift purchasing'],
            ['December 25', 'Christmas', 'Christmas', 'Commercial occasion']
          ]
        }
      },
      {
        h: 'Read the local rhythm: Hatsuuri and Fukubukuro are different tasks',
        p: [
          'January contains three distinct checkpoints. Japanese New Year frames seasonal demand, Hatsuuri marks first-sale retail activity, and Fukubukuro centres on bundled or lucky-bag products with limited availability. A lucky bag may not allow item-by-item selection, so read the contents description, substitution or return terms and transport implications before treating it as ordinary replenishment.',
          'February and March form a connected gift sequence, making separate recipient, product and arrival-date lists useful. The Golden Week shipping schedule, Obon business period and September Silver Week require attention to holidays and operations as well as shopping. Summer Sale, Black Friday and December gifting then bring inventory and freight capacity back into the same decision.'
        ],
        note: { type: 'tip', text: 'Keep separate fields for the observance date, the retailer’s campaign window and the seller’s promised dispatch window. One date cannot describe all three.' }
      },
      {
        h: 'Manage fixed dates, month windows and variable holidays differently',
        p: ['The calendar deliberately uses different levels of date precision. Build an annually maintained worksheet with {{guide:annual-shopping-calendar-date-rules}}, then update it in this sequence.'],
        ol: [
          'Create fixed-date records first: February 14, March 14 and December 25 can be gift-use dates, each with a separate internal ordering deadline.',
          'Use month-only entries as reminders: do not turn Hatsuuri, Fukubukuro, Summer Sale, Black Friday or Oseibo into a specific campaign day before the organiser publishes it.',
          'Recheck holiday periods individually: Golden Week, the approximate Obon window and Silver Week require current business-holiday and logistics information.',
          'Before every order, replace the early plan with current stock, expected dispatch and warehouse-cutoff information.'
        ]
      },
      {
        h: 'Work backward from the gift date for cross-border ordering',
        p: [
          'Set the date on which the gift must be usable, then work backward through Japanese last-mile delivery and clearance, international transport, warehouse consolidation and dispatch, Chinese domestic delivery, and seller preparation. Use the current reference range for every stage and add a buffer. Gift wrapping, cards and personalisation belong in seller preparation, not in an afterthought after payment.',
          'Do not let one delayed seller hold every gift in a multi-shop order. Dispatch arrived parcels with near deadlines first and consolidate the remainder separately; {{guide:split-shipment-strategy}} explains how to assess that decision. If the remaining time cannot cover the full chain with a sensible buffer, buying an in-stock gift locally in Japan is more practical than removing all clearance and delivery allowance.'
        ]
      },
      {
        h: 'Check stock, gift boxes and restricted contents before payment',
        p: [
          'During Hatsuuri and Fukubukuro, establish whether the item is in stock, whether purchase limits apply and whether the contents are random. During Summer Sale and Black Friday, record the exact model and bundle at each shop so different accessory sets are not compared as identical products. Check route acceptance and destination import requirements for festival food, liquids, battery-powered gifts and fragile presentation boxes using {{guide:prohibited-items-list}} before paying.',
          'When stock is tight, protect the essential gift rather than filling one carton with more products. Ordinary clothing and household goods can share consolidation; fragile, sensitive or independently deadline-driven products need their own packaging, declaration and route assessment. Calculate the complete order with {{guide:shipping-budget-worksheet}} instead of looking only at the advertised item reduction.'
        ]
      },
      {
        h: 'Peak-season consolidation and Oseibo gift planning',
        p: [
          'Black Friday, Oseibo gift planning and Christmas sit close together. Seller dispatch, domestic warehouse arrivals, consolidation and international capacity can remain under pressure across the sequence. Record each actual tracking number and arrival status: orders placed in one campaign do not necessarily reach the warehouse together, and year-end gifts should not be scheduled using normal-season handling assumptions.',
          'Divide products into three groups: must arrive on a fixed date, can arrive within a month, and remains useful if late. Prioritise in-stock products and early dispatch for the first, consolidate by actual arrival for the second, and consider economy routing for the third. Use this calendar beside {{guide:global-shopping-festival-calendar}} to spot overlap with major Chinese sales, when seller stock and warehouse queues can peak at the same time.'
        ]
      }
    ],
    faq: [
      { q: 'Are Hatsuuri and Fukubukuro the same event?', a: 'No. They are separate January entries: Hatsuuri is first-sale retail activity, while Fukubukuro focuses on bundled lucky bags. Participation, sales windows and product terms are set by each organiser or shop for the year.' },
      { q: 'Can Silver Week reuse last year’s dates?', a: 'Do not carry them over automatically. Recheck the September holiday arrangement for the current year, then confirm the seller, warehouse and carrier operating schedules that affect your order.' },
      { q: 'What is the latest date to order an Oseibo gift from China?', a: 'There is no universal cutoff. Work backward from the actual gift-use date through seller preparation, domestic transport, warehouse handling, international transit, clearance and Japanese delivery, adding a buffer from current service information. Choose local stock when the remaining window is too short.' },
      { q: 'Can a Fukubukuro lucky bag be consolidated with other parcels?', a: 'First check its possible contents, volume, sensitive-goods implications and return terms. Ordinary durable goods may be consolidated; liquids, batteries or fragile contents require a route check and may warrant separate handling.' }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'split-shipment-strategy']
  }
};
