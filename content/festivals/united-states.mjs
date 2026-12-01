const zh = {
  slug: 'us-shopping-holiday-calendar',
  lang: 'zh',
  pillar: 'reverse',
  title: '美国购物节日历：全年促销、返校季与年末集运排期',
  h1: '美国购物节日历：从总统日、会员日到黑五和圣诞礼物',
  desc: '美国购物节日历覆盖总统日、独立日、亚马逊会员日、返校季、万圣节、感恩节、黑五、网络星期一与圣诞节，并提供跨境采购、库存和集运安排。',
  lead: '美国零售日历既有固定纪念日，也有按星期浮动的公共假日和由平台决定的商业活动。跨境买家若只记住黑五，会错过春夏的采购窗口，也容易低估返校季、年末礼物和集运高峰叠加后的处理时间。',
  takeaways: [
    '把固定日期、浮动星期一、感恩节关联日期和亚马逊会员日分开管理，商业活动以主办方当年公布为准。',
    '返校季库存与年末礼物的目标不同：前者围绕开学使用，后者围绕必到日期和分票出库。',
    '黑色星期五与网络星期一要连同卖家发货、仓库排队和国际运输一起评估，而不是只比较活动价。'
  ],
  sections: [
    {
      h: '美国全年购物节日历',
      p: ['下表完整保留全年12个节点及其类型。“国家节日”“商业促销”和“重点促销”用于区分采购背景，“全年重点”表示黑五与网络星期一需要优先配置预算和物流方案。亚马逊会员日等商业活动每年以主办方公布为准。'],
      table: {
        caption: '美国购物节日历总表',
        head: ['时间', '节日或活动', '英文名称', '类型'],
        rows: [
          ['2月第三个星期一', '总统日', "Presidents' Day", '国家节日'],
          ['2月14日', '情人节', "Valentine's Day", '商业节日'],
          ['5月最后一个星期一', '阵亡将士纪念日', 'Memorial Day', '国家节日'],
          ['7月4日', '美国独立日', 'Independence Day', '重点促销'],
          ['7月左右', '亚马逊会员日', 'Amazon Prime Day', '重点促销'],
          ['8—9月', '返校季', 'Back to School', '重点促销'],
          ['9月第一个星期一', '劳动节', 'Labor Day', '商业促销'],
          ['10月31日', '万圣节', 'Halloween', '特色节日'],
          ['11月第四个星期四', '感恩节', 'Thanksgiving', '重点促销'],
          ['感恩节次日', '黑色星期五', 'Black Friday', '全年重点'],
          ['黑五后第一个星期一', '网络星期一', 'Cyber Monday', '全年重点'],
          ['12月25日', '圣诞节', 'Christmas', '重点促销']
        ]
      }
    },
    {
      h: '先建立日期规则，再建立采购提醒',
      p: [
        '2月14日、7月4日、10月31日和12月25日可以设为固定年度提醒；总统日、阵亡将士纪念日、劳动节和感恩节按“第几个星期几”换算。黑五跟随感恩节次日，网络星期一跟随黑五后第一个星期一，三者应作为关联日期组更新。每年换算规则可统一参考{{guide:annual-shopping-calendar-date-rules}}。',
        '亚马逊会员日只按7月左右预留研究和库存窗口，不能把往届具体日期当成下一年日程。返校季采用8—9月的区间管理，因为采购、入住和课程开始时间可能不同。建议在电子日历中保留规则说明，在采购表中另填当年确认值，并为“购买”和“必须使用”分别设置提醒。'
      ]
    },
    {
      h: '春夏关注耐用品与返校，秋季为年末高峰做准备',
      p: [
        '总统日、阵亡将士纪念日、独立日和劳动节构成春夏到初秋的零售检查点，适合对照早已列出的家居、户外和换季需求。7月左右的亚马逊会员日属于平台商业活动，应单独核对参加商品、订单发货和库存变化。到了8—9月，返校季库存要按学生是否住校、课程用品清单和宿舍收货条件拆分，避免购买体积大却可在美国本地解决的重货。',
        '10月31日万圣节有明确的使用期限，服饰、装饰和派对用品若在节后到达，使用价值会明显下降。进入11月后，感恩节、黑五、网络星期一和圣诞节形成连续高峰，不宜再把所有采购留到一个周末完成。其他市场的同期节点可在{{guide:global-shopping-festival-calendar}}中对照，便于合并共用商品、分开地区专属礼物。'
      ]
    },
    {
      h: '年末集运要从收货日倒推，而不是从活动日顺推',
      p: [
        '先写礼物或季节性商品的使用日，再向前排列最终派送、清关与国际运输、仓库合单出库、国内到仓和卖家备货。每个订单记录现货或预售状态、预计发货说明、国内单号与是否允许替代。黑五和网络星期一的完整采购检查可结合{{guide:black-friday-shopping-guide}}，但实际包裹仍要逐个跟踪。',
        '活动后订单集中到仓时，一件迟发商品可能拖住整批礼物。把必须在万圣节前使用的商品、圣诞礼物和不急的补货分成不同批次；急用现货先出库，预售和定制商品另排。不要为了等待全部订单而忽略仓库保管期限，也不要把参考运输时长当成旺季固定到达日。'
      ]
    },
    {
      h: '用库存状态和礼物等级控制分票',
      p: [
        '把商品分成“必须有且必须准时”“需要但可以替代”“不急补货”三级。第一级优先现货、稳定规格和清晰收件地址，第二级预设替代颜色或型号，第三级才适合等待后续优惠。服饰核对尺码，电子产品核对电压、插头与售后条件，食品和动植物相关商品先查进口及承运要求。',
        '库存紧张时，先保护核心礼物，不因附带凑单商品反复取消整笔订单。仓库到件后根据照片和数量记录剔除错发或不适运商品，再按用途分票。{{guide:split-shipment-strategy}}可用于决定哪些包裹先行，敏感品与大件则应单独核对线路，避免它们影响普通礼物。'
      ],
      note: { type: 'tip', text: '把“优惠优先”与“到达优先”标成不同订单属性。前者可以等待补货，后者先锁定现货和出库批次。' }
    },
    {
      h: '用全年复盘减少下一年旺季等待',
      p: [
        '每轮采购结束后，把商品页、实际支付金额、卖家发货、到仓、合单、出库和签收日期串成记录。这样能看到延迟究竟来自缺货、国内转运、仓库排队还是清关派送，下一年便可针对薄弱环节提前行动。全年预算应包含商品、国内运费、国际运费、税费与加固，而不是只记录活动标签。',
        '采购清单还要保留放弃条件：配置不一致、体积重失去优势、礼物迟到后无使用价值，或商品不符合运输与进口要求时，就停止追加。常见风险品类可先查{{guide:prohibited-items-list}}。日期规则负责提醒，库存和出库记录负责执行，两者结合才是一份能真正指导跨境购买的美国日历。'
      ],
      ul: [
        '固定日、浮动日和关联日分别维护，不复制往届活动日期。',
        '返校用品按课程、住宿和实际体积决定国内寄送或本地购买。',
        '万圣节与圣诞礼物设置使用日、内部出库日和迟到预案。',
        '黑五订单按现货、预售、礼物等级和运输属性安排批次。',
        '活动后记录实际等待节点，更新下一年采购和库存策略。'
      ]
    }
  ],
  faq: [
    { q: '美国黑五和网络星期一的日期怎样更新最省事？', a: '先按11月第四个星期四确定感恩节，再依次计算感恩节次日和黑五后第一个星期一。把三者作为关联日期组维护，避免单独修改造成错位。' },
    { q: '亚马逊会员日可以直接沿用去年的日期吗？', a: '不适合。日历先保留7月左右的规划窗口，具体活动日期、参加商品和发货安排以主办方当年公布为准，再据此调整下单与集运计划。' },
    { q: '返校季用品和黑五礼物可以合成一票吗？', a: '先比较使用日期和运输属性。返校用品通常围绕开学使用，年末礼物有更晚但明确的使用日；若合票会让前者等待，或混有敏感品、大件，分批更便于控制。' }
  ],
  related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'black-friday-shopping-guide'],
  code: 'USONLY'
};

const en = {
  slug: 'us-shopping-holiday-calendar',
  lang: 'en',
  pillar: 'reverse',
  keyword: 'US shopping holiday calendar',
  keywords: ['Amazon Prime Day', 'Back to School inventory', 'Black Friday and Cyber Monday'],
  title: 'US Shopping Holiday Calendar: Sales, Back to School and Year-End Shipping',
  h1: 'US Shopping Holiday Calendar: From Presidents’ Day and Prime Day to Black Friday and Christmas',
  desc: 'A US shopping holiday calendar for Prime Day, Back to School, Black Friday, Cyber Monday and Christmas, with cross-border stock and consolidation planning.',
  lead: 'A US shopping holiday calendar mixes fixed observances, holidays defined by a weekday and commercial events controlled by an organiser. Cross-border buyers who remember only Black Friday miss useful spring and summer review points, and can underestimate what happens when Back to School demand, year-end gifts and consolidation queues overlap.',
  takeaways: [
    'Maintain fixed dates, movable Mondays, Thanksgiving-linked dates and Amazon Prime Day as different rule types; use the organiser’s current announcement for commercial events.',
    'Back to School inventory and year-end gifts need different schedules: one serves term readiness, while the other requires arrival deadlines and controlled shipment batches.',
    'Assess Black Friday and Cyber Monday together with seller dispatch, warehouse queues and international transport rather than comparing campaign prices alone.'
  ],
  sections: [
    {
      h: 'The complete US shopping holiday calendar',
      p: ['All 12 planning entries and their categories are retained below. “National holiday,” “commercial promotion” and “major sale” describe the buying context, while “annual peak” marks Black Friday and Cyber Monday for priority budget and logistics planning. Amazon Prime Day and other commercial activities follow the organiser’s current annual announcement.'],
      table: {
        caption: 'US shopping holiday calendar at a glance',
        head: ['Timing', 'Festival or event', 'English name', 'Type'],
        rows: [
          ['Third Monday in February', "Presidents' Day", "Presidents' Day", 'National holiday'],
          ['February 14', "Valentine's Day", "Valentine's Day", 'Commercial celebration'],
          ['Last Monday in May', 'Memorial Day', 'Memorial Day', 'National holiday'],
          ['July 4', 'Independence Day', 'Independence Day', 'Major sale'],
          ['Around July', 'Amazon Prime Day', 'Amazon Prime Day', 'Major sale'],
          ['August–September', 'Back to School', 'Back to School', 'Major sale'],
          ['First Monday in September', 'Labor Day', 'Labor Day', 'Commercial promotion'],
          ['October 31', 'Halloween', 'Halloween', 'Seasonal celebration'],
          ['Fourth Thursday in November', 'Thanksgiving', 'Thanksgiving', 'Major sale'],
          ['Day after Thanksgiving', 'Black Friday', 'Black Friday', 'Annual peak'],
          ['First Monday after Black Friday', 'Cyber Monday', 'Cyber Monday', 'Annual peak'],
          ['December 25', 'Christmas', 'Christmas', 'Major sale']
        ]
      }
    },
    {
      h: 'Build the date rules before creating shopping reminders',
      p: [
        'February 14, July 4, October 31 and December 25 can use recurring annual reminders. Presidents’ Day, Memorial Day, Labor Day and Thanksgiving require an ordinal-weekday calculation. Black Friday follows the day after Thanksgiving, and Cyber Monday follows the first Monday after Black Friday, so maintain the three as one linked group. The reusable calculation framework in {{guide:annual-shopping-calendar-date-rules}} keeps those relationships visible when a new year is prepared.',
        'Amazon Prime Day remains an around-July research and inventory window until the organiser publishes the current programme. Back to School is managed across August–September because purchasing, move-in and course start dates can differ. Keep the rule explanation in the calendar, enter the confirmed current-year value in the purchasing sheet and create separate reminders for buying and actual use. This distinction leaves enough room for transport tasks that a single holiday reminder would hide.'
      ]
    },
    {
      h: 'Use spring and summer for planned needs, then prepare for the autumn peak',
      p: [
        'Presidents’ Day, Memorial Day, Independence Day and Labor Day form retail checkpoints from late winter into early autumn. Use them to review an existing list of household, outdoor and seasonal needs. Amazon Prime Day around July is a platform-specific commercial event, so check participating products, dispatch arrangements and stock movement separately. For August–September, divide Back to School inventory by course requirements, residence arrangements and delivery acceptance; bulky products readily available in the US do not automatically belong in an international shipment.',
        'Halloween on October 31 has a firm use window. Costumes, decorations and party products lose much of their seasonal value if they arrive afterwards. Thanksgiving, Black Friday, Cyber Monday and Christmas then create a continuous year-end workload, making it unwise to reserve every purchase for one November weekend. {{guide:global-shopping-festival-calendar}} helps compare overlapping events in other markets, shared products that can travel together and destination-specific gifts that should remain on separate schedules.'
      ]
    },
    {
      h: 'Plan year-end consolidation backward from the delivery requirement',
      p: [
        'Write down the date on which a gift or seasonal item will be used, then work backward through final delivery, customs and international transport, warehouse consolidation and dispatch, domestic arrival and seller preparation. For every order, record whether it is in stock or presale, the stated dispatch arrangement, each domestic tracking number and whether a substitute is acceptable. {{guide:black-friday-shopping-guide}} adds a detailed campaign checklist, while the parcel record remains the operational source for what has actually shipped.',
        'When campaign orders arrive in waves, one late seller can hold every gift in a consolidated shipment. Separate products required for Halloween, Christmas gifts and flexible replenishment into different batches. Dispatch available time-sensitive goods first, and schedule presale or customised items independently. Track warehouse storage terms while waiting, and treat transit references as planning inputs rather than fixed peak-season arrival dates. A missed seller-dispatch stage cannot be repaired simply by selecting a faster international label at the end.'
      ]
    },
    {
      h: 'Use stock status and gift priority to control shipment splitting',
      p: [
        'Classify products as essential and time-sensitive, needed but replaceable, or flexible replenishment. Give the first group in-stock products, settled specifications and a complete delivery address. Define alternative colours or models for the second group, and let only the third group wait for a later promotion. Check clothing measurements, electrical voltage and plug requirements, and after-sales conditions. Review food, plant and animal-related products against import and carrier requirements before they enter a mixed shipment.',
        'When stock becomes tight, protect the core gift instead of repeatedly cancelling an entire order because an accessory or bundle filler changes. At the warehouse, use arrival photographs and quantity records to remove incorrect or unsuitable products before assigning batches by purpose. {{guide:split-shipment-strategy}} supports the decision about which parcels should depart first. Sensitive and oversized products need their own route checks so they do not create a shared delay for ordinary gifts.'
      ],
      note: { type: 'tip', text: 'Label orders as “offer-led” or “arrival-led.” The first can tolerate a stock wait; the second should prioritise available inventory and a defined outbound batch.' }
    },
    {
      h: 'Use year-round records to reduce next season’s waiting',
      p: [
        'After each buying cycle, connect the product listing and amount paid with seller dispatch, warehouse arrival, consolidation, international departure and delivery dates. This reveals whether delay came from stock, domestic transfer, warehouse queues or clearance and final delivery, allowing the next plan to address the actual bottleneck. The annual budget should include products, domestic freight, international freight, duties and taxes, and reinforcement rather than only a campaign label.',
        'Keep explicit stopping conditions in the shopping list: stop when the configuration differs, volumetric weight removes the advantage, a late gift would lose its purpose, or the product fails transport and import checks. {{guide:prohibited-items-list}} covers the initial category review. Date rules supply the reminders, while stock and dispatch records drive execution. Together they turn a US retail calendar into an operating plan for cross-border purchases instead of a collection of promotional headlines.'
      ],
      ul: [
        'Maintain fixed, movable and linked dates separately instead of copying previous campaign dates.',
        'Decide between shipping and local purchase for school supplies using course needs, residence conditions and parcel volume.',
        'Give Halloween and Christmas gifts a use date, internal dispatch target and late-arrival fallback.',
        'Batch Black Friday orders by stock status, gift priority and transport characteristics.',
        'Record actual waiting points after each campaign and update the next inventory and buying strategy.'
      ]
    }
  ],
  faq: [
    { q: 'What is the easiest way to update Black Friday and Cyber Monday each year?', a: 'Calculate Thanksgiving as the fourth Thursday in November, then set Black Friday to the following day and Cyber Monday to the first Monday after Black Friday. Maintain the three as one linked group.' },
    { q: 'Can last year’s Amazon Prime Day dates be reused?', a: 'Use around July as the planning window. Update the event dates, participating products and dispatch arrangements from the organiser’s current annual announcement before changing order and consolidation milestones.' },
    { q: 'Can Back to School supplies and Black Friday gifts share one shipment?', a: 'Compare their use dates and transport properties first. School supplies serve an earlier term-readiness target. If waiting for year-end gifts would delay them, or if sensitive and oversized goods are involved, separate batches provide clearer control.' }
  ],
  related: ['global-shopping-festival-calendar', 'annual-shopping-calendar-date-rules', 'black-friday-shopping-guide'],
  code: 'USONLY'
};

export default { zh, en };
