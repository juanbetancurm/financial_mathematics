import test from 'node:test';
import assert from 'node:assert/strict';

import { clampStepIndex, currentStepIndex, stepProgress } from './readingSteps.js';

test('currentStepIndex follows the reading point through ordered steps', () => {
  const offsets = [60, 760, 1460, 2160];

  assert.equal(currentStepIndex(offsets, 0), 0);
  assert.equal(currentStepIndex(offsets, 759), 0);
  assert.equal(currentStepIndex(offsets, 760), 1);
  assert.equal(currentStepIndex(offsets, 3000), 3);
});

test('clampStepIndex never moves outside the available steps', () => {
  assert.equal(clampStepIndex(-1, 4), 0);
  assert.equal(clampStepIndex(2, 4), 2);
  assert.equal(clampStepIndex(9, 4), 3);
  assert.equal(clampStepIndex(0, 0), 0);
});

test('stepProgress reports a stable percentage for the reader bar', () => {
  assert.equal(stepProgress(0, 4), 25);
  assert.equal(stepProgress(2, 4), 75);
  assert.equal(stepProgress(0, 0), 0);
});
