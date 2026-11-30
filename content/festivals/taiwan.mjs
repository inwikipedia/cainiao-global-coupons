export default {
  zh: {
    slug: 'taiwan-shopping-festival-calendar',
    lang: 'zh',
    pillar: 'reverse',
    code: 'TW8LLQ',
    title: '台湾购物节日历：春节、618、双11与礼物集运排期',
    h1: '台湾购物节日历：按节日需求安排下单、合单与收货',
    desc: '台湾购物节日历完整整理春节、情人节、520、618、双11、双12等节点，并说明浮动日期、礼物时效、库存与跨境集运排期。',
    lead: '台湾购物节既有春节、中秋等随农历变化的节点，也有 520、618、双11 等固定日期促销。对跨境买家而言，真正需要管理的是“活动开始—商家发货—包裹到仓—国际出库—当地派送”这条完整链路，而不是只记住节日当天。',
    takeaways: [
      '把春节和中秋节按当年农历日期重排，把 520、618、双11 等固定节点直接写入长期日历。',
      '双11集运排期要为入库、合单和国际运输分别留缓冲，不能用大促日代替收货截止日。',
      '礼物、节庆装饰和应景食品优先选择现货，并在购买前确认材质、成分和线路限制。'
    ],
    sections: [
      {
        h: '全年节日与促销日历',
        p: ['下表完整列出全年 13 个重点节点。固定日期可直接建立循环提醒；跨年度的农历春节、中秋节以及商业活动安排，则按当年节日日期和主办方公告更新。'],
        table: {
          caption: '台湾购物节日历总表',
          head: ['时间', '节日或活动', '英文名称', '类型'],
          rows: [
            ['1—2月', '农历春节', 'Lunar New Year', '重点促销'],
            ['2月14日', '情人节', "Valentine's Day", '商业节日'],
            ['5月第二个星期日', '母亲节', "Mother's Day", '商业节日'],
            ['5月20日', '520网络情人节', "520 Online Valentine's Day", '商业促销'],
            ['6月18日', '618年中购物节', '618 Shopping Festival', '重点促销'],
            ['8月8日', '父亲节', "Father's Day", '商业节日'],
            ['9月9日', '99购物节', '9.9 Sale', '电商促销'],
            ['9—10月', '中秋节', 'Mid-Autumn Festival', '重点促销'],
            ['10月10日', '双十节', 'Double Ten Day', '国家节日'],
            ['11月11日', '双11购物节', "11.11 Singles' Day", '全年重点'],
            ['11月', '黑色星期五', 'Black Friday', '电商促销'],
            ['12月12日', '双12购物节', '12.12 Sale', '重点促销'],
            ['12月25日', '圣诞节', 'Christmas', '商业节日']
          ]
        }
      },
      {
        h: '固定日期与浮动日期要分开管理',
        p: [
          '情人节、520、618、父亲节、99、双十节、双11和双12都有明确月日，可以一次性设置年度提醒。母亲节落在 5 月第二个星期日，春节和中秋节随农历变化，黑色星期五则按 11 月的活动节奏安排，这四类节点需要每年重新核对。',
          '建议建立两层日历：第一层只放节日日期，用来判断礼物和应景商品的使用时间；第二层放商家活动、预计发货、仓库截单和国际出库，用来执行采购。跨地区比较节点时可参考{{guide:global-shopping-festival-calendar}}，具体换算规则见{{guide:annual-shopping-calendar-date-rules}}。'
        ]
      },
      {
        h: '从收货日倒推下单与集运时间',
        p: [
          '先确定“最晚可用日”，再依次扣除当地派送、清关、国际运输、仓库合单、国内快递和商家备货时间。台湾618购物安排尤其要注意预售与现货的差异：同在 6 月 18 日付款，不代表两件商品会同日发出，也不代表它们会同时到仓。',
          '农历春节运输截单不是一个统一日期。卖家停止发货、国内快递减速、集运仓停止打包和国际线路截单可能先后发生，应分别记录。春节礼品要按最早环节提前启动，双11和双12则按高峰处理时间追加缓冲；重要礼物不要压在活动最后一波。'
        ],
        note: { type: 'tip', text: '日历里同时记录“活动日、预计发货日、预计到仓日、最晚出库日”，比只记促销开始时间更能控制跨境时效。' }
      },
      {
        h: '库存、预售与到仓不齐的处理',
        p: [
          '节庆商品常在活动前出现尺码、颜色或礼盒组合缺货。先锁定现货与核心礼物，再决定是否等待预售补充品。端午之外的通用日用品可以灵活补货，但中秋礼盒、圣诞装饰和生肖主题商品具有明确的使用窗口，延迟到货会直接降低价值。',
          '多店铺订单不要机械地等全部包裹到齐。核心礼物到仓后先核对数量和外观，若迟到商品不影响主礼物，可按{{guide:split-shipment-strategy}}拆成两票；若合并更合理，则先计算仓储期限与新增缓冲。每票都保留国内单号与入库记录的对应关系。'
        ]
      },
      {
        h: '不同节日的选品与时效重点',
        p: [
          '春节与中秋适合提前规划礼盒、家居装饰和聚会用品；情人节、520、母亲节和父亲节更依赖准确到货；618适合比较耐用品的真实需求；99、双11、黑色星期五和双12连续出现时，则要把采购预算与仓位容量一起管理。双十节作为国家节日，应与商业促销分开理解。',
          '食品礼盒先核对成分和保质期，液体、含电池商品、易碎摆件先确认线路与加固方案，具体筛查可看{{guide:prohibited-items-list}}。礼物需要保留完整包装时，下单前说明礼盒不可拆；需要减重时，则要区分销售包装与运输外箱，避免合单操作影响赠送体验。'
        ]
      },
      {
        h: '把年末高峰拆成可执行的计划',
        p: [
          '11 月至 12 月连续有大促和圣诞需求，最稳妥的方法是把商品分成“必须节前到”“可以节后到”“补货不着急”三组。第一组优先现货和更早出库，第二组可以利用促销合单，第三组避免为了凑活动挤占预算和仓储空间。',
          '最后把商品价、国内运费、国际运费、加固、仓储和可能税费放进同一张表，使用{{guide:shipping-budget-worksheet}}核算总成本。每次活动结束后记录实际发货和到仓用时，下一年就能用自己的订单数据调整缓冲，而不是套用他人的单一时效。'
        ]
      }
    ],
    faq: [
      { q: '台湾购物节最早应该何时开始准备？', a: '先按礼物最晚使用日倒推，而不是设一个通用提前天数。春节、中秋等应景礼物优先启动；双11等大促商品还要为商家发货和仓库排队增加缓冲。' },
      { q: '618、双11和双12可以合并成一次集运吗？', a: '只有包裹到仓时间相近、仓储期限允许且收货时间不紧急时才适合。跨越多场活动长期等货会增加仓储和延误压力，必要时分批发运更清晰。' },
      { q: '浮动日期应该怎样加入年度提醒？', a: '保留“母亲节为5月第二个星期日、春节与中秋按农历、黑色星期五按11月活动节奏”的规则，每年更新实际日期，再分别设置采购和出库提醒。' }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'shipping-budget-worksheet']
  },
  en: {
    slug: 'taiwan-shopping-festival-calendar',
    lang: 'en',
    pillar: 'reverse',
    code: 'TW8LLQ',
    keyword: 'Taiwan shopping festival calendar',
    keywords: ['Taiwan 618 shopping schedule', 'Double 11 consolidation planning', 'Lunar New Year shipping cutoff'],
    title: 'Taiwan Shopping Festival Calendar: Sales, Gift Deadlines and Consolidation',
    h1: 'Taiwan Shopping Festival Calendar: Plan Ordering, Consolidation and Delivery',
    desc: 'Use this Taiwan shopping festival calendar to plan Lunar New Year, 520, 618, Double 11 and Christmas orders, gift deadlines, stock and consolidation.',
    lead: 'A useful Taiwan shopping festival calendar covers more than the named day. Lunar New Year and Mid-Autumn Festival move with the lunar calendar, while 520, 618 and Double 11 have fixed dates. Cross-border buyers need to manage the entire chain from campaign opening and seller dispatch to warehouse arrival, international departure and local delivery.',
    takeaways: [
      'Reposition Lunar New Year and Mid-Autumn Festival each year, while adding 520, 618 and Double 11 to a recurring fixed-date calendar.',
      'Double 11 consolidation planning needs separate buffers for warehouse arrival, parcel combining and international transport; the sale date is not the delivery deadline.',
      'Prioritise in-stock gifts, decorations and seasonal food, then check materials, ingredients and route restrictions before purchase.'
    ],
    sections: [
      {
        h: 'The complete annual festival and sale calendar',
        p: ['The table preserves all 13 major dates and periods. Fixed dates can become recurring reminders. Lunar New Year, Mid-Autumn Festival and commercial campaign schedules should be refreshed each year using the relevant calendar and the organiser’s current announcement.'],
        table: {
          caption: 'Taiwan shopping festival calendar at a glance',
          head: ['Time', 'Festival or event', 'English name', 'Type'],
          rows: [
            ['January–February', '农历春节', 'Lunar New Year', 'Major promotional event'],
            ['14 February', '情人节', "Valentine's Day", 'Commercial holiday'],
            ['Second Sunday in May', '母亲节', "Mother's Day", 'Commercial holiday'],
            ['20 May', '520网络情人节', "520 Online Valentine's Day", 'Commercial promotion'],
            ['18 June', '618年中购物节', '618 Shopping Festival', 'Major promotional event'],
            ['8 August', '父亲节', "Father's Day", 'Commercial holiday'],
            ['9 September', '99购物节', '9.9 Sale', 'E-commerce promotion'],
            ['September–October', '中秋节', 'Mid-Autumn Festival', 'Major promotional event'],
            ['10 October', '双十节', 'Double Ten Day', 'National holiday'],
            ['11 November', '双11购物节', "11.11 Singles' Day", 'Annual headline event'],
            ['November', '黑色星期五', 'Black Friday', 'E-commerce promotion'],
            ['12 December', '双12购物节', '12.12 Sale', 'Major promotional event'],
            ['25 December', '圣诞节', 'Christmas', 'Commercial holiday']
          ]
        }
      },
      {
        h: 'Manage fixed and moving dates separately',
        p: [
          "Valentine's Day, 520, 618, Father's Day, 9.9, Double Ten Day, Double 11 and Double 12 all have clear month-and-day anchors suitable for recurring reminders. Mother's Day falls on the second Sunday in May. Lunar New Year and Mid-Autumn Festival follow the lunar calendar, while Black Friday belongs to the November campaign cycle. Those dates need an annual review.",
          'Build two calendar layers. The first contains the celebration itself and establishes when a gift or seasonal product must be usable. The second contains seller campaigns, expected dispatch, warehouse cutoffs and international departure. Use {{guide:global-shopping-festival-calendar}} to compare this sequence with other destinations and {{guide:annual-shopping-calendar-date-rules}} to maintain moving dates without carrying old annual dates forward.'
        ]
      },
      {
        h: 'Work backward from the delivery deadline',
        p: [
          'Start with the latest usable delivery date, then subtract local delivery, customs processing, international transport, warehouse consolidation, domestic delivery and seller preparation. A Taiwan 618 shopping schedule must distinguish presales from stocked goods: payment on 18 June does not mean two sellers dispatch on the same day, and separate domestic parcels may reach the warehouse several days apart.',
          'A Lunar New Year shipping cutoff is not one universal timestamp. Sellers stop dispatch, domestic couriers reduce service, consolidation warehouses close packing and international routes reach their final departures at different times. Record each one. Start festival gifts early enough for the first constraint in that chain, and add peak-processing buffers for Double 11 and Double 12 instead of relying on the final campaign wave.'
        ],
        note: { type: 'tip', text: 'Record the campaign day, expected seller dispatch, expected warehouse arrival and latest international departure. These four fields control a cross-border order more effectively than a sale-start reminder alone.' }
      },
      {
        h: 'Handle stock, presales and uneven parcel arrivals',
        p: [
          'Seasonal listings can run short of sizes, colours or gift-box configurations before the campaign. Secure stocked core gifts first, then decide whether supplementary presale products justify the wait. Everyday replenishment can remain flexible, but Mid-Autumn gift boxes, Christmas decorations and zodiac-themed products have a defined usage window that loses value after the celebration.',
          'Do not make every multi-seller order wait indefinitely for its last parcel. Once the main gift arrives, verify quantity and visible condition. If a late accessory is not essential, use {{guide:split-shipment-strategy}} to assess two dispatches. If combining still makes sense, calculate the storage window and additional buffer first. Keep each domestic tracking number linked to its warehouse arrival record throughout.'
        ]
      },
      {
        h: 'Match product selection to each occasion',
        p: [
          "Lunar New Year and Mid-Autumn Festival reward early planning for gift sets, home decorations and gathering supplies. Valentine's Day, 520, Mother's Day and Father's Day depend more heavily on precise arrival. Use 618 to assess genuine durable-goods needs. When 9.9, Double 11, Black Friday and Double 12 arrive in succession, manage cash and warehouse capacity alongside the product list. Double Ten Day is a national holiday and should be read separately from a commercial sale.",
          'Check ingredients and shelf life on food gift sets. Confirm route acceptance and protection for liquids, battery-powered products and fragile ornaments with {{guide:prohibited-items-list}}. When presentation matters, tell the warehouse to retain the gift box. When reducing billable weight matters, distinguish retail packaging from the protective outer carton so consolidation does not undermine the gift.'
        ]
      },
      {
        h: 'Turn the year-end peak into an executable plan',
        p: [
          'November and December combine successive sales with Christmas demand. Divide the list into products that must arrive before the occasion, products that can arrive afterwards and flexible replenishment. Buy the first group from available stock and dispatch it earlier. Consolidate the second group around suitable offers, and keep the third from consuming budget or storage merely to reach a campaign threshold.',
          'Put product cost, domestic delivery, international freight, reinforcement, storage and possible duties into one model using {{guide:shipping-budget-worksheet}}. After each event, record actual seller-dispatch and warehouse-arrival intervals. Those order records provide a destination-specific basis for next year’s buffers and are more useful than copying a single delivery estimate from another shopper.'
        ]
      }
    ],
    faq: [
      { q: 'How early should I prepare for Taiwan shopping festivals?', a: 'Work backward from the gift’s latest usable date rather than applying one universal lead time. Start seasonal Lunar New Year and Mid-Autumn gifts early, and add dispatch and warehouse-queue buffers to Double 11 purchases.' },
      { q: 'Can 618, Double 11 and Double 12 purchases share one consolidation?', a: 'Only when warehouse arrivals are close, storage terms allow the wait and the delivery deadline is flexible. Holding goods across several widely separated campaigns creates storage and delay pressure, so staged dispatch is often clearer.' },
      { q: 'How should moving dates be added to annual reminders?', a: "Retain the rules: Mother's Day is the second Sunday in May, Lunar New Year and Mid-Autumn Festival follow the lunar calendar, and Black Friday sits within the November cycle. Refresh the actual dates annually, then set separate procurement and departure reminders." }
    ],
    related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'shipping-budget-worksheet']
  }
};
