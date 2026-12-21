(function () {
  'use strict';

  const MESSAGES = Object.freeze({
    REQUIRED: 'Monthly Salary is required.',
    NOT_NUMERIC: 'Please enter a valid numeric salary.',
    TOO_MANY_DECIMALS: 'Monthly Salary cannot have more than two decimal places.',
    NOT_POSITIVE: 'Monthly Salary must be greater than 0.',
    TOO_LARGE: 'Monthly Salary cannot exceed 1,000,000.00.',
  });

  const MAX_MONTHLY_CENTS = 100000000;
  const ANNUAL_FACTOR = 12;
  const MAX_WHOLE_DIGITS = 7;
  const MAX_FRACTION_DIGITS = 2;
  const SYNTAX = /^(-)?(?:([0-9]+)|([1-9][0-9]{0,2}(?:,[0-9]{3})+))(?:\.([0-9]+))?$/;

  const IDS = Object.freeze({
    form: 'salary-form',
    input: 'monthly-salary',
    error: 'salary-error',
    result: 'annual-salary',
    resultLabel: 'result-label',
  });

  function failure(code) {
    return { ok: false, code: code };
  }

  /** Validates the typed text; returns { ok: true, cents } or { ok: false, code }. Never throws. */
  function validateMonthlySalary(text) {
    if (text === null || text === undefined) {
      return failure('REQUIRED');
    }
    if (typeof text !== 'string') {
      return failure('NOT_NUMERIC');
    }
    const trimmed = text.trim();
    if (trimmed === '') {
      return failure('REQUIRED');
    }
    const match = SYNTAX.exec(trimmed);
    if (match === null) {
      return failure('NOT_NUMERIC');
    }
    const fraction = match[4] || '';
    if (fraction.length > MAX_FRACTION_DIGITS) {
      return failure('TOO_MANY_DECIMALS');
    }
    const whole = (match[2] || match[3]).replace(/,/g, '').replace(/^0+/, '');
    const isZero = whole === '' && /^0*$/.test(fraction);
    if (match[1] || isZero) {
      return failure('NOT_POSITIVE');
    }
    if (whole.length > MAX_WHOLE_DIGITS) {
      return failure('TOO_LARGE');
    }
    const cents = Number(whole || '0') * 100 + Number((fraction + '00').slice(0, MAX_FRACTION_DIGITS));
    if (cents > MAX_MONTHLY_CENTS) {
      return failure('TOO_LARGE');
    }
    return { ok: true, cents: cents };
  }

  /** Formats a non-negative safe integer of cents as #,##0.00 text using string operations only. */
  function formatCents(cents) {
    const digits = String(cents).padStart(3, '0');
    const whole = digits.slice(0, -2).replace(/\B(?=(?:[0-9]{3})+$)/g, ',');
    return whole + '.' + digits.slice(-2);
  }

  /** Total function: returns { ok: true, annual } or { ok: false, code, message } for any input. */
  function calculateAnnualSalary(text) {
    const validation = validateMonthlySalary(text);
    if (!validation.ok) {
      return { ok: false, code: validation.code, message: MESSAGES[validation.code] };
    }
    return { ok: true, annual: formatCents(validation.cents * ANNUAL_FACTOR) };
  }

  function renderFailure(elements, outcome) {
    elements.error.textContent = outcome.message;
    elements.input.setAttribute('aria-invalid', 'true');
    elements.result.textContent = '';
    elements.resultLabel.hidden = true;
  }

  function renderSuccess(elements, outcome) {
    elements.error.textContent = '';
    elements.input.removeAttribute('aria-invalid');
    elements.result.textContent = outcome.annual;
    elements.resultLabel.hidden = false;
  }

  function hasAllElements(elements) {
    return Boolean(elements.form && elements.input && elements.error && elements.result && elements.resultLabel);
  }

  /** Binds the form on the given root to the calculator; returns true when every element was found. */
  function mount(root) {
    const elements = {
      form: root.getElementById(IDS.form),
      input: root.getElementById(IDS.input),
      error: root.getElementById(IDS.error),
      result: root.getElementById(IDS.result),
      resultLabel: root.getElementById(IDS.resultLabel),
    };
    const isComplete = hasAllElements(elements);

    function render(outcome) {
      if (outcome.ok) {
        renderSuccess(elements, outcome);
      } else {
        renderFailure(elements, outcome);
      }
    }

    if (elements.form) {
      elements.form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!isComplete) {
          return;
        }
        render(calculateAnnualSalary(elements.input.value));
      });
    }
    return isComplete;
  }

  const SalaryCalculator = Object.freeze({
    calculateAnnualSalary: calculateAnnualSalary,
    validateMonthlySalary: validateMonthlySalary,
    formatCents: formatCents,
    MESSAGES: MESSAGES,
    MAX_MONTHLY_CENTS: MAX_MONTHLY_CENTS,
    ANNUAL_FACTOR: ANNUAL_FACTOR,
  });
  const SalaryPage = Object.freeze({ mount: mount });

  if (typeof module !== 'undefined') {
    module.exports = { SalaryCalculator: SalaryCalculator, SalaryPage: SalaryPage };
  }
  if (typeof document !== 'undefined') {
    SalaryPage.mount(document);
  }
})();
