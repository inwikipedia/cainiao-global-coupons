import {readFileSync} from 'node:fs';
const originals=JSON.parse(readFileSync(new URL('../content/coupon-images.json',import.meta.url),'utf8'));

// The artwork itself is Chinese. Never use it for another language or a replaced code.
export function checkoutImage(page) {
  if (!page.landing || page.lang!=='zh-CN') return null;
  const {slug,zh,code}=page.d;
  if (originals[slug]?.code!==code) return null;
  const path=`/assets/coupon-images/${slug}-${code.toLowerCase()}`;
  return {src:path+'-1280.webp',small:path+'-640.webp',alt:`寄往${zh}的菜鸟集运结算示意图，红框标出优惠码 ${code} 的输入位置`};
}

export function checkoutFigure(page,image,esc) {
  if (!image) return '';
  const {zh,code}=page.d;
  return `<figure id="checkout-example" class="checkout-example">
<a href="${image.src}" aria-label="放大查看${esc(zh)}集运优惠码输入位置"><img src="${image.src}" srcset="${image.small} 640w, ${image.src} 1280w" sizes="(max-width: 860px) calc(100vw - 40px), 820px" width="1280" height="720" loading="lazy" decoding="async" alt="${esc(image.alt)}"></a>
<figcaption>寄往${esc(zh)}：在国际运费结算页找到「优惠码」栏，输入 <bdi>${esc(code)}</bdi>，再核对抵扣明细。图中金额仅作界面示例。<a href="${image.src}">查看大图</a></figcaption></figure>`;
}
