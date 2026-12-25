import {readFileSync} from 'node:fs';
import {locales} from '../content/language-menu.mjs';
import {copyFor} from '../content/global.mjs';
import {contentFile,standaloneGuidePaths} from './check-discovery.mjs';
import {scheduledDate,standalonePublished,standaloneModified} from './article-schedule.mjs';
import {modifiedAt} from './page-dates.mjs';

const utc = date => new Date(date+'T00:00:00Z').toUTCString();
export function feedLabel(key) {
  return key==='zh'?'集运指南':key==='en'?'Shipping guides':copyFor(key).ui.guides;
}
function standalone(url) {
  const html=readFileSync(new URL('../'+contentFile(url),import.meta.url),'utf8');
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const article=graph['@graph'].find(node=>node['@type']==='Article');
  const desc=article.description || html.match(/<meta name="description" content="([^"]+)"/)[1];
  return {title:article.headline,desc,url,published:standalonePublished(url),updated:standaloneModified(url)};
}
export function writeArticleFeeds({site,base,slugs,guideFor,schedule,esc,write}) {
  for(const {key,path,hreflang} of locales) {
    const label=feedLabel(key);
    const rows=slugs.map(slug=>{
      const url=`${path}guides/${slug}/`, published=scheduledDate(url,schedule);
      const {title,desc}=guideFor(key,slug);
      return {title,desc,url,published,updated:modifiedAt(url,published)};
    });
    if(key==='zh')rows.push(...standaloneGuidePaths.filter(p=>p.endsWith('.html')).map(standalone));
    rows.sort((a,b)=>b.updated.localeCompare(a.updated)||b.published.localeCompare(a.published)||a.url.localeCompare(b.url,'en'));
    const items=rows.map(({title,desc,url,published,updated})=>{
      if(!title || !desc)throw Error(`Missing RSS content: ${url}`);
      const link=esc(base+url);
      return `  <item><title>${esc(title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid>
    <pubDate>${utc(published)}</pubDate><atom:updated>${updated}T00:00:00Z</atom:updated>
    <description>${esc(desc)}</description></item>`;
    });
    write(path+'feed.xml',`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(site.site_name)} · ${esc(label)}</title><link>${esc(base+path)}guides/</link>
  <language>${hreflang}</language><description>${esc(label)} · ${esc(site.site_name)}</description>
  <atom:link href="${esc(base+path)}feed.xml" rel="self" type="application/rss+xml"/>
  <lastBuildDate>${utc(rows[0].updated)}</lastBuildDate>
${items.join('\n')}
</channel>
</rss>\n`);
  }
}
