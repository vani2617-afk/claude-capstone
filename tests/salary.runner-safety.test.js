'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');

const { resolveRunDir, extractResult, removeStaleRunDirs, STALE_AFTER_MS } = require('../run-salary-browser.js');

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

const NONCE = '11111111-2222-3333-4444-555555555555';

function markedBlock(payload, nonce) {
  return '<pre>SUITE-RESULT-START:' + nonce + '\n' + payload + '\nSUITE-RESULT-END:' + nonce + '</pre>';
}

test('nfr6_extract_result_accepts_one_valid_block', function () {
  const stdout = '<html>' + markedBlock('{"total":3,"passed":2,"failed":[{"id":"SC-01"}]}', NONCE) + '</html>';
  assert.deepEqual(extractResult(stdout, NONCE), { total: 3, passed: 2, failed: [{ id: 'SC-01' }] });
});

const REJECTED_OUTPUTS = [
  ['no marker', '<html></html>'],
  ['other nonce', markedBlock('{"total":1,"passed":1,"failed":[]}', 'other')],
  ['duplicate block', markedBlock('{"total":1,"passed":1,"failed":[]}', NONCE) + markedBlock('{"total":1,"passed":1,"failed":[]}', NONCE)],
  ['end before start', 'SUITE-RESULT-END:' + NONCE + 'SUITE-RESULT-START:' + NONCE],
  ['invalid json', markedBlock('{total', NONCE)],
  ['json null', markedBlock('null', NONCE)],
  ['zero total', markedBlock('{"total":0,"passed":0,"failed":[]}', NONCE)],
  ['passed above total', markedBlock('{"total":1,"passed":2,"failed":[]}', NONCE)],
  ['failed not array', markedBlock('{"total":1,"passed":1,"failed":"x"}', NONCE)],
  ['failed id with markup', markedBlock('{"total":1,"passed":0,"failed":[{"id":"<b>"}]}', NONCE)],
  ['failed entry without id', markedBlock('{"total":1,"passed":0,"failed":[{}]}', NONCE)],
  ['non integer total', markedBlock('{"total":"1","passed":1,"failed":[]}', NONCE)],
];

for (const [label, stdout] of REJECTED_OUTPUTS) {
  test('nfr6_extract_result_rejects_' + label.replace(/[^a-z0-9]+/gi, '_'), function () {
    assert.equal(extractResult(stdout, NONCE), null);
  });
}

function createTempWorkspace() {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'salary-runner-test-'));
  fs.mkdirSync(path.join(workspace, '.tmp-browser-run'));
  return workspace;
}

function ageDirectory(dir, ageMs) {
  const when = new Date(Date.now() - ageMs);
  fs.utimesSync(dir, when, when);
}

test('nfr12_stale_cleanup_removes_only_old_uuid_directories_inside_the_run_base', function () {
  const workspace = createTempWorkspace();
  try {
    const base = path.join(workspace, '.tmp-browser-run');
    const oldId = crypto.randomUUID();
    const recentId = crypto.randomUUID();
    fs.mkdirSync(path.join(base, oldId, 'profile'), { recursive: true });
    fs.mkdirSync(path.join(base, recentId));
    fs.mkdirSync(path.join(base, 'not-a-run-id'));
    fs.writeFileSync(path.join(base, crypto.randomUUID()), 'a file, not a directory');
    fs.writeFileSync(path.join(workspace, 'keep.txt'), 'outside the base');
    ageDirectory(path.join(base, oldId), STALE_AFTER_MS + 60000);
    ageDirectory(path.join(base, 'not-a-run-id'), STALE_AFTER_MS + 60000);
    const removed = removeStaleRunDirs(workspace, Date.now());
    assert.equal(removed, 1);
    assert.equal(fs.existsSync(path.join(base, oldId)), false);
    assert.equal(fs.existsSync(path.join(base, recentId)), true);
    assert.equal(fs.existsSync(path.join(base, 'not-a-run-id')), true);
    assert.equal(fs.existsSync(base), true);
    assert.equal(fs.existsSync(path.join(workspace, 'keep.txt')), true);
  } finally {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
});

test('nfr12_stale_cleanup_without_a_run_base_removes_nothing_and_does_not_throw', function () {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'salary-runner-test-'));
  try {
    assert.equal(removeStaleRunDirs(workspace, Date.now()), 0);
  } finally {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
});

// T-26: the runner command line, without a browser. Argument arrays only; no shell.
const childProcess = require('node:child_process');

const RUNNER_PATH = path.join(WORKSPACE, 'run-salary-browser.js');
const RUNNER_TIMEOUT_MS = 60000;
// Built at runtime so no token-shaped literal exists in the repository (secret scanners).
const FAKE_TOKEN = ['ghp', '_', 'FAKE0123456789', 'abcdefghijklmnopqrstuv'].join('');
const UUID_DIRECTORY_PATTERN = /^[0-9a-f-]{36}$/;
const EXIT_BAD_INPUT = 2;
const EXIT_NO_RESULT = 4;

function runRunner(args) {
  const environment = Object.assign({}, process.env, { GITHUB_TOKEN: FAKE_TOKEN });
  const completed = childProcess.spawnSync(process.execPath, [RUNNER_PATH].concat(args), {
    cwd: os.tmpdir(),
    env: environment,
    encoding: 'utf8',
    timeout: RUNNER_TIMEOUT_MS,
    shell: false,
  });
  return { status: completed.status, output: completed.stdout + completed.stderr };
}

function listRunDirectories() {
  try {
    return fs.readdirSync(BASE).filter(function (name) {
      return UUID_DIRECTORY_PATTERN.test(name);
    }).sort();
  } catch (error) {
    return [];
  }
}

function assertOutputIsSafe(output, sensitiveStrings) {
  const lowerOutput = output.toLowerCase();
  for (const sensitive of sensitiveStrings) {
    assert.equal(lowerOutput.includes(sensitive.toLowerCase()), false, 'output leaks a local path');
  }
  assert.equal(/[A-Za-z]:\|[A-Za-z]:\/|\/Users\/|\/home\//.test(output), false, 'output contains an absolute path');
  assert.equal(/\n\s+at /.test(output), false, 'output contains a stack trace');
  assert.equal(output.includes(FAKE_TOKEN), false, 'output leaks the seeded token');
  assert.equal(output.includes('ghp_'), false, 'output leaks a token prefix');
}

const SENSITIVE_STRINGS = [WORKSPACE, process.execPath, os.tmpdir(), path.dirname(process.execPath)];

test('nfr12_runner_without_argument_exits_2', function () {
  const run = runRunner([]);
  assert.equal(run.status, EXIT_BAD_INPUT);
  assert.match(run.output, /usage:/);
  assertOutputIsSafe(run.output, SENSITIVE_STRINGS);
});

test('nfr12_runner_with_two_arguments_exits_2', function () {
  const run = runRunner([process.execPath, process.execPath]);
  assert.equal(run.status, EXIT_BAD_INPUT);
  assertOutputIsSafe(run.output, SENSITIVE_STRINGS);
});

test('nfr12_runner_with_a_directory_instead_of_a_file_exits_2', function () {
  const run = runRunner([WORKSPACE]);
  assert.equal(run.status, EXIT_BAD_INPUT);
  assertOutputIsSafe(run.output, SENSITIVE_STRINGS);
});

test('nfr12_runner_with_a_missing_file_exits_2', function () {
  const run = runRunner([path.join(WORKSPACE, 'no-such-browser.exe')]);
  assert.equal(run.status, EXIT_BAD_INPUT);
  assertOutputIsSafe(run.output, SENSITIVE_STRINGS);
});

test('nfr6_runner_without_a_result_marker_exits_4_and_leaves_no_run_directory', function () {
  const directoriesBefore = listRunDirectories();
  const run = runRunner([process.execPath]);
  assert.equal(run.status, EXIT_NO_RESULT);
  assert.match(run.output, /no result marker or invalid JSON/);
  assert.deepEqual(listRunDirectories(), directoriesBefore);
  assertOutputIsSafe(run.output, SENSITIVE_STRINGS);
});
