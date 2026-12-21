'use strict';

const childProcess = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const url = require('node:url');

const WORKSPACE = __dirname;
const RUN_BASE_NAME = '.tmp-browser-run';
const RUN_ID_PATTERN = /^[0-9a-f-]{36}$/;
const SCENARIO_ID_PATTERN = /^[A-Za-z0-9-]+$/;
const RUN_TIMEOUT_MS = 60000;
const STALE_AFTER_MS = 600000;
const VIRTUAL_TIME_BUDGET_MS = 10000;
const PAGE_FILES = Object.freeze(['index.html', 'salary.js', 'styles.css', 'salary-browser-suite.js']);
const SALARY_SCRIPT_TAG = '<script src="salary.js"></script>';
const RUN_VARIANTS = Object.freeze([
  Object.freeze({ name: 'default', lang: null }),
  Object.freeze({ name: 'de-DE', lang: 'de-DE' }),
]);

const EXIT_OK = 0;
const EXIT_TEST_FAILED = 1;
const EXIT_BAD_INPUT = 2;
const EXIT_TIMEOUT = 3;
const EXIT_NO_RESULT = 4;

/** Returns the contained run directory for a run id, or throws a short path-free error. */
function resolveRunDir(workspace, id) {
  if (typeof workspace !== 'string' || typeof id !== 'string' || !RUN_ID_PATTERN.test(id)) {
    throw new Error('Invalid run id.');
  }
  const base = path.join(workspace, RUN_BASE_NAME);
  const dir = path.join(base, id);
  if (path.relative(base, dir) !== id) {
    throw new Error('Run directory is outside the allowed area.');
  }
  return dir;
}

function createRunDir(workspace, id) {
  const dir = resolveRunDir(workspace, id);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

function removeRunDir(workspace, id) {
  const dir = resolveRunDir(workspace, id);
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

function findBrowserExecutable(argv) {
  if (argv.length !== 1) {
    return null;
  }
  const resolved = path.resolve(argv[0]);
  try {
    return fs.statSync(resolved).isFile() ? resolved : null;
  } catch (error) {
    return null;
  }
}

function injectSuiteTag(html, nonce, lang) {
  const parts = html.split(SALARY_SCRIPT_TAG);
  if (parts.length !== 2) {
    return null;
  }
  const langAttribute = lang ? ' data-lang="' + lang + '"' : '';
  const suiteTag = '<script src="salary-browser-suite.js" data-nonce="' + nonce + '"' + langAttribute + '></script>';
  return parts[0] + SALARY_SCRIPT_TAG + suiteTag + parts[1];
}

function copyPageFiles(runDir, nonce, lang) {
  for (const name of PAGE_FILES) {
    const source = path.join(WORKSPACE, name);
    const target = path.join(runDir, name);
    if (name !== 'index.html') {
      fs.copyFileSync(source, target);
      continue;
    }
    const injected = injectSuiteTag(fs.readFileSync(source, 'utf8'), nonce, lang);
    if (injected === null) {
      return false;
    }
    fs.writeFileSync(target, injected);
  }
  return true;
}

function buildBrowserArgs(runDir, lang) {
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--disable-extensions',
    '--user-data-dir=' + path.join(runDir, 'profile'),
    '--virtual-time-budget=' + VIRTUAL_TIME_BUDGET_MS,
    '--dump-dom',
  ];
  if (lang) {
    args.push('--lang=' + lang);
  }
  args.push(url.pathToFileURL(path.join(runDir, 'index.html')).href);
  return args;
}

function runBrowser(executable, args) {
  return new Promise(function (resolve) {
    let stdout = '';
    let timedOut = false;
    const child = childProcess.spawn(executable, args, { shell: false, stdio: ['ignore', 'pipe', 'ignore'] });
    const timer = setTimeout(function () {
      timedOut = true;
      child.kill();
    }, RUN_TIMEOUT_MS);
    child.stdout.on('data', function (chunk) {
      stdout += chunk.toString('utf8');
    });
    child.on('error', function () {
      clearTimeout(timer);
      resolve({ started: false, timedOut: false, stdout: '' });
    });
    child.on('close', function () {
      clearTimeout(timer);
      resolve({ started: true, timedOut: timedOut, stdout: stdout });
    });
  });
}

function countOccurrences(text, needle) {
  return text.split(needle).length - 1;
}

function isValidFailedEntry(entry) {
  return entry !== null && typeof entry === 'object' && typeof entry.id === 'string' && SCENARIO_ID_PATTERN.test(entry.id);
}

function isValidResultShape(parsed) {
  return parsed !== null
    && typeof parsed === 'object'
    && Number.isInteger(parsed.total)
    && parsed.total > 0
    && Number.isInteger(parsed.passed)
    && parsed.passed >= 0
    && parsed.passed <= parsed.total
    && Array.isArray(parsed.failed)
    && parsed.failed.every(isValidFailedEntry);
}

/** Returns the parsed suite result, or null when the marked block is missing, duplicated or malformed. */
function extractResult(stdout, nonce) {
  const start = 'SUITE-RESULT-START:' + nonce;
  const end = 'SUITE-RESULT-END:' + nonce;
  if (countOccurrences(stdout, start) !== 1 || countOccurrences(stdout, end) !== 1) {
    return null;
  }
  const startIndex = stdout.indexOf(start);
  const endIndex = stdout.indexOf(end);
  if (endIndex < startIndex) {
    return null;
  }
  try {
    const parsed = JSON.parse(stdout.slice(startIndex + start.length, endIndex));
    return isValidResultShape(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function isStaleRunDir(dir, nowMs) {
  try {
    const stat = fs.lstatSync(dir);
    return stat.isDirectory() && nowMs - stat.mtimeMs >= STALE_AFTER_MS;
  } catch (error) {
    return false;
  }
}

/** Removes old run directories left by an interrupted run; only contained, UUID-named directories are touched. */
function removeStaleRunDirs(workspace, nowMs) {
  let names;
  try {
    names = fs.readdirSync(path.join(workspace, RUN_BASE_NAME));
  } catch (error) {
    return 0;
  }
  let removedCount = 0;
  for (const name of names) {
    if (!RUN_ID_PATTERN.test(name) || !isStaleRunDir(resolveRunDir(workspace, name), nowMs)) {
      continue;
    }
    try {
      removeRunDir(workspace, name);
      removedCount += 1;
    } catch (error) {
      console.error('warning: stale run directory cleanup failed');
    }
  }
  return removedCount;
}

function failedIds(result) {
  return result.failed.map(function (entry) {
    return String(entry && entry.id);
  });
}

function describeLocale(variant, ids) {
  if (!variant.lang) {
    return '';
  }
  return ids.includes('LOCALE-NOT-APPLIED')
    ? ' (locale not applied; FR-20 browser evidence: not run)'
    : ' (locale applied; FR-20 browser evidence: run)';
}

function describeResult(variant, result) {
  const ids = failedIds(result);
  return 'run ' + variant.name + ': total=' + result.total + ' passed=' + result.passed
    + ' failed=[' + ids.join(',') + ']' + describeLocale(variant, ids);
}

async function executeVariant(executable, variant) {
  const id = crypto.randomUUID();
  const nonce = crypto.randomUUID();
  let created = false;
  try {
    const runDir = createRunDir(WORKSPACE, id);
    created = true;
    if (!copyPageFiles(runDir, nonce, variant.lang)) {
      console.error('run ' + variant.name + ': injection point not found exactly once');
      return EXIT_BAD_INPUT;
    }
    const outcome = await runBrowser(executable, buildBrowserArgs(runDir, variant.lang));
    if (!outcome.started) {
      console.error('run ' + variant.name + ': browser could not start');
      return EXIT_NO_RESULT;
    }
    if (outcome.timedOut) {
      console.error('run ' + variant.name + ': timed out');
      return EXIT_TIMEOUT;
    }
    const result = extractResult(outcome.stdout, nonce);
    if (result === null) {
      console.error('run ' + variant.name + ': no result marker or invalid JSON');
      return EXIT_NO_RESULT;
    }
    console.log(describeResult(variant, result));
    return result.failed.length === 0 && result.passed === result.total ? EXIT_OK : EXIT_TEST_FAILED;
  } finally {
    if (created) {
      try {
        removeRunDir(WORKSPACE, id);
      } catch (error) {
        console.error('warning: run directory cleanup failed');
      }
    }
  }
}

async function main(argv) {
  const executable = findBrowserExecutable(argv);
  if (executable === null) {
    console.error('usage: node run-salary-browser.js "<browser-executable>" (one existing file)');
    return EXIT_BAD_INPUT;
  }
  removeStaleRunDirs(WORKSPACE, Date.now());
  let exitCode = EXIT_OK;
  for (const variant of RUN_VARIANTS) {
    const variantCode = await executeVariant(executable, variant);
    exitCode = exitCode === EXIT_OK ? variantCode : exitCode;
  }
  return exitCode;
}

if (require.main === module) {
  main(process.argv.slice(2)).then(
    function (code) {
      process.exitCode = code;
    },
    function () {
      console.error('runner error');
      process.exitCode = EXIT_NO_RESULT;
    }
  );
} else {
  module.exports = {
    resolveRunDir: resolveRunDir,
    extractResult: extractResult,
    removeStaleRunDirs: removeStaleRunDirs,
    STALE_AFTER_MS: STALE_AFTER_MS,
  };
}
