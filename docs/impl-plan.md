# Implementation Plan — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/architecture.md v2, docs/requirements.md v1, docs/design-review.md v2 (Agreed Design Decisions AD-1 to AD-13)   Version: 1   Status: Approved

Conventions for every task:

- Owner is `implementer` unless stated. The implementer edits only the Status column of this file. Status values: Todo, In progress, Done, Blocked.
- One task is one logical commit. Test command is `node --test` unless the task says `node run-salary-browser.js "<browser-executable>"` (real DOM, not part of `node --test`).
- Code tasks follow `.claude/rules/code.md` with the T1 deviation: classic script, no ES modules, no `"type"` field in `package.json`. All other code rules apply (camelCase, UPPER_SNAKE_CASE constants, `const` by default, JSDoc one-liner on exported members, no new globals).
- Test tasks follow `.claude/rules/testing.md`: `node:test` and `node:assert/strict`, specific assertions, test names carry the requirement id (for example `fr16_one_point_one_five_gives_13_80`), fake values only.
- Planner constraints carried from the design review: DR-20, DR-21, DR-22, DR-23 (binding), DR-24 and DR-25 (adopted as stated in the tasks), docs-sync leftovers U1, U2, U4. They are named in the tasks they bind.
- Human-accepted deviation DR-19 (option B): SC-78 (Enter) is verified structurally plus `requestSubmit()`. Real keyboard Enter and Tab are manual or "not run". NFR-8 timing is measured in Node. NFR-6 is therefore reported as partly met by the exception recorded at the gate. The verification report must state this (`docs/impl-plan.md` section 6.1).
- `.gitignore` is not in the `CLAUDE.md` ownership table. Decision: the `implementer` makes the one-line change in T-02, as `docs/architecture.md` section 10 assigns it to the implementation plan. `docs-sync` does not edit it. The orchestrator is asked to add the file to the ownership table or confirm this decision.

## 1. Task List

| ID | Group | Title | Description / done-when | Covers | Component | Depends on | Status | Blocked? |
|----|-------|-------|--------------------------|--------|-----------|------------|--------|----------|
| T-01 | P0 | Create `package.json` | Files: `package.json`. Content exactly per T14: `"private": true`, `"scripts": { "test": "node --test" }`, `"engines": { "node": ">=20" }`, no `dependencies`, no `devDependencies`, no `"type"`, no secrets. Done when `node --test` starts (zero tests is acceptable at this point) and the file parses as JSON. DR-25: the implementer records the Node version actually used in the task commit message; raising the floor to `>=22` is an optional change that needs the human's approval. Test criteria: asserted later by T-17. | NFR-4, NFR-7 | `package.json` | — | Done | No |
| T-02 | P0 | Add `.tmp-browser-run/` to `.gitignore` | Files: `.gitignore`. Append one line `.tmp-browser-run/`. Keep the existing `.env`, `.env.*`, `!.env.example`, `node_modules/` lines. Owner decision: `implementer` (see conventions). Done when `git check-ignore .tmp-browser-run/x` reports the path as ignored. Test criteria: asserted later by T-17. | NFR-12, NFR-7 | `.gitignore` | — | Done | No |
| T-03 | P0 | Write `index.html` | Files: `index.html`. Exactly the DOM contract of `docs/architecture.md` section 6: `lang="en"`, charset, viewport, CSP meta with exactly `connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'` (no `script-src`, `style-src`, `default-src`), one `<title>Annual Salary Calculator</title>`, one `<main>`, one `<h1>Annual Salary Calculator`, `<form id="salary-form" novalidate>`, `<label for="monthly-salary">Monthly Salary`, `<input id="monthly-salary" type="text" autocomplete="off" aria-describedby="salary-error">` with no `name`, `maxlength`, `pattern`, `required` or `tabindex`, `<p id="salary-error" class="error" role="alert">` empty and the next sibling of the input, one `<button type="submit">Calculate Annual Salary`, `<span id="result-label" hidden>Annual Salary:`, `<output id="annual-salary" for="monthly-salary" aria-labelledby="result-label">` empty, relative `styles.css` link, `<script src="salary.js">` as the last element in `<body>`. No external URL. The `<h1>` text differs from the button label (RK-6). Done when the file loads in a browser from the file system with no console error. Test criteria: T-17 (string checks), T-19 to T-21 (real DOM). | FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5 | `index.html` | — | Done | No |
| T-04 | P0 | Write `styles.css` | Files: `styles.css`. `:root` defines `--color-error-text`, `--color-error-bg`, `--color-result-text`, `--color-result-bg` as six-digit hex colours. `.error` and `.result` use them through `var(...)` for `color` and `background-color`. Readable layout, error visually next to the input, invalid look keyed to `input[aria-invalid="true"]`. Do not use `display:none` on `#salary-error`. No `@import`, no `url(http...)`. Done when the page renders readably. Test criteria: T-18 (contrast at least 4.5:1 for both pairs, page weight). | FR-13, NFR-4, NFR-11 | `styles.css` | T-03 | Done | No |
| T-05 | P0 | Scaffold `salary.js` | Files: `salary.js`. One IIFE, `'use strict'`. Define frozen `MESSAGES` (five exact texts, table in `docs/architecture.md` section 6), `MAX_MONTHLY_CENTS = 100000000`, `ANNUAL_FACTOR = 12`, `SYNTAX`, `IDS` (not exported). Export shape exactly `{ SalaryCalculator: Object.freeze({ calculateAnnualSalary, validateMonthlySalary, formatCents, MESSAGES, MAX_MONTHLY_CENTS, ANNUAL_FACTOR }), SalaryPage: Object.freeze({ mount }) }`. Bootstrap: `module.exports` only when `typeof module !== 'undefined'`; `SalaryPage.mount(document)` only when `typeof document !== 'undefined'`. No browser global is created. Function bodies may be stubs that return a fixed value until T-06 to T-08. Done when `require('./salary.js')` in Node has no side effect and exposes the two frozen namespaces. Test criteria: T-13, T-15 (shape and message equality). | NFR-4, NFR-10 | `SalaryCalculator`, `SalaryPage` | T-01 | Done | No |
| T-06 | P0 | Implement `validateMonthlySalary` | Files: `salary.js`. Steps 1 to 6 of `docs/architecture.md` section 4.1 in order, each returning on first failure: null/undefined to `REQUIRED`, other non-string to `NOT_NUMERIC`, `trim()`, empty to `REQUIRED`; `SYNTAX` match else `NOT_NUMERIC`; more than two fraction digits to `TOO_MANY_DECIMALS`; zero test written as `/^0*$/.test(fraction)`; minus sign or zero to `NOT_POSITIVE`; integer part longer than 7 digits to `TOO_LARGE` before any `Number()` conversion; cents computed with `Number` only on 7 digits or fewer; cents above `MAX_MONTHLY_CENTS` to `TOO_LARGE`. Never throws. No `parseFloat`, `Number(text)` on the whole input, `Intl` or `toLocaleString`. Done when SC-01 to SC-69 give the catalogued outcome in a quick manual `node -e` check. Test criteria: T-13 (full table). | FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, NFR-3, NFR-8, NFR-9 | `SalaryCalculator` | T-05 | Done | No |
| T-07 | P0 | Implement `formatCents` and `calculateAnnualSalary` | Files: `salary.js`. `formatCents`: `String(c).padStart(3,'0')`, split last two characters, group whole part with `/\B(?=(?:[0-9]{3})+$)/g`, no division, no `toFixed`. `calculateAnnualSalary`: total function; validate, then `cents * ANNUAL_FACTOR`, then `formatCents`; returns `{ ok: true, annual }` or `{ ok: false, code, message }`. Done when `10,000` gives `120,000.00` and `1.15` gives `13.80` in a manual `node -e` check. Test criteria: T-13, T-14. | FR-4, FR-5, FR-16, FR-20, NFR-3 | `SalaryCalculator` | T-06 | Done | No |
| T-08 | P0 | Implement `SalaryPage.mount` and `render` | Files: `salary.js`. `mount(root)` looks up five ids from `IDS`; adds exactly one `submit` listener when the form exists, even if another element is missing; the listener calls `event.preventDefault()` first, does nothing more if any element is missing, otherwise reads `input.value` (never writes it, never moves focus), calls `calculateAnnualSalary`, then the closure `render(outcome)` per the table in `docs/architecture.md` section 4.2 (`textContent`, `setAttribute('aria-invalid','true')` or `removeAttribute`, `hidden`). Returns `true` or `false`, never throws. No `try/catch`, no `input` or key listener, no `innerHTML` family. Done when the page in a browser shows `120,000.00` for `10000` and the message for `abc`, one outcome at a time. Test criteria: T-15 (stub root), T-19 to T-21 (real DOM). | FR-13, FR-14, FR-15, FR-17, FR-18, FR-19, FR-21, FR-22, NFR-1, NFR-2, NFR-5, NFR-12 | `SalaryPage` | T-03, T-05, T-07 | Done | No |
| T-09 | P0 | Runner containment helper and its test | Files: `run-salary-browser.js` (helper only), `tests/salary.runner-safety.test.js` (new file, not listed in `docs/architecture.md` section 10; recorded as an addition). DR-21 constraint. The runner derives the workspace from its own `__dirname`, never from `process.cwd()`. Pure function (for example `resolveRunDir(workspace, id)`) builds `base = <workspace>/.tmp-browser-run`, accepts only an `id` that matches `^[0-9a-f-]{36}$` (from `crypto.randomUUID()`), and returns `path.join(base, id)` only when `path.relative(base, dir)` equals `id`; otherwise it throws a short error with no path in the message. The same check is called immediately before `mkdir` and again immediately before `rmSync`; `base` and anything above it is never deleted. `run-salary-browser.js` exports the helper only when `require.main !== module`, so the test can import it without starting a browser. Done when the test passes for: valid UUID accepted; empty, `undefined`, `..`, `../x`, an absolute path, a path separator inside the id, and an id that resolves to `base` or to the workspace are all rejected; error text contains no absolute path. Test command: `node --test`. | NFR-12, NFR-7 | `run-salary-browser.js` | T-02 | Done | No |
| T-10 | P0 | SPIKE: minimal real-DOM runner on Chrome and Edge | Files: `run-salary-browser.js`, `salary-browser-suite.js` (spike scenario only; replaced by T-12). Smallest working runner per `docs/architecture.md` section 9: validate the single CLI argument (one argument, regular file, path never printed); create `.tmp-browser-run/<uuid>/` through the T-09 helper; copy `index.html`, `salary.js`, `styles.css`, suite; inject `<script src="salary-browser-suite.js" data-nonce="...">` after the `salary.js` tag and fail if that tag is not found exactly once; `spawn(executable, args, { shell: false })` with `--headless=new --disable-gpu --no-first-run --disable-extensions --user-data-dir=<temp>/profile --virtual-time-budget=10000 --dump-dom`, optional `--lang=de-DE`, last the URL from `url.pathToFileURL`; no `--no-sandbox`, no `--allow-file-access-from-files`; read marked JSON from stdout; `finally` removes the directory with `rmSync(..., { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })` after the child `close` event. Spike scenario: at load `#salary-error` and `#annual-salary` are empty; after setting the input to `10000` and calling `requestSubmit()`, `#annual-salary` is `120,000.00`. EXIT CRITERION (record the outcome in the task commit message and in the Status change): (1) marker found and exit 0 on Chrome and on Edge, each once with the default locale and once with `--lang=de-DE`; (2) exit non-zero when the scenario is forced to fail, when the timeout kills the browser (use a temporary short timeout), and when the injected tag is removed; (3) the temp directory is gone after each run and the CSP meta tag does not stop the page, the suite or `requestSubmit()`. DR-23 added to the criterion: in the `de-DE` run the suite asserts a precondition (for example `navigator.language` starts with `de`, or `(1234.5).toLocaleString()` is not `1,234.5`); if it fails, try `--accept-lang=de-DE` as well; if the precondition still fails, record "locale not applied" and mark the browser FR-20 evidence as not run. Fallback if `--dump-dom` returns no marker: `--enable-logging=stderr` plus a `console.log` of the same marked block. If neither works on a browser, stop and report to the human; NFR-6 for that browser becomes "not run". Test command: `node run-salary-browser.js "<browser-executable>"` (the path is a runtime argument and is never written to a file). | NFR-6, NFR-7, NFR-12, FR-20 | `run-salary-browser.js`, `salary-browser-suite.js` | T-04, T-08, T-09 | Done | No (conditional) |
| T-11 | P1 | Complete the runner | Files: `run-salary-browser.js`. Extend the spike to the full runner design: hard timeout 60 s with `child.kill()` and exit 3; exit 2 for a missing, non-single or non-file argument and for an injection point not found exactly once; exit 4 when the marker or valid JSON is missing even if the browser exited with 0; exit 1 when `failed` is not empty or `passed` is not equal to `total`, printing only scenario ids; exit 0 only otherwise; extra runs selected by a fixed internal option for `--lang=de-DE` (default run and `de-DE` run are both executed by one invocation, results printed per run); nonce kept only as a guard against stale or duplicate markers (DR-24): scenario ids limited to `[A-Za-z0-9-]` so no HTML decoding is needed; `rmSync` retries, and a short warning without the path if cleanup still fails; stale children of `.tmp-browser-run/` older than the current run removed at start-up through the T-09 containment check (DR-21). Output prints ids, counts and exit reasons only, no absolute path, no browser path, no stack trace. Test criteria: T-26 (tests without a browser); manual re-run of the spike failure cases. Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-6, NFR-7, NFR-12, FR-20 | `run-salary-browser.js` | T-10 | Done | No (conditional) |
| T-12 | P1 | Suite harness with error capture | Files: `salary-browser-suite.js` (replaces the spike scenario). DR-22 constraint. Synchronous single pass at load. Before the first scenario: install `window` `error` and `securitypolicyviolation` listeners and wrap `console.error`; any event counts as a failure of the run (id `RUN-ERRORS`). Each scenario runs inside its own `try/catch` and a throw records its id as failed. The whole pass runs in `try/finally` so the marker block is always written. Helper `check(id, fn)` with ids limited to `[A-Za-z0-9-]`. Result written as `<pre id="suite-result">` with `SUITE-RESULT-START:<nonce>`, JSON `{ total, passed, failed:[{id}] }`, `SUITE-RESULT-END:<nonce>`; `total` is declared first. First scenario `MOUNT-OK`: submits once and checks the page responded (because `mount` ran before the suite loaded). Done when a deliberately thrown error in one scenario fails only that id and the marker is still written. Test criteria: manual failure injection recorded in the commit message; T-19 to T-21 and T-23, T-24 add scenarios. Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-3, NFR-6, NFR-7 | `salary-browser-suite.js` | T-11 | Done | No (conditional) |
| T-13 | P1 | Unit tests: validation and arithmetic | Files: `tests/salary.validate.test.js`. Table-driven for every input of SC-01 to SC-69 (positive, negative, boundary, edge) with the exact message from `MESSAGES`; FR-12 precedence cases (`-5000.123`, `0.001`, `-abc`, `1000000.001`, `-1000000.01`, `-0.001`); FR-16 pairs (`5000.50`, `0.01`, `1.15`, `0.07`, `33.33`, `999999.99`, `123456.78`); for every valid case `Number.isSafeInteger(result.cents)` and cents at most 100,000,000, and the annual text equals an independent oracle computed with `BigInt` in the test only; U1 / NFR-3: at least 30 invalid and 10 valid inputs including `null`, `undefined`, numbers, objects, arrays and `<script>alert(1)</script>`, each asserting a defined outcome and no exception; 400-digit and 10,000-digit inputs give `TOO_LARGE` (SC-30, SC-35, SC-47); `" 25000"` is accepted and trimmed (RK-3, A-2); tab/newline-only gives `REQUIRED` (SC-39); non-ASCII digits give `NOT_NUMERIC`; NFR-10 string equality on all five messages (5 of 5); `MESSAGES` and the namespaces are frozen. Test command: `node --test`. | FR-4, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-16, NFR-3, NFR-9, NFR-10 | `SalaryCalculator` | T-06, T-07 | Done | No |
| T-14 | P1 | Unit tests: formatting | Files: `tests/salary.format.test.js`. `formatCents` and `calculateAnnualSalary` outputs: `0.12`, `12.00`, `1,200.00`, `12,000.00`, `120,000.00`, `1,481,481.36`, `12,000,000.00` (grouping thresholds at 3, 4, 7 and 8 digits); always exactly two decimals; no leading comma; result matches `^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$`. Test command: `node --test`. | FR-5, FR-16 | `SalaryCalculator` | T-07 | Done | No |
| T-15 | P1 | Unit tests: page rendering with stub root | Files: `tests/salary.page.test.js`. Stub `root` with `getElementById` and stub elements recording `textContent`, `hidden`, `setAttribute`, `removeAttribute`, `addEventListener`; the stub event records `preventDefault`. Cases: failure then success then failure (SC-70, SC-71, SC-72, SC-73); three identical submits leave exactly one message and one result (SC-74, FR-21); U1: FR-14 result emptied on failure and label hidden, FR-15 error emptied and `aria-invalid` removed on success, FR-22 only the latest outcome shown, FR-19 nothing rendered by `mount`, FR-18 the input `value` is never assigned and focus is never called (SC-77); `aria-invalid` is `"true"` only during an error (NFR-5); `preventDefault` called on every submit (FR-17); exactly one `submit` listener and none for `keydown`, `keypress`, `keyup`, `input`; `mount` returns `true` with all five elements; form present with the error element missing returns `false`, one listener is bound, `preventDefault` is still called and nothing is rendered (DR-5); form missing returns `false` and binds no listener; `mount` never throws; the calculator is not reached through `document` (requiring `salary.js` in Node does not touch any global). U2 (NFR-5, Space on the button): not testable with stubs; covered by a manual-check note (`docs/impl-plan.md` section 6.1) and the structural check in T-21. Test command: `node --test`. | FR-14, FR-15, FR-17, FR-18, FR-19, FR-21, FR-22, NFR-5, NFR-1, NFR-12 | `SalaryPage` | T-08 | Done | No |
| T-16 | P1 | Source guards: comment-stripped tokens | Files: `tests/salary.source-guard.test.js` (part 1). Read `salary.js` and `index.html` as text; strip `/* */` blocks and `//` line comments (a `//` starts a comment only at line start or after whitespace, so `http://` inside a string is kept); match word-boundary tokens: `\beval\s*\(`, `\bnew Function\b`, `\.innerHTML\b`, `\.outerHTML\b`, `\binsertAdjacentHTML\b`, `\bdocument\.write\b` (NFR-1); `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `import(`, `require(` of `fs` and network modules (NFR-2, NFR-9); `\bIntl\b`, `\btoLocaleString\b` (FR-20); `\bparseFloat\b`, `\btoFixed\b`, `Math.round` (FR-16); `keydown`, `keypress`, `keyup` (T15); no `http://` or `https://` URL in `index.html`, `styles.css`, `salary.js` (NFR-4); no absolute path pattern (`[A-Za-z]:\\`, `/Users/`, `/home/`) in the shipped files and in `docs/impl-plan.md` (NFR-12). Self-test the stripper: a forbidden token inside a comment passes, the same token in code fails, `http://` in a string is not treated as a comment. Done when each forbidden token has a failing-input unit check on the guard function itself, so the guard can fail. Test command: `node --test`. | NFR-1, NFR-2, NFR-4, NFR-9, NFR-12, FR-16, FR-20, FR-17 | `tests/*.test.js` | T-08 | Done | No |
| T-17 | P1 | Source guards: markup, CSP, manifest, ignore file | Files: `tests/salary.source-guard.test.js` (part 2, same file). Markup wiring from `docs/architecture.md` section 6 as string/regex checks: label `for` equals the input id and the label text is `Monthly Salary` (FR-1); exactly one `type="submit"` control labelled `Calculate Annual Salary` (FR-2, FR-17); input `type="text"` with no `maxlength`, `pattern`, `required`, `name`, `tabindex` anywhere (FR-3, NFR-2, NFR-5); `aria-describedby="salary-error"`, `role="alert"`, `aria-labelledby="result-label"` (NFR-5); `#salary-error` is the next sibling right after the input and nothing focusable lies between (FR-13); one `<title>`, one `<main>`, one `<h1>` whose text differs from the button label; `input` precedes `button` in document order; `#salary-error` and `#annual-salary` empty and `#result-label` has `hidden` (FR-19). CSP meta contains exactly the four T13 directives and none of `script-src`, `style-src`, `default-src`. `package.json` matches the T14 contract (private, `scripts.test`, `engines.node`, no `dependencies`, no `devDependencies`, no `type`). `.gitignore` contains `.tmp-browser-run/` and `.env`. Test command: `node --test`. | FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5, NFR-7 | `tests/*.test.js` | T-01, T-02, T-03 | Done | No |
| T-18 | P1 | Static asset tests: contrast and page weight | Files: `tests/salary.assets.test.js`. Read the four custom properties from `styles.css` (six-digit hex), assert the `.error` and `.result` rules use them through `var(...)` for `color` and `background-color`, compute the WCAG 2.1 contrast ratio of the error pair and the result pair, assert each at least 4.5 (NFR-11). Add a check of the ratio function against known values (black on white is 21). Assert the byte sizes of `index.html`, `salary.js`, `styles.css` sum to under 100,000 (NFR-8). Test command: `node --test`. | NFR-8, NFR-11, NFR-7 | `tests/*.test.js` | T-04 | Done | No |
| T-19 | P1 | Browser suite: typed-text scenarios | Files: `salary-browser-suite.js`. Real DOM, through typed value and `button.click()`: FR-1 to FR-3 (one labelled input, one button with the exact label, `abc` and `25,000.00` stay in the field unchanged), then SC-01 to SC-69 as a table (value, expected `#annual-salary` text or expected `#salary-error` text), selecting elements by id and control type, never by visible text (RK-6). Done when all ids pass on Chrome and Edge. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-16, NFR-6, NFR-7 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-20 | P1 | Browser suite: state, adjacency, accessibility | Files: `salary-browser-suite.js`. SC-70 to SC-77: load state empty (`#salary-error`, `#annual-salary` empty, `#result-label` hidden, no `aria-invalid`), failure then success then failure, three repeated submits give exactly one message and one result, field text unchanged after every submit (SC-77), message stays while typing until the next submit (SC-76), error element is the next sibling of the input and no focusable element lies between (FR-13), `aria-describedby` target is the error element, `role="alert"` present, `aria-invalid` toggles, `#result-label` hidden/visible with the result. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-13, FR-14, FR-15, FR-18, FR-19, FR-21, FR-22, NFR-5, NFR-6, NFR-7 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-21 | P1 | Browser suite: SC-78 structural check and default-prevented check | Files: `salary-browser-suite.js`. DR-19 option B and DR-20 constraint. Structural: the input belongs to the form, the form has exactly one `type="submit"` control, `input` precedes `button` in DOM order, no `tabindex` in the document. `requestSubmit()` with `1` gives `12.00` and exactly one `submit` event and one render. DR-20 (CSP masks reload checks, so the check must be able to fail): register a bubble-phase `submit` listener on `document` after `mount`, and assert `event.defaultPrevented === true` for the submit; name the check "default prevented", not "no reload". Prove the check can fail: in the commit message record one run with `preventDefault` temporarily removed from `salary.js` and the id failing, then restore. Real keyboard Enter and Tab and Space are not run here; they go to the manual list (`docs/impl-plan.md` section 6.1). Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-17, NFR-5, NFR-6 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-22 | P2 | Node timing test for the 10,000-character input | Files: `tests/salary.timing.test.js` (new file, recorded as an addition to `docs/architecture.md` section 10; alternative: add to `tests/salary.validate.test.js`). `performance.now()` around `calculateAnnualSalary('9'.repeat(10000))`, best of five runs, assert under 100 ms and that the outcome is `TOO_LARGE`; same for 10,000 characters ending in a letter (`NOT_NUMERIC`, regex linearity). Evidence type is Node (V8) timing as a proxy for Chrome click-to-DOM (DR-3, DR-19 option B). Test command: `node --test`. | NFR-8, NFR-9 | `SalaryCalculator` | T-06, T-07 | Done | No |
| T-23 | P2 | Browser suite: security, reliability and resource checks | Files: `salary-browser-suite.js`. SC-64: submitting `<script>alert(1)</script>` gives the `NOT_NUMERIC` message, creates 0 elements in the result and error areas, and sets no global flag (NFR-1). `localStorage` and `sessionStorage` empty and `document.cookie` empty after submits (NFR-2). SC-24, SC-30, SC-50, SC-64 and SC-47 (10,000 characters gives the `TOO_LARGE` message, functional only, no timing) with 0 captured errors from T-12 (NFR-3, NFR-9). DR-20 part 2: the resource-entry check (no new `performance.getEntriesByType('resource')` entry after submits) is kept as a cheap extra, but the CSP `connect-src 'none'` masks it; the evidence for "no network" is the T-16 source guard, and the suite check is labelled "supporting". Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-1, NFR-2, NFR-3, NFR-9, NFR-6 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-24 | P2 | Browser suite: FR-20 locale run with precondition | Files: `salary-browser-suite.js`, `run-salary-browser.js` (second run flag only). DR-23 constraint and U4. In the `de-DE` run first assert a locale precondition (`navigator.language` starts with `de` or `(1234.5).toLocaleString()` is not `1,234.5`). If it fails, the suite reports id `LOCALE-NOT-APPLIED`, the runner prints "locale not applied", and the FR-20 browser evidence is reported as not run, not passed. If it passes, submit `25,000.00` (and `1,000,000.00`, `0.01`) and assert `300,000.00`, `12,000,000.00`, `0.12`. `de-DE` is required; `fr-FR` is optional (U4) and, if run, recorded as supporting. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-20, NFR-6 | `salary-browser-suite.js`, `run-salary-browser.js` | T-11, T-12 | Done | No (conditional) |
| T-25 | P2 | FR-20 child-process locale test (supporting evidence) | Files: `tests/salary.format.test.js` (append). One test spawns `process.execPath` with an argument array and fixed script text (no user input), env `LANG` and `LC_ALL` set to `de_DE.UTF-8`, and compares `formatCents`/`calculateAnnualSalary` output with the default-locale output. DR-23: the child first checks whether `(1234.5).toLocaleString()` differs from the parent's value; if the locale did not change (likely on Windows), the test is skipped with `t.skip` and a message. Marked supporting only; primary FR-20 evidence is T-16 and T-24. Test command: `node --test`. | FR-20 | `SalaryCalculator` | T-14 | Done | No |
| T-26 | P2 | Runner tests without a browser | Files: `tests/salary.runner-safety.test.js` (append). Spawn `node run-salary-browser.js` with an argument array: no argument gives exit 2; two arguments gives exit 2; a directory instead of a file gives exit 2; `process.execPath` given as the "browser" gives exit 4 (no marker; Node ignores the flags and exits without a result) and leaves no `.tmp-browser-run/<id>` directory behind; stdout and stderr of every case contain no absolute path (workspace, executable or temp path) and no stack trace; a seeded fake token in the environment (`ghp_FAKE...`) never appears in the output (secret-leak test required by `testing.md`). Test command: `node --test`. | NFR-12, NFR-7, NFR-6 | `run-salary-browser.js` | T-11 | Done | No |
| T-27 | P3 | Evidence run on Chrome and Edge | Files: none changed (read-only run; if a defect is found, fix it in a new task). Run `node --test` and `node run-salary-browser.js "<browser-executable>"` for Chrome and for Edge, default locale and `de-DE`. Report per browser: total, passed, failed ids, locale precondition result, exit code, and the browser version (no path). A browser that is not installed or will not start is reported as BLOCKED and NFR-6 for it as "not run". Firefox and Safari: not run (A-8, RK-7). Results are handed to the `verifier` through the orchestrator; the implementer writes no verification document. | NFR-6, NFR-7, FR-20 | `run-salary-browser.js` | T-19, T-20, T-21, T-23, T-24, T-25, T-26 | Todo | No (conditional) |
| T-28 | P3 | Final self-review and scrub | Files: none planned. Check against `.claude/rules/code.md` and `security.md`: no `var`, JSDoc one-liners on exported members, no new globals, no duplicated logic, no `console` debug output left, no absolute path or token in any shipped or test file (search), no leftover `.tmp-browser-run/` directory, `node --test` is green and does not include the two root runner files. Fix findings in the owning task's files and note the task id in the commit. | NFR-4, NFR-7, NFR-12 | all | T-13, T-14, T-15, T-16, T-17, T-18, T-22, T-25, T-26, T-27 | Todo | No |

Items owned by `docs-sync`, not planned as implementer tasks: `README.md` (setup, `npm test`, browser runner usage with `<browser-executable>` as a placeholder, structure), `[Unreleased]` in `CHANGELOG.md`, `docs/traceability.md` (add the new test files and task ids), and `.env.example`. `.env.example` is Not Found and not needed: the page and the runner read no environment variable (`docs/architecture.md` section 8, "Secrets"). `docs-sync` records this reason instead of creating the file. The release entry in `CHANGELOG.md` belongs to `pr-creator`.

## 2. Dependency Graph

```mermaid
flowchart TD
  T-01 --> T-05
  T-03 --> T-04
  T-02 --> T-09
  T-05 --> T-06
  T-06 --> T-07
  T-03 --> T-08
  T-05 --> T-08
  T-07 --> T-08
  T-04 --> T-10
  T-08 --> T-10
  T-09 --> T-10
  T-10 --> T-11
  T-11 --> T-12
  T-06 --> T-13
  T-07 --> T-13
  T-07 --> T-14
  T-08 --> T-15
  T-08 --> T-16
  T-01 --> T-17
  T-02 --> T-17
  T-03 --> T-17
  T-04 --> T-18
  T-12 --> T-19
  T-12 --> T-20
  T-12 --> T-21
  T-06 --> T-22
  T-07 --> T-22
  T-12 --> T-23
  T-11 --> T-24
  T-12 --> T-24
  T-14 --> T-25
  T-11 --> T-26
  T-19 --> T-27
  T-20 --> T-27
  T-21 --> T-27
  T-23 --> T-27
  T-24 --> T-27
  T-25 --> T-27
  T-26 --> T-27
  T-13 --> T-28
  T-14 --> T-28
  T-15 --> T-28
  T-16 --> T-28
  T-17 --> T-28
  T-18 --> T-28
  T-22 --> T-28
  T-25 --> T-28
  T-26 --> T-28
  T-27 --> T-28
```

Every edge goes from an earlier or same-group task to a later or same-group task. The graph has no cycle: ids rise along every edge, and the table order is a valid topological order. Every `Depends on` id exists in section 1.

## 3. Blocked Tasks

| Task | Blocked until | Reason |
|------|---------------|--------|
| None blocked now | Not applicable | Chrome and Edge were both found in their standard install locations on the planning machine (paths are not recorded here, NFR-12). |
| T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-27 (conditional) | A Chrome or Edge executable exists and starts headless | They need a real browser. If none is available, or a browser cannot start without `--no-sandbox` (RK-11), the task is set to Blocked, the browser is reported as "not run", and the human is told. `--no-sandbox` must not be added. |
| T-10 (spike, browser-specific) | `--dump-dom` returns the marker, or the stderr fallback does | If neither works on a browser (RK-1), no suite is written for it (T-12 onward) and NFR-6 for that browser is "not run". |

## 4. Critical Path

T-01, T-05, T-06, T-07, T-08, T-10 (spike), T-11, T-12, T-21 (or T-19, T-20, T-23, T-24), T-27, T-28. The spike (T-10) is the first test task and gates all browser-suite work, so it is scheduled directly after the shipped page exists. Tasks T-13 to T-18, T-22 and T-25 run in parallel with the runner work after T-08, and the order in the table is one valid sequence.

## 5. Test Strategy per Task Group

| Group | Tasks | Tests and commands |
|-------|-------|--------------------|
| P0 (foundation) | T-01 to T-10 | Manual `node -e` checks for the calculator; `tests/salary.runner-safety.test.js` for the delete-safety helper (`node --test`); the spike on Chrome and Edge (`node run-salary-browser.js "<browser-executable>"`) with the recorded exit criterion. |
| P1 (core) | T-11 to T-21 | `node --test` for validation (T-13), formatting (T-14), page stubs (T-15), source guards (T-16, T-17), assets (T-18). Browser runner for the real-DOM suite (T-19 to T-21). Every FR has an offline test or a real-DOM test; NFR-7 requires a test id for every FR and NFR. |
| P2 (hardening) | T-22 to T-26 | Node timing, security and reliability checks in the browser, FR-20 locale with a precondition, child-process locale test (supporting), runner behaviour without a browser. Checks that could pass vacuously (DR-20, DR-23) carry a proof that they can fail. |
| P3 (evidence, polish) | T-27, T-28 | Full runs on both browsers in two locales; final scrub and rule check. |

Constraint map:

| Item | Binds | How it is met |
|------|-------|---------------|
| DR-20 | T-21, T-23 | "Default prevented" check with a recorded fail-run; resource-entry check labelled supporting; source guard is the network evidence. |
| DR-21 | T-09, T-10, T-11 | Containment function with its unit test, called before `mkdir` and before `rmSync`; workspace from `__dirname`; stale-directory cleanup. |
| DR-22 | T-12, T-23 | Per-scenario `try/catch`, `try/finally` marker, `error`, `securitypolicyviolation` and `console.error` capture. |
| DR-23 | T-10, T-24, T-25 | Locale precondition in the browser and in the child process; "not run" when it fails; `--accept-lang` tried in the spike. |
| DR-24 | T-11, T-12 | Nonce limited to a stale or duplicate marker guard; ids limited to `[A-Za-z0-9-]`. |
| DR-25 | T-01 | Node version used is recorded; `>=20` kept per the approved architecture, `>=22` is an optional human decision. |
| U1 | T-13, T-15 | FR-14, FR-15, FR-21, FR-22 in `tests/salary.page.test.js`; NFR-3 table in `tests/salary.validate.test.js`. The tests-row "Covers" in `docs/architecture.md` section 4 is left as is; `docs/architecture.md` is not edited by this plan, and its section 12 stays authoritative. |
| U2 | T-15, T-17, T-21, `docs/impl-plan.md` section 6.1 | Space on the button is not automatable here: structural check (one native `type="submit"` button, which the browser activates with Space) plus a manual-check note. |
| U4 | T-24 | `de-DE` required, `fr-FR` optional and supporting. |

## 6. Risks to Delivery

| ID | Risk | Mitigation |
|----|------|------------|
| RK-1 | Headless flags or `--dump-dom` behave differently across Chrome and Edge versions. | Spike T-10 first, exit criterion recorded, stderr fallback, no suite before the spike passes. |
| RK-10 | Windows locks files in the browser profile, so cleanup fails. | Wait for `close`, `rmSync` retries, short warning without the path. |
| DR-21 | A bug in the run id could delete the repository. | T-09 containment function with its own tests before any runner code deletes. |
| DR-23 | The locale run passes without the locale being applied. | Precondition assertion and "not run" reporting (T-10, T-24, T-25). |
| DR-19 | NFR-6 text says all of SC-01 to SC-78 pass in automated runs. | Human-accepted exception (option B). The verification report states it (`docs/impl-plan.md` section 6.1). |
| RK-13 / RK-4 / RK-7 | Real Enter and Tab, repeated-error announcement, Firefox and Safari are not automated. | Manual or "not run" entries in the verification report. |
| Plan | T-09 and T-22 add two test files not in `docs/architecture.md` section 10. | Recorded here as additions; they trace to DR-21 and DR-3. `docs-sync` adds them to the traceability matrix. |
| Plan | `.gitignore` has no owner in `CLAUDE.md`. | Implementer edits the single line (T-02); orchestrator asked to confirm. |

### 6.1 What the verification report must state

- DR-19 option B: SC-78 is verified structurally plus `requestSubmit()` (T-21). Real keyboard Enter and Tab are manual or "not run". NFR-8 timing is measured in Node (T-22), and click-to-DOM is synchronous by construction. NFR-5 and NFR-6 are reported against this accepted exception; NFR-6 stays partly met.
- U2: keyboard activation of the button with Space is a manual check or "not run".
- Manual or not run: screen-reader announcement and the RK-4 repeated error, Firefox and Safari (A-8, RK-7).
- FR-20: the browser `de-DE` result with its locale precondition, and the child-process test as supporting evidence or skipped.
- Dependency audit: no dependencies and no lock file, so `npm audit` is not applicable (T14). Record the Node and browser versions used (DR-25), without paths.

## 7. Requirement → Task Coverage

| Requirement | Tasks |
|-------------|-------|
| FR-1 | T-03, T-17, T-19 |
| FR-2 | T-03, T-17, T-19 |
| FR-3 | T-03, T-17, T-19 |
| FR-4 | T-07, T-13, T-19 |
| FR-5 | T-07, T-14, T-19 |
| FR-6 | T-06, T-13, T-19 |
| FR-7 | T-06, T-13, T-19 |
| FR-8 | T-06, T-13, T-19 |
| FR-9 | T-06, T-13, T-19 |
| FR-10 | T-06, T-13, T-19 |
| FR-11 | T-06, T-13, T-19 |
| FR-12 | T-06, T-13, T-19 |
| FR-13 | T-03, T-04, T-08, T-17, T-20 |
| FR-14 | T-08, T-15, T-20 |
| FR-15 | T-08, T-15, T-20 |
| FR-16 | T-07, T-13, T-14, T-16, T-19 |
| FR-17 | T-03, T-08, T-15, T-16, T-17, T-21 |
| FR-18 | T-08, T-15, T-20 |
| FR-19 | T-03, T-08, T-15, T-17, T-20 |
| FR-20 | T-07, T-10, T-11, T-16, T-24, T-25, T-27 |
| FR-21 | T-08, T-15, T-20 |
| FR-22 | T-08, T-15, T-20 |
| NFR-1 | T-08, T-15, T-16, T-23 |
| NFR-2 | T-03, T-08, T-16, T-17, T-23 |
| NFR-3 | T-06, T-07, T-12, T-13, T-23 |
| NFR-4 | T-01, T-03, T-04, T-05, T-16, T-17, T-28 |
| NFR-5 | T-03, T-08, T-15, T-17, T-20, T-21 |
| NFR-6 | T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-26, T-27 |
| NFR-7 | T-01, T-02, T-09, T-10, T-11, T-12, T-17, T-18, T-19, T-20, T-26, T-27, T-28 |
| NFR-8 | T-06, T-18, T-22 |
| NFR-9 | T-06, T-13, T-16, T-22, T-23 |
| NFR-10 | T-05, T-13 |
| NFR-11 | T-04, T-18 |
| NFR-12 | T-02, T-08, T-09, T-10, T-11, T-15, T-16, T-26, T-28 |
