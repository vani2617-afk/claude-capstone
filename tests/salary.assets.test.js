'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const WORKSPACE = path.resolve(__dirname, '..');
const MIN_CONTRAST_RATIO = 4.5;
const MAX_PAGE_BYTES = 100000;

function readWorkspaceFile(relativePath) {
  return fs.readFileSync(path.join(WORKSPACE, relativePath), 'utf8');
}

function parseHexColour(hex) {
  const match = /^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(hex);
  assert.notEqual(match, null, 'six-digit hex colour expected');
  return [match[1], match[2], match[3]].map(function (part) {
    return parseInt(part, 16);
  });
}

function linearChannel(value) {
  const fraction = value / 255;
  return fraction <= 0.03928 ? fraction / 12.92 : Math.pow((fraction + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const [red, green, blue] = parseHexColour(hex).map(linearChannel);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(firstHex, secondHex) {
  const first = relativeLuminance(firstHex);
  const second = relativeLuminance(secondHex);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const CSS = readWorkspaceFile('styles.css');

function customProperty(name) {
  const match = new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{6})\\s*;').exec(CSS);
  assert.notEqual(match, null, 'missing six-digit custom property --' + name);
  return match[1];
}

function ruleBody(selector) {
  const escaped = selector.replace(/[.\\^$*+?()[\]{}|]/g, '\\$&');
  const match = new RegExp('(?:^|\\})\\s*' + escaped + '\\s*\\{([^}]*)\\}').exec(CSS);
  assert.notEqual(match, null, 'missing rule ' + selector);
  return match[1];
}

test('NFR-11 contrast function self-test: black on white is 21, same colour is 1, order does not matter', function () {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21);
  assert.equal(contrastRatio('#ffffff', '#000000'), 21);
  assert.equal(contrastRatio('#777777', '#777777'), 1);
});

test('NFR-11 contrast function self-test: a known low-contrast pair stays below 4.5', function () {
  assert.ok(contrastRatio('#777777', '#888888') < MIN_CONTRAST_RATIO);
  assert.ok(Math.abs(contrastRatio('#767676', '#ffffff') - 4.54) < 0.01);
});

test('NFR-11 the .error and .result rules use the custom properties through var(...)', function () {
  const error = ruleBody('.error');
  assert.match(error, /\bcolor:\s*var\(--color-error-text\)/);
  assert.match(error, /\bbackground-color:\s*var\(--color-error-bg\)/);
  const result = ruleBody('.result');
  assert.match(result, /\bcolor:\s*var\(--color-result-text\)/);
  assert.match(result, /\bbackground-color:\s*var\(--color-result-bg\)/);
});

test('NFR-11 the error text on the error background has a contrast ratio of at least 4.5', function () {
  const ratio = contrastRatio(customProperty('color-error-text'), customProperty('color-error-bg'));
  assert.ok(ratio >= MIN_CONTRAST_RATIO, 'ratio ' + ratio);
});

test('NFR-11 the result text on the result background has a contrast ratio of at least 4.5', function () {
  const ratio = contrastRatio(customProperty('color-result-text'), customProperty('color-result-bg'));
  assert.ok(ratio >= MIN_CONTRAST_RATIO, 'ratio ' + ratio);
});

test('NFR-11 FR-13 the invalid look is keyed to aria-invalid and the error element is not hidden with display none', function () {
  assert.match(CSS, /input\[aria-invalid="true"\]\s*\{/);
  assert.equal(/#salary-error[^{]*\{[^}]*display:\s*none/.test(CSS), false);
  assert.equal(/\.error\s*\{[^}]*display:\s*none/.test(CSS), false);
});

test('NFR-8 index.html, salary.js and styles.css together are under 100,000 bytes', function () {
  const total = ['index.html', 'salary.js', 'styles.css'].reduce(function (sum, file) {
    return sum + fs.statSync(path.join(WORKSPACE, file)).size;
  }, 0);
  assert.ok(total > 0);
  assert.ok(total < MAX_PAGE_BYTES, 'total bytes ' + total);
});
