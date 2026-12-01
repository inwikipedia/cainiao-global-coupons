// 年度购物日历的日期规则：固定日、星期规则、历法日期与商业公告分别维护。
const zh = {
  slug: 'annual-shopping-calendar-date-rules',
  lang: 'zh',
  pillar: 'reverse',
  title: '年度营销活动日历怎么做：固定、浮动与购物节日期管理',
  h1: '年度营销日历日期管理：先分清规则，再填写2027日期',
  desc: '年度营销活动日历日期管理方法：区分固定日期、星期规则、农历与宗教历法、商业活动和数字购物节，建立2027年度可维护的全球活动表。',
  lead: '年度营销活动日历不是把去年的日期整体加一年。美国独立日可以直接填7月4日，美国感恩节要按星期规则计算，春节和开斋节要查相应历法，Amazon Prime Day则等待主办方公布。先给每个节点标注日期类型，后续排期才有可靠基础。',
  takeaways: [
    '固定日期、星期规则日期、农历或宗教历法日期、商业活动日期和数字购物节分别维护，不混用一种公式。',
    '2027年度表同时保存计算规则、年度日期、确认来源、复核人和版本，不只保存一个日历单元格。',
    '购物节名义日期固定，不代表预售、发货、仓库截止和国际配送窗口也固定。'
  ],
  sections: [
    {
      h: '五类日期必须采用五种维护规则',
      p: [
        '日期管理的第一步不是计算，而是分类。固定日期可以跨年复用；星期规则要先确定月份和第几个星期几；农历与宗教历法要查当年官方日历；商业活动以主办方公告为准；数字购物节保留固定名称，同时单列实际促销周期。',
        '下表完整对应年度清单中的注意事项。类型决定谁来确认、何时更新以及哪些下游任务可以自动生成。不要为了让表格看起来完整，用估算日期替代尚未公布的商业活动。'
      ],
      table: {
        caption: '年度购物日历的五类日期',
        head: ['日期类型', '清单中的例子', '年度维护方法'],
        rows: [
          ['固定日期', '美国独立日7月4日、澳大利亚EOFY 6月30日、俄罗斯国际妇女节3月8日', '每年沿用月日，另查当地休假与周末调休安排'],
          ['星期规则日期', '美国感恩节、母亲节、劳动节', '保存月份、第几周和星期几，再换算当年日期'],
          ['农历与宗教历法日期', '春节、中秋节、开斋节、屠妖节', '采用当年适用的官方日历与当地公告，不用公历简单顺延'],
          ['商业活动日期', 'Prime Day、Afterpay Day、Click Frenzy、Great Singapore Sale', '记录主办方当年公布的活动窗口和公告链接'],
          ['数字购物节日期', '6.6、9.9、10.10、11.11、12.12', '保留名称对应月日，另记录预热、正式期和返场周期']
        ]
      }
    },
    {
      h: '把日期规则转换为可复核的年度记录',
      p: [
        '固定日期字段保存“月+日”，同时增加公共假日和调休字段。例如7月4日始终是美国独立日的日期规则，但政府休假、商家营业和物流操作可能因星期位置出现不同安排。活动表中的纪念日和实际运营截止日因此应是两个字段。',
        '星期规则需要写成人和机器都能读懂的表达式，例如“11月第四个星期四”或“5月第二个星期日”。生成2027日期后，由市场负责人再核对官方日历。美国母亲节、澳大利亚母亲节、美国劳动节、加拿大劳动节和加拿大感恩节都不能从上一年直接平移。',
        '农历与宗教历法节点要按市场确认，不把春节、中秋节、开斋节和屠妖节都当作同一个公式。开斋节与Ramadan相连，Deepavali的年度日期也应采用当地官方安排。可在{{guide:singapore-shopping-festival-calendar}}和{{guide:malaysia-shopping-festival-calendar}}保留市场语境，再在年度主表记录最终确认值。'
      ]
    },
    {
      h: '建立2027年度全球营销日历的七个步骤',
      p: ['从空白表开始时，按以下顺序建立，避免先填日期再补规则造成返工：'],
      ol: [
        '**复制完整节点：**从{{guide:global-shopping-festival-calendar}}导入25个通用节点，并链接9个市场文章中的所有特有节日。',
        '**标注日期类型：**为每条记录选择固定、星期、历法、商业公告或数字购物节规则。',
        '**生成候选日期：**只自动计算有明确规则的节点；商业公告类保留待公布状态。',
        '**指定确认责任：**市场负责人确认当地日期，活动负责人确认促销窗口，物流负责人确认仓库与国际线路截止。',
        '**建立倒排时间线：**从顾客使用或收货日期向前分配素材、采购、卖家发货、国内运输、合单和国际配送。',
        '**设置复核节奏：**年初全面检查，季度滚动更新，大促前再次核对公告和运营截止。',
        '**保存版本与变更：**每次改日期都记录依据、修改人、修改时间和受影响的渠道，完成后归档当年结果。'
      ]
    },
    {
      h: '一张年度表至少要有这些字段',
      p: [
        '日期类型与年度日期分开存放，才能在下一年复用规则而不复用旧日期。公告链接和确认日期分开存放，才能知道“在哪查”和“何时最后检查”。对于跨时区团队，还要记录所用时区，避免9.9或黑五在活动开始时间上产生一天的误解。',
        '活动状态建议使用“规则已录入、候选日期已生成、市场已确认、主办方已公布、物流已确认、已归档”等明确阶段。状态名称不等于具体日期，任何尚未到确认阶段的商业活动都不应直接触发对顾客的送达承诺。'
      ],
      table: {
        caption: '年度活动表的最低字段组合',
        head: ['字段组', '建议字段', '控制的问题'],
        rows: [
          ['身份', '全球活动ID、市场、中文名、英文名、活动类型', '避免同名活动或地区特色活动被合并'],
          ['日期', '规则类型、规则表达式、2027日期、时区', '保证换算准确且可跨年复用'],
          ['依据', '官方日历或主办方链接、确认日期、复核人', '明确日期来源与更新责任'],
          ['执行', '预热开始、正式开始、结束、采购和发货截止', '区分名义节日与实际操作窗口'],
          ['变更', '版本、修改时间、影响渠道、归档结果', '让页面、广告与物流同步更新']
        ]
      }
    },
    {
      h: '促销日期与跨境交付日期要分开管理',
      p: [
        '活动页上的日期只回答“何时买”，不能回答“何时到”。对于从中国购买并寄往海外的订单，还要考虑卖家是否预售、国内快递何时到仓、多个包裹是否等待合单、国际线路何时截单，以及目的地清关和假日派送。每一项都应成为倒排计划中的独立节点。',
        '用{{guide:shipping-budget-worksheet}}记录成本，用{{guide:split-shipment-strategy}}处理现货与预售包裹的时间冲突。圣诞礼物或固定活动用品应先确定最晚使用日，再判断是否需要提前下单、分批出库或改在目的地购买，而不是把购物节当天当成物流起点。',
        '大型促销后可能出现集中入库，公共假日前后可能出现仓库和末端派送调整。{{guide:black-friday-cyber-monday-calendar}}和{{guide:spring-festival-shopping}}分别提供年底大促与春节场景的操作节奏；年度主表只需链接这些操作指南，不必把所有细节塞进日期单元格。'
      ]
    },
    {
      h: '发布前做一次日期与覆盖范围审计',
      p: ['年度日历发布前，由市场、活动和物流负责人共同完成以下检查：'],
      ul: [
        '**完整性：**9个市场的所有节日、当地特色活动、公共假日与促销节点均保留，跨家索引没有取代本地清单。',
        '**规则：**固定日、星期公式和历法类型无误，2027候选日期已按当年日历复核。',
        '**公告：**Prime Day、Afterpay Day、Click Frenzy和Great Singapore Sale记录最新主办方安排。',
        '**周期：**6.6、9.9、10.10、11.11和12.12分别列出预热、正式活动与返场时间，而非只有名称日期。',
        '**交付：**每个需要节前收货的项目都有卖家、国内运输、仓库、国际段和目的地派送的倒排节点。',
        '**同步：**主表、市场页面、素材、广告、邮件、客服话术和仓库通知使用同一版本。'
      ]
    }
  ],
  faq: [
    { q: '数字购物节每年日期固定，为什么仍需年度复核？', a: '6.6、9.9、10.10、11.11和12.12的名称对应固定月日，但平台可能调整预热、正式活动、返场和发货安排，因此实际运营周期仍需确认。' },
    { q: '2027年的Prime Day可以直接沿用2026日期吗？', a: '不可以。Prime Day属于主办方决定窗口的商业活动，应记录当年公告，再更新采购、内容和物流排期。' },
    { q: '公共假日和购物节应该放在同一张表里吗？', a: '可以放在同一主表并用类型区分。公共假日影响休假与物流，购物节影响销售与入库高峰，两者关联但不是同一概念。' }
  ],
  related: ['global-shopping-festival-calendar', 'japan-shopping-festival-calendar', 'malaysia-shopping-festival-calendar']
};

const en = {
  slug: 'annual-shopping-calendar-date-rules',
  lang: 'en',
  pillar: 'reverse',
  keyword: 'annual ecommerce calendar date management',
  keywords: ['fixed and floating holiday dates', 'shopping festival date rules', '2027 marketing calendar'],
  title: 'Annual Ecommerce Calendar Date Management for Fixed and Moving Events',
  h1: 'Annual Ecommerce Calendar Date Management: Resolve the Rule Before Entering 2027',
  desc: 'Learn annual ecommerce calendar date management for fixed dates, weekday formulas, lunar and religious calendars, commercial sales and numbered shopping festivals in 2027.',
  lead: 'Annual ecommerce calendar date management is not a matter of moving every 2026 entry forward by one year. US Independence Day retains July 4, US Thanksgiving requires a weekday formula, Lunar New Year and Hari Raya Aidilfitri follow their applicable calendars, and Amazon Prime Day waits for an organiser announcement. Classify the date before building the schedule.',
  takeaways: [
    'Maintain fixed dates, weekday-based dates, lunar or religious dates, commercial event windows and numbered shopping festivals as distinct categories.',
    'A 2027 marketing calendar needs the calculation rule, annual date, confirmation source, reviewer and version—not just one date cell.',
    'These shopping festival date rules recognise that a fixed event name does not make presale, dispatch, warehouse cutoffs or international delivery windows fixed.'
  ],
  sections: [
    {
      h: 'Five date types require five maintenance rules',
      p: [
        'The first step is classification, not calculation. Fixed dates can repeat across years; weekday rules need a month, ordinal week and weekday; lunar and religious dates need the current applicable official calendar; commercial events follow organiser announcements; numbered festivals retain their names while their operating windows are recorded separately.',
        'The table preserves every category in the annual checklist. The type determines who confirms the date, when it should be updated and which downstream tasks can be automated. Do not replace an unpublished commercial window with an estimate merely to make the spreadsheet look complete. This is the practical distinction between fixed and floating holiday dates and organiser-led promotions.'
      ],
      table: {
        caption: 'The five date categories in an annual shopping calendar',
        head: ['Date type', 'Examples from the list', 'Annual maintenance method'],
        rows: [
          ['Fixed date', 'US Independence Day on July 4, Australian EOFY on June 30, Russia’s International Women’s Day on March 8', 'Retain the month and day, then check local closures and weekend observance arrangements'],
          ['Weekday-rule date', 'US Thanksgiving, Mother’s Day and Labor Day', 'Store the month, ordinal week and weekday before calculating the current date'],
          ['Lunar or religious calendar date', 'Lunar New Year, Mid-Autumn Festival, Hari Raya Aidilfitri and Deepavali', 'Use the current applicable official calendar and local announcements rather than shifting a Gregorian date'],
          ['Commercial event date', 'Prime Day, Afterpay Day, Click Frenzy and Great Singapore Sale', 'Record the organiser’s current event window and announcement link'],
          ['Numbered shopping festival date', '6.6, 9.9, 10.10, 11.11 and 12.12', 'Retain the named month and day, then separately record warm-up, main-event and encore periods']
        ]
      }
    },
    {
      h: 'Turn each date rule into a reviewable annual record',
      p: [
        'For a fixed date, store the month and day separately from public-holiday and adjusted-closure fields. July 4 remains the rule for US Independence Day, but government observance, shop opening and logistics operations can vary with its position in the week. The commemorative date and the operational cutoff therefore belong in different fields.',
        'Write weekday formulas so both people and systems can interpret them: “the fourth Thursday in November” or “the second Sunday in May,” for example. After generating the 2027 date, have the market owner check it against the official calendar. US Mother’s Day, Australian Mother’s Day, US Labor Day, Canadian Labour Day and Canadian Thanksgiving cannot simply inherit the previous year’s day number.',
        'Confirm lunar and religious events by market rather than applying one formula to Lunar New Year, Mid-Autumn Festival, Hari Raya Aidilfitri and Deepavali. Hari Raya Aidilfitri is connected to Ramadan, while Deepavali requires the relevant local annual arrangement. Retain the market context in {{guide:singapore-shopping-festival-calendar}} and {{guide:malaysia-shopping-festival-calendar}}, then record the confirmed value in the annual master register.'
      ]
    },
    {
      h: 'Seven steps to build the 2027 global marketing calendar',
      p: ['When starting from a blank register, work in this order to avoid filling dates first and repairing the rules later:'],
      ol: [
        '**Copy the complete event set:** Import the 25 shared moments from {{guide:global-shopping-festival-calendar}} and link all distinctive holidays in the nine market articles.',
        '**Label the date type:** Assign fixed, weekday, calendar-based, organiser-announced or numbered-festival logic to every record.',
        '**Generate candidate dates:** Automate only rules with an explicit formula; leave commercial events awaiting the current announcement.',
        '**Assign confirmation ownership:** Market owners confirm local dates, campaign owners confirm sale windows, and logistics owners confirm warehouse and international-route cutoffs.',
        '**Build the backward timeline:** From the customer’s date of use or arrival, allocate creative work, procurement, seller dispatch, domestic delivery, consolidation and international transport.',
        '**Set the review cadence:** Run a full annual review, quarterly rolling updates and a final announcement and operational-cutoff check before each major sale.',
        '**Retain versions and changes:** For every date change, record the basis, editor, timestamp and affected channels, then archive the year’s outcome.'
      ]
    },
    {
      h: 'Minimum fields for a maintainable annual register',
      p: [
        'Keep the date rule and annual date in separate fields so the next cycle can reuse the rule without reusing an old date. Keep the announcement link separate from the confirmation date so the team knows both where to check and when the last check occurred. Distributed teams should also record the time zone, preventing a 9.9 or Black Friday launch from shifting by a day between markets.',
        'Use explicit states such as rule entered, candidate generated, market confirmed, organiser announced, logistics confirmed and archived. A status does not replace a date. A commercial event that has not reached its confirmation stage should not trigger a customer-facing arrival promise, even if provisional internal planning has started.'
      ],
      table: {
        caption: 'Minimum field set for the annual campaign register',
        head: ['Field group', 'Recommended fields', 'What it controls'],
        rows: [
          ['Identity', 'Global event ID, market, Chinese name, English name and event type', 'Prevents shared names or regional events from being merged incorrectly'],
          ['Date', 'Rule type, rule expression, 2027 date and time zone', 'Supports accurate conversion and reuse in later years'],
          ['Evidence', 'Official calendar or organiser link, confirmation date and reviewer', 'Clarifies the source and responsibility for updates'],
          ['Execution', 'Warm-up start, main start, end, purchasing cutoff and dispatch cutoff', 'Separates the named occasion from actual operating windows'],
          ['Change control', 'Version, edit time, affected channels and archived result', 'Keeps pages, advertising and logistics aligned']
        ]
      }
    },
    {
      h: 'Manage promotional dates separately from cross-border delivery',
      p: [
        'An event page answers when to buy, not when the order will arrive. A purchase from China delivered overseas also depends on seller presales, domestic courier arrival at the warehouse, whether multiple parcels wait for consolidation, international-route cutoffs, destination customs and holiday delivery capacity. Each belongs as a separate point in the backward schedule.',
        'Use {{guide:shipping-budget-worksheet}} for the cost record and {{guide:split-shipment-strategy}} when in-stock and presale parcels create a timing conflict. For Christmas gifts or products tied to a fixed occasion, establish the latest useful arrival date before deciding whether to order earlier, dispatch in batches or buy locally. The campaign day is not the beginning of the logistics timeline.',
        'Major sales can concentrate warehouse arrivals, while public holidays can alter warehouse and last-mile operations. {{guide:black-friday-cyber-monday-calendar}} and {{guide:spring-festival-shopping}} provide operating rhythms for year-end sales and Lunar New Year respectively. Link those playbooks from the annual register instead of forcing every operational detail into a date cell.'
      ]
    },
    {
      h: 'Audit dates and coverage before publication',
      p: ['Before publishing the annual calendar, have market, campaign and logistics owners complete this review together:'],
      ul: [
        '**Coverage:** Retain every holiday, distinctive local event, public holiday and promotion across the nine markets; the shared index does not replace local lists.',
        '**Rules:** Check fixed dates, weekday formulas and calendar types, then review generated 2027 candidates against the current calendar.',
        '**Announcements:** Record the latest organiser arrangements for Prime Day, Afterpay Day, Click Frenzy and Great Singapore Sale.',
        '**Periods:** Give 6.6, 9.9, 10.10, 11.11 and 12.12 separate warm-up, main-event and encore fields rather than only the date in the name.',
        '**Delivery:** Every item needed before an occasion has backward deadlines for the seller, domestic transport, warehouse, international leg and destination delivery.',
        '**Synchronisation:** The master register, market pages, creative assets, advertisements, email, customer-service wording and warehouse notices use the same version.'
      ]
    }
  ],
  faq: [
    { q: 'Why review numbered shopping festivals annually if their dates are fixed?', a: 'The names 6.6, 9.9, 10.10, 11.11 and 12.12 identify fixed month-and-day labels, but platforms can adjust warm-up, main-event, encore and dispatch arrangements, so the operating window still needs confirmation.' },
    { q: 'Can the 2027 Prime Day plan reuse the 2026 date?', a: 'No. Prime Day is an organiser-led commercial event. Record the current announcement and then update procurement, content and logistics schedules.' },
    { q: 'Should public holidays and shopping festivals share one register?', a: 'Yes, provided the type field distinguishes them. Public holidays affect closures and logistics, while shopping festivals affect sales and warehouse peaks; they interact but are not interchangeable.' }
  ],
  related: ['global-shopping-festival-calendar', 'japan-shopping-festival-calendar', 'malaysia-shopping-festival-calendar']
};

export default { zh, en };
