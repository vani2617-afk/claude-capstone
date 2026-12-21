'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { SalaryCalculator, SalaryPage } = require('../salary.js');

const { MESSAGES } = SalaryCalculator;
const ALL_IDS = Object.freeze(['salary-form', 'monthly-salary', 'salary-error', 'annual-salary', 'result-label']);

function createElement(id) {
  const element = {
    id: id,
    hidden: false,
    attributes: {},
    listeners: [],
    textWrites: [],
    valueWrites: [],
    focusCalls: 0,
    setAttribute: function (name, value) {
      element.attributes[name] = value;
    },
    removeAttribute: function (name) {
      delete element.attributes[name];
    },
    addEventListener: function (type, listener) {
      element.listeners.push({ type: type, listener: listener });
    },
    focus: function () {
      element.focusCalls += 1;
    },
  };
  let storedText = '';
  Object.defineProperty(element, 'textContent', {
    get: function () {
      return storedText;
    },
    set: function (value) {
      element.textWrites.push(value);
      storedText = value;
    },
  });
  let storedValue = '';
  element.typeText = function (text) {
    storedValue = text;
  };
  Object.defineProperty(element, 'value', {
    get: function () {
      return storedValue;
    },
    set: function (value) {
      element.valueWrites.push(value);
      storedValue = value;
    },
  });
  return element;
}

function createPage(missingIds) {
  const skipped = missingIds || [];
  const elements = {};
  for (const id of ALL_IDS) {
    if (!skipped.includes(id)) {
      elements[id] = createElement(id);
    }
  }
  const root = {
    getElementById: function (id) {
      return Object.prototype.hasOwnProperty.call(elements, id) ? elements[id] : null;
    },
  };
  return { root: root, elements: elements };
}

function mountedPage() {
  const page = createPage();
  assert.equal(SalaryPage.mount(page.root), true);
  return page;
}

function submit(page, typed) {
  const input = page.elements['monthly-salary'];
  input.typeText(typed);
  const event = {
    preventDefaultCalls: 0,
    preventDefault: function () {
      event.preventDefaultCalls += 1;
    },
  };
  const submitListener = page.elements['salary-form'].listeners.find(function (entry) {
    return entry.type === 'submit';
  });
  submitListener.listener(event);
  return event;
}

function assertShowsError(page, message) {
  assert.equal(page.elements['salary-error'].textContent, message);
  assert.equal(page.elements['monthly-salary'].attributes['aria-invalid'], 'true');
  assert.equal(page.elements['annual-salary'].textContent, '');
  assert.equal(page.elements['result-label'].hidden, true);
}

function assertShowsResult(page, annual) {
  assert.equal(page.elements['annual-salary'].textContent, annual);
  assert.equal(page.elements['salary-error'].textContent, '');
  assert.equal('aria-invalid' in page.elements['monthly-salary'].attributes, false);
  assert.equal(page.elements['result-label'].hidden, false);
}

test('SC-70 FR-14 a failure after a success empties the result and shows the error', function () {
  const page = mountedPage();
  submit(page, '25,000.00');
  assertShowsResult(page, '300,000.00');
  submit(page, 'abc');
  assertShowsError(page, MESSAGES.NOT_NUMERIC);
});

test('SC-71 FR-15 a success after a failure removes the error and aria-invalid', function () {
  const page = mountedPage();
  submit(page, 'abc');
  assertShowsError(page, MESSAGES.NOT_NUMERIC);
  submit(page, '10,000');
  assertShowsResult(page, '120,000.00');
});

test('SC-72 FR-22 a second different failure shows only the latest message', function () {
  const page = mountedPage();
  submit(page, 'abc');
  submit(page, '0');
  assertShowsError(page, MESSAGES.NOT_POSITIVE);
});

test('SC-73 FR-22 a second different success shows only the latest result', function () {
  const page = mountedPage();
  submit(page, '1');
  submit(page, '2');
  assertShowsResult(page, '24.00');
});

test('SC-74 FR-21 three identical failures leave exactly one message', function () {
  const page = mountedPage();
  for (let count = 0; count < 3; count += 1) {
    submit(page, 'abc');
  }
  assertShowsError(page, MESSAGES.NOT_NUMERIC);
  assert.equal(page.elements['salary-error'].textWrites.at(-1), MESSAGES.NOT_NUMERIC);
});

test('SC-74 FR-21 three identical successes leave exactly one result', function () {
  const page = mountedPage();
  for (let count = 0; count < 3; count += 1) {
    submit(page, '1');
  }
  assertShowsResult(page, '12.00');
});

test('SC-72 FR-22 failure then success then failure shows only the last outcome', function () {
  const page = mountedPage();
  submit(page, 'abc');
  submit(page, '1');
  submit(page, '-5');
  assertShowsError(page, MESSAGES.NOT_POSITIVE);
});

test('SC-24 FR-6 an empty submit shows the required message', function () {
  const page = mountedPage();
  submit(page, '');
  assertShowsError(page, MESSAGES.REQUIRED);
});

test('SC-75 FR-19 mount renders nothing: no text writes, no attributes, label untouched', function () {
  const page = mountedPage();
  for (const element of Object.values(page.elements)) {
    assert.deepEqual(element.textWrites, [], element.id);
    assert.deepEqual(element.attributes, {}, element.id);
    assert.equal(element.hidden, false, element.id);
  }
});

test('SC-77 FR-18 the input value is never assigned and focus is never moved', function () {
  const page = mountedPage();
  const input = page.elements['monthly-salary'];
  for (const typed of ['25,000.00', 'abc', '0', '']) {
    submit(page, typed);
  }
  assert.deepEqual(input.valueWrites, []);
  assert.equal(input.focusCalls, 0);
  for (const element of Object.values(page.elements)) {
    assert.equal(element.focusCalls, 0, element.id);
  }
});

test('NFR-5 aria-invalid is "true" only while an error is shown', function () {
  const page = mountedPage();
  const input = page.elements['monthly-salary'];
  assert.equal('aria-invalid' in input.attributes, false);
  submit(page, 'abc');
  assert.equal(input.attributes['aria-invalid'], 'true');
  submit(page, '1');
  assert.equal('aria-invalid' in input.attributes, false);
  submit(page, '0');
  assert.deepEqual(input.attributes, { 'aria-invalid': 'true' });
});

test('FR-17 preventDefault is called on every submit, valid or invalid', function () {
  const page = mountedPage();
  for (const typed of ['1', 'abc', '', '9'.repeat(400)]) {
    assert.equal(submit(page, typed).preventDefaultCalls, 1, typed.slice(0, 10));
  }
});

test('FR-17 T15 exactly one submit listener and no key or input listeners', function () {
  const page = mountedPage();
  const listeners = Object.values(page.elements).flatMap(function (element) {
    return element.listeners.map(function (entry) {
      return element.id + ':' + entry.type;
    });
  });
  assert.deepEqual(listeners, ['salary-form:submit']);
});

test('DR-5 mount returns true when all five elements exist', function () {
  assert.equal(SalaryPage.mount(createPage().root), true);
});

for (const missingId of ['monthly-salary', 'salary-error', 'annual-salary', 'result-label']) {
  test('DR-5 NFR-3 form present and ' + missingId + ' missing: false, one listener, preventDefault, nothing rendered', function () {
    const page = createPage([missingId]);
    assert.equal(SalaryPage.mount(page.root), false);
    const form = page.elements['salary-form'];
    assert.equal(form.listeners.length, 1);
    if (page.elements['monthly-salary']) {
      page.elements['monthly-salary'].typeText('abc');
    }
    const event = {
      preventDefaultCalls: 0,
      preventDefault: function () {
        event.preventDefaultCalls += 1;
      },
    };
    assert.doesNotThrow(function () {
      form.listeners[0].listener(event);
    });
    assert.equal(event.preventDefaultCalls, 1);
    for (const element of Object.values(page.elements)) {
      assert.deepEqual(element.textWrites, [], element.id);
      assert.deepEqual(element.attributes, {}, element.id);
    }
  });
}

test('DR-5 form missing: mount returns false and binds no listener', function () {
  const page = createPage(['salary-form']);
  assert.equal(SalaryPage.mount(page.root), false);
  for (const element of Object.values(page.elements)) {
    assert.deepEqual(element.listeners, [], element.id);
  }
});

test('DR-5 NFR-3 mount on an empty page does not throw and returns false', function () {
  const emptyRoot = { getElementById: function () { return null; } };
  assert.equal(SalaryPage.mount(emptyRoot), false);
});

test('NFR-4 requiring salary.js in Node touches no global and has no side effect', function () {
  const before = Object.keys(globalThis).sort();
  delete require.cache[require.resolve('../salary.js')];
  const reloaded = require('../salary.js');
  assert.deepEqual(Object.keys(globalThis).sort(), before);
  assert.equal(typeof globalThis.document, 'undefined');
  assert.deepEqual(Object.keys(reloaded).sort(), ['SalaryCalculator', 'SalaryPage']);
  assert.deepEqual(Object.keys(reloaded.SalaryPage), ['mount']);
});
