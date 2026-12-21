(function () {
  'use strict';

  const script = document.currentScript;
  const nonce = script.getAttribute('data-nonce');
  const expectedLang = script.getAttribute('data-lang');
  const scenarioIds = [];
  const failedIds = [];

  function check(id, scenario) {
    scenarioIds.push(id);
    try {
      if (scenario() !== true) {
        failedIds.push(id);
      }
    } catch (error) {
      failedIds.push(id);
    }
  }

  function isLocaleApplied() {
    return navigator.language.toLowerCase().startsWith(expectedLang.slice(0, 2).toLowerCase());
  }

  function emptyAtLoad() {
    return document.getElementById('salary-error').textContent === ''
      && document.getElementById('annual-salary').textContent === '';
  }

  function submitTenThousand() {
    document.getElementById('monthly-salary').value = '10000';
    document.getElementById('salary-form').requestSubmit();
    return document.getElementById('annual-salary').textContent === '120,000.00';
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

  try {
    if (expectedLang) {
      check('LOCALE-NOT-APPLIED', isLocaleApplied);
    }
    check('SPIKE-EMPTY-AT-LOAD', emptyAtLoad);
    check('SPIKE-SUBMIT-TEN-THOUSAND', submitTenThousand);
  } finally {
    writeResult();
  }
})();
