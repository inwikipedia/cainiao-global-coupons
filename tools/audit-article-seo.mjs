// Check the published HTML, not the source model. Navigation, code lists and
// bottom-of-page recommendations do not count as contextual guide links.
import { readFileSync } from 'node:fs';
import { contentFile, standaloneGuidePaths } from './check-discovery.mjs';
import { locales } from '../content/language-menu.mjs';
const read = path => readFileSync(new URL('../'+path, import.meta.url),'utf8');
const origin = new URL(JSON.parse(read('site-data.json')).site_url).origin;
const standalone = new Set(standaloneGuidePaths.filter(url=>url.endsWith('.html')));
const articles = new Set([...read('sitemap-guides.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(m=>new URL(m[1]).pathname).filter(url=>!url.endsWith('/guides/') && url!=='/zh-guides/'));
const stats={articles:articles.size, keywords:0, emphasis:0, guideLinks:0, tools:0, destinations:0, citations:0};
const issues=[];
for (const url of articles) {
  const html=read(contentFile(url));
  const data=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(m=>JSON.parse(m[1])).flatMap(x=>x['@graph']||x).find(x=>x['@type']==='Article');
  const independent=standalone.has(url);
  const body=independent
    ? html.split('<main>')[1]?.split(/<h2[^>]*>延伸阅读/)[0]
    : [...html.matchAll(/<section aria-labelledby="s\d+">([\s\S]*?)<\/section>/g)].map(m=>m[1]).join('');
  if (!body) { issues.push(`${url} missing body`); continue; }
  const links=[...body.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>new URL(m[1],origin+url)).filter(u=>u.origin===origin);
  const prefix=independent?'/':url.split('guides/')[0];
  const keywords=data?.keywords;
  if (Array.isArray(keywords) && keywords.length && keywords.every(k=>typeof k==='string' && k.trim())) stats.keywords++;
  else issues.push(`${url} missing Article keywords`);
  if (/<strong>[^<]+/.test(body) || /<strong>/.test(html.match(/<div class="takeaways">([\s\S]*?)<\/div>/)?.[1] || '')) stats.emphasis++;
  else issues.push(`${url} missing emphasis`);
  if (links.some(u=>articles.has(u.pathname) && u.pathname!==url)) stats.guideLinks++;
  else issues.push(`${url} missing contextual guide link`);
  if (links.some(u=>u.pathname.startsWith(prefix+'tools/')||u.pathname.endsWith('/shipping-calculator/'))) stats.tools++;
  if (links.some(u=>u.pathname.startsWith(prefix+'coupons/') && u.pathname.slice(prefix.length).split('/').length===3)) stats.destinations++;
  if (links.some(u=>u.hash.startsWith('#source-'))) stats.citations++;
  for (const link of links.filter(u=>u.hash.startsWith('#source-'))) {
    if (!html.includes(`id="${link.hash.slice(1)}"`)) issues.push(`${url} missing ${link.hash}`);
  }
}
if (articles.size!==locales.length * JSON.parse(read('content/guide-manifest.json')).languages.zh + standalone.size) issues.push('Guide inventory mismatch');
console.log('Article coverage (page counts):',stats);
if (issues.length) {console.error(issues.length,issues.slice(0,12));process.exitCode=1;}
