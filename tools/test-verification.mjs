import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateVerification, directoryEvidence, reviewDay} from './code-verification.mjs';

const site=()=>JSON.parse(readFileSync(new URL('../site-data.json',import.meta.url),'utf8'));
const day='2026-12-25';
function fixture() {
  const s=site();
  for(const r of Object.values(s.code_verification)) Object.assign(r,{reviewedOn:'2026-12-24',expiresOn:null,redemption:null});
  return s;
}
test('shipping notes match the 20% discount in every configured language',()=>{
  const {discountPercent,shippingNoteLabels,shippingDiscountLabels}=site();
  assert.equal(discountPercent,20);
  assert.deepEqual(Object.keys(shippingNoteLabels).sort(),Object.keys(shippingDiscountLabels).sort());
  for(const lang of ['zh','zh-TW','en','ja','th','ru','fr','ms']) {
    const label=shippingDiscountLabels[lang].replace('{off}',discountPercent).replace('{rate}',(100-discountPercent)/10);
    assert.equal(shippingNoteLabels[lang],label);
    assert.match(label,lang.startsWith('zh') ? /8折/ : /20\s*%/);
  }
});
test('separate reviews never update a different destination or imply redemption',()=>{
  const s=fixture();
  s.code_verification.canada.reviewedOn=day;
  const r=validateVerification(s,day);
  assert.equal(r.australia.reviewedOn,'2026-12-24');
  assert.equal(directoryEvidence(r.canada).redeemedOn,null);
  assert.equal(directoryEvidence(r.canada).reviewedOn,day);
});
test('replacement codes, unknown keys, raw receipts and missing reviews stop publication',()=>{
  for(const edit of [s=>delete s.discountPercent,s=>s.discountPercent=80,
    s=>delete s.code_verification.canada, s=>s.code_verification.extra={},
    s=>s.code_verification.canada.receipt='private',s=>s.destinations[0].code='REPLACED',
    s=>s.code_verification.canada.status='needs_review',s=>s.code_verification.canada.status='expired',
    s=>s.code_verification.canada.status='reference',s=>s.code_verification.canada.validity='checkout_determined',
    s=>s.code_verification.canada.status='guaranteed']) {
    const s=fixture();edit(s);assert.throws(()=>validateVerification(s,day));
  }
});
test('calendar dates, expiration and timezone boundaries',()=>{
  const s=fixture(),r=s.code_verification.canada;
  assert.equal(reviewDay(new Date('2026-12-24T16:00:00Z')),day);
  r.expiresOn=day;validateVerification(s,day);
  assert.throws(()=>validateVerification(s,'2026-12-26'),/expired/);
  for(const date of ['2026-12-26','2026-02-29','0000-01-01',null,'2026-1-2']) {
    r.reviewedOn=date;assert.throws(()=>validateVerification(s,day));
  }
});
test('historical redemption is bound to the reviewed code and destination, not a promise',()=>{
  const s=fixture(),r=s.code_verification.canada;
  const evidence={destination:'canada',code:r.code,redeemedOn:'2026-12-23',method:'checkout_receipt_review'};
  r.redemption=evidence;
  const entry=directoryEvidence(validateVerification(s,day).canada);
  assert.equal(entry.redeemedOn,evidence.redeemedOn);
  assert.equal(entry.status,'verified');
  assert.equal(entry.validity,'long_term');
  assert.ok(!Object.hasOwn(entry,'redemption'));
  for(const change of [{destination:'japan'},{code:'OLD'},{method:'copy_click'},{redeemedOn:day},{orderId:'private'}]){
    r.redemption={...evidence,...change};assert.throws(()=>validateVerification(s,day));
  }
});
