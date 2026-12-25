import { appendTopics } from './topics.mjs';
import { completeCountries } from './global-coupons.mjs';
import { calculatorGuide } from './calculator-guides.mjs';
import { malaysiaGuides } from './my-guides.mjs';
import { englishLanding, frenchCanada } from './international.mjs';
import { regional } from './regional.mjs';
import { pacific } from './pacific.mjs';
import { atlantic } from './atlantic.mjs';
import { east } from './east.mjs';
import { calculatorFor } from './my-calculator.mjs';

// Each destination has a different checkout decision and a relevant deeper guide.
const routes = {
  australia: ['郊区派送费会抵消优惠吗？','用实际收件邮编分别询价，不要套用悉尼市区的报价。若一个方案含末端派送，另一个另收附加费，先把两者换算成送到家门的总价。','australia-route-comparison'],
  'united-states': ['寄美国东西海岸，怎么比较报价？','把收件州和 ZIP Code 填完整，分别记录经济线和快线的预计送达区间。若要赶节日送礼，先排除到货过晚的线路，再比较折后金额。','us-route-comparison'],
  canada: ['加拿大订单怎样比较含税与未含税报价？','核对收件省份和邮编，再查看账单有没有列出税费及清关服务费。没有列明的费用先标为待确认，不要直接当作零元，也不要把运费折扣套到税费上。','canada-customs-and-duties'],
  japan: ['日元预算怎样对照人民币运费？','先确认日本收件地址的都道府县、邮编和可选配送方式。若运费以人民币结算，先用人民币比较用码前后金额，最后再按支付渠道汇率折算为日元。','japan-route-comparison'],
  singapore: ['新加坡自提和送货上门怎么选？','填写六位邮编后，如果同时有自提和宅配，检查自提点的包裹尺寸限制与取件时间。把取件往返成本加到自提报价里，再和宅配的券后价比较。','singapore-route-comparison'],
  thailand: ['曼谷以外的地址能沿用市区报价吗？','先按实际府、区和邮编查派送范围。若卖家分批发货，比较等齐合包与分两次寄送的首重费用，并检查等待期间是否产生仓储费。','thailand-route-comparison'],
  taiwan: ['台湾超取与宅配如何比价？','若结算页提供超商取货，合包前先核对门店可收的重量与边长。两箱超取可能需要支付两次首重，建议与整箱宅配的折后金额一起比较。','taiwan-shopping-festival-calendar'],
  malaysia: ['西马和东马可以用同一份报价吗？','不要用吉隆坡的报价估算寄往沙巴或砂拉越的费用。输入实际邮编后，再分别查看海运、空运是否可选，以及每条线路能否使用同一个码。','malaysia-shopping-festival-calendar'],
  russia: ['俄罗斯订单选自提点还是送到家？','按收件城市和邮编查看实际可用的取件点。若包裹较重，先确认能否搬运和取件期限，再比较宅配差价与自行取件的交通费。','russia-route-comparison'],
  'united-kingdom': ['英国大件包裹如何避免低估运费？','先用完整的英国邮编确认派送区域，再向仓库核对合包后外箱尺寸。羽绒服、靠垫等轻抛货要同时比较实重和线路规定的体积重，不能只用商品净重估价。','volumetric-weight-calculation']
};

export function couponPages(site) {
  const {destinations} = site;
  const my = destinations.find(d => d.slug === 'malaysia');
  const pages = destinations.map(d => {
    const [question, advice, guide] = routes[d.slug];
    return { d, url:`/coupons/${d.slug}/`, lang:'zh-CN', landing:true,
      title:`菜鸟集运${d.zh}优惠码：${d.code}`,
      description:`淘宝包裹寄往${d.zh}，可在菜鸟集运运费结算时尝试 ${d.code}。${question}`,
      html:`<h2>${question}</h2><p>${advice}</p>
      <h2>如何确认 ${d.code} 生效？</h2><ol><li>核对目的地为${d.zh}（${d.en}），选择要合包的商品和配送线路。</li><li>先记录未输入优惠码时的应付金额。如果国际运费结算页提供优惠码栏，粘贴 <strong>${d.code}</strong> 并应用。</li><li>保持包裹和线路不变，对比两次应付总额。若原有优惠被替换，以最终更低的方案为准。</li></ol>
      <p><a href="/guides/${guide}/">延伸阅读：${d.zh}寄送前的${guide.includes('calendar')?'购物节日历':guide.includes('customs')?'关税与清关指南':guide.includes('volume')?'体积重计算':'线路比较'} →</a></p>` };
  });
  const extensions = [];
  for (const d of destinations) {
    const articles = [];
    if (d !== my) {

      if (d.slug === 'canada') extensions.push(frenchCanada(d));
      if (['singapore','australia'].includes(d.slug)) articles.push(...pacific(d));
      else if (['canada','united-kingdom','united-states'].includes(d.slug)) articles.push(...atlantic(d));
      else {
        articles.push(...east(d));
        const translation = regional(d);
        extensions.push({...translation, d, landing:true, url:`/${translation.locale}/coupons/${d.slug}/`});
      }
    }
    for (const article of articles) {
      if (article.slug === 'redemption') article.title = `${d.zh}菜鸟集运 ${d.code} 优惠码怎么用？`;
      if (article.slug === 'troubleshooting') {
        article.title = `${d.zh}集运优惠码失效与派送问题排查`;
        article.html = `<h2>${d.code} 为什么没有抵扣？</h2><p>先确认正在支付寄往${d.zh}的国际运费，而不是淘宝商品款。若提示代码无效，重新复制 ${d.code}，核对账户中的地区、日期及可用线路。若提示未达门槛，检查参与满减的是运费还是整单金额。</p><p>如果系统显示已领券但总价不变，请查看是否需要手动选券，或原先的自动优惠已被替换。保留用码前后的费用明细，向客服咨询时遮住姓名、电话及详细地址。</p>${article.html}`;
      }
    }
    const [question, advice, guide] = routes[d.slug];
    const english = englishLanding(d);
    extensions.push(english, {
      d, slug:'shipping-calculator', url:`/en/coupons/${d.slug}/shipping-calculator/`, lang:english.lang,
      title:`Taobao to ${d.en} shipping calculator`,
      description:`Compare two Cainiao quotes in CNY or ${d.currency} for ${d.en}. Include billed weights, extra fees and any confirmed ${d.code} savings.`,
      html:`<p>${english.comparison}</p>${calculatorFor(english.lang,d.currency,d.slug)}
      <h2>How to read the estimate</h2><p>Each started weight increment counts as a full step. For example, a 1.2 kg parcel with 0.5 kg included and 0.5 kg steps needs two additional steps. Do not use this calculation for a flat rate or volume-only quote.</p>
      <p>Enter only the saving shown for ${d.code} at checkout. If a quote already includes the discount, leave the discount blank. <a href="/en/guides/${guide}/">Read the related shipping guide for ${d.en} →</a></p>`
    });
    articles.push({slug:'shipping-calculator', title:`淘宝寄${d.zh}运费计算器`,
      description:`${question} 按${d.zh}收件地址的实际报价，比较首重、续重、附加费和用券后总额。`,
      html:`<p>${advice}</p>${calculatorFor('zh-CN',d.currency,d.slug)}<h2>续重怎么计算？</h2><p>例如计费重量 1.2 kg，首重和每档续重均为 0.5 kg，超出的 0.7 kg 按两档计费。按体积或一口价收费的报价不适用这个公式。</p><h2>如何填写 ${d.code} 的抵扣金额？</h2><p>先在结算页核对每条线路的优惠明细，只填实际抵扣的金额。若报价已经扣除了优惠，计算时请将可减金额留空，避免重复扣减。</p>`});
    extensions.push(...articles.map(p=>({...p,d,lang:'zh-CN',url:`/coupons/${d.slug}/${p.slug}/`})));
  }
  const local = [
    ...malaysiaGuides(my.code),
    {slug:'december-2026',title:'马来西亚菜鸟集运12月优惠｜2026 年 12 月核价指南',description:`双十二之后才入库，${my.code} 还能用吗？按入库、合包和支付三个时间点检查优惠条件。`,html:`<h2>双十二下单，月底合包怎么算？</h2><p>例如 12 月 12 日在淘宝下单、16 日入库、20 日支付国际运费，这三个日期对应不同操作。先看活动条款写的是哪一步，再核对截止时间和时区。商品订单已享折扣，并不能证明国际运费也有优惠。</p><h2>等最后一件，还是先发？</h2><p>假设现在发一箱折后 RM 28，剩余一件单寄 RM 14；等齐后合寄 RM 38，即使合寄时用不了码，仍少付 RM 4。如果等待会产生超过 RM 4 的仓储费，结果就反过来。这是演算示例，并非活动报价。</p><h2>付款前核对</h2><p>查看账户内活动说明的适用地区、线路、门槛及叠加限制，再尝试 ${my.code}。${my.code} 是本站独立非官方指南整理的马来西亚参考码，可在结算时尝试；实际优惠、适用条件和资格以菜鸟结算页为准。双十二活动券的期限及叠加规则需另行查看。</p>`},

  ];
  const result = [...pages,...extensions,...local.map(p=>({...p,d:my,lang:'zh-CN',url:`/coupons/malaysia/${p.slug}/`})),
    {d:my,landing:true,url:'/ms/coupons/malaysia/',lang:'ms-MY',title:`Kod promo Cainiao Malaysia: ${my.code}`,description:`Cuba ${my.code} semasa membayar kos penghantaran gabungan dari China ke Malaysia. Semak jumlah akhir sebelum membuat bayaran.`,html:`<h2>Di mana saya perlu masukkan kod?</h2><ol><li>Pilih bungkusan yang ingin dihantar bersama. Semak alamat dan poskod penerima di Malaysia.</li><li>Pilih kaedah penghantaran. Cari ruangan kod promo semasa membayar kos penghantaran antarabangsa, bukan ketika membeli barang di Taobao.</li><li>Masukkan ${my.code} dan bandingkan jumlah sebelum dan selepas menggunakan kod. Jika baucar asal lebih menjimatkan, gunakan baucar tersebut.</li></ol><h2>Bolehkah kod ini digunakan di Sabah dan Sarawak?</h2><p>Semak pilihan untuk poskod penerima. Kadar bagi Kuala Lumpur mungkin berbeza daripada kadar bagi Malaysia Timur. Jika kod ditolak, semak syarat penghantaran, perbelanjaan minimum dan tarikh luput dalam akaun anda.</p>`}
  ];
  for (const landing of result.filter(p=>p.landing && p.lang !== 'zh-CN' && !p.lang.startsWith('en-'))) {
    const {lang,d,labels} = landing;
    const {title,description,heading,before,after} = calculatorGuide(lang,d);
    landing.heading = heading;
    result.push({d,lang,labels,heading,title,description,slug:'shipping-calculator',
      url:landing.url+'shipping-calculator/', html:before+calculatorFor(lang,d.currency,d.slug)+after});
  }
  return appendTopics(completeCountries(site,result));
}
