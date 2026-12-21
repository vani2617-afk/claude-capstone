'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const WORKSPACE = path.resolve(__dirname, '..');

function readWorkspaceFile(relativePath) {
  return fs.readFileSync(path.join(WORKSPACE, relativePath), 'utf8');
}

// Removes /* */ blocks, HTML comments and // line comments. A // starts a comment only at line start or after whitespace, so http:// inside a string is kept.
function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1');
}

function findForbidden(text, rules) {
  const stripped = stripComments(text);
  return rules.filter(function (rule) {
    return rule.pattern.test(stripped);
  }).map(function (rule) {
    return rule.name;
  });
}

const FORBIDDEN_RULES = Object.freeze([
  ['eval', /\beval\s*\(/, 'NFR-1', 'eval(1)'],
  ['new Function', /\bnew Function\b/, 'NFR-1', 'new Function("x")'],
  ['innerHTML', /\.innerHTML\b/, 'NFR-1', 'el.innerHTML = x'],
  ['outerHTML', /\.outerHTML\b/, 'NFR-1', 'el.outerHTML = x'],
  ['insertAdjacentHTML', /\binsertAdjacentHTML\b/, 'NFR-1', 'el.insertAdjacentHTML("beforeend", x)'],
  ['document.write', /\bdocument\.write\b/, 'NFR-1', 'document.write(x)'],
  ['fetch', /\bfetch\b/, 'NFR-2 NFR-9', 'fetch("u")'],
  ['XMLHttpRequest', /\bXMLHttpRequest\b/, 'NFR-2 NFR-9', 'new XMLHttpRequest()'],
  ['WebSocket', /\bWebSocket\b/, 'NFR-2', 'new WebSocket("w")'],
  ['sendBeacon', /\bsendBeacon\b/, 'NFR-2', 'navigator.sendBeacon("u")'],
  ['localStorage', /\blocalStorage\b/, 'NFR-2', 'localStorage.setItem(k, v)'],
  ['sessionStorage', /\bsessionStorage\b/, 'NFR-2', 'sessionStorage.getItem(k)'],
  ['indexedDB', /\bindexedDB\b/, 'NFR-2', 'indexedDB.open("d")'],
  ['document.cookie', /\bdocument\.cookie\b/, 'NFR-2', 'document.cookie = x'],
  ['import()', /\bimport\s*\(/, 'NFR-4 NFR-9', 'import("m")'],
  ['require()', /\brequire\s*\(/, 'NFR-4 NFR-9', 'require("fs")'],
  ['Intl', /\bIntl\b/, 'FR-20', 'new Intl.NumberFormat()'],
  ['toLocaleString', /\btoLocaleString\b/, 'FR-20', 'n.toLocaleString()'],
  ['parseFloat', /\bparseFloat\b/, 'FR-16', 'parseFloat(x)'],
  ['toFixed', /\btoFixed\b/, 'FR-16', 'n.toFixed(2)'],
  ['Math.round', /\bMath\.round\b/, 'FR-16', 'Math.round(n)'],
  ['keydown', /\bkeydown\b/, 'FR-17 T15', 'el.addEventListener("keydown", f)'],
  ['keypress', /\bkeypress\b/, 'FR-17 T15', 'el.addEventListener("keypress", f)'],
  ['keyup', /\bkeyup\b/, 'FR-17 T15', 'el.addEventListener("keyup", f)'],
].map(function ([name, pattern, requirements, failingInput]) {
  return Object.freeze({ name: name, pattern: pattern, requirements: requirements, failingInput: failingInput });
}));

const EXTERNAL_URL_PATTERN = /https?:\/\//;
const ABSOLUTE_PATH_PATTERNS = Object.freeze([/\b[A-Za-z]:\\[^\s`'"]/, /\/(?:Users|home)\/[A-Za-z0-9._-]+/]);

// Self-test of the guard: each forbidden token must be able to fail.
for (const rule of FORBIDDEN_RULES) {
  test(rule.requirements + ' guard self-test: ' + rule.name + ' in code is found', function () {
    assert.deepEqual(findForbidden(rule.failingInput + ';', FORBIDDEN_RULES).includes(rule.name), true);
  });

  test(rule.requirements + ' guard self-test: ' + rule.name + ' in a line comment, block comment or HTML comment passes', function () {
    assert.deepEqual(findForbidden('// ' + rule.failingInput + '\nconst a = 1;', FORBIDDEN_RULES), []);
    assert.deepEqual(findForbidden('const a = 1; // ' + rule.failingInput, FORBIDDEN_RULES), []);
    assert.deepEqual(findForbidden('/* ' + rule.failingInput + ' */ const a = 1;', FORBIDDEN_RULES), []);
    assert.deepEqual(findForbidden('/**\n * ' + rule.failingInput + '\n */\nconst a = 1;', FORBIDDEN_RULES), []);
    assert.deepEqual(findForbidden('<!-- ' + rule.failingInput + ' --><p>x</p>', FORBIDDEN_RULES), []);
  });
}

test('NFR-1 guard self-test: word boundaries avoid look-alike names', function () {
  assert.deepEqual(findForbidden('const evaluate = 1; retrieveData(); refetch(); myInnerHTMLNote = 1;', FORBIDDEN_RULES), []);
});

test('NFR-4 guard self-test: http:// inside a string is not treated as a line comment', function () {
  const code = "const url = 'http://example.com'; eval(1);";
  assert.equal(stripComments(code).includes('http://example.com'), true);
  assert.deepEqual(findForbidden(code, FORBIDDEN_RULES), ['eval']);
});

test('NFR-4 guard self-test: the URL pattern finds http and https and ignores plain text', function () {
  assert.equal(EXTERNAL_URL_PATTERN.test('<script src="http://x.example/a.js">'), true);
  assert.equal(EXTERNAL_URL_PATTERN.test('url(https://x.example/f.woff)'), true);
  assert.equal(EXTERNAL_URL_PATTERN.test('<script src="salary.js">'), false);
});

test('NFR-12 guard self-test: the absolute path patterns find Windows and POSIX home paths and ignore pattern names', function () {
  const matches = function (text) {
    return ABSOLUTE_PATH_PATTERNS.some(function (pattern) {
      return pattern.test(text);
    });
  };
  assert.equal(matches('C:\\Users\\someone\\file.txt'), true);
  assert.equal(matches('/Users/someone/project'), true);
  assert.equal(matches('/home/someone/project'), true);
  assert.equal(matches('the patterns `[A-Za-z]:\\`, `/Users/` and `/home/` are searched'), false);
  assert.equal(matches('relative/path/file.js'), false);
});

test('NFR-1 guard self-test: stripComments keeps code and removes only comments', function () {
  assert.equal(stripComments('a /* x */ b // y\nc').replace(/\s+/g, ' ').trim(), 'a b c');
});

const GUARDED_FILES = Object.freeze(['salary.js', 'index.html']);

for (const file of GUARDED_FILES) {
  const text = readWorkspaceFile(file);
  for (const rule of FORBIDDEN_RULES) {
    test(rule.requirements + ' ' + file + ' contains no ' + rule.name + ' outside comments', function () {
      assert.equal(rule.pattern.test(stripComments(text)), false);
    });
  }
}

const SHIPPED_FILES = Object.freeze(['index.html', 'styles.css', 'salary.js']);

for (const file of SHIPPED_FILES) {
  const text = readWorkspaceFile(file);
  test('NFR-4 ' + file + ' contains no http:// or https:// URL', function () {
    assert.equal(EXTERNAL_URL_PATTERN.test(text), false);
  });
  test('NFR-4 ' + file + ' contains no @import and no external url(...)', function () {
    assert.equal(/@import\b/.test(text), false);
    assert.equal(/url\(\s*['"]?(?:https?:)?\/\//.test(text), false);
  });
}

for (const file of [...SHIPPED_FILES, 'docs/impl-plan.md']) {
  test('NFR-12 ' + file + ' contains no absolute local path', function () {
    const text = readWorkspaceFile(file);
    for (const pattern of ABSOLUTE_PATH_PATTERNS) {
      assert.equal(pattern.test(text), false, String(pattern));
    }
  });
}

test('FR-20 salary.js reads no locale, window or navigator state', function () {
  const code = stripComments(readWorkspaceFile('salary.js'));
  assert.equal(/\bnavigator\b/.test(code), false);
  assert.equal(/\blocale\b/i.test(code), false);
});

// Markup wiring (docs/architecture.md section 6).
const HTML = readWorkspaceFile('index.html');

function matchesOf(pattern) {
  return HTML.match(pattern) || [];
}

function inputTag() {
  const tags = matchesOf(/<input\b[^>]*>/g);
  assert.equal(tags.length, 1, 'exactly one input');
  return tags[0];
}

test('FR-1 the label is bound to the input by id and reads exactly "Monthly Salary"', function () {
  const label = HTML.match(/<label\s+for="([^"]+)">([^<]*)<\/label>/);
  assert.notEqual(label, null);
  assert.equal(label[2], 'Monthly Salary');
  assert.match(inputTag(), new RegExp('\\bid="' + label[1] + '"'));
  assert.equal(matchesOf(/<label\b/g).length, 1);
});

test('FR-2 FR-17 exactly one submit control labelled "Calculate Annual Salary"', function () {
  assert.equal(matchesOf(/type="submit"/g).length, 1);
  assert.equal(matchesOf(/<button\b/g).length, 1);
  assert.match(HTML, /<button type="submit">Calculate Annual Salary<\/button>/);
});

test('FR-3 NFR-2 NFR-5 the input is type text without maxlength, pattern, required, name or tabindex', function () {
  const tag = inputTag();
  assert.match(tag, /\btype="text"/);
  for (const attribute of ['maxlength', 'pattern', 'required', 'name']) {
    assert.equal(new RegExp('\\b' + attribute + '\\b', 'i').test(tag), false, attribute);
  }
  assert.equal(/\btabindex\b/i.test(HTML), false);
});

test('NFR-5 aria wiring: describedby, role alert, labelledby', function () {
  assert.match(inputTag(), /\baria-describedby="salary-error"/);
  assert.match(HTML, /<p id="salary-error" class="error" role="alert"><\/p>/);
  assert.match(HTML, /<output id="annual-salary" for="monthly-salary" aria-labelledby="result-label"><\/output>/);
  assert.match(HTML, /<span id="result-label" hidden>Annual Salary:<\/span>/);
  assert.equal(matchesOf(/\bid="salary-error"/g).length, 1);
});

test('FR-13 the error element directly follows the input and nothing focusable lies between', function () {
  const between = HTML.match(/<input\b[^>]*>([\s\S]*?)<p id="salary-error"/);
  assert.notEqual(between, null);
  assert.equal(/<(a|button|input|select|textarea)\b|tabindex|contenteditable/i.test(between[1]), false);
  assert.equal(between[1].trim(), '');
});

test('FR-1 FR-2 document structure: one title, one main, one h1 different from the button label', function () {
  assert.equal(matchesOf(/<title>[^<]+<\/title>/g).length, 1);
  assert.equal(matchesOf(/<main\b/g).length, 1);
  const headings = matchesOf(/<h1>([^<]*)<\/h1>/g);
  assert.equal(headings.length, 1);
  assert.notEqual(headings[0], '<h1>Calculate Annual Salary</h1>');
  assert.equal(matchesOf(/<html lang="en">/g).length, 1);
});

test('FR-1 FR-2 NFR-5 the input precedes the button in document order', function () {
  assert.ok(HTML.indexOf('<input') < HTML.indexOf('<button'));
});

test('FR-19 the error and result areas are empty and the result label is hidden in the markup', function () {
  assert.match(HTML, /<p id="salary-error"[^>]*><\/p>/);
  assert.match(HTML, /<output id="annual-salary"[^>]*><\/output>/);
  assert.match(HTML, /<span id="result-label" hidden>/);
});

test('FR-17 the form is a novalidate form with the id the script looks up', function () {
  assert.match(HTML, /<form id="salary-form" novalidate>/);
  assert.equal(matchesOf(/<form\b/g).length, 1);
});

test('NFR-4 salary.js is the last element in body and the only script', function () {
  assert.equal(matchesOf(/<script\b/g).length, 1);
  assert.match(HTML, /<script src="salary\.js"><\/script>\s*<\/body>/);
  assert.match(HTML, /<link rel="stylesheet" href="styles\.css">/);
});

test('NFR-2 the CSP meta contains exactly the four directives and no script-src, style-src or default-src', function () {
  const meta = HTML.match(/<meta http-equiv="Content-Security-Policy"\s+content="([^"]*)"/);
  assert.notEqual(meta, null);
  const directives = meta[1].split(';').map(function (directive) {
    return directive.trim();
  }).filter(Boolean);
  assert.deepEqual(directives, ["connect-src 'none'", "form-action 'none'", "base-uri 'none'", "object-src 'none'"]);
  for (const forbidden of ['script-src', 'style-src', 'default-src']) {
    assert.equal(meta[1].includes(forbidden), false, forbidden);
  }
});

test('NFR-4 NFR-7 package.json matches the contract: private, test script, engines, no dependencies, no type', function () {
  const manifest = JSON.parse(readWorkspaceFile('package.json'));
  assert.equal(manifest.private, true);
  assert.equal(manifest.scripts.test, 'node --test');
  assert.equal(manifest.engines.node, '>=20');
  for (const field of ['dependencies', 'devDependencies', 'type']) {
    assert.equal(field in manifest, false, field);
  }
});

test('NFR-12 NFR-7 .gitignore lists .tmp-browser-run/ and .env', function () {
  const lines = readWorkspaceFile('.gitignore').split(/\r?\n/).map(function (line) {
    return line.trim();
  });
  assert.ok(lines.includes('.tmp-browser-run/'));
  assert.ok(lines.includes('.env'));
});
