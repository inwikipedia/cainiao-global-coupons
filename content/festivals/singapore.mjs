export default {
  zh: {
    slug: 'singapore-shopping-festival-calendar',
    lang: 'zh',
    pillar: 'reverse',
    code: 'SG5BSE',
    title: '新加坡购物节日历：农历新年、大促与年末双日期',
    h1: '新加坡购物节日历：用全年节点安排跨境下单与集运',
    desc: '新加坡购物节日历覆盖农历新年、开斋节、新加坡大促、国庆、双日期大促、屠妖节与圣诞，并提供库存和集运排期。',
    lead: '新加坡的购物节奏由多元文化节庆、国家节日和电商双日期促销共同构成。从中国网购寄往新加坡时，1—2月可能同时遇到中国供应链春节减速，9月以后则连续出现多个大促和礼赠节点。有效计划不是追逐每一个活动，而是把浮动节日、现货情况、集运入库和最终使用日放进同一张时间表。',
    takeaways: [
      '农历新年、开斋节和屠妖节按当年日期更新，不能直接照搬上一年的日历。',
      '国庆日与双日期名称是规划锚点，不等于所有商家都参加或都在同一天开始活动。',
      '9.9、10.10、11.11、黑色星期五、12.12与圣诞应合并评估库存和物流压力。'
    ],
    sections: [
      {
        h: '新加坡全年购物节日历',
        p: ['下表逐项列出固定日、月份范围和“左右”所表示的浮动窗口。类型反映节日或活动的主要规划含义；商业活动的实际周期、参与商家与规则，每年以主办方公布为准。'],
        table: {
          caption: '新加坡购物、礼赠与文化节日总表',
          head: ['时间', '节日或活动', '英文名称', '类型'],
          rows: [
            ['1—2月', '农历新年', 'Chinese New Year', '重点促销'],
            ['3—4月左右', '开斋节', 'Hari Raya Aidilfitri', '重点促销'],
            ['6—7月', '新加坡大促', 'Great Singapore Sale', '重点促销'],
            ['8月9日', '新加坡国庆日', 'National Day', '国家节日'],
            ['9月9日', '9.9购物节', '9.9 Sale', '电商促销'],
            ['10月10日', '10.10购物节', '10.10 Sale', '电商促销'],
            ['10—11月', '屠妖节', 'Deepavali', '传统节日'],
            ['11月11日', '双11购物节', "11.11 Singles' Day", '重点促销'],
            ['11月', '黑色星期五', 'Black Friday', '电商促销'],
            ['12月12日', '双12购物节', '12.12 Sale', '重点促销'],
            ['12月25日', '圣诞节', 'Christmas', '商业节日']
          ]
        }
      },
      {
        h: '新加坡大促规划要与本地节庆节奏配合',
        p: [
          '年初以农历新年礼赠和备货为起点，随后进入开斋节相关的赠礼与家庭消费窗口。新加坡大促规划可放在年中清单里，适合复核耐用品、家居和服饰需求；8月9日国庆日是国家节日，是否出现零售活动由具体商家决定，不能把它直接等同于统一大促。',
          '9月以后，双日期促销与传统节庆、年末赠礼交替出现。屠妖节首先是传统节日，采购应围绕真实礼赠和使用需要；11.11、黑色星期五与12.12则是电商和零售节点。把宗教文化节日与商业促销分开记录，才能避免只按折扣安排采购。'
        ],
        note: { type: 'tip', text: '年度表中增加“文化或国家意义”和“本次购买目标”两列，防止把每个日期都处理成同一种促销任务。' }
      },
      {
        h: '固定日与浮动日：建立两层年度提醒',
        p: ['固定日期用于提前建立提醒，浮动日期则等待当年可靠日历或主办方信息。可以用{{guide:annual-shopping-calendar-date-rules}}设置维护规则，并保留两层日期。'],
        ol: [
          '第一层记录日历锚点：8月9日、9月9日、10月10日、11月11日、12月12日和12月25日可预先建立。',
          '第二层处理浮动窗口：农历新年、开斋节和屠妖节按当年日期更新，不从旧文章复制具体日。',
          '商业活动另设活动期字段：新加坡大促和黑色星期五的月份提示，不代替主办方公布的开始与结束时间。',
          '最后添加物流字段：卖家发货、到仓、合单出库和礼物使用日各自独立，不能共用一个“截止日期”。'
        ]
      },
      {
        h: '开斋节礼物寄送：从使用日倒推完整链路',
        p: [
          '开斋节礼物寄送、农历新年礼品和圣诞订单都应从实际使用日倒推。依次安排新加坡派送与清关、国际运输、集运仓处理和出库、中国国内配送、卖家备货；食品、化妆品、液体或含电池商品还要在购买前确认线路与进口要求，具体检查可参照{{guide:prohibited-items-list}}。',
          '如果礼物有包装、定制或多店铺配套需求，把这些工作计入卖家和仓库处理时间。一个包裹晚到仓时，先判断能否把已齐的礼物发出，而不是让所有订单一起错过使用日。分票不仅增加操作，也会改变总运费，应结合{{guide:split-shipment-strategy}}比较。'
        ]
      },
      {
        h: '9.9与11.11到货规划：不要把下单日当作发货日',
        p: [
          '9.9与11.11到货规划的核心是分别跟踪订单。促销商品可能分仓、拆单或延后发货，同一购物车也会生成多个国内包裹。为每个实际快递单号做到仓预报，记录商品数量、入库照片和是否缺件，等关键包裹齐套后再决定合单。',
          '库存管理要早于活动开始：先确定必须购买的规格和可接受替代品，活动当天只看实际结算和卖家发货说明。为凑门槛加入不需要的商品会增加体积重和分拣工作；商品价、国际运费、加固和潜在仓储成本可统一放入{{guide:shipping-budget-worksheet}}。'
        ]
      },
      {
        h: '年末连续高峰：按礼物期限分批出库',
        p: [
          '9.9、10.10、11.11、黑色星期五和12.12名称不同，但卖家、国内快递和集运仓可能持续处于高负荷状态。圣诞礼物又紧接12.12，不能把12.12当作为跨境圣诞订单预留充足的默认下单点。每个订单都应以自己的使用日和当前全链路时效判断。',
          '将商品分为“圣诞前必须使用”“节后可收”“无固定期限”三组，分别安排快线、常规合单或经济方案。中国国内促销与当地礼赠季重叠时，还要提前询问现货和仓库处理能力。把本日历与{{guide:global-shopping-festival-calendar}}对照，可识别供应链和目的地高峰重合的时段。'
        ]
      }
    ],
    faq: [
      { q: '农历新年、开斋节和屠妖节能提前填好具体日期吗？', a: '可以提前建立月份窗口和准备任务，但具体日期应按当年可靠日历及主办机构信息更新。安排礼物时，还要另外核对卖家和物流日程。' },
      { q: '新加坡国庆日一定有统一促销活动吗？', a: '国庆日是国家节日，不等于统一零售活动。是否促销、活动时间和参与品类由具体商家或主办方公布，采购计划应以实际需要为主。' },
      { q: '等到12.12下单，圣诞前一定能收到跨境包裹吗？', a: '不能用这个假设排期。12.12与圣诞相距很近，中间还包括卖家发货、国内到仓、合单、国际运输、清关和派送。重要礼物应更早准备，期限过近时优先本地现货。' },
      { q: '多个双日期促销的包裹适合全部等到一起合单吗？', a: '不一定。等待过久会增加仓储和错过使用日的风险。按实际到仓和礼物期限分批，先比较增加的一票运费与等待成本，再决定。' }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'shipping-budget-worksheet']
  },
  en: {
    slug: 'singapore-shopping-festival-calendar',
    lang: 'en',
    pillar: 'reverse',
    code: 'SG5BSE',
    keyword: 'Singapore shopping festival calendar',
    keywords: ['Great Singapore Sale planning', 'Hari Raya gift shipping', '9.9 and 11.11 delivery planning'],
    title: 'Singapore Shopping Festival Calendar: Cultural Events, Sales and Shipping',
    h1: 'Singapore Shopping Festival Calendar: Plan Cross-Border Orders Around the Whole Year',
    desc: 'A Singapore shopping festival calendar for Chinese New Year, Hari Raya, the Great Singapore Sale, double-day events, Deepavali, Christmas and consolidation planning.',
    lead: 'This Singapore shopping festival calendar brings multicultural observances, a national holiday and e-commerce double-day events into one operating plan. For orders from Chinese stores delivered to Singapore, the January–February window can overlap with a Chinese supply-chain slowdown, while September onward contains repeated sales and gift deadlines. The objective is not to chase every campaign; it is to coordinate variable dates, stock, warehouse arrivals and the day each product must be used.',
    takeaways: [
      'Update Chinese New Year, Hari Raya Aidilfitri and Deepavali from the current-year calendar instead of copying last year’s dates.',
      'National Day and double-day labels are planning anchors, not evidence that every merchant participates or starts a campaign on that day.',
      'Assess stock and logistics across 9.9, 10.10, 11.11, Black Friday, 12.12 and Christmas as one sustained peak sequence.'
    ],
    sections: [
      {
        h: 'The complete Singapore shopping festival calendar',
        p: ['Every fixed date, month range and approximate window is listed separately. The type column captures the event’s main planning role. Organisers publish the actual duration, participating merchants and terms of commercial campaigns each year.'],
        table: {
          caption: 'Singapore retail, gifting and cultural checkpoints',
          head: ['Time', 'Festival or event', 'English name', 'Type'],
          rows: [
            ['January–February', 'Chinese New Year', 'Chinese New Year', 'Major promotion'],
            ['Around March–April', 'Hari Raya Aidilfitri', 'Hari Raya Aidilfitri', 'Major promotion'],
            ['June–July', 'Great Singapore Sale', 'Great Singapore Sale', 'Major promotion'],
            ['August 9', 'National Day of Singapore', 'National Day', 'National holiday'],
            ['September 9', '9.9 Sale', '9.9 Sale', 'E-commerce promotion'],
            ['October 10', '10.10 Sale', '10.10 Sale', 'E-commerce promotion'],
            ['October–November', 'Deepavali', 'Deepavali', 'Traditional festival'],
            ['November 11', "11.11 Singles' Day", "11.11 Singles' Day", 'Major promotion'],
            ['November', 'Black Friday', 'Black Friday', 'E-commerce promotion'],
            ['December 12', '12.12 Sale', '12.12 Sale', 'Major promotion'],
            ['December 25', 'Christmas', 'Christmas', 'Commercial occasion']
          ]
        }
      },
      {
        h: 'Great Singapore Sale planning must fit the local cultural rhythm',
        p: [
          'The year opens with Chinese New Year gifting and stock preparation, followed by the Hari Raya gift and household-purchase window. Great Singapore Sale planning belongs in a mid-year review of durable goods, homeware and clothing needs. August 9 is National Day, a national observance; individual merchants decide whether to run retail activity, so it should not be treated as a universal sale.',
          'From September, double-day promotions alternate with traditional observances and year-end gifting. Deepavali is first a traditional festival, and purchases should follow genuine gift or household needs. The 11.11, Black Friday and 12.12 entries are e-commerce or retail checkpoints. Recording cultural significance separately from commercial activity prevents every date from becoming the same discount-driven task.'
        ],
        note: { type: 'tip', text: 'Add “cultural or national meaning” and “purchase objective” columns to the annual sheet so each event receives the right kind of preparation.' }
      },
      {
        h: 'Fixed and variable dates need two layers of reminders',
        p: ['Fixed dates support advance reminders, while variable observances require current-year calendar or organiser information. Use {{guide:annual-shopping-calendar-date-rules}} to maintain both layers without collapsing them into one date.'],
        ol: [
          'Create calendar anchors first for August 9, September 9, October 10, November 11, December 12 and December 25.',
          'Update the variable windows for Chinese New Year, Hari Raya Aidilfitri and Deepavali each year rather than copying a specific day from an old article.',
          'Give commercial activity its own campaign-window field: the month cues for Great Singapore Sale and Black Friday do not replace organiser-published start and end dates.',
          'Add separate logistics fields for seller dispatch, warehouse arrival, consolidated dispatch and gift use; they should never share one generic cutoff.'
        ]
      },
      {
        h: 'Hari Raya gift shipping starts with the required-use date',
        p: [
          'Hari Raya gift shipping, Chinese New Year presents and Christmas orders all require a backward plan from actual use. Sequence Singapore delivery and clearance, international transport, warehouse handling and dispatch, Chinese domestic delivery, and seller preparation. Before buying food, cosmetics, liquids or battery-powered products, confirm route acceptance and import requirements using the checks in {{guide:prohibited-items-list}}.',
          'Include gift wrapping, personalisation and multi-seller coordination in seller and warehouse processing time. If one parcel arrives late, decide whether the complete gifts already at the warehouse should leave rather than allowing every order to miss its occasion. Splitting adds handling and changes total freight, so compare the arrangement with {{guide:split-shipment-strategy}} before submitting it.'
        ]
      },
      {
        h: '9.9 and 11.11 delivery planning: order day is not dispatch day',
        p: [
          'The core of 9.9 and 11.11 delivery planning is order-level tracking. Promotional goods can ship from different locations, be divided into several parcels or be dispatched later. One checkout can therefore create multiple domestic deliveries. Pre-alert every actual tracking number, record quantities and arrival photographs, and decide when the essential items are complete enough to consolidate.',
          'Stock planning starts before the campaign: specify the required configuration and acceptable alternatives, then review the actual checkout total and dispatch statement on the day. Unwanted products added to reach a threshold increase volumetric weight and sorting work. Put products, international freight, reinforcement and possible storage into {{guide:shipping-budget-worksheet}} before accepting the basket.'
        ]
      },
      {
        h: 'The year-end peak: release shipments by gift deadline',
        p: [
          'The names 9.9, 10.10, 11.11, Black Friday and 12.12 describe distinct checkpoints, but sellers, domestic couriers and warehouses can remain under sustained pressure across them. Christmas follows 12.12 closely, so 12.12 is not a default cross-border ordering date with ample Christmas allowance. Judge each order from its own use date and the current end-to-end schedule.',
          'Group products into must arrive before Christmas, can arrive afterward, and has no fixed deadline. Assign faster handling, ordinary consolidation or an economy option accordingly. Where Chinese sales overlap with the local gift season, confirm stock and warehouse processing early. Compare this calendar with {{guide:global-shopping-festival-calendar}} to identify periods when supply-origin and destination peaks coincide.'
        ]
      }
    ],
    faq: [
      { q: 'Can exact dates for Chinese New Year, Hari Raya and Deepavali be entered years in advance?', a: 'Create the month window and preparation tasks early, but update the exact date from the current-year calendar and relevant organiser information. Gift plans also need separate seller and logistics schedules.' },
      { q: 'Does Singapore National Day always have a unified sale?', a: 'National Day is a national observance, not a unified retail campaign. Individual merchants or organisers decide whether to run promotions, when they operate and which categories participate.' },
      { q: 'Will a cross-border order placed on 12.12 arrive before Christmas?', a: 'Do not build the plan on that assumption. Seller dispatch, domestic arrival, consolidation, international transport, clearance and delivery all sit between the two dates. Prepare important gifts earlier and choose local stock when the window is too short.' },
      { q: 'Should parcels from several double-day sales all wait for one consolidation?', a: 'Not necessarily. A long wait can add storage exposure and miss a use date. Compare the cost of another shipment with the waiting cost, then release batches according to actual arrival and gift deadlines.' }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'shipping-budget-worksheet']
  }
};
