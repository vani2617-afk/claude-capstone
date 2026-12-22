'use strict';

// Verifier-added gap tests (stage 7). They pin the story test cases TC01-TC12 and the story
// acceptance criteria AC01, AC02, AC11 and AC12 by their story ids, with the message literals
// copied from the story (section 7), not imported from salary.js.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { SalaryCalculator, SalaryPage } = require('../salary.js');

const REQUIRED = 'Monthly Salary is required.';
const NOT_POSITIVE = 'Monthly Salary must be greater than 0.';
const TOO_LARGE = 'Monthly Salary cannot exceed 1,000,000.00.';
const NOT_NUMERIC = 'Please enter a valid numeric salary.';
const TOO_MANY_DECIMALS = 'Monthly Salary cannot have more than two decimal places.';

const STORY_CASES = Object.freeze([
  ['TC01', '25,000.00', { ok: true, annual: '300,000.00' }],
  ['TC02', '10,000', { ok: true, annual: '120,000.00' }],
  ['TC03', '1', { ok: true, annual: '12.00' }],
  ['TC04', '0.01', { ok: true, annual: '0.12' }],
  ['TC05', '1,000,000.00', { ok: true, annual: '12,000,000.00' }],
  ['TC06', '0', { ok: false, message: NOT_POSITIVE }],
  ['TC07', '-5000', { ok: false, message: NOT_POSITIVE }],
  ['TC08', '1,000,000.01', { ok: false, message: TOO_LARGE }],
  ['TC09', 'abc', { ok: false, message: NOT_NUMERIC }],
  ['TC10', '', { ok: false, message: REQUIRED }],
  ['TC11', '25000.123', { ok: false, message: TOO_MANY_DECIMALS }],
  ['TC12', '5000.50', { ok: true, annual: '60,006.00' }],
]);

for (const [id, typed, expected] of STORY_CASES) {
  test(id + ' story test case "' + typed + '" gives the story result', function () {
    const outcome = SalaryCalculator.calculateAnnualSalary(typed);
    assert.equal(outcome.ok, expected.ok);
    if (expected.ok) {
      assert.equal(outcome.annual, expected.annual);
      assert.match(outcome.annual, /^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$/);
    } else {
      assert.equal(outcome.message, expected.message);
      assert.equal('annual' in outcome, false);
    }
  });
}

test('AC01 AC02 index.html shows one Monthly Salary input and one Calculate Annual Salary button', function () {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.equal((html.match(/<label[^>]*for="monthly-salary"[^>]*>\s*Monthly Salary\s*<\/label>/g) || []).length, 1);
  assert.equal((html.match(/<input\b/g) || []).length, 1);
  assert.equal((html.match(/<button[^>]*type="submit"[^>]*>\s*Calculate Annual Salary\s*<\/button>/g) || []).length, 1);
  assert.equal((html.match(/<button\b/g) || []).length, 1);
});

function stubPage() {
  const store = {};
  function element(id) {
    const e = { id: id, hidden: false, text: '', value: '', attrs: {}, handlers: [] };
    e.setAttribute = function (name, value) { e.attrs[name] = value; };
    e.removeAttribute = function (name) { delete e.attrs[name]; };
    e.addEventListener = function (type, handler) { e.handlers.push([type, handler]); };
    Object.defineProperty(e, 'textContent', { get: function () { return e.text; }, set: function (v) { e.text = v; } });
    store[id] = e;
    return e;
  }
  ['salary-form', 'monthly-salary', 'salary-error', 'annual-salary', 'result-label'].forEach(element);
  const root = { getElementById: function (id) { return store[id] || null; } };
  assert.equal(SalaryPage.mount(root), true);
  return {
    submit: function (typed) {
      store['monthly-salary'].value = typed;
      store['salary-form'].handlers[0][1]({ preventDefault: function () {} });
    },
    error: function () { return store['salary-error'].text; },
    result: function () { return store['annual-salary'].text; },
  };
}

test('AC11 invalid input clears a previously calculated annual salary (TC01 then TC09, TC06, TC10)', function () {
  for (const bad of ['abc', '0', '']) {
    const page = stubPage();
    page.submit('25,000.00');
    assert.equal(page.result(), '300,000.00');
    page.submit(bad);
    assert.equal(page.result(), '');
    assert.notEqual(page.error(), '');
  }
});

test('AC12 valid input removes the previous error and shows the annual salary (TC09 then TC02)', function () {
  const page = stubPage();
  page.submit('abc');
  assert.equal(page.error(), NOT_NUMERIC);
  page.submit('10,000');
  assert.equal(page.error(), '');
  assert.equal(page.result(), '120,000.00');
});
