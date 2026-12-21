'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const crypto = require('node:crypto');

const { resolveRunDir } = require('../run-salary-browser.js');

const WORKSPACE = path.resolve(__dirname, '..');
const BASE = path.join(WORKSPACE, '.tmp-browser-run');

test('nfr12_valid_uuid_resolves_inside_run_base', function () {
  const id = crypto.randomUUID();
  const dir = resolveRunDir(WORKSPACE, id);
  assert.equal(dir, path.join(BASE, id));
  assert.equal(path.relative(BASE, dir), id);
});

const REJECTED_IDS = [
  ['empty string', ''],
  ['undefined', undefined],
  ['null', null],
  ['number', 42],
  ['parent segment', '..'],
  ['parent traversal', '../x'],
  ['dot segment', '.'],
  ['absolute posix path', '/etc/passwd'],
  ['absolute windows path', 'C:\\Windows'],
  ['separator inside id', '0123456789abcdef/0123456789abcdef-012'],
  ['backslash inside id', '0123456789abcdef\\0123456789abcdef-012'],
  ['too short', '0123456789abcdef'],
  ['too long', '0'.repeat(37)],
  ['uppercase', 'ABCDEFAB-ABCD-ABCD-ABCD-ABCDEFABCDEF'],
  ['resolves to base', '.tmp-browser-run'],
  ['resolves to workspace', '../..'],
];

for (const [label, id] of REJECTED_IDS) {
  test('nfr12_rejects_run_id_' + label.replace(/[^a-z0-9]+/gi, '_'), function () {
    assert.throws(function () {
      resolveRunDir(WORKSPACE, id);
    }, /^Error: (Invalid run id\.|Run directory is outside the allowed area\.)$/);
  });
}

test('nfr12_rejects_non_string_workspace', function () {
  assert.throws(function () {
    resolveRunDir(undefined, crypto.randomUUID());
  }, /Invalid run id\./);
});

test('nfr12_error_text_contains_no_absolute_path', function () {
  for (const [, id] of REJECTED_IDS) {
    let caught = null;
    try {
      resolveRunDir(WORKSPACE, id);
    } catch (error) {
      caught = error;
    }
    assert.notEqual(caught, null);
    assert.equal(caught.message.includes(WORKSPACE), false);
    assert.equal(/[A-Za-z]:\\|\/Users\/|\/home\//.test(caught.message), false);
  }
});
