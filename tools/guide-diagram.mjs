// Visual worked examples; the caption carries the same information without images.
export function diagram({slug,lang}) {
  const t=(zh,en)=>lang==='zh'?zh:en;
  let body,caption,tool;
  const text=(x,y,label,size=20)=>`<text x="${x}" y="${y}" font-size="${size}">${label}</text>`;
  const parcel=(x,y,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})"><path fill="#065dbd" d="M0 30l90 30v85L0 115z"/><path fill="#2b8bf1" d="M90 60l90-30v85l-90 30z"/><path fill="#91ccfe" d="M0 30L90 0l90 30-90 30z"/><path fill="#ffc353" d="M35 18l20-6 90 30-20 7v25l-20 7V56L35 32z"/></g>`;
  if (/volumetric|weight-and-billing|weight-based|large-furniture/.test(slug)) {
    body=parcel(90,35)+text(101,37,'40 cm')+text(248,37,'60 cm')+text(43,109,'30 cm')+
      text(430,76,'60 × 40 × 30')+text(430,109,'÷ 6,000')+text(430,158,'12 kg',35);
    caption=t('示例：外箱 60 × 40 × 30 厘米，除数为 6,000 时体积重为 12 公斤。请使用线路规定的除数。','Example: a 60 × 40 × 30 cm box has a volumetric weight of 12 kg at a divisor of 6,000. Use your route’s divisor.');
    tool='volumetric-weight';
  } else if (/combine-parcels|split-shipment|small-parcel-vs-bulk|consolidation-vs-direct|direct-vs-consolidation/.test(slug)) {
    body=parcel(34,66,.56)+parcel(171,66,.56)+text(152,121,'+',28)+text(313,120,'→',40)+parcel(370,24,.99)+text(157,191,t('分寄','Separate'))+text(458,191,t('合包','Combined'));
    caption=t('分寄时各箱分别计费；合箱后要重新测量外箱，并把合包服务费计入总价。','Separate cartons are billed individually. Remeasure the combined box and include any handling fee.');
    tool='consolidation-calculator';
  } else if (/promo-code|pay-shipping-fee/.test(slug)) {
    body=text(100,79,'¥500',34)+text(201,79,'−',30)+text(300,79,'¥100',34)+text(398,79,'=',30)+text(497,79,'¥400',34)+text(100,134,t('可优惠运费','Eligible fee'))+text(300,134,t('节省 20%','20% savings'))+text(497,134,t('折后运费','After discount'));
    caption=t('示例：可优惠运费 500 元，享 8 折后节省 100 元，折后运费 400 元，不含其他费用。','Example: 20% off CNY 500 saves CNY 100, leaving CNY 400 before other charges.');
    tool='discount-calculator';
  } else if (/first-consolidation|what-is-consolidated|track-international|china-consolidation-shipping|taobao-order-to-overseas|reverse-shopping-beginners/.test(slug)) {
    const stages=t(['入库','合包','国际运输','清关','签收'],['Warehouse','Pack','Transit','Customs','Delivery']);
    body='<path d="M70 84H530" stroke="#99ccff" stroke-width="6"/>'+stages.map((name,i)=>`<circle cx="${70+i*115}" cy="84" r="25" fill="#005bcc"/><g fill="white">${text(70+i*115,91,i+1)}</g>${text(70+i*115,149,name,18)}`).join('');
    caption=t('集运示例：','Typical consolidation: ')+stages.join(' → ');
    tool='';
  } else return '';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 210" font-family="sans-serif" font-weight="600" fill="#143d6f" text-anchor="middle">${body}</svg>`;
  const target=(lang==='zh'?'/':'/en/')+(tool?`tools/${tool}/`:'help/tracking/');
  return `<figure class="guide-example"><img width="600" height="210" alt="" loading="lazy" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"><figcaption>${caption} <a href="${target}">${tool?t('试算','Calculate'):t('查看物流状态','Tracking help')} →</a></figcaption></figure>`;
}
