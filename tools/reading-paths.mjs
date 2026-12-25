import {traditional} from './traditional.mjs';

// Context comes from the visitor's task, not imported search reports.
const tools={
  'discount-calculator':[
    ['cainiao-promo-codes-explained','同一个仓库有不同国家的包裹，先按最终收货地选码','If one warehouse has parcels for several countries, match each code to its final destination'],
    ['use-promo-code-at-checkout','已有优惠券时，用当前应付金额计算输入代码后究竟多省多少','If a voucher is already selected, use the current amount due to measure what the code actually saves'],
    ['verify-destination-promo-code','代码显示已应用但总价没变，核对基础运费、附加费与原券','If the code appears but the total stays the same, compare base freight, surcharges and the existing voucher'],
  ],
  'shipping-calculator':[
    ['pay-shipping-fee','比较两种付款币种时，把汇率和支付手续费一起算进去','When two quotes use different currencies, include conversion and payment fees'],
    ['shipping-budget-worksheet','清关费还没报价时，先算出预算还能容纳多少费用','If clearance has not been quoted, calculate how much of your budget is still available'],
    ['phone-accessories-unboxing-vlog','钢化膜保留硬盒后跨过首重，比较分寄与合寄的整单报价'],
    ['camping-gear-unboxing-vlog','帐杆过长时，把长件附加费和帐布分寄成本一起比'],
  ],
  'consolidation-calculator':[
    ['reduce-china-shipping-cost-promo-codes','根据两种报价算出换箱费多少以内合寄才划算','Use both quotes to find the largest repacking charge that still makes consolidation worthwhile'],
    ['diy-craft-materials-unboxing-vlog','胶水收寄要求还未确认时，先比较纸卡与珠子怎样打包'],
    ['gaming-gear-unboxing-vlog','键盘和带电鼠标同寄需要换线路时，先比较分寄与合寄的总价'],
    ['taobao-home-goods-unboxing-vlog','餐盘和桌布合寄时，把隔板和加固费用加回去'],
    ['cycling-gear-unboxing-vlog','头盔与脚踏不能稳定隔离时，比较单独寄送要多花多少'],
  ],
  'repacking-calculator':[
    ['pet-supplies-unboxing-vlog','宠物窝能压缩软垫，但硬底板仍决定最小外箱尺寸'],
    ['hanfu-unboxing-vlog','保留发冠硬盒和衣料原褶，再比较换箱后的计费重'],
  ],
  'volumetric-weight':[
    ['volumetric-weight-calculation','外箱还能再压低时，先算体积重等于实重的临界箱高','Before compressing a carton further, find the height where volumetric weight equals actual weight'],
    ['car-accessories-unboxing-vlog','长饰条接近限长时，按加上护角后的外箱长度筛选线路'],
    ['desk-setup-unboxing-vlog','长线槽和宽底座拼箱前，先算它们合起来占据的外箱尺寸'],
  ],
  'chargeable-weight':[
    ['weight-and-billing-rules','先判断按实重还是体积重计费，再对照首重和续重进位','Identify which weight is billed before applying first-weight and additional-weight increments'],
    ['home-gym-unboxing-vlog','配重片要连同加固材料称重，分箱后分别进位'],
    ['model-kits-unboxing-vlog','保留盒绘并加装护角时，先确认多出几个重量档'],
  ],
  'cbm-calculator':[['storage-organizers-unboxing-vlog','多只收纳箱套叠后，按整摞和盖子的实际高度核算海运体积']],
};
const canada={
  '': [
    ['taobao-shipping-to-canada','淘宝一笔订单分成多个包裹时，逐个匹配国内运单和集运入库记录','When a Taobao order arrives in multiple parcels, match every domestic tracking number to a warehouse entry'],
    ['canada-customs-and-duties','付款前分清预付税费、清关服务费和到付项目','Before paying, separate prepaid taxes, clearance service charges and amounts due on delivery'],
  ],
  routes:[['canada-route-comparison','用截单和下一班发运时间分别估算两条线路的等待','Use the cutoff and next dispatch time to estimate waiting time for each route']],
};

function render(items,key,prefix,guideFor,esc){
  if (!['zh','en','zh-tw'].includes(key)) return '';
  const lines=(items ?? []).flatMap(([slug,zh,en])=>{
    if(key==='en' && !en) return [];
    const {title}=guideFor(key,slug);
    const note=key==='en'?en:key==='zh-tw'?traditional(zh):zh;
    return [`<li>${esc(note)}${key==='en'?'. ':'。'}<a href="${prefix}guides/${slug}/">${esc(title)}</a></li>`];
  });
  if (!lines.length) return '';
  const heading={zh:'按包裹和报价继续核对',en:'Check your parcel or quote','zh-tw':'按包裹與報價繼續核對'}[key];
  return `<section class="reading-paths" aria-labelledby="reading-paths"><h2 id="reading-paths">${heading}</h2><ul>${lines.join('')}</ul></section>`;
}
export const toolReadingPaths=(slug,key,prefix,guideFor,esc)=>render(tools[slug],key,prefix,guideFor,esc);
export const canadaReadingPaths=(slug,key,prefix,guideFor,esc)=>render(canada[slug],key,prefix,guideFor,esc);
