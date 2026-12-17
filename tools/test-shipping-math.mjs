// node --test tools/test-shipping-math.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const context = {};
const script = readFileSync(new URL('../assets/shipping-math.js', import.meta.url), 'utf8');
runInNewContext(script, context);
const { discount, weight } = context.shippingMath;

test('classic script exposes only shippingMath', () => {
  assert.deepEqual(Object.keys(context), ['shippingMath']);
  assert.deepEqual(Object.keys(context.shippingMath).sort(), ['discount', 'weight']);
});

test('20% off, rounding the amount to cents before splitting it', () => {
  for (const [amount, saved, total] of [
    [0, 0, 0], [100, 20, 80], [19.99, 4, 15.99], [0.02, 0, 0.02],
    [0.03, 0.01, 0.02], [1.005, 0.2, 0.81],
  ]) assert.deepEqual({ ...discount(amount) }, { saved, total });
});

test('larger weight wins; step zero preserves unrounded weight', () => {
  assert.deepEqual({ ...weight(2, 30, 20, 11, 6000, 0.5) }, { volume: 1.1, chargeable: 2 });
  assert.deepEqual({ ...weight(1, 30, 20, 11, 6000, 0.5) }, { volume: 1.1, chargeable: 1.5 });
  assert.deepEqual({ ...weight(1, 20, 20, 20, 6000, 0) }, { volume: 4 / 3, chargeable: 4 / 3 });
  assert.equal(weight(2.1234, 1, 1, 1, 5000, 0).chargeable, 2.1234);
});

test('floating point noise does not add a step, real excess does', () => {
  assert.equal(weight(0.1 + 0.2, 1, 1, 1, 5000, 0.1).chargeable, 0.3);
  assert.equal(weight(0.01, 0.1, 0.2, 10, 1, 0.1).chargeable, 0.2);
  assert.equal(weight(0.300000000001, 1, 1, 1, 5000, 0.1).chargeable, 0.4);
  assert.equal(weight(2.1e-7, 1, 1, 1, 1e8, 1e-7).chargeable, 3e-7);
  assert.equal(weight(1e-12, 1, 1, 1, 1e12, 0.5).chargeable, 0.5);
});

test('rejects invalid types, ranges and overflow', () => {
  const args = [1, 10, 20, 30, 5000, 0.5];
  for (const bad of [NaN, Infinity, -Infinity, -1, '1', null, undefined, true]) {
    assert.throws(() => discount(bad));
    for (const index of args.keys()) assert.throws(() => weight(...args.with(index, bad)));
  }
  for (const index of [1, 2, 3, 4]) assert.throws(() => weight(...args.with(index, 0)));
  assert.throws(() => discount(Number.MAX_VALUE));
  assert.throws(() => weight(1, Number.MAX_VALUE, 2, 2, 1, 0));
});
