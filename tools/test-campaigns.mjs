import assert from 'node:assert/strict';
import test from 'node:test';
import { campaignState, queryCampaigns } from './campaigns.mjs';

const start = '2026-11-30T16:00:00Z';
const last = '2026-12-31T15:59:59.999Z';
const after = '2026-12-31T16:00:00Z';
const empty = { active: [], calendar: [], archived: [] };
const offer = Object.freeze({
  id: 'malaysia/test', country: 'malaysia', path: '/coupons/malaysia/test/',
  kind: 'campaign', timeZone: 'Asia/Kuala_Lumpur',
  startsOn: '2026-12-01', endsOn: '2026-12-31',
  verified: true, verifiedOn: '2026-11-30', source: 'https://example.org/terms'
});

test('Malaysia price guide moves from calendar to history at local midnight', () => {
  const { calendar, active } = queryCampaigns({ country: 'malaysia', now: last });
  const guide = calendar.find(r => r.id === 'malaysia/december-2026');
  assert.equal(guide.kind, 'calendar');
  assert.equal(guide.path, '/coupons/malaysia/december-2026/');
  assert.equal(guide.timeZone, 'Asia/Kuala_Lumpur');
  assert.ok(!active.includes(guide));
  assert.equal(campaignState(guide, Date.parse(start) - 1), 'upcoming');
  assert.equal(campaignState(guide, new Date(start)), 'calendar');
  const history = queryCampaigns({ now: after });
  assert.ok(history.archived.includes(guide));
  assert.ok(!history.calendar.includes(guide));
  assert.ok(!queryCampaigns({ country: 'japan', now: last }).calendar.includes(guide));
});

test('verified offer uses inclusive local dates and separate archive', () => {
  assert.deepEqual(queryCampaigns({ now: Date.parse(start) - 1 }, [offer]), empty);
  for (const now of [start, last, '2026-12-31T23:59:59+08:00']) {
    assert.deepEqual(queryCampaigns({ now }, [offer]), { ...empty, active: [offer] });
  }
  assert.deepEqual(queryCampaigns({ now: after }, [offer]), { ...empty, archived: [offer] });
});

test('early withdrawal hides an offer even after expiry', () => {
  const record = { ...offer, withdrawnOn: '2026-12-10' };
  assert.equal(campaignState(record, '2026-12-09T15:59:59Z'), 'active');
  assert.equal(campaignState(record, '2026-12-09T16:00:00Z'), 'withdrawn');
  assert.deepEqual(queryCampaigns({ now: after }, [record]), empty);
});

test('pending records never enter public lists', () => {
  for (const patch of [{ verified: undefined }, { verified: false }, { verified: 'true' },
    { verifiedOn: undefined }, { source: '' }, { source: 'javascript:void(0)' }]) {
    const record = { ...offer, ...patch };
    assert.equal(campaignState(record, start), 'pending');
    for (const now of [start, after]) assert.deepEqual(queryCampaigns({ now }, [record]), empty);
  }
  assert.equal(campaignState({ ...offer, verifiedOn: '2026-12-02' }, start), 'pending');
});

test('invalid dates, kinds, zones and ambiguous clocks fail closed', () => {
  for (const patch of [{ startsOn: undefined }, { endsOn: '2026-12-32' },
    { startsOn: '2026-02-29' }, { endsOn: '2026-11-30' }, { verifiedOn: '2026-11-31' },
    { withdrawnOn: 'bad' }, { timeZone: 'Unknown/Zone' }, { kind: 'other' }]) {
    const record = { ...offer, ...patch };
    assert.equal(campaignState(record, start), 'invalid');
    assert.deepEqual(queryCampaigns({ now: start }, [record]), empty);
  }
  for (const now of [new Date(NaN), '2026-12-01T00:00', '2026-11-31T16:00:00Z']) {
    assert.equal(campaignState(offer, now), 'invalid');
  }
});

import {campaignIndex,campaignList,campaignModified} from './campaign-display.mjs';
import {registry} from './campaigns.mjs';
test('a price guide moves to the archive and does not become a live offer',()=>{
  const guide=registry.find(r=>r.id==='malaysia/december-2026');
  const render=now=>campaignList('zh','/',[{url:guide.path,title:'十二月核价指南'}],String,campaignIndex([guide],now));
  assert.match(render(last),/data-campaigns="calendar"/);
  assert.match(render(after),/data-campaigns="archived"/);
  assert.doesNotMatch(render(after),/data-campaigns="calendar"/);
  assert.match(render(after),/目前没有已确认/);
  for (const url of ['/promotions/','/ms/coupons/malaysia/december-2026/']) {
    assert.equal(campaignModified(url,campaignIndex([guide],after)),'2027-01-01');
  }
});
test('campaign presentation excludes pending and withdrawn offers; scheduled offers are separate',()=>{
  const render=(record,now)=>campaignList('en','/en/',[{url:'/en'+offer.path,title:'Sample offer'}],String,campaignIndex([record],now));
  assert.match(render(offer,Date.parse(start)-1),/data-campaigns="upcoming"/);
  assert.match(render(offer,start),/data-campaigns="active"[^]*Sample offer/);
  assert.doesNotMatch(render({...offer,verified:false},start),/Sample offer/);
  assert.doesNotMatch(render({...offer,withdrawnOn:'2026-12-01'},start),/Sample offer/);
  assert.throws(()=>campaignIndex([offer,offer],start),/Invalid campaign/);
});
