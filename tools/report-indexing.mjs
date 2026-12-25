import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {parse} from 'csv-parse/sync';
import {sitemapFiles,contentFile} from './check-discovery.mjs';
import {locales} from '../content/language-menu.mjs';

const read = path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const origin=JSON.parse(read('site-data.json')).site_url;
const languageRoots=[...locales].sort((a,b)=>b.path.length-a.path.length);
export function inventory(){
  const pages=new Map();
  const schedule=JSON.parse(read('content/article-schedule.json'));
  const revisions=JSON.parse(read('content/page-dates.json'));
  for(const file of sitemapFiles) for(const [,url,modified] of read(file).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)){
    if(new URL(url).origin!==origin || pages.has(url)) throw Error(`Unexpected sitemap URL: ${url}`);
    const path=new URL(url).pathname;
    const locale=languageRoots.find(l=>path.startsWith(l.path));
    const suffix=path.slice(locale.path.length);
    const family=/^coupons\/[^/]+\/$/.test(suffix)?'destination':suffix.split('/')[0]||'home';
    pages.set(url,{language:locale.key,family,modified,published:schedule[contentFile(path)]??revisions[path]?.publishedAt});
  }
  return pages;
}

// An issue export lists examples only. Never infer positive coverage from missing rows.
export function issueRows(csv) {
  const tab=csv.trimStart().split(/\r?\n/,1)[0].includes('\t');
  const [header,...rows]=parse(csv,{bom:true,trim:true,skip_empty_lines:true,delimiter:tab?'\t':',',relax_column_count_less:tab});
  // A copied table may end with prose. Reject malformed URLs rather than dropping them.
  while(tab && rows.length && rows.at(-1).length===1 && !/https?:|[./]/i.test(rows.at(-1)[0])) rows.pop();
  const index=header?.findIndex(h=>h.toLowerCase()==='url' || ['网址','網址'].includes(h));
  if(!(index>=0) || !rows.length) throw Error('Expected a non-empty page indexing issue CSV with a URL column');
  const column=header.findIndex(h=>['last crawled','上次抓取时间','上次抓取日期','上次檢索日期'].includes(h.toLowerCase()));
  return rows.map(row=>{
    const raw=row[column];
    if(column<0 || !raw || raw==='—' || raw==='-') return {url:row[index],status:'issueSample'};
    const match=raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if(!match)throw Error('Expected Last crawled in YYYY-MM-DD or YYYY/M/D format');
    const lastCrawl=match.slice(1).map(n=>n.padStart(2,'0')).join('-');
    if(!Number.isFinite(Date.parse(lastCrawl))||new Date(lastCrawl).toISOString().slice(0,10)!==lastCrawl)throw Error('Invalid crawl date');
    return {url:row[index],status:'issueSample',lastCrawl};
  });
}

// Accept an array of URL Inspection API results, or one JSON object per line.
// Link each response to the *requested* URL, not to a potentially different canonical URL.
export function inspectionRows(text){
  const raw=text.trim().replace(/^\uFEFF/,'');
  const rows=raw.startsWith('[')?JSON.parse(raw):raw.split(/\r?\n/).filter(Boolean).map(line=>JSON.parse(line));
  if(!rows.length) throw Error('No URL inspection results');
  return rows.map(({inspectionUrl,inspectionResult})=>{
    const state=inspectionResult?.indexStatusResult;
    if(!inspectionUrl || !state?.verdict) throw Error('Each result needs inspectionUrl and inspectionResult.indexStatusResult.verdict');
    const status=({PASS:'pass',FAIL:'fail',NEUTRAL:'excluded',PARTIAL:'partial'})[state.verdict]??'unknown';
    return {url:inspectionUrl,status,reason:state.coverageState,canonical:state.googleCanonical,...(state.userCanonical?{declaredCanonical:state.userCanonical}:{}),lastCrawl:state.lastCrawlTime};
  });
}

export function summarize(pages,rows) {
  const seen=new Set(),findings=[],groups=new Map();
  const blank=()=>({total:0,reported:0,pass:0,fail:0,excluded:0,partial:0,unknown:0,issueSample:0,canonicalMismatch:0,publishedAfterCrawl:0,modifiedAfterCrawl:0});
  const totals=blank();
  const key=p=>`${p.language}/${p.family}`;
  for(const p of pages.values()){
    if(!groups.has(key(p))) groups.set(key(p),blank());
    groups.get(key(p)).total++;totals.total++;
  }
  for(const record of rows){
    const {url,status,canonical}=record;
    if(new URL(url).origin!==origin) throw Error('Wrong Search Console property: import only URLs from '+origin);
    if(seen.has(url)) throw Error('Duplicate URL: use a single snapshot per report');
    seen.add(url);
    const p=pages.get(url);
    if(!p){findings.push({...record,status:'outsideSitemap'});continue;}
    const mismatch=Boolean(canonical && canonical!==url);
    for(const group of [totals,groups.get(key(p))]){
      if(record.lastCrawl && p.published>record.lastCrawl.slice(0,10)) group.publishedAfterCrawl++;
      if(record.lastCrawl && p.modified>record.lastCrawl.slice(0,10)) group.modifiedAfterCrawl++;
      group.reported++;group[status]++;if(mismatch)group.canonicalMismatch++;
    }
    if(status!=='pass'||mismatch) findings.push({...record,published:p.published,modified:p.modified});
  }
  for(const g of [totals,...groups.values()]) g.unreported=g.total-g.reported;
  return {totals,groups,findings};
}
// Disjoint review queues: dates and directives are not observations of Google's current index.
export function reviewQueues(pages,rows) {
  summarize(pages,rows); // Validate property and duplicate URLs consistently with reporting.
  const counts={revisionAfterCrawl:0,inspectReasonAndCanonical:0,noCrawlDate:0,outsideSitemap:0,unreported:pages.size};
  for(const row of rows){
    const page=pages.get(row.url);
    if(!page){counts.outsideSitemap++;continue;}
    counts.unreported--;
    const day=row.lastCrawl?.slice(0,10);
    if(!day) counts.noCrawlDate++;
    else if(day<page.modified) counts.revisionAfterCrawl++;
    else counts.inspectReasonAndCanonical++;
  }
  return counts;
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,file,output,...unexpected]=process.argv.slice(2);
  if(!['--issues','--inspection'].includes(mode)||!file||(output!==undefined&&output!=='--counts-only')||unexpected.length) throw Error('npm run report:indexing -- --issues <Table.csv> | --inspection <results.jsonl> [--counts-only]');
  const text=readFileSync(file,'utf8');
  const rows=mode==='--issues'?issueRows(text):inspectionRows(text);
  const pages=inventory();
  const {totals,groups,findings}=summarize(pages,rows);
  console.log('网页索引报告仅代表输入样本；unreported 为未提供结果，不是未收录。');
  console.table([totals]);
  console.table(Object.fromEntries([...groups].filter(([,g])=>g.reported)));
  console.table([reviewQueues(pages,rows)]);
  if(output!=='--counts-only'){
    console.log('需要复查（前 30 项）：',findings.length);
    console.table(findings.slice(0,30));
  }
}
