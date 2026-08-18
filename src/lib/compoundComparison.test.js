import test from 'node:test';
import assert from 'node:assert/strict';

import { buildComparisonRows } from './compoundComparison.js';

const assertMoneyClose = (actual, expected) => {
  assert.ok(Math.abs(actual - expected) < 0.000001, `Expected ${actual} to be effectively ${expected}`);
};

test('buildComparisonRows keeps simple interest fixed and compounds the changing base', () => {
  const rows = buildComparisonRows(100000, 0.05, 3);

  assert.equal(rows.length, 4);
  assert.deepEqual(rows[0], {
    period: 0,
    simpleBase: 100000,
    simpleInterest: 0,
    simpleAmount: 100000,
    compoundBase: 100000,
    compoundInterest: 0,
    compoundAmount: 100000,
    gap: 0,
  });
  assertMoneyClose(rows[2].simpleInterest, 5000);
  assertMoneyClose(rows[2].simpleAmount, 110000);
  assertMoneyClose(rows[2].compoundBase, 105000);
  assertMoneyClose(rows[2].compoundInterest, 5250);
  assertMoneyClose(rows[2].compoundAmount, 110250);
  assertMoneyClose(rows[3].gap, 762.5);
});

test('buildComparisonRows returns fresh rows and accepts a zero rate', () => {
  const rows = buildComparisonRows(250000, 0, 2);

  assert.equal(rows.length, 3);
  assert.notEqual(rows[0], rows[1]);
  assert.ok(rows.every((row) => row.simpleAmount === 250000));
  assert.ok(rows.every((row) => row.compoundAmount === 250000));
  assert.ok(rows.every((row) => row.gap === 0));
});

test('buildComparisonRows rejects unsafe inputs instead of drawing misleading values', () => {
  assert.throws(() => buildComparisonRows(0, 0.05, 3), /capital/i);
  assert.throws(() => buildComparisonRows(100000, -0.01, 3), /rate/i);
  assert.throws(() => buildComparisonRows(100000, 0.05, 3.5), /period/i);
});
