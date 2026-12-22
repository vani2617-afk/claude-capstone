# feat: add annual salary calculator from monthly salary

## 🤖 AI-Assisted Pull Request

This pull request was created with the assistance of an AI-driven SDLC workflow.

AI assistance was used for requirements analysis, planning, design, implementation and supporting documentation, as applicable to this PR.

**Human Review Required:**
All generated changes and supporting evidence must be reviewed and validated by a human before approval and merging.

## Summary

This pull request adds a client-side Annual Salary Calculator: `index.html`, `salary.js` and `styles.css`, with no build step and no runtime dependencies. The user types a Monthly Salary and selects Calculate Annual Salary; the page shows Monthly Salary x 12 with two decimal places and comma thousands separators, or one of five exact validation messages. It implements JIRA story EPMCDMETST-80185, "Calculate Employee Annual Salary Based on Monthly Salary", and carries the requirements, design, review and verification records approved at each gate.

## Changes Made

Application (repository root)
- `index.html` — added — Monthly Salary label and input, Calculate Annual Salary button, error and result areas, CSP meta tag (T-03, T-08; FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5)
- `styles.css` — added — layout and colours for the error and result areas, colour tokens checked for contrast (T-04; FR-13, NFR-11)
- `salary.js` — added — validation, Annual = Monthly x 12, two-decimal formatting with comma separators, page wiring (T-05, T-06, T-07, T-08; FR-4 to FR-22, NFR-1, NFR-3, NFR-8, NFR-9, NFR-10)
- `package.json` — added — `test` script, Node `>=20` engine, no dependencies (T-01; NFR-4, NFR-7)
- `.gitignore` — modified — adds `.tmp-browser-run/` (T-02; NFR-7, NFR-12)
- `run-salary-browser.js` — added — runs the real-DOM suite in Chrome or Edge, with contained temporary folders (T-09, T-10, T-11, T-24; NFR-6, NFR-12, FR-20)
- `salary-browser-suite.js` — added — real-DOM checks for calculation, messages, state, accessibility, form submit, security and locale (T-10, T-12, T-19, T-20, T-21, T-23, T-24; FR-1 to FR-22, NFR-1 to NFR-3, NFR-5, NFR-6)
- `.env.example` — added — placeholder variable names only: `JIRA_PERSONAL_TOKEN` (SDLC tooling) and a commented `CLAUDE_PROJECT_DIR` (SDLC hooks); the calculator reads no variables (no task ID; docs-sync; NFR-12)
- `README.md` — added — setup, usage, test commands, project structure (no task ID; docs-sync; NFR-7)

Tests (`tests/`)
- `tests/salary.validate.test.js` — added — table for SC-01 to SC-69, precedence, boundaries, non-string inputs, exact message text (T-13; FR-4, FR-6 to FR-12, FR-16, NFR-3, NFR-9, NFR-10)
- `tests/salary.format.test.js` — added — two-decimal and grouping output; child-process locale test, skipped on Windows (T-14, T-25; FR-5, FR-16, FR-20)
- `tests/salary.page.test.js` — added — page state changes and listener behaviour with a stub root (T-15; FR-14, FR-15, FR-17 to FR-19, FR-21, FR-22, NFR-5)
- `tests/salary.source-guard.test.js` — added — source and markup guards for injection, network, storage, locale APIs, CSP and label wiring (T-16, T-17; FR-1, FR-2, FR-3, FR-13, FR-16, FR-17, FR-19, FR-20, NFR-1, NFR-2, NFR-4, NFR-5, NFR-12)
- `tests/salary.assets.test.js` — added — colour contrast ratio and page size (T-18; NFR-8, NFR-11)
- `tests/salary.timing.test.js` — added — Node timing for 10,000-character input; file added beyond the architecture list (T-22; NFR-8, NFR-9)
- `tests/salary.runner-safety.test.js` — added — run-folder containment and runner output with no paths, stack traces or tokens; file added beyond the architecture list (T-09, T-26; NFR-6, NFR-12)
- `tests/salary.story-acceptance.test.js` — added — story test cases TC01 to TC12 and acceptance criteria AC01, AC02, AC11, AC12 (no task ID; added at Stage 7; story acceptance criteria)

Pipeline records (`docs/`, `.sdlc/`, `CHANGELOG.md`)
- `docs/requirements.md` — added — FR-1 to FR-22, NFR-1 to NFR-12 and assumptions A-1 to A-12 (Stage 1)
- `docs/architecture.md` — added — architecture version 2 (Stage 2)
- `docs/design-review.md` — added — design decisions DR-1 to DR-25 (Stage 3)
- `docs/impl-plan.md` — added — tasks T-01 to T-28, all Done (Stage 4 and 5)
- `docs/code-review.md` — added — code review, Approve with notes (Stage 6)
- `docs/verification-report.md` — added — verification, PASS (Stage 7)
- `docs/traceability.md` — added — FR and NFR to code, test and task matrix (no task ID; docs-sync)
- `.sdlc/state.md` — added — stage and gate record (no task ID; orchestrator)
- `.sdlc/retry-log.md` — added — retry log (no task ID; orchestrator)
- `CHANGELOG.md` — added — Keep a Changelog file with the 1.0.0 release entry (no task ID; pr-creator)

## Test Evidence

Environment, from `docs/verification-report.md`: Node v26.14.0 on Windows 11; Google Chrome 159.0.8154.112; Microsoft Edge 159.0.4402.72. Browser executable paths are shown as placeholders.

Unit tests, final run (`node --test`, tail):

```text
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

The one skipped test:

```text
﹣ FR-20 output is identical under a German locale environment (skipped when the locale did not change) # locale not applied by LANG/LC_ALL in this Node build or platform; FR-20 child-process evidence not run
```

Story acceptance tests (`node --test tests/salary.story-acceptance.test.js`): tests 15, pass 15, fail 0, skipped 0.

Hook regression tests (`node --test .claude/hooks/`): tests 8, pass 8, fail 0, skipped 0, exit 0.

Static pipeline check (`node scripts/validate-sdlc-config.mjs`): 383 passed, 0 failed.

Real-DOM browser suite (`node run-salary-browser.js "<browser-executable>"`):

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

Coverage: Not Found: coverage tool. No coverage tool is configured, and `--experimental-test-coverage` was not run.

Result: 0 failures in every run above. The verification report lists no defects. Firefox, Safari, the manual checks and the real keyboard checks were not run; see Known Limitations.

## Known Limitations

Browsers and keyboard
- Firefox and Safari were not run (assumption A-8, RK-7). Only Chrome and Edge were run, so NFR-6 is partly met.
- Real Enter and Tab key presses were not run. The browser suite checks the form structure, `requestSubmit()` and `defaultPrevented` instead (FR-17; DR-19 option B). Space on the button is structural only (native submit button; NFR-5).
- The screen-reader announcement of an error was not run (NFR-5; manual check M10).

Timing and locale
- The NFR-8 timing (under 100 ms) is measured in Node, not as Chrome click-to-DOM time (DR-19 option B).
- The Node child-process German-locale test for FR-20 is skipped on Windows, because `LANG` and `LC_ALL` do not change the locale there. The de-DE browser run is the FR-20 evidence. The optional fr-FR run was not done.

Manual checks
- Manual checks M1 to M10 in `docs/verification-report.md` were not run by any agent. They cover page load, the story values, the messages, the clear-on-error and clear-on-success behaviour, Tab order, Enter, Space, appearance and the optional Firefox, Safari and screen-reader runs. The human must perform them.

Code review findings (`docs/code-review.md`): 0 Blocker, 0 Major, 6 Minor, 7 Suggestion. All 13 were accepted at gate G6 as known limitations and are not fixed:
- CR-1 (Minor): the Windows absolute-path regex in the runner-safety test does not match backslash paths. Exact-string checks still cover today's output.
- CR-2 (Minor): one runner test reads the real `.tmp-browser-run/` folder, so it depends on machine state.
- CR-3 (Minor): the browser suite has no top-level `catch`. A suite abort could be recorded as a pass. No such abort exists today.
- CR-4 (Minor): on timeout, the runner may wait on an inherited stdout pipe, and stdout has no size limit.
- CR-5 (Minor): the empty error and result boxes keep a coloured background before any submit. This was found by reading the CSS and was not rendered; it overlaps manual check M8.
- CR-6 (Minor): the scenario table is duplicated in the Node and browser suites, and no test checks that the two agree.
- CR-7 to CR-13 (Suggestion): single-letter constants in tests (CR-7); NBSP trimming not pinned by a test (CR-8); `formatCents` unguarded for misuse (CR-9); `SalaryPage.mount(null)` throws (CR-10); README does not say that a locale-not-applied run exits 1 (CR-11); run-id pattern is looser than a UUID (CR-12); a source-guard test reads `docs/impl-plan.md` (CR-13).

Accepted deviations and scope
- The script is a classic IIFE, not an ES module (architecture T1).
- Three test files are not in the architecture file list: `tests/salary.runner-safety.test.js`, `tests/salary.timing.test.js` and `tests/salary.story-acceptance.test.js`. They are recorded in the plan and accepted at gates G4 and G7.
- The Node engine is `>=20`. Node 20 is past end of life; the human accepted this at gate G4 (DR-25).
- No dependencies, so `npm audit` is not applicable. No lock file exists (`ENOLOCK`).

## Reviewer Checklist

- [ ] Requirements in docs/requirements.md are met (FR/NFR table checked)
- [ ] Architecture matches docs/architecture.md; deviations are documented
- [ ] No secrets/tokens in code, config, fixtures, logs, or output
- [ ] Input validation and error handling reviewed (API failure, missing file, empty input)
- [ ] Tests cover happy path and Not Found / missing-field cases; all pass
- [ ] Dependencies reviewed; no known-vulnerable versions
- [ ] Docs in sync: README, CHANGELOG, traceability.md, .env.example
- [ ] Known limitations acceptable

## Not yet done (pre-publish note: delete this section before the PR is opened)

- This pull request has NOT been created. The branch has NOT been pushed, and nothing has been sent to `origin`.
- Publishing waits for human approval at gate G8. No agent merges this pull request.
- Commands for the human to run later, after approval (not run by any agent):

```bash
git push -u origin feature/annual-salary-calculator
gh pr create --title "feat: add annual salary calculator from monthly salary" --body-file docs/pr-description.md --base main
```

- If `gh` is not installed or not authenticated, open the pull request manually with the same title and the body from `docs/pr-description.md`. The body already contains the AI-Assisted Pull Request section.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
