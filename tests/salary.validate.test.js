'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { SalaryCalculator } = require('../salary.js');

const { calculateAnnualSalary, validateMonthlySalary, MESSAGES, MAX_MONTHLY_CENTS } = SalaryCalculator;

const R = 'REQUIRED';
const N = 'NOT_NUMERIC';
const D = 'TOO_MANY_DECIMALS';
const Z = 'NOT_POSITIVE';
const M = 'TOO_LARGE';
const ERROR_CODES = Object.freeze([R, N, D, Z, M]);

// Independent oracle (BigInt, test only): exact decimal product of the typed value and 12, grouped by plain string slicing.
function groupWholeDigits(digits) {
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(digits.slice(Math.max(0, end - 3), end));
  }
  return groups.join(',');
}

function oracleAnnual(typed) {
  const [wholeText, fractionText = ''] = typed.trim().replace(/,/g, '').split('.');
  const cents = BigInt(wholeText) * 100n + BigInt((fractionText + '00').slice(0, 2));
  const annualCents = cents * 12n;
  const wholePart = (annualCents / 100n).toString();
  const fractionPart = (annualCents % 100n).toString().padStart(2, '0');
  return groupWholeDigits(wholePart) + '.' + fractionPart;
}

function preview(text) {
  const shown = JSON.stringify(text);
  return shown.length > 40 ? shown.slice(0, 20) + '...(' + text.length + ' chars)' : shown;
}

// SC-01 to SC-69: [scenario id, requirement ids, typed input, expected annual text or error code].
const SCENARIOS = Object.freeze([
  ['SC-01', 'FR-4 FR-5 FR-11', '25,000.00', '300,000.00'],
  ['SC-02', 'FR-5 FR-11', '10,000', '120,000.00'],
  ['SC-03', 'FR-5', '1', '12.00'],
  ['SC-04', 'FR-16', '0.01', '0.12'],
  ['SC-05', 'FR-10', '1,000,000.00', '12,000,000.00'],
  ['SC-06', 'FR-16', '5000.50', '60,006.00'],
  ['SC-07', 'FR-10', '1000000', '12,000,000.00'],
  ['SC-08', 'FR-16', '999999.99', '11,999,999.88'],
  ['SC-09', 'FR-4', '25000', '300,000.00'],
  ['SC-10', 'FR-11', '1,000.5', '12,006.00'],
  ['SC-11', 'FR-11 A-2', '  25000  ', '300,000.00'],
  ['SC-12', 'FR-11 A-4', '007.50', '90.00'],
  ['SC-13', 'FR-16', '1.15', '13.80'],
  ['SC-13', 'FR-16', '0.07', '0.84'],
  ['SC-13', 'FR-16', '33.33', '399.96'],
  ['SC-13', 'FR-16', '123456.78', '1,481,481.36'],
  ['SC-14', 'FR-5', '0.10', '1.20'],
  ['SC-15', 'FR-16', '0.99', '11.88'],
  ['SC-16', 'FR-5', '100', '1,200.00'],
  ['SC-17', 'FR-11 FR-16', '999,999.99', '11,999,999.88'],
  ['SC-18', 'FR-5', '12345.6', '148,147.20'],
  ['SC-19', 'FR-11 A-4', '0.5', '6.00'],
  ['SC-20', 'FR-9', '0', Z],
  ['SC-21', 'FR-9', '-5000', Z],
  ['SC-22', 'FR-10', '1,000,000.01', M],
  ['SC-23', 'FR-7', 'abc', N],
  ['SC-24', 'FR-6', '', R],
  ['SC-25', 'FR-8', '25000.123', D],
  ['SC-26', 'FR-9', '0.00', Z],
  ['SC-27', 'FR-9', '-0', Z],
  ['SC-27', 'FR-9', '-0.00', Z],
  ['SC-28', 'FR-9', '-0.01', Z],
  ['SC-29', 'FR-10', '1000000.01', M],
  ['SC-30', 'FR-10 NFR-3', '9'.repeat(400), M],
  ['SC-31', 'FR-8 A-5', '5000.500', D],
  ['SC-32', 'FR-12', '-1000000.01', Z],
  ['SC-33', 'FR-12', '-0.001', D],
  ['SC-34', 'FR-9 A-4', '000', Z],
  ['SC-35', 'FR-10', '9999999999', M],
  ['SC-36', 'FR-10', '1000001', M],
  ['SC-37', 'FR-8', '25000.1234567', D],
  ['SC-38', 'FR-9', '-1,000,000.00', Z],
  ['SC-39', 'FR-6 A-2', '\t\n', R],
  ['SC-40', 'FR-9', '0', Z],
  ['SC-40', 'FR-8', '0.001', D],
  ['SC-40', 'FR-4', '0.01', '0.12'],
  ['SC-41', 'FR-10', '1000000.00', '12,000,000.00'],
  ['SC-41', 'FR-8', '1000000.001', D],
  ['SC-41', 'FR-10', '1000000.01', M],
  ['SC-42', 'FR-5', '1', '12.00'],
  ['SC-43', 'FR-8', '5000.5', '60,006.00'],
  ['SC-43', 'FR-8', '5000.50', '60,006.00'],
  ['SC-43', 'FR-8', '5000.500', D],
  ['SC-44', 'FR-16', '0.02', '0.24'],
  ['SC-45', 'FR-10', '1000000.0', '12,000,000.00'],
  ['SC-45', 'FR-10', '1000000.1', M],
  ['SC-46', 'FR-11', '999', '11,988.00'],
  ['SC-46', 'FR-11', '1,000', '12,000.00'],
  ['SC-46', 'FR-11', '999,999', '11,999,988.00'],
  ['SC-47', 'NFR-8 NFR-9', '9'.repeat(10000), M],
  ['SC-48', 'FR-11', '12,000', '144,000.00'],
  ['SC-48', 'FR-11', '123,000', '1,476,000.00'],
  ['SC-48', 'FR-11', '1234,000', N],
  ['SC-49', 'FR-8', '1,000.00', '12,000.00'],
  ['SC-49', 'FR-8', '1,000.000', D],
  ['SC-50', 'FR-6 NFR-9', '   ', R],
  ['SC-51', 'FR-7', '25 000', N],
  ['SC-52', 'FR-7', '1e3', N],
  ['SC-52', 'FR-7', '1E3', N],
  ['SC-52', 'FR-7', '1e-2', N],
  ['SC-53', 'FR-7 A-3', '+5000', N],
  ['SC-54', 'FR-7', '5000.', N],
  ['SC-55', 'FR-7 A-3', '.5', N],
  ['SC-56', 'FR-7', '1.2.3', N],
  ['SC-56', 'FR-7', '5..00', N],
  ['SC-57', 'FR-7', '1,00,000', N],
  ['SC-57', 'FR-7', ',500', N],
  ['SC-57', 'FR-7', '1,0000', N],
  ['SC-57', 'FR-7', '0,001', N],
  ['SC-57', 'FR-7', '1,000,00', N],
  ['SC-58', 'FR-7 FR-20', '5000,50', N],
  ['SC-59', 'FR-7', '1,000.5,5', N],
  ['SC-60', 'FR-7 A-6', '$5000', N],
  ['SC-60', 'FR-7 A-6', '5000$', N],
  ['SC-60', 'FR-7 A-6', '€100', N],
  ['SC-61', 'FR-7', '-', N],
  ['SC-61', 'FR-7', '--5', N],
  ['SC-61', 'FR-7 FR-12', '-abc', N],
  ['SC-62', 'FR-7', 'NaN', N],
  ['SC-62', 'FR-7', 'Infinity', N],
  ['SC-62', 'FR-7', '-Infinity', N],
  ['SC-62', 'FR-7', '0x10', N],
  ['SC-62', 'FR-7', '0b1', N],
  ['SC-63', 'FR-7', '٢٥٠٠', N],
  ['SC-63', 'FR-7', '２５００', N],
  ['SC-64', 'FR-7 NFR-1 NFR-3', '<script>alert(1)</script>', N],
  ['SC-65', 'FR-9', '-1,000', Z],
  ['SC-66', 'FR-12', '-5000.123', D],
  ['SC-67', 'FR-11 A-2', '5000\n', '60,000.00'],
  ['SC-68', 'FR-7', '12abc', N],
  ['SC-68', 'FR-7', 'abc12', N],
  ['SC-69', 'FR-11', '0,500', N],
  ['SC-69', 'FR-11', '000,500', N],
  ['SC-69', 'FR-11', '01,000', N],
]);

function isErrorCode(expected) {
  return ERROR_CODES.includes(expected);
}

for (const [scenarioId, requirements, typed, expected] of SCENARIOS) {
  const label = scenarioId + ' (' + requirements + ') ' + preview(typed) + ' -> ' + expected;
  test(label + ' via calculateAnnualSalary', function () {
    const outcome = calculateAnnualSalary(typed);
    if (isErrorCode(expected)) {
      assert.deepEqual(outcome, { ok: false, code: expected, message: MESSAGES[expected] });
    } else {
      assert.deepEqual(outcome, { ok: true, annual: expected });
    }
  });
}

for (const [scenarioId, requirements, typed, expected] of SCENARIOS) {
  const label = scenarioId + ' (' + requirements + ') ' + preview(typed) + ' -> ' + expected;
  test(label + ' via validateMonthlySalary', function () {
    const validation = validateMonthlySalary(typed);
    if (isErrorCode(expected)) {
      assert.deepEqual(validation, { ok: false, code: expected });
      return;
    }
    assert.equal(validation.ok, true);
    assert.equal(Number.isSafeInteger(validation.cents), true);
    assert.ok(validation.cents > 0 && validation.cents <= MAX_MONTHLY_CENTS);
    assert.equal(calculateAnnualSalary(typed).annual, oracleAnnual(typed));
    assert.equal(oracleAnnual(typed), expected);
  });
}

const FR12_PRECEDENCE = Object.freeze([
  ['-5000.123', D],
  ['0.001', D],
  ['-abc', N],
  ['1000000.001', D],
  ['-1000000.01', Z],
  ['-0.001', D],
]);

for (const [typed, expectedCode] of FR12_PRECEDENCE) {
  test('FR-12 precedence ' + preview(typed) + ' reports only ' + expectedCode, function () {
    assert.deepEqual(validateMonthlySalary(typed), { ok: false, code: expectedCode });
    assert.equal(calculateAnnualSalary(typed).message, MESSAGES[expectedCode]);
  });
}

const FR16_PAIRS = Object.freeze([
  ['5000.50', '60,006.00'],
  ['0.01', '0.12'],
  ['1.15', '13.80'],
  ['0.07', '0.84'],
  ['33.33', '399.96'],
  ['999999.99', '11,999,999.88'],
  ['123456.78', '1,481,481.36'],
]);

for (const [typed, expectedAnnual] of FR16_PAIRS) {
  test('FR-16 exact decimal product of ' + typed + ' and 12 is ' + expectedAnnual, function () {
    const validation = validateMonthlySalary(typed);
    assert.equal(Number.isSafeInteger(validation.cents), true);
    assert.ok(validation.cents <= MAX_MONTHLY_CENTS);
    assert.equal(calculateAnnualSalary(typed).annual, expectedAnnual);
    assert.equal(oracleAnnual(typed), expectedAnnual);
  });
}

test('FR-16 exhaustive cents sweep 1 to 2,000 matches the BigInt oracle', function () {
  for (let cents = 1; cents <= 2000; cents += 1) {
    const typed = String(Math.floor(cents / 100)) + '.' + String(cents % 100).padStart(2, '0');
    assert.equal(calculateAnnualSalary(typed).annual, oracleAnnual(typed), typed);
  }
});

test('FR-16 boundary values around the maximum keep cents safe and at most 100,000,000', function () {
  for (const typed of ['999999.99', '1000000.00', '1000000']) {
    const validation = validateMonthlySalary(typed);
    assert.equal(validation.ok, true);
    assert.equal(Number.isSafeInteger(validation.cents), true);
    assert.ok(validation.cents <= MAX_MONTHLY_CENTS);
  }
  assert.equal(validateMonthlySalary('1000000.00').cents, MAX_MONTHLY_CENTS);
});

test('RK-3 A-2 a leading space is accepted and trimmed', function () {
  assert.deepEqual(calculateAnnualSalary(' 25000'), { ok: true, annual: '300,000.00' });
});

test('SC-39 A-2 tab and newline only give REQUIRED, not NOT_NUMERIC', function () {
  assert.deepEqual(validateMonthlySalary('\t\n\r '), { ok: false, code: R });
});

test('FR-11 SC-63 non-ASCII digits are NOT_NUMERIC even inside an otherwise valid grouping', function () {
  assert.equal(validateMonthlySalary('١,000').code, N);
  assert.equal(validateMonthlySalary('1.٥').code, N);
});

test('SC-30 SC-35 SC-47 NFR-9 a 400, 10,000 and 100,000 digit input gives TOO_LARGE without throwing', function () {
  for (const length of [400, 10000, 100000]) {
    assert.deepEqual(validateMonthlySalary('9'.repeat(length)), { ok: false, code: M });
    assert.deepEqual(validateMonthlySalary('1' + '0'.repeat(length)), { ok: false, code: M });
  }
});

test('SC-24 FR-6 null and undefined are REQUIRED', function () {
  assert.deepEqual(validateMonthlySalary(null), { ok: false, code: R });
  assert.deepEqual(validateMonthlySalary(undefined), { ok: false, code: R });
  assert.deepEqual(validateMonthlySalary(), { ok: false, code: R });
});

// NFR-3 / U1: hostile or unexpected values must produce a defined outcome and never throw.
const INVALID_INPUTS = Object.freeze([
  ['null', null, R],
  ['undefined', undefined, R],
  ['empty string', '', R],
  ['spaces', '   ', R],
  ['tabs and newlines', '\t\n\r', R],
  ['number 5000', 5000, N],
  ['number 0', 0, N],
  ['number NaN', NaN, N],
  ['number Infinity', Infinity, N],
  ['bigint', 10n, N],
  ['boolean true', true, N],
  ['boolean false', false, N],
  ['symbol', Symbol('x'), N],
  ['function', function () {}, N],
  ['plain object', {}, N],
  ['object with toString', { toString: function () { return '5000'; } }, N],
  ['object with valueOf', { valueOf: function () { return 5000; } }, N],
  ['empty array', [], N],
  ['array with a string', ['5000'], N],
  ['nested array', [[5000]], N],
  ['Date', new Date(0), N],
  ['String object', new String('5000'), N],
  ['script tag', '<script>alert(1)</script>', N],
  ['image onerror', '<img src=x onerror=alert(1)>', N],
  ['SQL fragment', "1'; DROP TABLE users;--", N],
  ['null character', '5000\u0000', N],
  ['negative sign only', '-', N],
  ['letters', 'abc', N],
  ['mixed letters', '12abc', N],
  ['exponent', '1e3', N],
  ['hex', '0x10', N],
  ['emoji', '😀', N],
  ['three decimals', '25000.123', D],
  ['zero', '0', Z],
  ['negative', '-5000', Z],
  ['above maximum', '1,000,000.01', M],
  ['400 digits', '9'.repeat(400), M],
  ['10,000 digits', '9'.repeat(10000), M],
  ['10,000 letters', 'a'.repeat(10000), N],
  ['10,000 digits then a letter', '9'.repeat(10000) + 'a', N],
]);

const VALID_INPUTS = Object.freeze([
  ['1', '12.00'],
  ['0.01', '0.12'],
  ['25,000.00', '300,000.00'],
  ['10,000', '120,000.00'],
  ['5000.50', '60,006.00'],
  ['1,000,000.00', '12,000,000.00'],
  ['999999.99', '11,999,999.88'],
  ['  25000  ', '300,000.00'],
  ['007.50', '90.00'],
  ['0.5', '6.00'],
  ['123456.78', '1,481,481.36'],
]);

test('NFR-3 the table holds at least 30 invalid and 10 valid inputs', function () {
  assert.ok(INVALID_INPUTS.length >= 30);
  assert.ok(VALID_INPUTS.length >= 10);
});

for (const [label, input, expectedCode] of INVALID_INPUTS) {
  test('NFR-3 invalid input ' + label + ' gives ' + expectedCode + ' and does not throw', function () {
    const outcome = calculateAnnualSalary(input);
    assert.deepEqual(outcome, { ok: false, code: expectedCode, message: MESSAGES[expectedCode] });
    assert.deepEqual(validateMonthlySalary(input), { ok: false, code: expectedCode });
  });
}

for (const [input, expectedAnnual] of VALID_INPUTS) {
  test('NFR-3 valid input ' + preview(input) + ' gives ' + expectedAnnual + ' and does not throw', function () {
    assert.deepEqual(calculateAnnualSalary(input), { ok: true, annual: expectedAnnual });
  });
}

test('NFR-3 an object whose conversion methods throw is rejected without calling them', function () {
  let calls = 0;
  const hostile = {
    toString: function () { calls += 1; throw new Error('boom'); },
    valueOf: function () { calls += 1; throw new Error('boom'); },
  };
  assert.deepEqual(validateMonthlySalary(hostile), { ok: false, code: N });
  assert.equal(calls, 0);
});

test('NFR-10 the five messages equal the story text exactly (5 of 5)', function () {
  assert.equal(MESSAGES.REQUIRED, 'Monthly Salary is required.');
  assert.equal(MESSAGES.NOT_NUMERIC, 'Please enter a valid numeric salary.');
  assert.equal(MESSAGES.TOO_MANY_DECIMALS, 'Monthly Salary cannot have more than two decimal places.');
  assert.equal(MESSAGES.NOT_POSITIVE, 'Monthly Salary must be greater than 0.');
  assert.equal(MESSAGES.TOO_LARGE, 'Monthly Salary cannot exceed 1,000,000.00.');
  assert.deepEqual(Object.keys(MESSAGES).sort(), ERROR_CODES.slice().sort());
});

test('NFR-10 MESSAGES, SalaryCalculator and SalaryPage are frozen', function () {
  const { SalaryPage } = require('../salary.js');
  assert.equal(Object.isFrozen(MESSAGES), true);
  assert.equal(Object.isFrozen(SalaryCalculator), true);
  assert.equal(Object.isFrozen(SalaryPage), true);
});

test('NFR-10 constants: maximum is 100,000,000 cents and the annual factor is 12', function () {
  assert.equal(MAX_MONTHLY_CENTS, 100000000);
  assert.equal(SalaryCalculator.ANNUAL_FACTOR, 12);
});

test('NFR-3 the validation never returns a code without a message', function () {
  for (const [, , typed, expected] of SCENARIOS) {
    if (!isErrorCode(expected)) {
      continue;
    }
    const outcome = calculateAnnualSalary(typed);
    assert.equal(typeof outcome.message, 'string');
    assert.ok(outcome.message.length > 0);
  }
});
