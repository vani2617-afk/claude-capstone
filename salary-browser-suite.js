(function () {
  'use strict';

  const SCENARIO_ID_PATTERN = /^[A-Za-z0-9-]+$/;
  const INVALID_ID = 'INVALID-SCENARIO-ID';
  const FOCUSABLE_SELECTOR = 'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex], [contenteditable]';

  const MESSAGE = Object.freeze({
    REQUIRED: 'Monthly Salary is required.',
    NOT_NUMERIC: 'Please enter a valid numeric salary.',
    TOO_MANY_DECIMALS: 'Monthly Salary cannot have more than two decimal places.',
    NOT_POSITIVE: 'Monthly Salary must be greater than 0.',
    TOO_LARGE: 'Monthly Salary cannot exceed 1,000,000.00.',
  });
  const MESSAGE_TEXTS = Object.values(MESSAGE);
  const R = MESSAGE.REQUIRED;
  const N = MESSAGE.NOT_NUMERIC;
  const D = MESSAGE.TOO_MANY_DECIMALS;
  const Z = MESSAGE.NOT_POSITIVE;
  const M = MESSAGE.TOO_LARGE;

  // Scenario table SC-01 to SC-69: [id, typed value, expected annual text or expected message].
  const TYPED_ROWS = Object.freeze([
    ['SC-01', '25,000.00', '300,000.00'],
    ['SC-02', '10,000', '120,000.00'],
    ['SC-03', '1', '12.00'],
    ['SC-04', '0.01', '0.12'],
    ['SC-05', '1,000,000.00', '12,000,000.00'],
    ['SC-06', '5000.50', '60,006.00'],
    ['SC-07', '1000000', '12,000,000.00'],
    ['SC-08', '999999.99', '11,999,999.88'],
    ['SC-09', '25000', '300,000.00'],
    ['SC-10', '1,000.5', '12,006.00'],
    ['SC-11', '  25000  ', '300,000.00'],
    ['SC-12', '007.50', '90.00'],
    ['SC-13-1', '1.15', '13.80'],
    ['SC-13-2', '0.07', '0.84'],
    ['SC-13-3', '33.33', '399.96'],
    ['SC-13-4', '123456.78', '1,481,481.36'],
    ['SC-14', '0.10', '1.20'],
    ['SC-15', '0.99', '11.88'],
    ['SC-16', '100', '1,200.00'],
    ['SC-17', '999,999.99', '11,999,999.88'],
    ['SC-18', '12345.6', '148,147.20'],
    ['SC-19', '0.5', '6.00'],
    ['SC-20', '0', Z],
    ['SC-21', '-5000', Z],
    ['SC-22', '1,000,000.01', M],
    ['SC-23', 'abc', N],
    ['SC-24', '', R],
    ['SC-25', '25000.123', D],
    ['SC-26', '0.00', Z],
    ['SC-27-1', '-0', Z],
    ['SC-27-2', '-0.00', Z],
    ['SC-28', '-0.01', Z],
    ['SC-29', '1000000.01', M],
    ['SC-30', '9'.repeat(400), M],
    ['SC-31', '5000.500', D],
    ['SC-32', '-1000000.01', Z],
    ['SC-33', '-0.001', D],
    ['SC-34', '000', Z],
    ['SC-35', '9999999999', M],
    ['SC-36', '1000001', M],
    ['SC-37', '25000.1234567', D],
    ['SC-38', '-1,000,000.00', Z],
    ['SC-39', '\t\n', R],
    ['SC-40-1', '0', Z],
    ['SC-40-2', '0.001', D],
    ['SC-40-3', '0.01', '0.12'],
    ['SC-41-1', '1000000.00', '12,000,000.00'],
    ['SC-41-2', '1000000.001', D],
    ['SC-41-3', '1000000.01', M],
    ['SC-42', '1', '12.00'],
    ['SC-43-1', '5000.5', '60,006.00'],
    ['SC-43-2', '5000.50', '60,006.00'],
    ['SC-43-3', '5000.500', D],
    ['SC-44', '0.02', '0.24'],
    ['SC-45-1', '1000000.0', '12,000,000.00'],
    ['SC-45-2', '1000000.1', M],
    ['SC-46-1', '999', '11,988.00'],
    ['SC-46-2', '1,000', '12,000.00'],
    ['SC-46-3', '999,999', '11,999,988.00'],
    ['SC-47', '9'.repeat(10000), M],
    ['SC-48-1', '12,000', '144,000.00'],
    ['SC-48-2', '123,000', '1,476,000.00'],
    ['SC-48-3', '1234,000', N],
    ['SC-49-1', '1,000.00', '12,000.00'],
    ['SC-49-2', '1,000.000', D],
    ['SC-50', '   ', R],
    ['SC-51', '25 000', N],
    ['SC-52-1', '1e3', N],
    ['SC-52-2', '1E3', N],
    ['SC-52-3', '1e-2', N],
    ['SC-53', '+5000', N],
    ['SC-54', '5000.', N],
    ['SC-55', '.5', N],
    ['SC-56-1', '1.2.3', N],
    ['SC-56-2', '5..00', N],
    ['SC-57-1', '1,00,000', N],
    ['SC-57-2', ',500', N],
    ['SC-57-3', '1,0000', N],
    ['SC-57-4', '0,001', N],
    ['SC-57-5', '1,000,00', N],
    ['SC-58', '5000,50', N],
    ['SC-59', '1,000.5,5', N],
    ['SC-60-1', '$5000', N],
    ['SC-60-2', '5000$', N],
    ['SC-60-3', '€100', N],
    ['SC-61-1', '-', N],
    ['SC-61-2', '--5', N],
    ['SC-61-3', '-abc', N],
    ['SC-62-1', 'NaN', N],
    ['SC-62-2', 'Infinity', N],
    ['SC-62-3', '-Infinity', N],
    ['SC-62-4', '0x10', N],
    ['SC-62-5', '0b1', N],
    ['SC-63-1', '٢٥٠٠', N],
    ['SC-63-2', '２５００', N],
    ['SC-64', '<script>alert(1)</script>', N],
    ['SC-65', '-1,000', Z],
    ['SC-66', '-5000.123', D],
    ['SC-67', '5000\n', '60,000.00'],
    ['SC-68-1', '12abc', N],
    ['SC-68-2', 'abc12', N],
    ['SC-69-1', '0,500', N],
    ['SC-69-2', '000,500', N],
    ['SC-69-3', '01,000', N],
  ]);

  const script = document.currentScript;
  const nonce = script.getAttribute('data-nonce');
  const expectedLang = script.getAttribute('data-lang');
  const scenarioIds = [];
  const failedIds = [];
  const capturedErrors = [];
  const observedSubmits = [];

  function check(id, scenario) {
    const isIdValid = SCENARIO_ID_PATTERN.test(id);
    scenarioIds.push(isIdValid ? id : INVALID_ID);
    try {
      if (!isIdValid || scenario() !== true) {
        failedIds.push(isIdValid ? id : INVALID_ID);
      }
    } catch (error) {
      failedIds.push(id);
    }
  }

  function byId(id) {
    const element = document.getElementById(id);
    if (element === null) {
      throw new Error('missing element');
    }
    return element;
  }

  function submitButton() {
    return byId('salary-form').querySelector('button[type="submit"]');
  }

  function readState(typed) {
    const input = byId('monthly-salary');
    const error = byId('salary-error');
    const result = byId('annual-salary');
    return {
      error: error.textContent,
      errorNodes: error.childNodes.length,
      result: result.textContent,
      resultNodes: result.childNodes.length,
      invalid: input.getAttribute('aria-invalid'),
      labelHidden: byId('result-label').hidden,
      field: input.value,
      typed: typed,
    };
  }

  function submitTyped(value) {
    const input = byId('monthly-salary');
    input.value = value;
    const typed = input.value;
    submitButton().click();
    return readState(typed);
  }

  function isSuccess(state, annual) {
    return state.result === annual && state.resultNodes === 1
      && state.error === '' && state.errorNodes === 0
      && state.invalid === null && state.labelHidden === false;
  }

  function isFailure(state, message) {
    return state.error === message && state.errorNodes === 1
      && state.result === '' && state.resultNodes === 0
      && state.invalid === 'true' && state.labelHidden === true;
  }

  function isExpectedOutcome(state, expected) {
    const isMessage = MESSAGE_TEXTS.includes(expected);
    return isMessage ? isFailure(state, expected) : isSuccess(state, expected);
  }

  function isFieldUnchanged(state) {
    return state.field === state.typed;
  }

  function checkTypedRow(row) {
    check(row[0], function () {
      const state = submitTyped(row[1]);
      return isExpectedOutcome(state, row[2]) && isFieldUnchanged(state);
    });
  }

  function captureLoadState() {
    try {
      return readState('');
    } catch (error) {
      return null;
    }
  }

  // DR-23: the run only counts as locale evidence when the browser really formats numbers for the requested locale.
  function isLocaleApplied() {
    const languageMatches = navigator.language.toLowerCase().startsWith(expectedLang.slice(0, 2).toLowerCase());
    const separatorsChanged = (1234.5).toLocaleString() !== (1234.5).toLocaleString('en-US');
    return languageMatches && separatorsChanged;
  }

  // FR-20 rows: expected output is the same fixed #,##0.00 text whatever the browser locale is.
  const LOCALE_ROWS = Object.freeze([
    ['FR-20-LOCALE-25000', '25,000.00', '300,000.00'],
    ['FR-20-LOCALE-1000000', '1,000,000.00', '12,000,000.00'],
    ['FR-20-LOCALE-ONE-CENT', '0.01', '0.12'],
  ]);

  // NFR-3 and NFR-9 rows: SC-24, SC-30, SC-50, SC-64 and SC-47 (functional only, no timing).
  const HOSTILE_ROWS = Object.freeze([
    ['SC-24', '', R],
    ['SC-30', '9'.repeat(400), M],
    ['SC-50', '   ', R],
    ['SC-64', '<script>alert(1)</script>', N],
    ['SC-47', '9'.repeat(10000), M],
  ]);

  function recordAndBlockSubmit(event) {
    observedSubmits.push(event.defaultPrevented);
    event.preventDefault();
  }

  function observeSubmitEvents(action) {
    const firstIndex = observedSubmits.length;
    const result = byId('annual-salary');
    const observer = new MutationObserver(function () {});
    observer.observe(result, { childList: true, characterData: true, subtree: true });
    action();
    const renderCount = observer.takeRecords().length;
    observer.disconnect();
    return { preventedFlags: observedSubmits.slice(firstIndex), renderCount: renderCount };
  }

  function requestSubmitWith(value) {
    byId('monthly-salary').value = value;
    byId('salary-form').requestSubmit();
  }

  function elementsBetweenInputAndError() {
    const input = byId('monthly-salary');
    const error = byId('salary-error');
    return Array.from(document.querySelectorAll(FOCUSABLE_SELECTOR)).filter(function (element) {
      const followsInput = Boolean(input.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
      const precedesError = Boolean(element.compareDocumentPosition(error) & Node.DOCUMENT_POSITION_FOLLOWING);
      return followsInput && precedesError;
    });
  }

  function checkLoadAndStructureScenarios(loadState) {
    check('MOUNT-OK', function () {
      return isSuccess(submitTyped('1'), '12.00');
    });
    check('SC-75', function () {
      return loadState !== null
        && loadState.error === '' && loadState.errorNodes === 0
        && loadState.result === '' && loadState.resultNodes === 0
        && loadState.labelHidden === true && loadState.invalid === null && loadState.field === '';
    });
    check('FR-1-LABELLED-INPUT', function () {
      const input = byId('monthly-salary');
      return document.querySelectorAll('input').length === 1
        && input.labels.length === 1
        && input.labels[0].textContent === 'Monthly Salary'
        && input.labels[0].htmlFor === input.id;
    });
    check('FR-2-BUTTON', function () {
      return document.querySelectorAll('button').length === 1 && submitButton().textContent === 'Calculate Annual Salary';
    });
    check('FR-3-TEXT-STAYS', function () {
      return ['abc', '25,000.00'].every(function (value) {
        return isFieldUnchanged(submitTyped(value)) && byId('monthly-salary').value === value;
      });
    });
  }

  function checkStateScenarios() {
    check('SC-70', function () {
      return isSuccess(submitTyped('25,000.00'), '300,000.00') && isFailure(submitTyped('abc'), N);
    });
    check('SC-71', function () {
      return isFailure(submitTyped('abc'), N) && isSuccess(submitTyped('10,000'), '120,000.00');
    });
    check('SC-72', function () {
      return isFailure(submitTyped('abc'), N) && isFailure(submitTyped('0'), Z);
    });
    check('SC-73', function () {
      return isSuccess(submitTyped('1'), '12.00') && isSuccess(submitTyped('2'), '24.00');
    });
    check('SC-74-ERROR', function () {
      return [1, 2, 3].every(function () {
        return isFailure(submitTyped('abc'), N);
      });
    });
    check('SC-74-RESULT', function () {
      return [1, 2, 3].every(function () {
        return isSuccess(submitTyped('1'), '12.00');
      });
    });
    check('SC-76', function () {
      const input = byId('monthly-salary');
      submitTyped('abc');
      input.value = '5';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const whileTyping = readState(input.value);
      return isFailure(whileTyping, N) && isSuccess(submitTyped('5'), '60.00');
    });
    check('SC-77', function () {
      const focusBefore = document.activeElement;
      const validState = submitTyped('25,000.00');
      const invalidState = submitTyped('abc');
      return isFieldUnchanged(validState) && isFieldUnchanged(invalidState) && document.activeElement === focusBefore;
    });
  }

  function checkAccessibilityScenarios() {
    check('FR-13-ADJACENT', function () {
      const input = byId('monthly-salary');
      const error = byId('salary-error');
      return input.nextElementSibling === error
        && input.parentElement === error.parentElement
        && elementsBetweenInputAndError().length === 0
        && error.querySelector(FOCUSABLE_SELECTOR) === null;
    });
    check('NFR-5-ARIA', function () {
      const input = byId('monthly-salary');
      const error = byId('salary-error');
      const resultLabel = byId('result-label');
      return document.getElementById(input.getAttribute('aria-describedby')) === error
        && error.getAttribute('role') === 'alert'
        && byId('annual-salary').getAttribute('aria-labelledby') === resultLabel.id
        && isFailure(submitTyped('abc'), N)
        && isSuccess(submitTyped('1'), '12.00')
        && input.hasAttribute('aria-invalid') === false;
    });
  }

  function checkSubmitStructureScenarios() {
    check('SC-78-STRUCTURE', function () {
      const form = byId('salary-form');
      const input = byId('monthly-salary');
      const followsInput = Boolean(input.compareDocumentPosition(submitButton()) & Node.DOCUMENT_POSITION_FOLLOWING);
      return input.form === form
        && form.querySelectorAll('button[type="submit"], input[type="submit"]').length === 1
        && followsInput
        && document.querySelectorAll('[tabindex]').length === 0;
    });
    check('SC-78-REQUEST-SUBMIT', function () {
      submitTyped('abc');
      const observed = observeSubmitEvents(function () {
        requestSubmitWith('1');
      });
      return observed.preventedFlags.length === 1
        && observed.renderCount === 1
        && isSuccess(readState(''), '12.00');
    });
    check('SC-78-DEFAULT-PREVENTED', function () {
      const observed = observeSubmitEvents(function () {
        submitButton().click();
      });
      return observed.preventedFlags.length === 1 && observed.preventedFlags[0] === true;
    });
  }

  function checkSecurityScenarios() {
    check('SC-64-NO-INJECTION', function () {
      const originalAlert = window.alert;
      const globalsBefore = Object.keys(window).length;
      const scriptsBefore = document.scripts.length;
      let isAlertCalled = false;
      window.alert = function () {
        isAlertCalled = true;
      };
      let state;
      try {
        state = submitTyped('<script>alert(1)</script>');
      } finally {
        window.alert = originalAlert;
      }
      return isFailure(state, N)
        && byId('salary-error').children.length === 0
        && byId('annual-salary').children.length === 0
        && document.scripts.length === scriptsBefore
        && Object.keys(window).length === globalsBefore
        && isAlertCalled === false;
    });
    check('NFR-2-NO-STORAGE', function () {
      ['1', 'abc', '25,000.00'].forEach(submitTyped);
      return localStorage.length === 0 && sessionStorage.length === 0 && document.cookie === '';
    });
    // Supporting only: CSP connect-src 'none' masks network use. The T-16 source guard is the network evidence.
    check('NFR-2-RESOURCES-SUPPORTING', function () {
      const entriesBefore = performance.getEntriesByType('resource').length;
      ['1', 'abc', '25,000.00'].forEach(submitTyped);
      return performance.getEntriesByType('resource').length === entriesBefore;
    });
    check('NFR-3-HOSTILE-INPUT-NO-ERRORS', function () {
      const errorsBefore = capturedErrors.length;
      const allHandled = HOSTILE_ROWS.every(function (row) {
        return isFailure(submitTyped(row[1]), row[2]);
      });
      return allHandled && capturedErrors.length === errorsBefore;
    });
  }

  function checkLocaleScenarios() {
    if (!expectedLang) {
      return;
    }
    check('LOCALE-NOT-APPLIED', isLocaleApplied);
    if (isLocaleApplied()) {
      LOCALE_ROWS.forEach(checkTypedRow);
    }
  }

  function writeResult() {
    const result = document.createElement('pre');
    result.id = 'suite-result';
    const json = JSON.stringify({
      total: scenarioIds.length,
      passed: scenarioIds.length - failedIds.length,
      failed: failedIds.map(function (id) {
        return { id: id };
      }),
    });
    result.textContent = 'SUITE-RESULT-START:' + nonce + '\n' + json + '\nSUITE-RESULT-END:' + nonce;
    document.body.appendChild(result);
  }

  function recordCapturedError() {
    capturedErrors.push(true);
  }

  function installErrorCapture() {
    const originalConsoleError = console.error;
    window.addEventListener('error', recordCapturedError);
    document.addEventListener('securitypolicyviolation', recordCapturedError);
    console.error = function () {
      recordCapturedError();
      return originalConsoleError.apply(console, arguments);
    };
    return function removeErrorCapture() {
      window.removeEventListener('error', recordCapturedError);
      document.removeEventListener('securitypolicyviolation', recordCapturedError);
      console.error = originalConsoleError;
    };
  }

  const loadState = captureLoadState();
  const removeErrorCapture = installErrorCapture();
  // Bubble-phase listener on document, after the page's own listener: records defaultPrevented, then blocks a reload so a defect is reported by id.
  document.addEventListener('submit', recordAndBlockSubmit);
  try {
    checkLoadAndStructureScenarios(loadState);
    TYPED_ROWS.forEach(checkTypedRow);
    checkStateScenarios();
    checkAccessibilityScenarios();
    checkSubmitStructureScenarios();
    checkSecurityScenarios();
    checkLocaleScenarios();
    check('RUN-ERRORS', function () {
      return capturedErrors.length === 0;
    });
  } finally {
    document.removeEventListener('submit', recordAndBlockSubmit);
    removeErrorCapture();
    writeResult();
  }
})();
