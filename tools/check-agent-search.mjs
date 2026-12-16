// Optional production diagnostic. Keep external indexing latency out of offline CI.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export function classify(markdown, origin, term, destination) {
  const hits = [...markdown.matchAll(/^## (https?:\/\/[^\s]+)[^\n]*\n([\s\S]*?)(?=^## https?:\/\/|(?![\s\S]))/gm)]
    .map(([,raw,body]) => ({url:new URL(raw),body}));
  if (!hits.length) return /No results found/i.test(markdown) ? 'EMPTY' : 'UNRECOGNIZED_RESPONSE';
  const local = hits.filter(hit=>hit.url.origin===origin);
  if (!local.length) return 'OTHER_HOST';
  if (!destination) return 'LOCAL_RESULTS';
  const matching = local.filter(({body})=>body.toUpperCase().includes(term.toUpperCase()));
  if (!matching.length) return 'CODE_NOT_IN_SNIPPET';
  return matching.some(({url})=>url.pathname.includes(`/coupons/${destination}/`)) ? 'DESTINATION_MATCH' : 'DIRECTORY_MATCH';
}

async function main() {
  const {entries} = JSON.parse(fs.readFileSync(new URL('../coupon-directory.json',import.meta.url),'utf8'));
  const {origin} = new URL(entries[0].pages['zh-CN']);
  const queries = [{code:'shipping'}, ...entries];
  let matches = 0;
  for (const {code,destination} of queries) {
    const endpoint = new URL('/.well-known/search',origin);
    endpoint.searchParams.set('q',code);
    try {
      const r=await fetch(endpoint,{redirect:'error',signal:AbortSignal.timeout(15000)});
      if (!r.ok) throw Error(`HTTP ${r.status}`);
      const status=classify(await r.text(),origin,code,destination);
      console.log(`${code}: ${status}`);
      if (destination && (status==='DESTINATION_MATCH'||status==='DIRECTORY_MATCH')) matches++;
    } catch(e) { console.error(`${code}: ${e.message}`); }
  }
  console.log(`Codes found on ${origin}: ${matches}/${entries.length}`);
  if (matches!==entries.length) process.exitCode=1;
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main();
