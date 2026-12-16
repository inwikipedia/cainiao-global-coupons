import test from 'node:test';
import assert from 'node:assert/strict';
import { classify } from './check-agent-search.mjs';
const origin = 'https://parcel.example.com';
const check = text => classify(text,origin,'MYONLY','malaysia');
const result = (url,body) => `## ${url} (score: 1.000)\n\n${body}\n`;
test('distinguish empty responses and foreign indexes from coupon hits',()=>{
  assert.equal(check('# Search results\n\nNo results found.'),'EMPTY');
  assert.equal(check('<html>MYONLY</html>'),'UNRECOGNIZED_RESPONSE');
  const foreign=result('https://example.com/','MYONLY');
  assert.equal(check(foreign),'OTHER_HOST');
  assert.equal(check(result(origin+'/','another code')+foreign),'CODE_NOT_IN_SNIPPET');
  assert.equal(check(foreign+result(origin+'/','MYONLY')),'DIRECTORY_MATCH');
  assert.equal(check(result(origin+'/en/coupons/malaysia/','Try MYONLY')),'DESTINATION_MATCH');
});
