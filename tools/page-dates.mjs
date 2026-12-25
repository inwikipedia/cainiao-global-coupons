import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {reviewDay} from './code-verification.mjs';

const records=JSON.parse(readFileSync(new URL('../content/page-dates.json',import.meta.url),'utf8'));
const today=reviewDay();
export function checkDay(day, label, limit=today) {
  const value=Date.parse(day+'T00:00:00Z');
  if(typeof day!=='string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(value) || new Date(value).toISOString().slice(0,10)!==day || day>limit) throw Error(`Invalid or future date: ${label} ${day}`);
  return day;
}
export function resolveDates(url,record,published,limit=today) {
  if (record?.publishedAt && published && published!==record.publishedAt) throw Error(`Conflicting publication dates: ${url}`);
  published ??=record?.publishedAt;
  if(published!==undefined) checkDay(published,url,limit);
  const updated=checkDay(record?.modifiedAt ?? published,url,limit);
  if(published && updated<published) throw Error(`Revision before publication: ${url}`);
  const reviewed=record?.reviewedAt;
  if(reviewed!==undefined) checkDay(reviewed,url,limit);
  return {published,updated,reviewed};
}
for(const [url,r] of Object.entries(records)) {
  if(!/^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?$/.test(url) || !r || !Object.keys(r).length || Object.keys(r).some(k=>!['modifiedAt','reviewedAt','publishedAt'].includes(k))) throw Error(`Invalid page record: ${url}`);
  for(const day of Object.values(r)) checkDay(day,url);
}
export const pageDates=(url,published)=>resolveDates(url,records[url],published);
export const modifiedAt=(url,published)=>pageDates(url,published).updated;
export function checkDateInventory(urls) {
  for(const url of Object.keys(records)) if(!urls.has(url)) throw Error(`Date record without a page: ${url}`);
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const locales=JSON.parse(readFileSync(new URL('../content/languages.json',import.meta.url),'utf8'));
  console.log(JSON.stringify(Object.fromEntries(locales.map(l=>[l.key,modifiedAt(l.path)]))));
}
