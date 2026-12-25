import {readFileSync} from 'node:fs';
import {locales,localeFor} from './language-menu.mjs';
import {copyFor} from './global.mjs';

const questions = new Map(locales.map(({key})=>[key,
  JSON.parse(readFileSync(new URL(`./market-faq/${key}.json`,import.meta.url),'utf8'))
]));

// Only the destination-specific answer goes into FAQPage. Shared checkout
// guidance is useful on the page but must not be marked up on 10 copies.
export function marketFaq(page,esc,canonical) {
  if(!page.landing) return {html:'',schema:''};
  const {lang,d}=page;
  const {key}=localeFor(lang);
  const local=copyFor(lang);
  const title=local?.faq_title ?? (key==='zh'?'常见问题':'Frequently asked questions');
  const row=questions.get(key)?.[d.slug];
  if(!Array.isArray(row) || row.length!==2 || row.some(s=>typeof s!=='string' || !s.trim()))
    throw Error(`Missing destination FAQ: ${page.url}`);
  const [q,a]=row;
  const shared=local?.faq ?? (key==='zh' ? [
    [`${d.code} 在哪里填写？`,`寄往${d.zh}的包裹入库合包后，在国际运费结算页查找优惠码输入框。如果页面提供该入口，输入 ${d.code} 并核对实付金额。`],
    [`${d.code} 能和优惠券叠加吗？`,'先记录用券后的总额，再应用优惠码。若原有优惠被替换，请比较两种方案的实付金额。'],
    [`${d.code} 无法使用怎么办？`,`确认目的地为${d.zh}，核对代码前后是否有空格，再逐项查看结算页的线路、账户与金额要求。`]
  ] : [
    [`Can I combine ${d.code} with a voucher?`,'Compare the total before and after applying the code. If the code replaces a better voucher, use the lower total shown at checkout.']
  ]);
  const schema={'@context':'https://schema.org','@type':'FAQPage','@id':canonical+'#destination-faq',inLanguage:lang,
    mainEntity:[{'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}]};
  const details=shared.map(([question,answer])=>`<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
  return {
    html:`<section class="geo-faq" id="destination-faq" aria-labelledby="faq-heading"><h2 id="faq-heading">${esc(title)}</h2><h3>${esc(q)}</h3><p>${esc(a)}</p>${details}</section>`,
    schema:`<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
  };
}
