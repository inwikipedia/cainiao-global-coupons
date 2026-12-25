import {readFileSync} from 'node:fs';
const originals=JSON.parse(readFileSync(new URL('../content/coupon-images.json',import.meta.url),'utf8'));

// The artwork itself is Chinese. Never use it for another language or a replaced code.
export function checkoutImage(page) {
  if (!page.landing || page.lang!=='zh-CN') return null;
  const {slug,zh,code}=page.d;
  const original=originals[slug];
  if (original?.code!==code) return null;
  const path=`/assets/coupon-images/${slug}-${code.toLowerCase()}`;
  const guide=original.kind==='shipping-guide';
  return {src:path+'-1280.webp',small:path+'-640.webp',guide,
    alt:guide?`寄往${zh}的菜鸟集运优惠码 ${code} 结算指南：符合条件的运费 100 元，8 折后为 80 元`:`寄往${zh}的菜鸟集运结算示意图，红框标出优惠码 ${code} 的输入位置`};
}

export function checkoutFigure(page,image,esc) {
  if (!image) return '';
  const {zh,code}=page.d;
  const large=image.guide?`放大查看${zh}集运结算指南`:`放大查看${zh}集运优惠码输入位置`;
  const example=image.guide?'图中为运费试算：100 元符合条件的运费，8 折后为 80 元。':'图中金额仅作界面示例。';
  return `<figure id="checkout-example" class="checkout-example">
<a href="${image.src}" aria-label="${esc(large)}"><img src="${image.src}" srcset="${image.small} 640w, ${image.src} 1280w" sizes="(max-width: 860px) calc(100vw - 40px), 820px" width="1280" height="720" loading="lazy" decoding="async" alt="${esc(image.alt)}"></a>
<figcaption>寄往${esc(zh)}：在国际运费结算页找到「优惠码」栏，输入 <bdi>${esc(code)}</bdi>，再核对抵扣明细。${example}<a href="${image.src}">查看大图</a></figcaption></figure>`;
}
