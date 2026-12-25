import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parse} from 'csv-parse/sync';
import {checkoutImage} from './checkout-image.mjs';

const site=JSON.parse(readFileSync(new URL('../site-data.json',import.meta.url),'utf8'));
const targets=site.destinations.map(d=>({url:`${site.site_url}/coupons/${d.slug}/`,code:d.code,
  image:checkoutImage({d,lang:'zh-CN',landing:true})?.src}));

// GSC Search type = Image, Pages tab. The metric belongs to the landing URL, not the asset.
export function readImagePages(csv) {
  const [headers,...rows]=parse(csv,{bom:true,trim:true,skip_empty_lines:true});
  const col=(...aliases)=>{
    const i=headers?.findIndex(h=>aliases.includes(h.toLowerCase()));
    if(!(i>=0)) throw Error(`Missing ${aliases[0]}: export the Pages tab for image search`);
    return i;
  };
  const page=col('top pages','page','pages','热门网页','网页','熱門網頁','網頁');
  const clicks=col('clicks','点击次数','點擊次數','点击量','點擊數');
  const impressions=col('impressions','展示次数','曝光次数','曝光次數','曝光量','展示量');
  const position=col('position','average position','排名','平均排名');
  const metrics=new Map();
  for (const row of rows) {
    const url=new URL(row[page]);
    if(url.origin!==site.site_url) continue;
    if(metrics.has(url.href)) throw Error('Duplicate page: expected a single period, not a concatenated export');
    const count=i=>{
      if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(row[i])) throw Error('Invalid count in image performance CSV');
      return Number(row[i].replaceAll(',',''));
    };
    const c=count(clicks),n=count(impressions),rank=row[position];
    if(n && (!Number.isFinite(Number(rank))||Number(rank)<=0)) throw Error('Invalid average position');
    metrics.set(url.href,{clicks:c,impressions:n,ctr:n?(100*c/n).toFixed(2)+'%':null,position:n?Number(rank):null});
  }
  if (!metrics.size) throw Error('No rows for this site. Check the property and export filters.');
  return metrics;
}

export function imageReport(current,previous) {
  return targets.map(({url,code,image})=>{
    const now=current.get(url),before=previous?.get(url);
    return {code,url,image,clicks:now?.clicks??null,impressions:now?.impressions??null,ctr:now?.ctr??null,position:now?.position??null,
      deltaClicks:now&&before?now.clicks-before.clicks:null,deltaImpressions:now&&before?now.impressions-before.impressions:null};
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const files=process.argv.slice(2);
  if (files.length<1 || files.length>2) throw Error('npm run report:images -- <current-image-pages.csv> [previous-image-pages.csv]');
  const rows=imageReport(...files.map(f=>readImagePages(readFileSync(f,'utf8'))));
  console.log('图片搜索 · 目的地落地页（非单张图片）；null = 无对应行或无法计算。');
  console.table(rows.map(({url,image,...metrics})=>metrics));
  if(rows.every(r=>r.clicks===null))console.warn('导出数据未包含这 10 个落地页，不能推断为零曝光。');
}
