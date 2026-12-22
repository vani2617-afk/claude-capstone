# Verification Report — Calculate Employee Annual Salary Based on Monthly Salary

Date: 2026-12-21   Status: PASS (G7 approved 2026-12-22)

Based on: docs/requirements.md (Version 1, Approved), docs/architecture.md (Version 2), docs/design-review.md, docs/impl-plan.md, docs/code-review.md (Approve with notes), docs/traceability.md, user-story/user-story.txt (JIRA EPMCDMETST-80185)   Version: 1   Status: Draft

Headline: PASS. Every Must requirement that can be automated passed in this session. The limitations are listed in section "Limitations and Accepted Decisions". Most were accepted earlier by the human (DR-19 option B at G3, the partial-coverage hand-over at G5 (P3), CR-1 to CR-13 at G6, as recorded in `.sdlc/state.md`). Gate G7 was approved by the human on 2026-12-22 with the limitations in that section accepted as listed (items 1 to 8). The manual checks M1 to M10 remain NOT RUN by any agent and are for the human to perform. No separate G7 exception exists beyond these accepted limitations.

## Baseline

| Item | Value |
|------|-------|
| Commit | b5357ae (`docs(review): approve Stage 6 code review (approve with notes)`) |
| Working tree at start | `M docs/code-review.md` (uncommitted), `?? .sdlc/pending-doc-sync.txt` (hook file) |
| Node | v26.14.0 (Windows 11) |
| Chrome | `Google Chrome 159.0.8154.112` (`<chrome-executable> --version`) |
| Edge | `Microsoft Edge 159.0.4402.72` (`<edge-executable> --version`) |
| Added by this stage | `tests/salary.story-acceptance.test.js` (15 tests, verifier gap tests), `docs/verification-report.md` |

## Commands Run

| Command | Result | Duration |
|---------|--------|----------|
| `node --test` (before adding the gap test file) | exit 0; 501 tests, 500 pass, 0 fail, 0 cancelled, 1 skipped | 1316 ms |
| `node --test tests/salary.story-acceptance.test.js` | exit 0; 15 tests, 15 pass, 0 fail | 188 ms |
| `node --test` (final, includes the gap test file) | exit 0; 516 tests, 515 pass, 0 fail, 0 cancelled, 1 skipped | 1291 ms |
| `node run-salary-browser.js "<chrome-executable>"` | exit 0; default 127/127, de-DE 131/131 | Not Found (not timed) |
| `node run-salary-browser.js "<edge-executable>"` | exit 0; default 127/127, de-DE 131/131 | Not Found (not timed) |
| `node --test .claude/hooks/` | exit 0; 8 tests, 8 pass, 0 fail | 4915 ms |
| `node scripts/validate-sdlc-config.mjs` | 383 passed, 0 failed | Not Found (not timed) |
| `node -e` over `require('./salary.js')` for TC01 to TC12 | 12 of 12 MATCH (section "Output Quality Check") | not timed |
| grep for banned tokens, secrets, absolute paths | see section "Security and Regression Checks" | not timed |

## Test Results

Unit (Node): 516 tests; 515 passed / 0 failed / 1 skipped.   Integration (real DOM, Chrome): 127 of 127 default, 131 of 131 de-DE.   Integration (real DOM, Edge): 127 of 127 default, 131 of 131 de-DE.   Coverage: Not Found: coverage tool (none configured; `node --test --experimental-test-coverage` was not run).

The one skipped test is `FR-20 output is identical under a German locale environment (skipped when the locale did not change)`. It skips itself at run time with the reason `locale not applied by LANG/LC_ALL in this Node build or platform; FR-20 child-process evidence not run`. It was skipped before this stage (baseline 501 = 500 pass + 1 skipped).

## Raw Test Output (trimmed)

`node --test`, final run, tail:

```text
✔ NFR-3 valid input "123456.78" gives 1,481,481.36 and does not throw (0.0693ms)
✔ NFR-3 an object whose conversion methods throw is rejected without calling them (0.0712ms)
✔ NFR-10 the five messages equal the story text exactly (5 of 5) (0.117ms)
✔ NFR-10 MESSAGES, SalaryCalculator and SalaryPage are frozen (0.0875ms)
✔ NFR-10 constants: maximum is 100,000,000 cents and the annual factor is 12 (0.0377ms)
✔ NFR-3 the validation never returns a code without a message (0.1916ms)
ℹ tests 516
ℹ suites 0
ℹ pass 515
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 1291.4691
EXIT=0
```

The skipped line in that run:

```text
﹣ FR-20 output is identical under a German locale environment (skipped when the locale did not change) # locale not applied by LANG/LC_ALL in this Node build or platform; FR-20 child-process evidence not run
```

Gap test file, `node --test tests/salary.story-acceptance.test.js`:

```text
✔ TC01 story test case "25,000.00" gives the story result (1.4096ms)
✔ TC02 story test case "10,000" gives the story result (0.1707ms)
✔ TC03 story test case "1" gives the story result (0.0798ms)
✔ TC04 story test case "0.01" gives the story result (0.0919ms)
✔ TC05 story test case "1,000,000.00" gives the story result (0.1168ms)
✔ TC06 story test case "0" gives the story result (0.1091ms)
✔ TC07 story test case "-5000" gives the story result (0.0712ms)
✔ TC08 story test case "1,000,000.01" gives the story result (0.056ms)
✔ TC09 story test case "abc" gives the story result (0.0806ms)
✔ TC10 story test case "" gives the story result (0.1553ms)
✔ TC11 story test case "25000.123" gives the story result (0.0768ms)
✔ TC12 story test case "5000.50" gives the story result (0.0805ms)
✔ AC01 AC02 index.html shows one Monthly Salary input and one Calculate Annual Salary button (0.6864ms)
✔ AC11 invalid input clears a previously calculated annual salary (TC01 then TC09, TC06, TC10) (0.5824ms)
✔ AC12 valid input removes the previous error and shows the annual salary (TC09 then TC02) (0.0873ms)
ℹ tests 15
ℹ pass 15
ℹ fail 0
ℹ skipped 0
```

Real-DOM runs (the executable path is replaced by a placeholder; the runner itself prints no path):

```text
=== <chrome-executable>
run default: total=127 passed=127 failed=[]
run de-DE: total=131 passed=131 failed=[] (locale applied; FR-20 browser evidence: run)
EXIT=0
=== <edge-executable>
run default: total=127 passed=127 failed=[]
run de-DE: total=131 passed=131 failed=[] (locale applied; FR-20 browser evidence: run)
EXIT=0
```

Other suites:

```text
node --test .claude/hooks/        -> tests 8, pass 8, fail 0, skipped 0 (exit 0)
node scripts/validate-sdlc-config.mjs -> 383 passed, 0 failed
```

## Acceptance Criteria Coverage

### Story acceptance criteria AC01 to AC12

Node tests are in `tests/`. Browser ids are checks in `salary-browser-suite.js`; they ran in both Chrome and Edge, default and de-DE (`failed=[]`).

| Criterion | Test(s) (file: name or browser id) | Result |
|-----------|-----------------------------------|--------|
| AC01 Monthly Salary input shown | `tests/salary.story-acceptance.test.js`: `AC01 AC02 index.html shows one Monthly Salary input ...`; `tests/salary.source-guard.test.js`: `FR-1 the label is bound to the input by id and reads exactly "Monthly Salary"`; browser `FR-1-LABELLED-INPUT` | PASS |
| AC02 Calculate Annual Salary button shown | same AC01 AC02 test; `tests/salary.source-guard.test.js`: `FR-2 FR-17 exactly one submit control labelled "Calculate Annual Salary"`; browser `FR-2-BUTTON` | PASS |
| AC03 correct calculation | `tests/salary.validate.test.js`: `SC-01 ... via calculateAnnualSalary`, `SC-06 ...`, `FR-16 exact decimal product of ...` (7 pairs), `FR-16 exhaustive cents sweep 1 to 2,000 matches the BigInt oracle`; browser rows SC-01 to SC-19 | PASS |
| AC04 exactly two decimals | `tests/salary.format.test.js`: `FR-5 every result has exactly two decimals, no leading comma and no currency symbol`; `FR-5 a sweep of cents values 1 to 5,000 always matches the result pattern`; story-acceptance TC01 to TC05, TC12 (regex check) | PASS |
| AC05 thousands separators | `tests/salary.format.test.js`: `FR-5 formatCents(100000) is 1,000.00` and the other FORMAT_CASES; `FR-5 FR-16 grouping thresholds through calculateAnnualSalary at 3, 4, 7 and 8 whole digits` | PASS |
| AC06 empty input error | `tests/salary.validate.test.js`: `SC-24 (FR-6) "" -> REQUIRED ...`; `tests/salary.page.test.js`: `SC-24 FR-6 an empty submit shows the required message`; browser SC-24 | PASS |
| AC07 zero or negative error | `SC-20 (FR-9) "0" -> NOT_POSITIVE`, `SC-21 (FR-9) "-5000" -> NOT_POSITIVE` (validate); browser SC-20, SC-21 | PASS |
| AC08 above 1,000,000.00 error | `SC-22 (FR-10) "1,000,000.01" -> TOO_LARGE` (validate); `FR-16 boundary values around the maximum keep cents safe and at most 100,000,000`; browser SC-22 | PASS |
| AC09 non-numeric error | `SC-23 (FR-7) "abc" -> NOT_NUMERIC` and rows SC-51 to SC-63, SC-68 (validate); browser SC-23 and the same rows | PASS |
| AC10 more than two decimals error | `SC-25 (FR-8) "25000.123" -> TOO_MANY_DECIMALS` (validate); browser SC-25 | PASS |
| AC11 invalid input clears the result | `tests/salary.page.test.js`: `SC-70 FR-14 a failure after a success empties the result and shows the error`; story-acceptance `AC11 invalid input clears ...`; browser SC-70 | PASS |
| AC12 valid input removes errors, shows result | `tests/salary.page.test.js`: `SC-71 FR-15 a success after a failure removes the error and aria-invalid`; story-acceptance `AC12 valid input removes ...`; browser SC-71 | PASS |

### Story test cases TC01 to TC12

Each is covered by the story-acceptance test of the same id, by the matching `SC-nn` row in `tests/salary.validate.test.js` (via `calculateAnnualSalary` and via `validateMonthlySalary`) and by the matching row in the browser suite.

| TC | Input | Validate row | Browser row | Result |
|----|-------|--------------|-------------|--------|
| TC01 | 25,000.00 | SC-01 | SC-01 | PASS |
| TC02 | 10,000 | SC-02 | SC-02 | PASS |
| TC03 | 1 | SC-03 | SC-03 | PASS |
| TC04 | 0.01 | SC-04 | SC-04 | PASS |
| TC05 | 1,000,000.00 | SC-05 | SC-05 | PASS |
| TC06 | 0 | SC-20 | SC-20 | PASS |
| TC07 | -5000 | SC-21 | SC-21 | PASS |
| TC08 | 1,000,000.01 | SC-22 | SC-22 | PASS |
| TC09 | abc | SC-23 | SC-23 | PASS |
| TC10 | empty | SC-24 | SC-24 | PASS |
| TC11 | 25000.123 | SC-25 | SC-25 | PASS |
| TC12 | 5000.50 | SC-06 | SC-06 | PASS |

### FR-1 to FR-22

| Requirement | Test(s) | Result |
|-------------|---------|--------|
| FR-1 label "Monthly Salary" | `tests/salary.source-guard.test.js`: `FR-1 the label is bound to the input by id ...`, `FR-1 FR-2 document structure ...`; browser `FR-1-LABELLED-INPUT` | PASS |
| FR-2 button label | source-guard `FR-2 FR-17 exactly one submit control ...`; browser `FR-2-BUTTON` | PASS |
| FR-3 any text can be typed | source-guard `FR-3 NFR-2 NFR-5 the input is type text without maxlength, pattern, required, name or tabindex`; browser `FR-3-TEXT-STAYS` | PASS |
| FR-4 annual = monthly x 12 | validate rows tagged FR-4 (SC-01, SC-09, SC-40); `FR-16 exact decimal product of 5000.50 and 12 is 60,006.00` | PASS |
| FR-5 two decimals, comma, full stop | `tests/salary.format.test.js`: all `FR-5 ...` tests (19) | PASS |
| FR-6 required message | validate SC-24, SC-39, SC-50; page `SC-24 FR-6 ...`; `SC-24 FR-6 null and undefined are REQUIRED` | PASS |
| FR-7 numeric message | validate SC-23, SC-51 to SC-64, SC-68, SC-69 rows | PASS |
| FR-8 decimals message | validate SC-25, SC-31, SC-37, SC-40, SC-41, SC-43, SC-49 rows | PASS |
| FR-9 greater-than-0 message | validate SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-65 rows | PASS |
| FR-10 maximum message, exact maximum accepted | validate SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45 rows; `SC-30 SC-35 SC-47 NFR-9 a 400, 10,000 and 100,000 digit input gives TOO_LARGE without throwing` | PASS |
| FR-11 accepted syntax | validate rows SC-01, SC-02, SC-10 to SC-12, SC-17, SC-19, SC-46, SC-48, SC-50 to SC-63, SC-67 to SC-69; `FR-11 SC-63 non-ASCII digits are NOT_NUMERIC ...`; `RK-3 A-2 a leading space is accepted and trimmed` | PASS |
| FR-12 precedence | validate `FR-12 precedence ...` (6 cases) | PASS |
| FR-13 message beside the field | source-guard `FR-13 the error element directly follows the input and nothing focusable lies between`; browser `FR-13-ADJACENT` | PASS |
| FR-14 invalid clears result | page `SC-70 FR-14 ...`; browser SC-70 | PASS |
| FR-15 valid clears error | page `SC-71 FR-15 ...`; browser SC-71 | PASS |
| FR-16 no floating-point error | validate `FR-16 exact decimal product ...` (7), `FR-16 exhaustive cents sweep ...`; source-guard `FR-16 salary.js contains no parseFloat / toFixed / Math.round` (3, plus 3 for `index.html`) | PASS |
| FR-17 Enter submits (Should) | page `FR-17 preventDefault is called on every submit ...`, `FR-17 T15 exactly one submit listener ...`; source-guard `FR-17 the form is a novalidate form ...`; browser `SC-78-STRUCTURE`, `SC-78-REQUEST-SUBMIT`, `SC-78-DEFAULT-PREVENTED`. Real Enter key: NOT RUN (manual) | PARTIAL |
| FR-18 field text unchanged | page `SC-77 FR-18 the input value is never assigned and focus is never moved`; browser SC-77 | PASS |
| FR-19 empty on load | page `SC-75 FR-19 mount renders nothing ...`; source-guard `FR-19 the error and result areas are empty ...`; browser SC-75 | PASS |
| FR-20 locale independence | source-guard `FR-20 salary.js reads no locale, window or navigator state`, `FR-20 salary.js contains no Intl / toLocaleString` (and for `index.html`); format `FR-20 the child-process harness returns the calculator output for fixed inputs`; browser `LOCALE-NOT-APPLIED`, `FR-20-LOCALE-25000`, `FR-20-LOCALE-1000000`, `FR-20-LOCALE-ONE-CENT` (de-DE run, Chrome and Edge, locale applied). The child-process German-locale Node test is SKIPPED here; fr-FR browser run NOT RUN (optional) | PARTIAL |
| FR-21 repeat submission | page `SC-74 FR-21 three identical failures ...`, `... successes ...`; browser SC-74-ERROR, SC-74-RESULT | PASS |
| FR-22 latest submission only | page `SC-72 FR-22 ...` (2), `SC-73 FR-22 ...`; browser SC-72, SC-73 | PASS |

FR-20 is PARTIAL only because the supporting Node child-process test skips and fr-FR was not run. Its primary evidence, the de-DE browser run, passed on both browsers with the locale precondition satisfied.

### NFR-1 to NFR-12

| Requirement | Test(s) | Result |
|-------------|---------|--------|
| NFR-1 text-only DOM, no dynamic code | source-guard `NFR-1 salary.js / index.html contains no eval, new Function, innerHTML, outerHTML, insertAdjacentHTML, document.write outside comments` (12); validate `SC-64 ... NFR-1 NFR-3` rows; browser `SC-64-NO-INJECTION`, SC-64 | PASS |
| NFR-2 no network, no storage | source-guard `NFR-2 ... contains no fetch / XMLHttpRequest / WebSocket / sendBeacon / localStorage / sessionStorage / indexedDB / document.cookie` (16); `NFR-2 the CSP meta contains exactly the four directives ...`; browser `NFR-2-NO-STORAGE` (resource check `NFR-2-RESOURCES-SUPPORTING` is supporting only) | PASS |
| NFR-3 untrusted input never throws | validate `NFR-3 the table holds at least 30 invalid and 10 valid inputs`, `NFR-3 invalid input ... does not throw` and `NFR-3 valid input ... does not throw` cases, `NFR-3 an object whose conversion methods throw is rejected ...`; page `DR-5 NFR-3 ...` (5); browser `RUN-ERRORS`, `NFR-3-HOSTILE-INPUT-NO-ERRORS` | PASS |
| NFR-4 no dependencies, no build step | source-guard `NFR-4 NFR-7 package.json matches the contract ...`, `NFR-4 ... contains no http:// or https:// URL` (3), `NFR-4 ... contains no @import ...` (3), `NFR-4 salary.js is the last element in body and the only script`; page `NFR-4 requiring salary.js in Node touches no global ...`; browser runs load the page from the file system | PASS |
| NFR-5 accessibility | source-guard `NFR-5 aria wiring: describedby, role alert, labelledby`, `FR-1 FR-2 NFR-5 the input precedes the button in document order`; page `NFR-5 aria-invalid is "true" only while an error is shown`; browser `NFR-5-ARIA`. Space on the button: structural only (native submit button). Real Tab/Enter/Space and screen reader: NOT RUN (manual) | PARTIAL |
| NFR-6 browsers | browser suite, default and de-DE, Chrome and Edge, exit 0; `tests/salary.runner-safety.test.js` `nfr6_*` (14). Firefox and Safari NOT RUN | PARTIAL |
| NFR-7 offline and DOM testability | the 516-test `node --test` run plus the real-DOM suite; every FR and NFR maps to a test in docs/traceability.md section 1 and in this report | PASS |
| NFR-8 performance | `tests/salary.timing.test.js`: three `NFR-8 NFR-9 ...` tests (under 100 ms for 10,000 characters, measured in Node); `tests/salary.assets.test.js`: `NFR-8 index.html, salary.js and styles.css together are under 100,000 bytes`. No Chrome click-to-DOM timing | PARTIAL |
| NFR-9 error handling | validate `SC-30 SC-35 SC-47 NFR-9 ...`, SC-24, SC-50, SC-64 rows; source-guard `NFR-2 NFR-9 ... no fetch / XMLHttpRequest`, `NFR-4 NFR-9 ... no import() / require()`; browser `NFR-3-HOSTILE-INPUT-NO-ERRORS` | PASS |
| NFR-10 exact message text | validate `NFR-10 the five messages equal the story text exactly (5 of 5)`; story-acceptance TC06 to TC11 use literals copied from the story | PASS |
| NFR-11 contrast 4.5:1 | `tests/salary.assets.test.js`: `NFR-11 the error text on the error background has a contrast ratio of at least 4.5`, `NFR-11 the result text on the result background ...`, `NFR-11 contrast function self-test` (2) | PASS |
| NFR-12 no secrets, stack traces, absolute paths | source-guard `NFR-12 index.html / styles.css / salary.js / docs/impl-plan.md contains no absolute local path`, `NFR-12 NFR-7 .gitignore lists .tmp-browser-run/ and .env`; runner-safety `nfr12_*` (25, each runner case also asserts no path, no stack trace, no seeded fake token); my own scans below | PASS |

PARTIAL items are FR-17, FR-20, NFR-5, NFR-6 and NFR-8. They are the partial coverage handed over at G5 (P3) and accepted there (see "Limitations and Accepted Decisions"). FR-17 is Should; the others are Must but their automatable part passed. The unrun part rests on DR-19 option B (G3), assumption A-8 (G1) and the G5 (P3) hand-over; all were accepted at G7 on 2026-12-22.

## Requirements-to-Test Traceability

Full scenario layering for SC-01 to SC-78 is in docs/traceability.md section 6. Category check, from this run:

| Requirement | Scenario (positive/negative/boundary/edge) | Test | Result |
|-------------|--------------------------------------------|------|--------|
| FR-4, FR-5, FR-16 | positive: SC-01 to SC-19 | validate rows, format tests, browser rows | PASS |
| FR-6 to FR-10, FR-12 | negative: SC-20 to SC-39 | validate rows (via both functions), browser rows | PASS |
| FR-10, FR-8, FR-9 | boundary: SC-40 to SC-49 (0, 0.001, 0.01, 1,000,000.00, 1,000,000.001, 1,000,000.01, 5000.5 / .50 / .500) | validate rows, browser rows, `tests/salary.timing.test.js` | PASS |
| FR-7, FR-11, NFR-1, NFR-9 | edge: SC-50 to SC-69 (whitespace, exponent, plus sign, commas, currency, Unicode digits, script text) | validate rows, browser rows, `SC-64-NO-INJECTION` | PASS |
| FR-14, FR-15, FR-17 to FR-19, FR-21, FR-22 | state transitions: SC-70 to SC-78 | page tests, browser rows. SC-78 is structural and `requestSubmit()` only; SC-76 is browser-only | PASS (SC-78 real key: NOT RUN) |

Missing categories: none for FR-1 to FR-22 at the automated level. No Node unit test exists for SC-76 (browser only) and SC-78 (browser plus structural). Both are recorded in docs/traceability.md section 5.

## Regression Check

Test count before this stage: 501 (500 pass, 1 skipped), as recorded in README, docs/traceability.md section 8 and `.sdlc/retry-log.md`, and reproduced by my first `node --test` run. Now: 516 (515 pass, 1 skipped). The difference is +15 tests, all in the new file `tests/salary.story-acceptance.test.js`. No test was removed, weakened or newly skipped: `git status --short` shows no modified file under `tests/`, only the new untracked file. The one skip existed before and is self-skipping (see Test Results). Browser counts are unchanged: 127 default, 131 de-DE.

## Edge-case Matrix

| Case | Test | Result |
|------|------|--------|
| Happy path | TC01 to TC05, TC12; SC-01 to SC-19 | PASS |
| Not Found / missing field (DOM element missing) | `DR-5 NFR-3 form present and <id> missing: false, one listener, preventDefault, nothing rendered` (4 ids); `DR-5 form missing: mount returns false ...`; `DR-5 NFR-3 mount on an empty page does not throw and returns false` | PASS |
| Missing value (null, undefined) | `SC-24 FR-6 null and undefined are REQUIRED` | PASS |
| API failure / timeout | Not applicable: the app has no network or API (NFR-2, NFR-9). Runner timeout: `nfr6_runner_without_a_result_marker_exits_4_and_leaves_no_run_directory`; the 60 s kill path itself is not exercised (see CR-4) | PASS (N/A for the app) |
| Missing file | `nfr12_runner_with_a_missing_file_exits_2`, `nfr12_runner_with_a_directory_instead_of_a_file_exits_2`, `nfr12_runner_without_argument_exits_2` | PASS |
| Empty input | TC10, SC-24, SC-39, SC-50 | PASS |
| Malformed input | SC-51 to SC-63, SC-68, SC-69, TC09, TC11 | PASS |
| Very long input | SC-30, SC-47, `SC-30 SC-35 SC-47 NFR-9 ...` (400, 10,000, 100,000 digits) | PASS |
| Injection text | SC-64 validate row; browser `SC-64-NO-INJECTION` | PASS |
| Secret leakage | runner-safety cases assert no seeded fake token, absolute path or stack trace in runner output; scans below | PASS |

## Output Quality Check

The "output document" of this system is the page output: the result text and the error text. I ran the calculator for all twelve story test cases with a throwaway `node -e` using `require('./salary.js')`. The expected values come from the story (section 7), not from the code.

```text
TC01 | input="25,000.00" | output="300,000.00" | expected="300,000.00" | MATCH
TC02 | input="10,000" | output="120,000.00" | expected="120,000.00" | MATCH
TC03 | input="1" | output="12.00" | expected="12.00" | MATCH
TC04 | input="0.01" | output="0.12" | expected="0.12" | MATCH
TC05 | input="1,000,000.00" | output="12,000,000.00" | expected="12,000,000.00" | MATCH
TC06 | input="0" | output="Monthly Salary must be greater than 0." | expected="Monthly Salary must be greater than 0." | MATCH
TC07 | input="-5000" | output="Monthly Salary must be greater than 0." | expected="Monthly Salary must be greater than 0." | MATCH
TC08 | input="1,000,000.01" | output="Monthly Salary cannot exceed 1,000,000.00." | expected="Monthly Salary cannot exceed 1,000,000.00." | MATCH
TC09 | input="abc" | output="Please enter a valid numeric salary." | expected="Please enter a valid numeric salary." | MATCH
TC10 | input="" | output="Monthly Salary is required." | expected="Monthly Salary is required." | MATCH
TC11 | input="25000.123" | output="Monthly Salary cannot have more than two decimal places." | expected="Monthly Salary cannot have more than two decimal places." | MATCH
TC12 | input="5000.50" | output="60,006.00" | expected="60,006.00" | MATCH
mismatches=0
```

| Check | Result | Evidence |
|-------|--------|----------|
| Every required field present: result and each of the five messages | PASS | 12 of 12 MATCH above; all five story messages appear |
| Absent data never blank, `null`, `undefined` or invented in the output | PASS | Failure outcomes carry the message and no `annual` key (story-acceptance TC06 to TC11 assert `'annual' in outcome === false`); success outcomes carry a string matching `^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$` |
| No secrets, tokens, absolute local paths, stack traces in the output | PASS | Messages are constants; runner output asserted free of paths and stack traces by `nfr12_error_text_contains_no_absolute_path` and the runner cases; scans below |
| Valid structure | PASS | `index.html`: one label bound by `for`, one `input`, one `p#salary-error[role=alert]` directly after the input, one submit button, one `output`; browser `FR-13-ADJACENT` and `NFR-5-ARIA` pass |
| Factual accuracy, spot-check 5 values | PASS | TC01 300,000.00 (25000 x 12), TC04 0.12, TC12 60,006.00 (5000.50 x 12), TC05 12,000,000.00, and the FR-16 value 123456.78 x 12 = 1,481,481.36 (BigInt oracle test) |
| Consistent terminology; no duplicated sections | PASS | Message strings in `salary.js` equal the story literals (`NFR-10` test and TC06 to TC11 use independent literals); this report has one section per heading |
| Idempotent | PASS | FR-21 tests: three identical submits leave one result or one message |
| This report: fences balanced, table column counts consistent, no absolute local path, browser paths shown as `<chrome-executable>` and `<edge-executable>` | PASS | Checked by reading before saving; see scan below |

## Security and Regression Checks

| Check | Command or method | Result |
|-------|-------------------|--------|
| Banned tokens in shipped code | `grep -nE "innerHTML\|outerHTML\|insertAdjacentHTML\|document\.write\|eval\(\|new Function\|parseFloat\|toLocaleString\|Intl" salary.js index.html styles.css` | 0 matches (grep exit 1) |
| Token-shaped secrets | `grep -rnE "ghp_\|AKIA\|-----BEGIN\|xox[bp]-\|sk-[A-Za-z0-9]{20}"` over the repository (excluding `.git`) | Matches only in pattern lists and prose: `.claude/hooks/pre-tool-guard.*`, `.claude/rules/testing.md`, `.claude/skills/verification/SKILL.md`, `scripts/validate-sdlc-config.mjs`, `.sdlc/*`, `docs/impl-plan.md`, `docs/traceability.md`, and `tests/salary.runner-safety.test.js:187` (`assert.equal(output.includes('ghp_'), false, ...)`, a check string, not a token). I read the matching lines; none contains a token value. The fake token in the runner-safety test is built at runtime |
| Absolute local paths | `grep -rnE "[A-Za-z]:[\\/](Users\|Program Files)\|/Users/\|/home/[a-z]"` over shipped files, README, CHANGELOG, `.env.example`, `docs/`, `.sdlc/state.md`, `.sdlc/retry-log.md` | Shipped files, README, CHANGELOG, `.env.example`: 0 matches. `docs/code-review.md:17` and `docs/impl-plan.md:34` match only because they quote the search patterns (`C:\Users`, `/Users/`, `/home/`); they hold no real path |
| `.env` files | `ls -a`, `git ls-files` | Only `.env.example` exists and is tracked; it holds the placeholder `JIRA_PERSONAL_TOKEN=your-jira-personal-access-token-here` and no real value |
| `.gitignore` coverage | `git check-ignore -v` | `.env`, `.env.local` (`.env.*`), `.tmp-browser-run`, `.sdlc/logs` ignored. `node_modules/` is listed in `.gitignore` (line 4) |
| Dependency audit | `package.json` has no `dependencies` or `devDependencies`; no `node_modules/` and no lock file | `npm audit` is not applicable: there is no dependency tree to audit and nothing is installed. Test and runner code use only the Node standard library. Recorded as a statement, not a run |
| Network and storage in shipped code | source-guard tests (see NFR-2) and browser `NFR-2-NO-STORAGE` | PASS |
| Stray files | `.tmp-browser-run/` was created empty by the runner-safety tests during `node --test`; removed after the final run (`ls -a` shows none). `/tmp` scratch output is outside the repository | Clean |

## Docs-sync Check

| Check | Result | Evidence |
|-------|--------|----------|
| Messages in docs equal code constants | PASS | NFR-10 test; docs/requirements.md section 5 equals `salary.js` `MESSAGES` |
| README commands exist and run | PASS | `node --test`, `node run-salary-browser.js "<browser-executable>"`, `node --test .claude/hooks/`, `node scripts/validate-sdlc-config.mjs` all ran as written |
| README and traceability test counts match this run | MISMATCH (Mechanical, expected) | README lines 67 and 80 and docs/traceability.md section 8 state 501 tests (500 pass, 1 skipped). The run now shows 516 (515 pass, 1 skipped) because this stage added 15 tests. Owner: docs-sync. Browser counts (127 and 131) still match |
| docs/traceability.md still says `docs/verification-report.md` does not exist | MISMATCH (Mechanical, expected) | Resolved by this file; owner: docs-sync |
| FR and NFR ids in requirements.md all appear in traceability.md | PASS | traceability.md section 1 has 34 rows (FR-1 to FR-22, NFR-1 to NFR-12) |

These two mismatches are documentation updates caused by this stage. They do not contradict the code and do not affect the status. I did not edit README or docs/traceability.md (not my files).

## Limitations and Accepted Decisions (not defects)

Earlier human decisions, as recorded in `.sdlc/state.md`: DR-19 option B at G3 (Enter and Tab verified structurally plus `requestSubmit()`, real keyboard manual or not run; NFR-8 timing measured in Node); the partial-coverage hand-over at G5 (P3) (NFR-6 Firefox and Safari not automated, NFR-8 timing in Node, FR-20 child-process test skipped on Windows with the de-DE browser run as evidence, NFR-5 Space on the button structural or manual); CR-1 to CR-13 at G6. Gate G7 was approved by the human on 2026-12-22 with the limitations below accepted as listed (items 1 to 8). The manual checks M1 to M10 remain NOT RUN by any agent and are for the human to perform. No separate G7 exception exists beyond these accepted limitations. The tag on each item says what was accepted earlier.

1. NFR-6: Firefox and Safari were not run (assumption A-8, RK-7). Only Chrome 159.0.8154.112 and Edge 159.0.4402.72 were run. Accepted earlier at G1 (A-8) and in the G5 (P3) hand-over; accepted at G7 (2026-12-22).
2. NFR-6, FR-17, NFR-5: real keyboard Enter and Tab were not run; they are manual (impl-plan section 6.1). The browser suite proves the structure, `requestSubmit()` and `defaultPrevented`, not physical key presses. Accepted earlier: DR-19 option B at G3 and the G5 (P3) hand-over; accepted at G7 (2026-12-22).
3. NFR-5: Space on the button is structural only (a native `button type="submit"`); screen-reader announcement is manual (RK-4). The Space-on-button part was handed over at G5 (P3); the screen-reader part was not separately accepted before G7. Accepted at G7 (2026-12-22).
4. NFR-8: the under-100 ms timing was measured in Node (`tests/salary.timing.test.js`), not in Chrome from click to DOM update. Accepted earlier: DR-19 option B at G3 and the G5 (P3) hand-over; accepted at G7 (2026-12-22).
5. FR-20: the child-process German-locale test in `tests/salary.format.test.js` is skipped on this Windows machine because `LANG` and `LC_ALL` do not change the locale. The de-DE browser run (131 of 131, locale applied, on Chrome and Edge) is the evidence. Accepted earlier in the G5 (P3) hand-over; accepted at G7 (2026-12-22). fr-FR was not run (optional); accepted at G7 (2026-12-22).
6. Code-review notes: CR-1 to CR-6 (Minor) and CR-7 to CR-13 (Suggestion), detail in docs/code-review.md. Accepted at G6 as known limitations, not fixed. In particular: CR-1 the Windows absolute-path regex in the runner-safety test does not match backslash paths, and `SENSITIVE_STRINGS` still covers today's output; CR-2 a test reads the real `.tmp-browser-run/` listing; CR-3 the browser suite has no top-level `catch`; CR-4 the runner timeout kill may wait on an inherited pipe; CR-5 empty `.error` and `.result` boxes are visible by CSS reading; CR-6 the SC table is duplicated in two files. I did not re-assess these; no failure of this stage traces to them.
7. No coverage tool is configured (`Not Found: coverage tool`). Not covered by any earlier decision; accepted at G7 (2026-12-22).
8. The manual checks M1 to M10 below were not run by any agent; G7 (2026-12-22) accepted this limitation, and the checks are for the human to perform.

## Manual Checks for the Human (NOT RUN by the agent)

Open `index.html` from the file system in a desktop browser and confirm each item. Status of every row: NOT RUN.

| # | Check | Expected | Status |
|---|-------|----------|--------|
| M1 | Page loads | Heading, labelled "Monthly Salary" field, "Calculate Annual Salary" button, no result and no error visible | NOT RUN |
| M2 | TC01 25,000.00, TC02 10,000, TC03 1, TC04 0.01, TC05 1,000,000.00, TC12 5000.50 | 300,000.00, 120,000.00, 12.00, 0.12, 12,000,000.00, 60,006.00 | NOT RUN |
| M3 | TC06 0, TC07 -5000, TC08 1,000,000.01, TC09 abc, TC10 empty, TC11 25000.123 | Message beside the field: greater than 0, greater than 0, cannot exceed 1,000,000.00, valid numeric, required, two decimal places; no result | NOT RUN |
| M4 | Valid, then invalid, then valid | Result clears on the invalid submit; error disappears and the new result shows on the next valid submit | NOT RUN |
| M5 | Keyboard: Tab from the page start | Focus goes to the field, then to the button | NOT RUN |
| M6 | Keyboard: press Enter in the field with `1` | `12.00` shows and the page does not reload | NOT RUN |
| M7 | Keyboard: focus the button, press Space | Calculation runs | NOT RUN |
| M8 | Appearance | Error and result are readable and clearly distinct from the field; no empty coloured band before the first submit (see CR-5) | NOT RUN |
| M9 | Optional: Firefox and Safari run of M1 to M7 | Same results | NOT RUN |
| M10 | Optional: screen reader | The error is announced when it appears | NOT RUN |

## Defects Found

| ID | Severity | Description | Repro | Suggested owner |
|----|----------|-------------|-------|-----------------|
| None | - | No test failed and no output differed from the story. The only findings are the two documentation count mismatches in "Docs-sync Check", which this stage caused | `node --test` | docs-sync (README and traceability counts) |

## Not Verified / Limitations

- Everything under "Limitations and Accepted Decisions" and "Manual Checks for the Human".
- Browser run duration was not captured.
- Coverage percentage: Not Found: coverage tool.
- Visual rendering (CSS appearance, CR-5) was not rendered or inspected by me.
- I did not re-run the optional fr-FR browser run.
- This stage did not push, merge or commit anything.
