'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { SalaryCalculator } = require('../salary.js');

const { formatCents, calculateAnnualSalary } = SalaryCalculator;

const RESULT_PATTERN = /^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$/;

// Grouping thresholds: the result has 1, 3, 4, 7 and 8 whole digits.
const FORMAT_CASES = Object.freeze([
  [1, '0.01'],
  [12, '0.12'],
  [100, '1.00'],
  [1200, '12.00'],
  [99999, '999.99'],
  [100000, '1,000.00'],
  [120000, '1,200.00'],
  [1200000, '12,000.00'],
  [12000000, '120,000.00'],
  [99999999, '999,999.99'],
  [100000000, '1,000,000.00'],
  [148148136, '1,481,481.36'],
  [1199999988, '11,999,999.88'],
  [1200000000, '12,000,000.00'],
]);

for (const [cents, expected] of FORMAT_CASES) {
  test('FR-5 formatCents(' + cents + ') is ' + expected, function () {
    assert.equal(formatCents(cents), expected);
    assert.match(formatCents(cents), RESULT_PATTERN);
  });
}

test('FR-5 formatCents pads small values to at least three digits (0 gives 0.00)', function () {
  assert.equal(formatCents(0), '0.00');
  assert.equal(formatCents(5), '0.05');
  assert.equal(formatCents(10), '0.10');
});

test('FR-5 FR-16 grouping thresholds through calculateAnnualSalary at 3, 4, 7 and 8 whole digits', function () {
  const cases = [
    ['0.01', '0.12'],
    ['1', '12.00'],
    ['100', '1,200.00'],
    ['1000', '12,000.00'],
    ['10,000', '120,000.00'],
    ['123456.78', '1,481,481.36'],
    ['1,000,000.00', '12,000,000.00'],
  ];
  for (const [typed, expected] of cases) {
    assert.deepEqual(calculateAnnualSalary(typed), { ok: true, annual: expected }, typed);
  }
});

test('FR-5 every result has exactly two decimals, no leading comma and no currency symbol', function () {
  const typedValues = ['0.01', '0.5', '1', '7', '99', '100', '999', '1000', '12345.6', '99999.99', '100000', '999999.99', '1000000'];
  for (const typed of typedValues) {
    const { annual } = calculateAnnualSalary(typed);
    assert.match(annual, RESULT_PATTERN, typed);
    assert.equal(annual.split('.')[1].length, 2, typed);
    assert.equal(annual.startsWith(','), false, typed);
    assert.equal(/[^0-9,.]/.test(annual), false, typed);
  }
});

test('FR-5 a sweep of cents values 1 to 5,000 always matches the result pattern', function () {
  for (let cents = 1; cents <= 5000; cents += 1) {
    assert.match(formatCents(cents * 12), RESULT_PATTERN, String(cents));
  }
});

test('FR-5 formatCents uses a comma for thousands and a full stop for decimals only', function () {
  const text = formatCents(123456789);
  assert.equal(text, '1,234,567.89');
  assert.equal(text.split(',').length, 3);
  assert.equal(text.split('.').length, 2);
});
