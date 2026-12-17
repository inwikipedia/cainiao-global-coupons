import { SOURCES } from '../content/sources.mjs';

const pages = {
  tracking: ['物流状态解析', 'Tracking statuses'],
  problems: ['集运异常处理', 'Shipping problems'],
  restrictions: ['禁运与敏感品筛查', 'Restricted items'],
};

// Each entry has a bilingual label, search aliases, localized advice and an optional guide.
const tracking = [
  [['已创建面单', 'Label created'], '已生成运单 待揽收 shipment information received pre transit',
    ['系统已收到寄件信息，不等于承运商已拿到实物。先向发件方确认交接时间，并核对单号。',
     'The carrier has shipment details but may not have the parcel yet. Confirm handoff and the tracking number with the sender.']],
  [['已揽收', 'Picked up'], '已收件 揽件 collected accepted by carrier pickup successful',
    ['承运方已接收包裹。先核对这是国内件还是国际件，再查看下一个分拣或转运节点。',
     'The carrier has accepted the parcel. Check which leg the number belongs to and watch for the next sorting or transfer scan.']],
  [['已入库', 'Received at warehouse'], '仓库签收 上架 待合单 warehoused arrived at warehouse',
    ['仓库已登记包裹，还没有发往海外。核对包裹清单，确认是否需要合单，并查看保管期限。',
     'The warehouse has logged the parcel. It has not shipped overseas yet. Check your parcel list, consolidation options and storage deadline.']],
  [['已出库 / 已交运', 'Dispatched / Handed over to carrier'], '交接 departed warehouse handed over to airline',
    ['包裹已从仓库发出，不代表航班或船只已经出发。用国际单号查询；如超过线路参考时效，请集运客服核对交接记录。',
     'The parcel has left the warehouse, but the flight or vessel may still be pending. Check the international tracking number. If the route estimate has passed, ask the consolidator to verify handoff.']],
  [['国际段运输中', 'In transit'], '转运中 在途 运输途中 international transit international transport linehaul',
    ['包裹在国际运输或转运途中，中转点不一定都有扫描。记下最后更新时间，对照所选线路的参考时效。',
     'The parcel is moving between hubs. Not every stop produces a scan. Note the last update and compare elapsed time with the estimate for your route.']],
  [['抵达目的地', 'Arrived at destination country'], '到达目的国 到港 arrived at destination airport arrival at destination',
    ['抵达目的地枢纽后仍可能需要清关和交接。查看是否已有本地派送单号。',
     'The parcel has reached a destination hub. Customs processing and carrier handoff may still be pending. Look for a local tracking number.']],
  [['清关中', 'Customs clearance in progress'], '海关 查验 清关异常 补资料 held by customs customs inspection pending clearance',
    ['包裹正在办理海关手续。查看订单、邮件和短信是否有补件通知；有要求时先向承运方核实，再按通知提交。',
     'Customs processing is underway. Check your order, email and texts for document requests. Verify any request with the carrier before submitting documents.'], 'customs-documents'],
  [['已完成清关', 'Customs clearance completed'], '清关完成 海关放行 customs cleared released from customs',
    ['放行后通常还需转交本地承运商。查看是否有新的单号，不要把放行当作签收。',
     'Customs release is not a delivery scan. Check for a new tracking number for the local leg.']],
  [['派送中', 'Out for delivery'], '末端 配送中 投递中 local carrier last mile',
    ['包裹已进入本地派送环节。查看本地单号和派送通知，保持电话畅通；如需自提，确认地点和取件期限。',
     'The local carrier is handling delivery. Check the local tracking number and notices, keep your phone available and confirm any pickup location and deadline.']],
  [['派送未成功', 'Delivery attempt failed'], '派送失败 投递失败 delivery unsuccessful failed delivery attempted delivery',
    ['核对地址、门禁和联系方式，通过末端承运商官方渠道确认再次派送或自提安排。',
     'Verify the address, access instructions and contact details. Arrange redelivery or collection directly with the local carrier.']],
  [['等待自提', 'Available for pickup'], '自提点 快递柜 ready for collection ready for pickup',
    ['核对取件网点、营业时间、取件凭证及保管期限。不要公开取件码。',
     'Check the collection point, opening hours, identification requirements and pickup deadline. Keep pickup codes private.']],
  [['退回发件人', 'Return to sender'], '退件 原路退回 returned to sender returning to sender',
    ['向承运商确认退回原因和退回地址，再联系对应发件方。国际段发件方可能是集运仓。',
     'Confirm the reason and return address with the carrier before contacting the sender. For international shipping the sender may be the warehouse.']],
  [['已签收', 'Delivered'], '妥投 已送达 代收 signed for received by recipient',
    ['先看是哪一段的单号。国内件签收可能只是到达集运仓；末端件签收则要核对签收人或代收点。',
     'Check which number you are tracking. Domestic delivery may only mean arrival at the consolidation warehouse. For final delivery, check who signed or which pickup point received it.'], 'delivery-and-signing'],
];

const problems = [
  [['国内快递已签收，仓库却查不到', 'Domestic tracking says delivered, but the parcel is missing from my account'], '未入库 预报 签收未入库 warehouse missing',
    ['核对国内单号、仓库地址和会员识别码，查看签收人。请卖家提供面单底单，连同签收记录交给仓库查件。',
     'Check the domestic number, warehouse address, member ID and signature. Ask the seller for the shipping label and send it with the delivery record to the warehouse.'], 'parcel-arrival-notice'],
  [['入库重量或运费不对', 'The weight or shipping charge looks wrong'], '体积重 计费重 dimensions volumetric weight',
    ['先区分实重和体积重，再对照线路计费规则。尺寸或重量有出入时，保存费用截图，请仓库复称并核对外箱尺寸。',
     'Compare actual and volumetric weight against the route’s billing rules. Save the fee breakdown and ask the warehouse to reweigh the parcel and check the box dimensions.'], 'weight-and-billing-rules'],
  [['已入库，迟迟没有发出', 'My parcel is still at the warehouse'], '未出库 合单 付款 storage dispatch payment',
    ['确认包裹已加入合单、打包完成且运费已支付。把合单号和当前状态发给仓库，询问还有哪一步未完成，并核对保管期限。',
     'Check that the parcel is included in the shipment, packing is complete and freight is paid. Give the warehouse the consolidation order number and status. Ask what is pending and check the storage deadline.'], 'combine-parcels'],
  [['线路拒收，包裹还在仓库', 'The route rejected an item at the warehouse'], '敏感货 禁运 退货 rejected restricted return',
    ['暂停合单，向仓库确认拒收的商品和原因。若不能寄，先与卖家确认退货地址，再向仓库询问退回流程和费用。',
     'Pause consolidation and ask the warehouse which item was rejected and why. If it cannot ship, confirm the return address with the seller and ask the warehouse about the return process and fees.'], 'return-and-exchange-warehouse'],
  [['出库后轨迹不更新', 'Tracking stopped after dispatch'], '卡住 停滞 延误 no updates stuck delayed',
    ['改用国际单号查询，核对最后扫描地点和时间。超过线路参考时效后，带上国内和国际单号、轨迹截图，请集运客服发起查询。',
     'Use the international number and note the last scan location and time. If the route estimate has passed, give the consolidator both tracking numbers and a screenshot and request an investigation.'], 'track-international-parcel'],
  [['清关卡住或收到补件通知', 'Customs is waiting or has requested documents'], '海关 申报 customs clearance held',
    ['联系承运方清关团队核实缺少的材料。按要求准备订单、付款凭证和商品说明，通过确认的渠道提交，避免重复提交。',
     'Ask the carrier’s clearance team what is missing. Gather the requested order details, payment records and item descriptions. Submit once through the verified channel.'], 'customs-documents'],
  [['显示已送达，但没收到', 'Marked delivered but not received'], '已签收 未收到 丢件 missing lost',
    ['核对本地派送记录、签收人和代收点。仍找不到时，用本地单号向末端派送商索取签收凭证，并把查询记录留给集运客服。',
     'Check the local delivery record, recipient and pickup point. If the parcel is still missing, ask the local carrier for proof of delivery using the local number. Save the response for the consolidator.'], 'delivery-and-signing'],
  [['外箱破损或少件', 'The parcel is damaged or items are missing'], '理赔 赔偿 damage claim',
    ['拆箱前拍下外箱和面单，连续记录开箱过程，保留包装和订单凭证。尽快联系派送商和集运客服，核对申报期限和所需证据。',
     'Photograph the box and label before opening. Record the unboxing and keep the packaging and order records. Contact the carrier and consolidator promptly to check claim deadlines and evidence requirements.'], 'insurance-and-claims'],
];

const restrictions = [
  [['电池、充电宝与带电设备', 'Batteries, power banks and battery-powered devices'], '锂电池 电子产品 lithium battery electronics',
    ['说明电池类型、规格以及是单独寄送还是装在设备内。向承运方核对所选线路的收寄、包装和申报要求。',
     'Specify the battery type, specifications and whether it ships separately or inside a device. Check acceptance, packing and declaration requirements for that route with the carrier.'], 'declare-sensitive-goods'],
  [['液体、喷雾与含酒精产品', 'Liquids, aerosols and products containing alcohol'], '化妆品 香水 cosmetics perfume spray',
    ['提供成分表、每瓶容量、数量和包装形式。请客服核对易燃、泄漏或压力容器方面的限制，不能只按“日用品”判断。',
     'Share the ingredients, volume per container, quantity and packaging. Ask about flammability, leaks and pressurized containers rather than relying on a general household product label.'], 'sensitive-goods-channels'],
  [['食品、肉类与乳制品', 'Food, meat and dairy'], '零食 奶粉 snacks milk powder',
    ['查看配料表，标明肉类、乳制品等成分及产地。先查目的地食品进口和检疫要求，再核实线路是否接收这类食品。',
     'Check the ingredients and origin, especially for meat and dairy. Review destination food import and quarantine requirements, then confirm the route accepts that specific food.'], 'food-shipping-options'],
  [['药品与保健品', 'Medicines and supplements'], '处方药 维生素 medication vitamins prescription',
    ['列出有效成分、用途和数量，核对目的地药品监管部门的要求。先确认是否需要处方或其他材料，再问承运方。',
     'List active ingredients, intended use and quantity. Check with the destination medicines authority about prescriptions or other documents, then ask the carrier.']],
  [['种子、土壤与动植物', 'Seeds, soil, plants and animals'], '检疫 生物安全 quarantine biosecurity',
    ['说明物种、来源和是否带土，先向目的地检疫部门核实准入和证明要求。要求不明时暂不寄送。',
     'Identify the species, origin and any soil present. Check eligibility and certificates with the destination quarantine authority. Hold the shipment if requirements are unclear.']],
  [['刀具、激光与无线电设备', 'Blades, lasers and radio equipment'], '刀具 管制器具 knives tools',
    ['准备型号、用途和技术参数，核对目的地对该类器具的管制要求，再向承运方确认具体型号是否收寄。',
     'Gather the model, intended use and technical specifications. Check destination controls for that equipment and ask the carrier about the exact model.']],
  [['疑似仿冒品牌商品', 'Suspected counterfeit goods'], '仿牌 假货 知识产权 replica fake trademark',
    ['涉及知识产权风险。不要购买或寄送疑似仿品；已到仓的商品可向卖家和仓库咨询退货。',
     'Counterfeits carry intellectual property risks. Avoid buying or shipping suspected replicas. If already at the warehouse, ask the seller and warehouse about returns.'], 'return-and-exchange-warehouse'],
];

const intro = {
  tracking: ['查实时进度，请在菜鸟官方查询页输入运单号。这里只解释常见状态，不读取物流数据。',
    'Enter your tracking number on Cainiao’s official tracking page for live updates. This glossary explains common labels without looking up your shipment.'],
  problems: ['先看最后一条物流记录。准备好对应的国内、国际或本地单号和截图，再按下面的问题联系负责方。',
    'Start with the last scan. Have the relevant domestic, international or local tracking number and a screenshot ready before contacting the team listed below.'],
  restrictions: ['禁运品不能寄；敏感品要逐项确认。下单前同时核对目的地进口要求和线路收寄规则。未列出不代表可寄，敏感货线路也不能绕过禁令。',
    'Do not ship prohibited goods. Restricted items need individual checks against both destination import requirements and carrier rules. Unlisted items are not automatically eligible, and specialist routes cannot override prohibitions.'],
};

const guides = {
  'track-international-parcel': ['国际物流追踪指南', 'International tracking guide'],
  'parcel-arrival-notice': ['入库预报与核对', 'Warehouse arrival checks'],
  'weight-and-billing-rules': ['重量与计费规则', 'Weight and billing rules'],
  'combine-parcels': ['合单步骤', 'How to combine parcels'],
  'customs-documents': ['清关材料清单', 'Customs documents'],
  'delivery-and-signing': ['派送与签收指南', 'Delivery and signing guide'],
  'insurance-and-claims': ['保价与理赔', 'Insurance and claims'],
  'return-and-exchange-warehouse': ['仓库退换货流程', 'Warehouse returns and exchanges'],
  'prohibited-items-list': ['禁运品核对清单', 'Prohibited items checklist'],
  'declare-sensitive-goods': ['敏感货申报指南', 'Declaring restricted goods'],
  'sensitive-goods-channels': ['敏感货线路选择', 'Choosing a route for restricted goods'],
  'food-shipping-options': ['食品寄送指南', 'Food shipping guide'],
};

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function helpKeywords(slug) {
  return { tracking, problems, restrictions }[slug]?.map(([label,aliases]) => [...label,aliases].join(' ')).join(' ') || '';
}

export function renderHelp(slug, lang) {
  const entries = { tracking, problems, restrictions }[slug];
  if (!Array.isArray(entries) || !['zh', 'en'].includes(lang)) throw new RangeError('Unknown help page or language');
  const en = lang === 'en';
  const prefix = en ? '/en' : '';
  const t = pair => escape(pair[en ? 1 : 0]);
  const guide = id => `<a href="${prefix}/guides/${id}/">${t(guides[id])}</a>`;
  const official = id => {
    const { url, title } = SOURCES[id];
    return `<a href="${escape(url)}">${escape(title[lang])}</a>`;
  };
  const isTracking = slug === 'tracking';
  const portals = isTracking ? ['cainiao-tracking', 'cainiao-consolidation'] :
    ['cainiao-consolidation', slug === 'restrictions' ? 'iata-batteries' : 'cainiao-tracking'];
  const heading = {
    tracking: ['这条物流状态是什么意思？', 'What does this tracking status mean?'],
    problems: ['你遇到了什么问题？', 'What went wrong?'],
    restrictions: ['你的商品属于哪些类别？', 'Which categories apply to your item?'],
  }[slug];
  const example = { tracking: '清关 / customs', problems: '未入库 / missing', restrictions: '电池 / battery' }[slug];
  const items = entries.map(([label, aliases, advice, link]) => `
    <details data-keywords="${escape([...label, aliases].join(' '))}">
      <summary><span>${t(label)}${isTracking ? `<small lang="${en ? 'zh' : 'en'}">${escape(label[en ? 0 : 1])}</small>` : ''}</span></summary>
      <div><p>${t(advice)}</p>${link ? guide(link) : ''}</div>
    </details>`).join('');
  return `<div class="help-center" lang="${lang}">
    <section class="hc-official">
      <h2>${en ? 'Official services' : '官方入口'}</h2>
      <p>${t(intro[slug])}</p>
      <div class="hc-links">${portals.map(official).join('')}</div>
    </section>
    <section class="hc-list">
      <h2>${t(heading)}</h2>
      <div class="hc-search" hidden>
        <label for="hc-query">${en ? 'Search in English or Chinese' : '输入中文或英文关键词'}</label>
        <div><input id="hc-query" type="search" autocomplete="off" placeholder="${example}"><button type="button">${en ? 'Clear' : '清空'}</button></div>
        <p role="status"></p>
      </div>
${items}
    </section>
${slug === 'restrictions' ? `<p>${t(['一件商品可能涉及多个类别。请逐项核对，把商品链接、规格、数量、目的地和拟选线路发给客服，保留书面回复并如实申报。', 'Check every category that applies. Send support the product link, specifications, quantity, destination and intended route. Keep their written reply and declare the contents accurately.'])}</p>` : ''}
    <nav class="hc-links" aria-label="${en ? 'Related help' : '相关帮助'}">
      ${guide(isTracking ? 'track-international-parcel' : slug === 'problems' ? 'parcel-arrival-notice' : 'prohibited-items-list')}
      ${Object.keys(pages).filter(id => id !== slug).map(id => `<a href="${prefix}/help/${id}/">${t(pages[id])}</a>`).join('')}
    </nav>
  </div>`;
}
