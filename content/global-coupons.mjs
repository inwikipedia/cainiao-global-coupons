import { calculatorFor } from './my-calculator.mjs';
import { copyFor, otherLocales, localizedSite } from './global.mjs';

// Never replace a hand-authored market page with a generated one.
export function completeCountries(site, pages) {
  localizedSite(site);
  const existing = new Map(pages.map(page=>[page.url,page]));
  for (const {key, path, hreflang, label} of otherLocales) {
    const t = copyFor(hreflang);
    const u = t.ui;
    const labels = [label,t.copy,t.copied,t.copy_failed,u.method,u.official,u.more];
    for (const d of site.destinations) {
      const url = `${path}coupons/${d.slug}/`;
      if (existing.has(url)) continue;
      const lang = ({ja:'ja-JP',ru:'ru-RU',th:'th-TH',ms:'ms-MY'})[key] ?? hreflang;
      const country = d[key];
      const title = `${country} · ${u.codes} · ${d.code}`;
      const heading = `${country} · ${u.tools}`;
      const common = {d,lang,labels,heading};
      const facts = `<p>${u.currency}: <bdi>CNY / ${d.currency}</bdi> · <a href="${path}help/restrictions/">${u.help}</a> · <a href="${path}help/tracking/">${u.tracking}</a></p>`;
      // A working savings example uses only the verified percentage, never a guessed freight rate.
      const off=site.code_verification.discountPercent;
      const example = `<h2>${t.example} · ${country}</h2><p>${t.prices[0]}: <bdi>500.00</bdi> · ${t.prices[2]}: <bdi>${(5*off).toFixed(2)}</bdi> · ${t.prices[1]}: <bdi>${(500-5*off).toFixed(2)}</bdi></p>`;
      pages.push({...common,url,landing:true,title,description:`${country} · ${d.code} · ${t.note}`,
        html:`<h2>${u.how} · <bdi>${d.code}</bdi></h2><ol>${t.steps.map(([name,body])=>`<li><strong>${name}</strong> — ${body}</li>`).join('')}</ol>
        ${example}<p><a href="${path}tools/discount-calculator/?to=${d.slug}">${u.tools} →</a></p>${facts}
        <h2>${t.faq_title}</h2>${t.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`});
      pages.push({...common,url:url+'shipping-calculator/',slug:'shipping-calculator',title:`${country} · ${u.shipping}`,
        description:`${country} · ${d.currency} · ${u.fees}`,html:`${facts}${calculatorFor(lang,d.currency)}
        <h2>${u.compare}</h2><p>${u.step2}</p><p>${u.step3}</p><p><a href="${path}tools/chargeable-weight/">${u.tools} →</a></p>`});
    }
  }
  return pages;
}
