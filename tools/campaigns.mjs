import { readFileSync } from 'node:fs';

export const registry = Object.freeze(JSON.parse(
  readFileSync(new URL('../content/campaigns.json', import.meta.url), 'utf8')
).map(Object.freeze));

function validDay(day) {
  if (typeof day !== 'string' || !/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === day;
}

// Accept an instant, never a host-local date string.
export function campaignDay(now, timeZone) {
  if (typeof timeZone !== 'string' || !timeZone.trim()) return null;
  if (typeof now === 'string') {
    if (!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(now)
        || !validDay(now.slice(0, 10))) return null;
  } else if (!(now instanceof Date) && typeof now !== 'number') return null;
  try {
    return new Intl.DateTimeFormat('sv-SE', { timeZone }).format(new Date(now));
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

function validSource(source) {
  if (typeof source !== 'string' || !/^https?:\/\//i.test(source)) return false;
  try {
    const url = new URL(source);
    return !url.username && !url.password && url.protocol==='https:';
  } catch {return false;}
}

// All *On fields are local YYYY-MM-DD. The end date is inclusive;
// withdrawal takes effect at the start of withdrawnOn and suppresses archives too.
export function campaignState(record, now) {
  if (!record || !['calendar', 'campaign'].includes(record.kind)) return 'invalid';
  const { kind, startsOn, endsOn, withdrawnOn, verifiedOn, timeZone } = record;
  const today = campaignDay(now, timeZone);
  if (!today || !validDay(startsOn) || !validDay(endsOn) || startsOn > endsOn
      || (withdrawnOn != null && !validDay(withdrawnOn))) return 'invalid';
  if (withdrawnOn && today >= withdrawnOn) return 'withdrawn';
  if (kind === 'campaign') {
    if (record.verified !== true || !validSource(record.source) || !verifiedOn) return 'pending';
    if (!validDay(verifiedOn) || verifiedOn > endsOn) return 'invalid';
    if (verifiedOn > today) return 'pending';
  }
  if (today < startsOn) return 'upcoming';
  if (today > endsOn) return 'archived';
  return kind === 'calendar' ? 'calendar' : 'active';
}

// Only active is a live offer. Use path to look up localized page copy.
export function queryCampaigns({ country, now = new Date() } = {}, records = registry) {
  const result = { active: [], calendar: [], archived: [] };
  for (const record of records) {
    if (country !== undefined && record?.country !== country) continue;
    const state = campaignState(record, now);
    if (Object.hasOwn(result, state)) result[state].push(record);
  }
  return result;
}
