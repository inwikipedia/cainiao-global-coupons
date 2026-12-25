import {readFileSync} from 'node:fs';

const cases=JSON.parse(readFileSync(new URL('./shipping-cases-zh.json', import.meta.url),'utf8'));
// Packing decisions, not universal carrier rules. The original article URL and six anchors stay stable.
const checks={
  'taobao-home-goods':['盘沿逐件隔开','桌布单独防潮','内盒不能在箱中滑动','空隙不足时，先把桌布移出，不要抽掉盘沿隔片。','reinforced-packaging'],
  'phone-accessories':['核对机型和贴膜数量','保留钢化膜硬盒','凸起的支架不能压住膜面','清洁包若含液体，先单独核对收寄要求，再决定是否放入箱中。','combine-parcels'],
  hanfu:['沿原褶折叠裙身','给发簪尖端加套','发冠硬盒与衣袋并排固定','试装后若合盖需要用力按压，换高一点的箱子，别让硬饰在裙面留下压痕。','packing-hacks-volumetric-weight'],
  'pet-supplies':['确认填充物能否压缩','量硬底板的对角和宽度','支撑圈接头单独保护','让卖家给出拆装和回弹说明；不可拆的支撑件不能按折叠尺寸询价。','volumetric-weight-calculation'],
  'camping-gear':['测量最长一节杆件','杆袋两端留保护余量','金属地钉与帐布分开','这份报价只比较帐布、杆件和地钉。炉具、燃料或气罐不能直接沿用帐篷的收寄结论。','sensitive-goods-channels'],
  'home-gym':['逐片核对重量和片数','箱底承托板也要称重','按箱号分配五金配件','分箱时分别询问每箱的进位规则和重货附加费，不要把全部配重平均后直接计价。','split-shipment-strategy'],
  'storage-organizers':['实测第二只露出的高度','盖子与箱体分开量','卡扣之间保留隔片','先核对最低计费体积。两种装法即使体积不同，也可能落在同一个收费档位。','small-parcel-vs-bulk-shipping'],
  'gaming-gear':['核实无线设备供电方式','接收器固定在原槽内','键帽上方留出防压空间','买家要先确认是否另附电池。不要把设备内置电池和单独包装的备用电池当成同一种寄件条件。','declare-sensitive-goods'],
  'car-accessories':['核对左右件号和车型','预留两端护角厚度','固定卡扣并避免受力','要求仓库把卷尺零点和最远端同时拍清；一根不可拆的长件不会因分箱而变短。','volumetric-weight-calculation'],
  'model-kits':['核对盒绘和版本号','注明可否拆封查件','保护透明件和细长板件','收藏盒需要保留时，面单只能贴在运输外箱。先问清是否允许检查内件，再决定是否拆封。','reinforced-packaging'],
  'cycling-gear':['保留头盔内托','脚踏轴端单独加套','金属件与头盔硬隔离','头盔的通风孔不是装零件的空间。若仓库无法固定脚踏盒，单独发货更容易控制碰撞风险。','split-shipment-strategy'],
  'diy-craft-materials':['纸卡两面夹板','珠子分色封袋并装盒','胶水先查成分再问线路','请卖家分别列出材料名称、数量和用途，别只写手工套装。暂不能确认的液体与其余物品分开处理。','declare-sensitive-goods'],
  'desk-setup':['量线槽加护角后的长度','量支架底座最宽处','固定螺丝袋和夹具','先画出长条件与宽底座的相对位置。两件拼成的外接长方体可能比两个原箱占用更多空间。','weight-based-vs-volume-based']
};

export function shippingGuide(original) {
  const item=cases[original.slug];
  if(!item)return original;
  const [one,two,three,caution,guide]=checks[original.slug.replace(/-unboxing-vlog$/,'')];
  const {title,h1,desc,lead,keyword,heading,decision,example,proof,tool}=item;
  const plan=[one,two,three];
  const delivery='delivery-and-signing';
  const table={caption:`${keyword}：从下单到签收的核对单`,head:['阶段','本次核对','留存材料','何时暂停'],rows:[
    ['下单前',one,'卖家回复和规格页','规格不明'],['发货前',two,'实物与包装照片','缺少防护'],['到仓后',three,'仓库入库照','零件不齐'],
    ['封箱','确认最终外尺寸','三边测量图','尺寸接近线路上限'],['称重','核对含包装毛重','秤面照片','重量与清单不符'],['报价','比较运费与包装费','同地址报价单','费用范围不同'],['付款','核对实付金额','费用明细','抵扣未显示'],['签收','检查外箱和内件','连续开箱记录','发现损伤']
  ]};
  const shots=[['外箱','箱号和六面','标出凹陷、开裂与水渍'],['封口','胶带和接缝','拆封前记录异常'],['内包装','物品相对位置','移动前拍下空隙及隔板'],['商品','型号、数量和受损处','与订单规格逐项对照']];
  if(original.sections[2].table.rows.length===6) shots.push(['附件','配件包和数量','按清单逐项编号'],['异常','整体位置与局部特写','保留内外包装及原始文件']);
  const note=original.sections[3].note ? {note:{type:'tip',text:'向客服提供原件时使用指定渠道，公开分享前遮住姓名、电话、详细地址、运单号和条码。'}} : {};
  return {...original,title,h1,desc,lead,keyword,takeaways:plan,shippingTool:tool,
    sections:[
      {h:heading,p:[decision,`**计算示例：**${example}`]},
      {h:'给卖家和仓库的核对单',p:[`请卖家先确认「${one}」，再把「${two}、${three}」写入打包备注。需要拆包或加固时，先确认费用再授权。`],table},
      {h:'签收后怎样拍开箱记录',p:[proof,'从未拆封的外箱开始连续记录，先拍物品原位，再取出逐件检查。公开分享前遮住个人信息。'],table:{caption:`${keyword}开箱留证顺序`,head:['拍摄对象','画面重点','核对动作'],rows:shots}},
      {h:'包装方案改变后，重新算一次费用',p:[caution,`请用同一收货地址、币种和配送范围核价。{{guide:${guide}}} 可帮助你检查本次方案。`],...note},
      {h:'缺件或损伤时，先保留哪些资料',p:[`对照入库照和开箱记录，检查「${three}」这一步是否落实。记录箱号、签收时间、异常位置及所缺数量。`,'先核对其他包裹是否仍在途中，再按订单提示联系对应服务方。保留包装，处理步骤参见 {{guide:insurance-and-claims}}。']},
      {h:'下一次发货怎样复用记录',p:[`把「${one}」记入采购清单，另存最后一次封箱的尺寸、毛重和实付金额。只比较包装条件相同的订单。`,'若需要对外分享开箱过程，保留选箱理由、实际费用与验货结果，隐去面单和账户信息。签收流程见 {{guide:delivery-and-signing}}。']}
    ],
    faq:[item.packingFaq,{q:'给仓库的备注怎么写？',a:plan.join('；')+'。请在封箱前确认并拍照。'},{q:'签收后先拍什么？',a:proof.split('。')[0]+'。'}],
    related:[guide,delivery,'insurance-and-claims']};
}
