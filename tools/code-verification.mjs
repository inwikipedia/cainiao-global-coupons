import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Dates are editorial calendar days in the project's operating time zone.
export function reviewDay(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(now);
}
function day(value, label) {
  const parsed = new Date(`${value}T00:00:00Z`);
  if (typeof value !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(+parsed) || parsed.toISOString().slice(0,10)!==value) {
    throw Error(`${label}: invalid calendar date ${value}`);
  }
}
function exactKeys(record, keys, label) {
  if (!record || typeof record!=='object' || Array.isArray(record) || Object.keys(record).length!==keys.length || keys.some(k=>!Object.hasOwn(record,k))) {
    throw Error(`${label}: expected exactly ${keys.join(', ')}`);
  }
}

// A successful checkout is a historical observation, not a blanket status.
// Do not store receipts, customer details or links to private files in the public tree.
export function validateVerification(site, today=reviewDay()) {
  day(today,'review day');
  if(site.discountPercent!==20) throw Error('Expected 20% shipping discount');
  const slugs=site.destinations.map(d=>d.slug);
  if (!slugs.length || new Set(slugs).size!==slugs.length || new Set(site.destinations.map(d=>d.code)).size!==slugs.length) throw Error('Duplicate or missing destination/code');
  const records=site.code_verification;
  exactKeys(records,slugs,'code_verification');
  for(const {slug,code} of site.destinations) {
    const r=records[slug];
    exactKeys(r,['code','source','status','validity','reviewedOn','expiresOn','redemption'],slug);
    if(!code || r.code!==code) throw Error(`${slug}: code changed; review the new code before publishing`);
    if(r.source!=='site_operator' || r.validity!=='long_term' || r.status!=='verified') throw Error(`${slug}: not publishable (${r.status})`);
    day(r.reviewedOn,slug);
    if(r.reviewedOn>today) throw Error(`${slug}: future review`);
    if(r.expiresOn!==null) {
      day(r.expiresOn,slug);
      if(r.expiresOn<today) throw Error(`${slug}: expired on ${r.expiresOn}`);
    }
    if(r.redemption!==null) {
      const e=r.redemption;
      exactKeys(e,['destination','code','redeemedOn','method'],`${slug}.redemption`);
      day(e.redeemedOn,slug);
      if(e.destination!==slug || e.code!==code || e.method!=='checkout_receipt_review' || e.redeemedOn>r.reviewedOn) throw Error(`${slug}: invalid redemption evidence`);
    }
  }
  return records;
}

export function directoryEvidence(record) {
  const {source,status,validity,reviewedOn,expiresOn,redemption}=record;
  return {source,status,validity,reviewedOn,expiresOn,redeemedOn:redemption?.redeemedOn ?? null};
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const site=JSON.parse(readFileSync(new URL('../site-data.json',import.meta.url),'utf8'));
  const records=validateVerification(site);
  console.table(Object.entries(records).map(([destination,r])=>({destination,code:r.code,...directoryEvidence(r)})));
}
