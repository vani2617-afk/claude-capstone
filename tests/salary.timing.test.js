'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { SalaryCalculator } = require('../salary.js');

const { calculateAnnualSalary, MESSAGES } = SalaryCalculator;

const TIME_LIMIT_MS = 100;
const RUN_COUNT = 5;
const INPUT_LENGTH = 10000;

function bestOfRuns(input) {
  let best = Infinity;
  let outcome = null;
  for (let run = 0; run < RUN_COUNT; run += 1) {
    const startedAt = performance.now();
    outcome = calculateAnnualSalary(input);
    best = Math.min(best, performance.now() - startedAt);
  }
  return { best: best, outcome: outcome };
}

test('NFR-8 NFR-9 a 10,000-digit input is rejected as too large in under 100 ms (best of five)', function () {
  const input = '9'.repeat(INPUT_LENGTH);
  assert.equal(input.length, INPUT_LENGTH);
  const { best, outcome } = bestOfRuns(input);
  assert.deepEqual(outcome, { ok: false, code: 'TOO_LARGE', message: MESSAGES.TOO_LARGE });
  assert.ok(best < TIME_LIMIT_MS, 'best of five took ' + best.toFixed(3) + ' ms');
});

test('NFR-8 NFR-9 a 10,000-character input ending in a letter is rejected as not numeric in under 100 ms (regex linearity)', function () {
  const input = '9'.repeat(INPUT_LENGTH - 1) + 'x';
  assert.equal(input.length, INPUT_LENGTH);
  const { best, outcome } = bestOfRuns(input);
  assert.deepEqual(outcome, { ok: false, code: 'NOT_NUMERIC', message: MESSAGES.NOT_NUMERIC });
  assert.ok(best < TIME_LIMIT_MS, 'best of five took ' + best.toFixed(3) + ' ms');
});

test('NFR-8 NFR-9 a 10,000-character comma-and-digit input with a trailing letter stays under 100 ms', function () {
  const input = '1,000'.repeat(INPUT_LENGTH / 5 - 1) + '1,00x';
  assert.equal(input.length, INPUT_LENGTH);
  const { best, outcome } = bestOfRuns(input);
  assert.equal(outcome.ok, false);
  assert.ok(best < TIME_LIMIT_MS, 'best of five took ' + best.toFixed(3) + ' ms');
});
