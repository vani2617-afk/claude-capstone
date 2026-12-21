# Code Review — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/requirements.md v1, docs/architecture.md v2, docs/design-review.md, docs/impl-plan.md v1   Version: 1 (round 1)   Status: In review

Scope: branch `feature/annual-salary-calculator`, commits `33df773..20e5974` (application files only): `salary.js`, `index.html`, `styles.css`, `package.json`, `run-salary-browser.js`, `salary-browser-suite.js`, `tests/*.test.js` (7 files), `.gitignore`, `.env.example`, `README.md`, `CHANGELOG.md`.   Reviewer: code-reviewer

Accepted decisions not reported as defects: classic IIFE with conditional `module.exports` (architecture T1); DR-19 option B (SC-78 real keyboard manual, NFR-8 timing in Node, Firefox/Safari not automated); FR-20 child-process test skipped on Windows; extra test files `salary.runner-safety` and `salary.timing`; Node `>=20`; `.gitignore` edit by the implementer; empty untracked `.codemie/`. Each was checked for correct implementation and none is implemented wrongly.

## Read-only checks run

| Check | Command | Result |
|-------|---------|--------|
| Unit tests | `node --test` (Node v26.14.0, Windows 11) | 501 tests, 500 pass, 0 fail, 0 cancelled, 1 skipped (the FR-20 German-locale child-process test, accepted), about 1.3 s |
| Browser suite | `node run-salary-browser.js "<browser>"` | Not re-run by this review (the runner writes a temporary folder; the review is read-only). The README and `docs/traceability.md` section 8 record 127/127 (default) and 131/131 (de-DE) on Chrome and Edge. The suite row count was re-counted from source: 104 scenario rows + 23 checks = 127; +1 locale precondition +3 locale rows = 131. Consistent |
| Linter / type checker | none configured | Not Found: eslint config, tsconfig |
| Dependency audit | `npm audit` | Not applicable: exits `ENOLOCK`; there are no dependencies and no lock file (architecture T14). See Dependency Audit |
| Secrets / paths / debug scan | search of shipped files and tests for token shapes, `C:\Users`, `/Users/`, `/home/`, `console.log`, `debugger`, `TODO` | No secret, no absolute local path, no debug leftover. The only `console.log` calls are the runner's result summary (`run-salary-browser.js:250`) and the fixed child script in `tests/salary.format.test.js:94` |
| Files changed by this review | `git status` | Only `docs/code-review.md` (new). `.sdlc/pending-doc-sync.txt` is an untracked hook file that this review did not create |
| Hand probes of `salary.js` (`node -e`, no file written) | see "Hand-trace evidence" | All as required |

## Checklist Result

| # | Area | Result | Notes (file:line) |
|---|------|--------|-------------------|
| 1 | Functional correctness | Pass | Hand-traced; see "Hand-trace evidence". Regex `salary.js:16` matches FR-11 exactly (optional `-`; ungrouped `[0-9]+` or first group `[1-9][0-9]{0,2}` plus `(,[0-9]{3})+`; optional fraction). Precedence is the order of returns at `salary.js:32-61`. Boundary: `1,000,000.00` gives 100,000,000 cents and is accepted (`:59` uses `>`); `1000000.01` gives 100,000,001 and is rejected. `cents * 12` is at most 1,200,000,000 (safe integer). `formatCents` (`:66-70`) is string-only. Renderers overwrite all three outputs on every submit (`:81-93`) |
| 2 | Requirement compliance | Pass | FR-1 to FR-22, NFR-1 to NFR-12 map to code and tests (trace table below). Five message texts equal the story text (`salary.js:5-9`, pinned literally at `tests/salary.validate.test.js:347-351`). Limit and factor constants at `salary.js:12-13`. Nothing is implemented that no requirement asks for. Open gaps are the accepted ones (SC-78 real keyboard, Firefox/Safari) |
| 3 | JS naming conventions | Pass with notes | camelCase functions, UPPER_SNAKE constants, kebab-case file names, no `var`. Notes: single-letter constants `R N D Z M` in `tests/salary.validate.test.js:10-14` and `salary-browser-suite.js:16-20` (CR-7) |
| 4 | SOLID | Pass | SRP: `SalaryCalculator` functions (`salary.js:31-79`) are DOM-free and `SalaryPage` (`:81-128`) holds all DOM access; file is 146 lines, below the 250-line split trigger in T2. DIP: `mount(root)` receives its root, the only global access is the bootstrap at `:140-145`. No class hierarchy, so LSP/ISP are not applicable |
| 5 | DRY and KISS | Pass with notes | Messages, limits and ids each have one owner in `salary.js` (`MESSAGES`, `MAX_MONTHLY_CENTS`, `ANNUAL_FACTOR`, `IDS`). Scenario table duplicated between the Node tests and the browser suite (CR-6) |
| 6 | Design patterns | Pass | Frozen namespace objects and an injected root (`salary.js:130-138`) match architecture section 4. No pattern added for its own sake |
| 7 | Readability and maintainability | Pass | Functions are short (longest `validateMonthlySalary`, 33 lines, early returns). Comments explain intent (`salary.js:30`, `:65`, `:72`). No dead or commented-out code |
| 8 | Duplicate code | Pass with notes | The two scenario tables and the five message strings in the browser suite (`salary-browser-suite.js:8-14`, `:23-128`) repeat `tests/salary.validate.test.js:41-146`. The suite cannot `require`, and re-stating the messages pins the contract independently. Drift is unguarded (CR-6). `isLocaleApplied()` is evaluated twice (`salary-browser-suite.js:436-437`), harmless |
| 9 | Error and exception handling | Pass with notes | `salary.js` has no `try/catch` by design and is total (probed to 2x10^7 characters, no throw). The `mount` inert path is as designed (DR-5). Runner: every `catch` converts to a path-free message and cleanup is in `finally` (`run-salary-browser.js:252-259`). Notes: a suite abort is not recorded as a failure (CR-3); a killed browser may keep the pipe open (CR-4) |
| 10 | Input validation | Pass with notes | Type, then trim, then syntax, then decimals, then zero, then length pre-check, then range (`salary.js:32-61`); non-strings never call user methods (test `tests/salary.validate.test.js:336-344`). Runner validates the one argument (`run-salary-browser.js:53-63`), the run id and the result JSON shape (`:140-150`). Notes: `formatCents` and `mount(null)` are unguarded on misuse (CR-9, CR-10); run-id pattern is looser than a UUID (CR-12) |
| 11 | Security vulnerabilities | Pass | `textContent` and `setAttribute` with fixed values only (`salary.js:82-92`); the typed value is never written to the DOM. No `innerHTML`/`eval`/inline handler. CSP meta has the four designed directives (`index.html:6-7`). Runner: `spawn(..., { shell: false })` with an argument array (`run-salary-browser.js:113`), `pathToFileURL` for the URL (`:105`), nonce and `lang` are generated constants (`:70-71`), no `--no-sandbox`. Recursive delete is contained: id must match the pattern (`:31`), path is rebuilt and checked with `path.relative` (`:34-37`), stale scan uses `lstat` and skips symlinks (`:174`), only the `.tmp-browser-run` folder is touched. Output carries scenario ids validated against `[A-Za-z0-9-]` (`:137`) and no paths. No secrets in the repository; `.env.example` holds a placeholder only |
| 12 | Performance | Pass | Single linear regex pass; no conversion of long digit strings (`salary.js:55`). Probed: 10^7 characters in 6 to 18 ms; 5x10^6 comma groups in 422 ms (far beyond the 10,000-character target). Timing test margin is about 1000x (`tests/salary.timing.test.js`) so it is not flaky |
| 13 | Regression risks | Pass | New application on a scaffold baseline; the only existing file touched is `.gitignore` (+1 line, `.tmp-browser-run/`). No weakened or removed tests. Export shape matches architecture section 4 and is asserted (`tests/salary.page.test.js:272-273`) |
| 14 | Test coverage | Pass with notes | All 78 scenarios are covered across layers; 501 tests; exact-value assertions; boundary and negative cases present; BigInt oracle; guards have self-tests that can fail. Notes: vacuous Windows-path regex (CR-1), workspace coupling in one runner test (CR-2), suite false-green path (CR-3), no pinned NBSP test (CR-8), unit test reads `docs/impl-plan.md` (CR-13) |
| 15 | Dependency and configuration safety | Pass | No dependencies; `package.json` matches T14 (private, `test` script, `engines.node >=20`, no `type`) and is asserted. `.gitignore` covers `.env`, `.env.*` (not `.env.example`), `.tmp-browser-run/`, `node_modules/`. `.env.example` placeholder is consistent with the README Configuration section. No remote or credential change |

## Hand-trace evidence

| Input | Traced result (matches requirement) |
|-------|--------------------------------------|
| `1,000,000.00` | cents 100,000,000, accepted, annual `12,000,000.00` (FR-10) |
| `1,000,000.01`, `1000000.01`, `1000000.1` | cents above the maximum, `TOO_LARGE` (FR-10) |
| `1000000.001`, `-5000.123`, `0.001`, `-0.001` | `TOO_MANY_DECIMALS` wins over zero/negative/maximum (FR-12) |
| `-1000000.01`, `-0`, `-0.00`, `000`, `0.0` | `NOT_POSITIVE` (FR-12, SC-27, SC-32, SC-34) |
| `-0,000`, `0,500`, `01,000`, `1234,000`, `1,000.5,5` | `NOT_NUMERIC` (FR-11, SC-48, SC-57, SC-59, SC-69) |
| `'0'*1000 + '1'` | accepted, `12.00` (leading zeros stripped before the 7-digit check) |
| 400, 10,000 and 10^7 digits; 10^7 letters; 10^6 comma groups with and without a trailing letter | `TOO_LARGE` or `NOT_NUMERIC`, no throw, at most 422 ms |
| NBSP-padded and CRLF-terminated values | trimmed and accepted (RK-3, accepted) |
| `null`, `undefined`, `5000`, `NaN`, `{}`, `Symbol()`, objects with throwing `toString` | `REQUIRED` for null/undefined, `NOT_NUMERIC` otherwise, no method called on the object |
| `formatCents(12)`, `(1200000000)` | `0.12`, `12,000,000.00` |
| `formatCents(-5)`, `(1.5)`, `(NaN)` | `0.-5`, `1..5`, `N.aN` (outside the documented precondition; CR-9) |
| `SalaryPage.mount(null)` | throws `TypeError` (CR-10) |

## Findings

| ID | Severity | Area | File:line | Finding | Recommendation | Status |
|----|----------|------|-----------|---------|----------------|--------|
| CR-1 | Minor | 14 Test coverage | `tests/salary.runner-safety.test.js:184` | The generic absolute-path check `/[A-Za-z]:\|[A-Za-z]:\/|\/Users\/|\/home\//` escapes the pipe, so its first alternative means "letter colon pipe letter colon slash". It never matches a Windows backslash path (probed: `C:` + backslash + `Users...` is not matched). The NFR-12 guard on runner output is therefore vacuous for Windows paths. The exact-string checks in `SENSITIVE_STRINGS` (`:190`) still catch the paths the runner could print today, so no defect is hidden now | Replace with two patterns, a drive-letter pattern that accepts a backslash or slash after the colon (`/\b[A-Za-z]:[\\/]/`) and a POSIX home pattern (`/\/(?:Users|home)\//`), and add a one-line self-test that a backslash path is detected (as done for the source guard at `tests/salary.source-guard.test.js:94-105`) | Open |
| CR-2 | Minor | 14 Test coverage | `tests/salary.runner-safety.test.js:217-224`, `run-salary-browser.js:269` | `nfr6_runner_without_a_result_marker_exits_4...` runs the real runner against the real `.tmp-browser-run/`, and the runner calls `removeStaleRunDirs` on start. If a run folder older than 10 minutes exists (an interrupted earlier run), it is removed during the test and `assert.deepEqual(listRunDirectories(), directoriesBefore)` fails. A real browser run in parallel changes the listing too. The test depends on machine state, against `testing.md` ("deterministic and independent") | Compare only that no folder created during the run remains (take the listing, run, assert the set difference is empty of new ids), or run the child with a temporary copy of the workspace layout | Open |
| CR-3 | Minor | 9 Error handling / 14 Test coverage | `salary-browser-suite.js:479-494`, `run-salary-browser.js:140-150` | The main block is `try { ... } finally { ...; writeResult(); }` with no `catch`. If any statement outside `check()` threw (for example `checkLocaleScenarios`, `salary-browser-suite.js:432-440`, calls `isLocaleApplied()` directly), the `finally` would write `total` and `passed` for the scenarios that ran, with an empty `failed` list, and the runner would exit 0 because `passed === total` and `failed` is empty. The runner does not pin an expected `total` either, so deleting scenarios also stays green. No such throw exists today, so this is a latent false green | In the suite, catch at the top level and `failedIds.push('SUITE-ABORTED')` (and count it in `total`). In the runner, optionally require `total` to equal the suite's declared constant (or at least a minimum) | Open |
| CR-4 | Minor | 9 Error handling | `run-salary-browser.js:114-125` | On timeout the runner calls `child.kill()`, which ends only the browser's main process. The runner then waits for `close`, which also waits for stdout to end. Browser child processes that inherited the stdout pipe could keep it open, so the 60-second limit might not end the run (hang). `stdout` is also appended without a size bound (`:118-120`). The design (architecture section 5) promises exit 3 after the timeout | After `child.kill()`, add a short second timer that resolves the promise with `timedOut: true` and calls `child.stdout.destroy()`; cap the collected `stdout` length (for example 5 MB) and treat overflow as no result | Open |
| CR-5 | Minor | 7 Readability / 2 Requirement compliance (FR-19, NFR-11) | `styles.css:55-60`, `styles.css:68-75` | The empty `.error` region keeps `min-height: 1.5rem` and a pink `background-color`, and the empty `.result` paragraph keeps padding and a green background. At first load, and after a valid submit, a pink error band is visible with no message; before any submit an empty green result box is visible. This reads as "an error and a result are shown" and conflicts with the intent of FR-19 (no result and no error on first load), although the text content is empty. Found by static CSS inspection, not rendered | Apply the background only when there is content, for example `.error:not(:empty)` and `.result:has(output:not(:empty))`, or keep `min-height` but drop the background for the empty state. Keep the region in the layout (T9: never `display: none`). Re-run the contrast test | Open |
| CR-6 | Minor | 8 Duplicate code | `salary-browser-suite.js:23-128`, `tests/salary.validate.test.js:41-146` | The SC-01 to SC-69 table (about 104 rows) exists in two files in different shapes. Nothing checks that they agree, so a changed scenario can be updated in one layer only and both layers stay green | Add a small Node test that reads the suite source, extracts the `[id, typed, expected]` rows and compares them to the unit table, or generate both from one data file loaded by both (the suite can read it through the runner copy). If the cost is not wanted, record it as an accepted duplication | Open |
| CR-7 | Suggestion | 3 Naming | `tests/salary.validate.test.js:10-14`, `salary-browser-suite.js:16-20` | Single-letter constants `R`, `N`, `D`, `Z`, `M` (and `R`..`M` used in tables). `js-implementation` section 2 asks for intent-revealing names outside tiny loops | Use `REQUIRED`, `NOT_NUMERIC`, `TOO_MANY_DECIMALS`, `NOT_POSITIVE`, `TOO_LARGE` (the table rows stay readable) | Open |
| CR-8 | Suggestion | 14 Test coverage | `tests/salary.validate.test.js:233-235` | RK-3 says the NBSP/Unicode-whitespace behaviour of `trim()` is intentional "with a named test", but the test only covers an ASCII space. The probe shows `\u00a025000\u00a0` is accepted | Add one test for NBSP and `\ufeff` padding so the accepted behaviour is pinned | Open |
| CR-9 | Suggestion | 10 Input validation | `salary.js:65-70` | `formatCents` is exported but has no guard: `-5` gives `0.-5`, `1.5` gives `1..5`, `NaN` gives `N.aN`. The contract (architecture section 4, DR-18) says behaviour outside a non-negative safe integer is undefined and `calculateAnnualSalary` never goes there, so this is accepted by design | Optional: state the precondition in the JSDoc (it is already there) and keep a test that pins the documented range only. No code change required | Open |
| CR-10 | Suggestion | 10 Input validation | `salary.js:100-101` | `SalaryPage.mount(null)` throws `TypeError`. The documented "no throw" covers missing elements, not a missing root, and the only caller passes `document`. A programmer error, so a throw is defensible | Optional: add one test that documents the behaviour either way | Open |
| CR-11 | Suggestion | 7 Readability (README accuracy) | `README.md:106`, `README.md:120-128`, `salary-browser-suite.js:436` | When the de-DE locale is not applied, the suite records `LOCALE-NOT-APPLIED` as a failed id, so the runner exits 1. The README says the rows are "not run" and the runner prints "locale not applied", but the exit-code table does not say that this case returns 1. This agrees with the plan (T-24: reported, not passed) but a reader may expect exit 0 | Add one sentence to the README: "A de-DE run where the locale is not applied exits 1 and names `LOCALE-NOT-APPLIED`." | Open |
| CR-12 | Suggestion | 11 Security | `run-salary-browser.js:11`, `:34-37`, `:185` | `RUN_ID_PATTERN` `/^[0-9a-f-]{36}$/` accepts 36 hyphens or other non-UUID strings. Containment still holds (no separator and no dot is possible). Containment is lexical; if `.tmp-browser-run` were replaced by a junction, `removeStaleRunDirs` would follow it when listing | Tighten to `/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/` and `lstat` the base folder before scanning. Low risk, local tool | Open |
| CR-13 | Suggestion | 14 Test coverage | `tests/salary.source-guard.test.js:135` | The NFR-12 path check loops over `docs/impl-plan.md`, so a unit test depends on a pipeline document that can be renamed or regenerated (hidden coupling between code tests and docs) | Keep path scrubbing of docs in the verification stage, or tolerate a missing file | Open |

Counts: Blocker 0, Major 0, Minor 6, Suggestion 7. No finding is a defect in `salary.js`, `index.html` or the page behaviour.

## Requirement → Code → Test Trace

| Requirement | Code | Test | Verdict |
|-------------|------|------|---------|
| FR-1, FR-2, FR-3 | `index.html:14-21` | `tests/salary.source-guard.test.js:163-184`; suite `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS` | Covered |
| FR-4, FR-16 | `salary.js:50-62`, `:73-79` | `tests/salary.validate.test.js:152-231` (SC rows, BigInt oracle, 2,000-value sweep, seven FR-16 pairs); source guard bans `parseFloat`, `toFixed`, `Math.round` | Covered |
| FR-5, FR-20 | `salary.js:66-70` (no locale API) | `tests/salary.format.test.js:32-82`; source guard `:144-148`; child-process test (skipped on Windows, accepted); suite de-DE rows `salary-browser-suite.js:230-234` | Covered; fr-FR not run (optional) |
| FR-6 to FR-10 | `salary.js:32-61`, `:4-10` | `tests/salary.validate.test.js:41-146`, `:346-353` | Covered |
| FR-11 | `salary.js:16` | SC-48 to SC-69 rows, `tests/salary.validate.test.js:97-146`, `:241-244` | Covered |
| FR-12 | `salary.js:32-61` (order of returns) | `tests/salary.validate.test.js:180-194` | Covered |
| FR-13 | `index.html:19` | source guard `:194-199`; suite `FR-13-ADJACENT` | Covered |
| FR-14, FR-15, FR-21, FR-22 | `salary.js:81-93` | `tests/salary.page.test.js:111-164`; suite SC-70 to SC-74 | Covered |
| FR-17 | `index.html:14,21`, `salary.js:118-126` | `tests/salary.page.test.js:206-221`; suite `SC-78-*`; real keyboard Enter is manual (accepted, DR-19) | Partly covered (accepted) |
| FR-18 | `salary.js:124` (read-only) | `tests/salary.page.test.js:181-192`; suite SC-77 | Covered |
| FR-19 | `index.html:19,24-25` | `tests/salary.page.test.js:172-179`; source guard `:214-218`; suite SC-75 | Covered (see CR-5 for the visual state) |
| NFR-1, NFR-2 | `salary.js:82-92`, `index.html:6-7` | source guard `:64-120`, `:231-241`; suite `SC-64-NO-INJECTION`, `NFR-2-NO-STORAGE` | Covered |
| NFR-3, NFR-9 | `salary.js:31-63` | `tests/salary.validate.test.js:246-344`; suite `RUN-ERRORS`, `NFR-3-HOSTILE-INPUT-NO-ERRORS` | Covered |
| NFR-4 | `index.html:9,28`, `package.json` | source guard `:122-133`, `:225-229`, `:243-251`; `tests/salary.page.test.js:266-274` | Covered |
| NFR-5 | `index.html:16-25`, `salary.js:83,90` | `tests/salary.page.test.js:194-204`; source guard `:186-192`; suite `NFR-5-ARIA`; Space and screen reader are manual (accepted) | Partly covered (accepted) |
| NFR-6 | `run-salary-browser.js`, `salary-browser-suite.js` | Chrome and Edge runs recorded; Firefox/Safari not run (accepted); `tests/salary.runner-safety.test.js` | Partly covered (accepted) |
| NFR-7 | `package.json`, `tests/` | 501 tests via `node --test` | Covered |
| NFR-8 | `salary.js:16`, `:55` | `tests/salary.timing.test.js:25-47`; `tests/salary.assets.test.js:91-97` | Covered (Node only, accepted) |
| NFR-10 | `salary.js:4-10` | `tests/salary.validate.test.js:346-365` | Covered |
| NFR-11 | `styles.css:1-9`, `:55-60`, `:68-75` | `tests/salary.assets.test.js:55-89` | Covered (see CR-5) |
| NFR-12 | `run-salary-browser.js:34-37`, messages are constants | `tests/salary.runner-safety.test.js:15-67`, `:192-224`; source guard `:135-142` | Covered (see CR-1) |

## Dependency Audit

| Package | Version | Issue | Action |
|---------|---------|-------|--------|
| None (no `dependencies`, no `devDependencies`) | n/a | `npm audit` exits `ENOLOCK`: Not Found: lock file. Nothing to audit (architecture T14) | None. Record the reason in the verification report |
| Node.js engine | `>=20` (review machine: v26.14.0) | Node 20 is past end of life (DR-25) | Accepted by the human at G4; no action |
| `.mcp.json` (baseline, outside this change) | `mcp-atlassian==0.24.8` pinned | Not part of the app and not changed here; not audited | None for this review |

## Verdict: Approve with notes

No Blocker and no Major. `salary.js`, `index.html` and the DOM layer match the approved design and every requirement, and the hand traces of the boundary, precedence, grouping, length and non-string cases all agree with FR-6 to FR-12 and FR-16. The six Minor findings concern test and runner robustness (CR-1 to CR-4, CR-6) and one visual state (CR-5). They may be fixed before G6 or accepted with a note. The seven Suggestions need no action.
