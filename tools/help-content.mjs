import { SOURCES } from '../content/sources.mjs';

const pages = {
  tracking: ['物流状态解析', 'Tracking statuses'],
  problems: ['集运异常处理', 'Shipping problems'],
  restrictions: ['禁运与敏感品筛查', 'Restricted items'],
};

// Each entry has a bilingual label, search aliases, localized advice and an optional guide.
const tracking = [
  [['国内段与国际段运单', 'Domestic and international tracking numbers'], '国内单号 国际单号 本地单号 转运单号 二段单号 domestic tracking international tracking local tracking last mile two tracking numbers',
    ['国内段单号通常对应卖家到集运仓，国际段单号对应仓库到海外收件地址，末端还可能另有本地单号。在订单或集运账户中核对各单号的对应关系；国际段没有国内揽收记录，或国内段显示已在仓库签收，都不一定是异常。',
     'A domestic number usually covers the seller-to-warehouse leg, while an international number covers the warehouse-to-overseas-address leg; a local last-mile number may also be issued. Match the numbers in your order or consolidation account. An international number without domestic pickup scans, or a domestic number marked delivered at the warehouse, is not necessarily an error.'], 'track-international-parcel'],
  [['已创建面单', 'Label created'], '已生成运单 待揽收 shipment information received pre transit label created',
    ['面单已生成，但包裹可能仍由发件方保管，也可能已交接而首个扫描尚未回传，因此不代表承运商已经收货。先核对单号对应的运输段；若一直没有后续记录，向发件方确认是否已交寄并索取交接凭证，再向对应承运方核查。',
     'A label exists, but the sender may still have the parcel, or the first scan may not yet have appeared after handoff; this status does not confirm carrier possession. Check which leg the number belongs to. If no later scan appears, ask the sender to confirm dispatch and provide handoff evidence, then check with the relevant carrier.']],
  [['已揽收 / 已收件', 'Collected / Picked up'], '已收件 揽件 collected accepted by carrier pickup successful',
    ['表示某一运输段已有接收或揽收扫描；国内段可能仅表示包裹正在前往集运仓。核对扫描地点和单号所属段，再查看分拣、入库或转运节点；若扫描地点与预期仓址不符，联系国内承运方和发件方核对。',
     'A carrier has recorded collection or acceptance on one leg; on the domestic leg this may only mean the parcel is heading to the warehouse. Check the scan location and which leg the number covers, then look for sorting, warehouse or transfer scans. If the location does not match the expected warehouse, check with the domestic carrier and sender.']],
  [['已入库', 'Received at warehouse'], '仓库签收 上架 待合单 warehoused arrived at warehouse',
    ['仓库已登记包裹，还没有发往海外。核对包裹清单，确认是否需要合单，并查看保管期限。',
     'The warehouse has logged the parcel. It has not shipped overseas yet. Check your parcel list, consolidation options and storage deadline.']],
  [['已出库 / 已交运', 'Dispatched / Handed over to carrier'], '交接 departed warehouse handed over to airline',
    ['包裹已从仓库发出，不代表航班或船只已经出发。用国际单号查询；如超过线路参考时效，请集运客服核对交接记录。',
     'The parcel has left the warehouse, but the flight or vessel may still be pending. Check the international tracking number. If the route estimate has passed, ask the consolidator to verify handoff.']],
  [['国际段运输中', 'In transit'], '转运中 在途 运输途中 international transit international transport linehaul',
    ['包裹处于国际运输或中转环节，班次衔接、枢纽处理或扫描回传间隔都可能造成暂时无更新，仅凭此状态不能判断是否丢件。核对最后扫描地点、时间和线路参考时效；超过参考时效后，把国内与国际单号及轨迹截图交给集运客服申请查询。',
     'The parcel is in international transit or transfer. Connections, hub processing or gaps between scans can pause updates; this status alone does not establish loss. Check the last scan location and time against the route estimate. If that estimate has passed, give the consolidator both tracking numbers and tracking screenshots and request an investigation.']],
  [['抵达目的地', 'Arrived at destination country'], '到达目的国 到港 arrived at destination airport arrival at destination',
    ['抵达目的地枢纽后仍可能需要清关和交接。查看是否已有本地派送单号。',
     'The parcel has reached a destination hub. Customs processing and carrier handoff may still be pending. Look for a local tracking number.']],
  [['清关中', 'Customs clearance in progress'], '海关 查验 补资料 customs inspection pending clearance',
    ['包裹正在办理海关手续。查看订单、邮件和短信是否有补件通知；有要求时先向承运方核实，再按通知提交。',
     'Customs processing is underway. Check your order, email and texts for document requests. Verify any request with the carrier before submitting documents.'], 'customs-documents'],
  [['清关延误 / 清关异常', 'Clearance delay / Customs hold'], '清关延迟 清关滞留 清关异常 海关扣留 clearance delay clearance delayed customs delay customs hold held by customs clearance exception',
    ['可能涉及查验、资料或税费处理，也可能是清关后交接尚未更新；具体原因以海关或承运方通知为准。核对订单、邮箱和短信，向承运方确认是否需要采取行动；只通过已验证的官方渠道提交所要求的资料或款项，并保存受理编号。',
     'Inspection, document or duty processing may be involved, or a post-clearance handoff may not yet be visible; rely on customs or carrier notices for the actual reason. Check your order, email and texts and ask the carrier whether action is required. Submit requested documents or payments only through verified official channels and keep the case or receipt reference.'], 'customs-documents'],
  [['已完成清关', 'Customs clearance completed'], '清关完成 海关放行 customs cleared released from customs',
    ['放行后通常还需转交本地承运商。查看是否有新的单号，不要把放行当作签收。',
     'Customs release is not a delivery scan. Check for a new tracking number for the local leg.']],
  [['派送中', 'Out for delivery'], '末端 配送中 投递中 local carrier last mile out for delivery',
    ['包裹已进入本地派送环节，但地址、门禁、联系不上收件人或站点安排仍可能导致未妥投或转为自提，实际状态以本地承运商记录为准。核对本地单号、地址和派送通知，保持电话可用；出现异常时，通过本地承运商官方渠道确认改派或自提。',
     'The parcel is with the local delivery service, but address, access, recipient-contact or depot issues can still result in a failed attempt or collection; rely on the local carrier record for the actual status. Check the local number, address and notices and keep your phone available. If an exception appears, arrange redelivery or collection through the local carrier’s official channel.']],
  [['派送未成功', 'Delivery attempt failed'], '派送失败 投递失败 delivery unsuccessful failed delivery attempted delivery',
    ['核对地址、门禁和联系方式，通过末端承运商官方渠道确认再次派送或自提安排。',
     'Verify the address, access instructions and contact details. Arrange redelivery or collection directly with the local carrier.']],
  [['等待自提', 'Available for pickup'], '自提点 快递柜 ready for collection ready for pickup',
    ['核对取件网点、营业时间、取件凭证及保管期限。不要公开取件码。',
     'Check the collection point, opening hours, identification requirements and pickup deadline. Keep pickup codes private.']],
  [['退回发件人', 'Return to sender'], '退件 原路退回 returned to sender returning to sender',
    ['向承运商确认退回原因和退回地址，再联系对应发件方。国际段发件方可能是集运仓。',
     'Confirm the reason and return address with the carrier before contacting the sender. For international shipping the sender may be the warehouse.']],
  [['已签收 / 显示送达但未收到', 'Delivered / Delivered but not received'], '妥投 已送达 代收 未收到 signed for received by recipient delivered but not received delivered missing',
    ['先判断是哪一段签收：国内件可能只到集运仓，末端件则需核对签收人、签收凭证、留放位置和代收点，并询问同址人员。末端显示送达但仍找不到时，用本地单号向派送商申请核查并索取签收凭证，保存记录后联系集运客服。',
     'First identify which leg was marked delivered: domestic delivery may only mean arrival at the warehouse. For final delivery, check the recipient, proof of delivery, safe location and pickup point, and ask others at the address. If the local record says delivered but the parcel cannot be found, request an investigation and proof of delivery from the local carrier using the local number, then save the records and contact the consolidator.'], 'delivery-and-signing'],
];

const problems = [
  [['仓库地址或个人识别码有疑问', 'Warehouse address or personal identification code issue'], '仓址 仓库地址 会员码 会员编号 个人识别码 地址填错 漏填识别码 warehouse address member ID personal identification code identifier wrong address missing ID',
    ['从集运账户的当前仓库地址页复制完整地址、收件人、电话和识别码，按页面要求把识别码放在收件人姓名或地址的指定位置，不要仅凭旧截图填写。尚未发货就先更正；已发货则把订单、面单和国内单号交给发件方及仓库，核对能否补充识别或查件；已寄往错误地址时同时联系国内承运方。',
     'Copy the current warehouse address, recipient name, phone number and personal identification code from your consolidation account. Put the code exactly where the warehouse instructions require; do not rely on an old screenshot. Correct it before dispatch if possible. If already shipped, give the order, label and domestic number to the sender and warehouse to check whether the parcel can be identified; contact the domestic carrier as well if it went to the wrong address.'], 'get-warehouse-address'],
  [['国内快递已签收，仓库却查不到', 'Domestic tracking says delivered, but the parcel is missing from my account'], '未入库 预报 签收未入库 warehouse missing delivered but not checked in',
    ['先核对国内单号、完整仓址、个人识别码、签收人和签收地点，确认签收的是集运仓而非其他地址。请卖家提供面单和签收记录，连同购物订单、商品信息交给仓库，询问能否按待认领包裹查找；若签收地点不符，向国内承运方和发件方发起核查。',
     'Check the domestic number, full warehouse address, personal identification code, recipient and delivery location to confirm that the consolidation warehouse—not another address—received it. Ask the seller for the label and delivery record and give these to the warehouse with the order and item details; ask whether they can search unclaimed parcels. If the delivery location differs, open an investigation with the domestic carrier and sender.'], 'parcel-arrival-notice'],
  [['入库重量或运费不对', 'The weight or shipping charge looks wrong'], '体积重 计费重 dimensions volumetric weight',
    ['先区分实重和体积重，再对照线路计费规则。尺寸或重量有出入时，保存费用截图，请仓库复称并核对外箱尺寸。',
     'Compare actual and volumetric weight against the route’s billing rules. Save the fee breakdown and ask the warehouse to reweigh the parcel and check the box dimensions.'], 'weight-and-billing-rules'],
  [['已入库，迟迟没有发出', 'My parcel is still at the warehouse'], '未出库 合单 付款 storage dispatch payment',
    ['确认包裹已加入合单、打包完成且运费已支付。把合单号和当前状态发给仓库，询问还有哪一步未完成，并核对保管期限。',
     'Check that the parcel is included in the shipment, packing is complete and freight is paid. Give the warehouse the consolidation order number and status. Ask what is pending and check the storage deadline.'], 'combine-parcels'],
  [['线路拒收，包裹还在仓库', 'The route rejected an item at the warehouse'], '敏感货 禁运 仓库拒收 退货 rejected restricted return warehouse refusal',
    ['暂停合单和同款商品继续下单，要求仓库书面列明被拒商品、原因、当前位置，以及是否可补资料或更换合规线路。确认不能寄出后，先向卖家核对退货地址、收货要求和退款条件，再请仓库按其流程退回；先确认退回费用和单号，不要改品名或瞒报重寄。',
     'Pause consolidation and further orders for the same item. Ask the warehouse to state in writing which item was rejected, why, where it is held, and whether documents or a compliant alternative route are possible. If it cannot ship, confirm the return address, receiving requirements and refund conditions with the seller before asking the warehouse to process the return. Confirm return fees and the tracking number first; do not relabel or under-declare the item for another attempt.'], 'return-and-exchange-warehouse'],
  [['出库后轨迹不更新', 'Tracking stopped after dispatch'], '卡住 停滞 延误 no updates stuck delayed',
    ['改用国际单号查询，核对最后扫描地点和时间。超过线路参考时效后，带上国内和国际单号、轨迹截图，请集运客服发起查询。',
     'Use the international number and note the last scan location and time. If the route estimate has passed, give the consolidator both tracking numbers and a screenshot and request an investigation.'], 'track-international-parcel'],
  [['清关卡住或收到补件通知', 'Customs is waiting or has requested documents'], '海关 申报 customs clearance held',
    ['联系承运方清关团队核实缺少的材料。按要求准备订单、付款凭证和商品说明，通过确认的渠道提交，避免重复提交。',
     'Ask the carrier’s clearance team what is missing. Gather the requested order details, payment records and item descriptions. Submit once through the verified channel.'], 'customs-documents'],
  [['显示已送达，但没收到', 'Marked delivered but not received'], '已签收 未收到 丢件 missing lost delivered but not received',
    ['查看本地轨迹的投递时间、留放位置、签收照片或代收点，核对地址并询问同址人员。仍找不到时，用本地单号向末端派送商报告“已送达但未收到”，索取签收凭证并登记调查；保存案件编号和回复，再把国内、国际、本地单号及证据交给集运客服和卖家，按各自流程处理。',
     'Check the local delivery time, safe location, delivery photo or pickup point, verify the address and ask others at the address. If it is still missing, report “delivered but not received” to the local carrier using the local number, request proof of delivery and open an investigation. Keep the case reference and replies, then give the domestic, international and local numbers and evidence to the consolidator and seller for their respective processes.'], 'delivery-and-signing'],
  [['退货已寄回，退款或退货进度不明', 'Return sent, but the refund or return status is unclear'], '退货 退款 退回卖家 退款未到账 return refund returned to seller refund missing',
    ['先分清退货运费、仓库操作费和商品退款分别由谁受理。向仓库取得退回单号和交接记录，确认卖家已收到正确退货后，在购物平台提交退货单号、签收记录和订单凭证并询问退款进度；如包裹被拒收或退回异常，先让对应承运方核查，不把仓库退回记录等同于卖家已退款。',
     'Separate return freight, warehouse handling fees and the product refund, and identify who handles each. Obtain the return tracking number and handoff record from the warehouse. Once the seller confirms receipt of the correct return, submit the return number, delivery record and order evidence through the shopping platform and ask about the refund. If the return is refused or goes off course, ask the relevant carrier to investigate; a warehouse dispatch record is not proof that the seller has refunded you.'], 'return-and-exchange-warehouse'],
  [['外箱破损、少件或丢件赔付', 'Damage, missing items or loss compensation'], '理赔 赔偿 赔付 索赔 丢件赔偿 damage claim compensation lost parcel claim insurance claim',
    ['先向派送商或集运客服登记异常，按所选线路和保障条款确认受理方、申请入口、申报期限及证据清单。按情况提供订单与付款凭证、面单、费用明细、破损照片或开箱记录、丢件调查结果，并保留包装至收到处理指引；赔付范围和金额以责任认定及适用条款为准，不等于自动按商品原价赔付。',
     'Report the issue to the carrier or consolidator first. Under the selected route and coverage terms, confirm the responsible party, claim channel, filing deadline and evidence list. Provide applicable order and payment records, labels, fee details, damage photos or unboxing records, and loss-investigation results. Keep the packaging until you receive handling instructions. Coverage and compensation depend on the liability decision and applicable terms; a full refund of the item price is not automatic.'], 'insurance-and-claims'],
];

const restrictions = [
  [['电池、充电宝与带电设备', 'Batteries, power banks and battery-powered devices'], '锂电池 电子产品 lithium battery electronics power bank',
    ['提供电池类型、额定能量或容量、数量，以及单独寄送、与设备配套或装在设备内的状态。先核对目的地对产品和电池的进口要求，再让承运方按具体型号确认线路收寄、包装、标签和申报要求；不要仅凭“内置电池”判断可寄。',
     'Provide the battery type, energy rating or capacity, quantity, and whether it ships alone, with equipment or installed in equipment. Check destination import requirements for both the product and battery, then ask the carrier to confirm acceptance, packing, labels and declarations for the exact model and route. Do not assume “installed in a device” makes it eligible.'], 'declare-sensitive-goods'],
  [['液体、喷雾与含酒精产品', 'Liquids, aerosols and products containing alcohol'], '液体 香水 酒精 喷雾 liquids perfume alcohol aerosol spray',
    ['提供成分表、每瓶容量、数量和包装形式。请客服核对易燃、泄漏或压力容器方面的限制，不能只按“日用品”判断。',
     'Share the ingredients, volume per container, quantity and packaging. Ask about flammability, leaks and pressurized containers rather than relying on a general household product label.'], 'sensitive-goods-channels'],
  [['化妆品、护肤品与香水', 'Cosmetics, skincare and perfume'], '化妆品 护肤品 彩妆 面膜 香水 美甲 指甲油 cosmetics skincare makeup perfume nail polish',
    ['提供完整成分、单件容量、数量和产品形态，标明喷雾、含酒精、易燃或带有药用、治疗宣称的产品。按目的地官方化妆品或药品监管要求核对产品分类和进口条件，再确认线路对液体、压力容器及危险品的限制；不要以“自用”代替核对。',
     'Provide the full ingredients, volume per item, quantity and product form. Identify aerosols, alcohol-containing or flammable products, and products with medicinal or therapeutic claims. Check product classification and import conditions with the destination’s official cosmetics or medicines regulator, then confirm route limits on liquids, pressurized containers and dangerous goods. Personal use does not remove the need to check.'], 'cosmetics-shipping-options'],
  [['食品、肉类与乳制品', 'Food, meat and dairy'], '零食 奶粉 辅食 蛋制品 snacks milk powder baby food eggs',
    ['列出配料、产地、加工方式、数量和用途，特别标明肉类、蛋奶及其他动植物源性成分。通过目的地海关、食品或检疫部门的官方渠道核对准入和证明要求，再向承运方确认具体食品是否收寄；不同目的地和成分可能有不同结论，不要套用其他国家的经验。',
     'List the ingredients, origin, processing method, quantity and intended use, identifying meat, egg, dairy and other animal- or plant-derived ingredients. Check eligibility and certificate requirements through the destination’s official customs, food or quarantine authority, then ask the carrier about the exact food. Conclusions can differ by destination and ingredient; do not apply another country’s rules by analogy.'], 'food-shipping-options'],
  [['药品与保健品', 'Medicines and supplements'], '处方药 维生素 药品 保健品 medication vitamins prescription supplements',
    ['列出药品名称、有效成分、用途、剂型、数量及是否处方药，向目的地药品监管或海关官方渠道核对个人进口条件、处方和数量要求，再确认承运方是否收寄及需要哪些文件。保健品也要按具体成分和当地分类核对，不能一概视为普通食品。',
     'List the product name, active ingredients, intended use, dosage form, quantity and prescription status. Check personal-import conditions, prescriptions and quantity limits through the destination’s official medicines regulator or customs authority, then confirm carrier acceptance and required documents. Assess supplements by their ingredients and local classification rather than treating them all as ordinary food.']],
  [['小家电与含电设备', 'Small appliances and powered devices'], '小家电 电器 厨房电器 吸尘器 加湿器 电动牙刷 appliances electronics kitchen appliance powered devices',
    ['提供型号、额定功率、电压、插头类型和尺寸，说明是否含锂电池、液体、加热部件、刀头或无线模块。核对目的地的产品安全、能效或无线电要求（如适用），再向线路确认电池、尺寸和包装限制；电压或插头适配不等于符合进口和运输要求。',
     'Provide the model, power rating, voltage, plug type and dimensions, and identify any lithium battery, liquid, heating element, blade or radio module. Check applicable destination product-safety, energy-efficiency or radio requirements, then confirm battery, size and packing limits for the route. Voltage or plug compatibility does not establish import or transport eligibility.'], 'declare-sensitive-goods'],
  [['家具、家居大件与含木制品', 'Furniture, bulky household goods and wood-containing items'], '家具 沙发 桌椅 大件 实木 竹木 木质包装 furniture sofa bulky oversized solid wood wood packaging',
    ['提供材质、尺寸、重量、是否拆装及包装方式，标明实木、竹藤、皮革或动植物来源填充物。向目的地海关或检疫官方渠道核对材料和木质包装要求，并向线路确认超大、超重和搬运限制；不要默认所有木制品都适用同一处理要求。',
     'Provide the materials, dimensions, weight, assembly state and packing method, identifying solid wood, bamboo, rattan, leather or animal- or plant-derived filling. Check material and wood-packaging requirements through the destination’s official customs or quarantine channel, and confirm oversize, overweight and handling limits with the route. Do not assume one treatment rule applies to every wood product.']],
  [['母婴用品、奶粉与儿童用品', 'Mother, baby and children’s products'], '母婴 婴儿 奶粉 辅食 奶瓶 玩具 童装 纸尿裤 baby products infant formula toys children',
    ['先按具体商品拆分核对：奶粉和辅食按食品，药品按药品，洗护用品按化妆品或液体，带电玩具按电池及电子产品的要求处理。向目的地官方渠道核对食品、产品安全和标签要求，再让承运方逐项确认，不能以“母婴用品”作为统一可寄类别。',
     'Assess each product separately: formula and baby food as food, medicines as medicines, toiletries as cosmetics or liquids, and powered toys under battery and electronics rules. Check destination food, product-safety and labelling requirements through official channels, then have the carrier confirm each item. “Mother and baby products” is not a single universally eligible category.']],
  [['种子、土壤与动植物', 'Seeds, soil, plants and animals'], '检疫 生物安全 quarantine biosecurity',
    ['说明物种、来源和是否带土，先向目的地检疫部门核实准入和证明要求。要求不明时暂不寄送。',
     'Identify the species, origin and any soil present. Check eligibility and certificates with the destination quarantine authority. Hold the shipment if requirements are unclear.']],
  [['刀具、激光与无线电设备', 'Blades, lasers and radio equipment'], '刀具 管制器具 knives tools',
    ['准备型号、用途和技术参数，核对目的地对该类器具的管制要求，再向承运方确认具体型号是否收寄。',
     'Gather the model, intended use and technical specifications. Check destination controls for that equipment and ask the carrier about the exact model.']],
  [['疑似仿冒品牌商品', 'Suspected counterfeit goods'], '仿牌 假货 知识产权 replica fake trademark',
    ['涉及知识产权风险。不要购买或寄送疑似仿品；已到仓的商品可向卖家和仓库咨询退货。',
     'Counterfeits carry intellectual property risks. Avoid buying or shipping suspected replicas. If already at the warehouse, ask the seller and warehouse about returns.'], 'return-and-exchange-warehouse'],
  [['仓库拒收或要求移出商品', 'Warehouse rejection or request to remove an item'], '仓库拒收 无法入库 要求退回 移出仓库 warehouse rejected refusal removal return from warehouse',
    ['暂停合单和同款商品继续下单，要求仓库书面说明具体商品、拒收原因和当前存放状态。若可补资料或采用合规运输方案，先取得仓库和承运方的明确确认；若不能寄，先与卖家确认退货地址、收货要求和退款条件，再请仓库按流程退回，并核对费用和退回单号。不要改品名、瞒报或分拆以规避限制。',
     'Pause consolidation and further orders for the same item. Ask the warehouse to identify the item, rejection reason and current storage status in writing. If documents or a compliant transport option may resolve the issue, obtain clear confirmation from the warehouse and carrier first. If it cannot ship, confirm the return address, receiving requirements and refund conditions with the seller, then ask the warehouse to process the return and confirm fees and the return tracking number. Do not relabel, conceal or split items to evade restrictions.'], 'return-and-exchange-warehouse'],
];

const intro = {
  tracking: ['如需查询当前物流记录，请前往菜鸟官方查询页输入运单号。本页只解释常见状态和下一步，不读取或更新物流数据。',
    'For current tracking records, enter your tracking number on Cainiao’s official tracking page. This glossary explains common labels and next steps; it does not access or update shipment data.'],
  problems: ['先看最后一条物流记录。准备好对应的国内、国际或本地单号和截图，再按下面的问题联系负责方。',
    'Start with the last scan. Have the relevant domestic, international or local tracking number and a screenshot ready before contacting the team listed below.'],
  restrictions: ['禁运品不能寄；敏感品要逐项确认。下单前按目的地官方进口要求和具体线路规则核对商品、成分和数量；不同目的地、商品形态与用途可能有不同结论。未列出不代表可寄，敏感货线路也不能绕过禁令。',
    'Do not ship prohibited goods. Check each restricted item against official destination import requirements and the exact carrier route, including its contents, ingredients and quantity. Conclusions can differ by destination, product form and intended use. Unlisted items are not automatically eligible, and specialist routes cannot override prohibitions.'],
};

const guides = {
  'track-international-parcel': ['国际物流追踪指南', 'International tracking guide'],
  'get-warehouse-address': ['仓库地址获取与核对', 'How to find and check a warehouse address'],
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
  'cosmetics-shipping-options': ['化妆品寄送指南', 'Cosmetics shipping guide'],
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
${slug === 'restrictions' ? `<p>${t(['一件商品可能涉及多个类别。请逐项核对，把商品链接、规格、数量、目的地和拟选线路发给客服，保留书面回复并如实申报；承运方同意收寄不等于目的地准予进口。', 'Check every category that applies. Send support the product link, specifications, quantity, destination and intended route. Keep their written reply and declare the contents accurately. Carrier acceptance does not guarantee that the destination will admit the item.'])}</p>` : ''}
    <nav class="hc-links" aria-label="${en ? 'Related help' : '相关帮助'}">
      ${guide(isTracking ? 'track-international-parcel' : slug === 'problems' ? 'parcel-arrival-notice' : 'prohibited-items-list')}
      ${Object.keys(pages).filter(id => id !== slug).map(id => `<a href="${prefix}/help/${id}/">${t(pages[id])}</a>`).join('')}
    </nav>
  </div>`;
}
