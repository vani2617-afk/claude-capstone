# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.0.0] - 2026-12-22

### Added

- Annual Salary Calculator page: enter a Monthly Salary and select Calculate Annual Salary to see the annual salary (Monthly Salary x 12).
- Annual salary shown with exactly two decimal places and comma thousands separators, for example 300,000.00.
- Five validation messages shown beside the field: required, not numeric, greater than 0, more than two decimal places, and cannot exceed 1,000,000.00.
- Results are exact to the cent for every valid monthly salary up to 1,000,000.00.
- An invalid submission clears the previous result; a valid submission clears the previous error message.
- Pressing Enter in the Monthly Salary field calculates the result.
- Results do not depend on the browser or operating system language setting.
- Developer tooling: a Node test suite (`node --test`) with unit, page, source-guard, asset, timing and story-acceptance tests.
- Real-DOM browser suite for calculation, messages, labels, ARIA and form submit, plus checks for no HTML injection, no storage, no uncaught errors on hostile input, and German-locale (FR-20) checks that run only when de-DE is applied.
- Browser runner (`run-salary-browser.js`) for Chrome or Edge: a default-locale run and a `--lang=de-DE` run, with a report of whether the locale was applied. Exit codes 0 to 4 report pass, test failure, bad input, timeout and no result.
- Each browser run has a 60-second limit. Temporary run folders in the git-ignored `.tmp-browser-run/` are removed afterwards, including stale folders older than 10 minutes.
- Story acceptance tests: story test cases TC01 to TC12 and acceptance criteria AC01, AC02, AC11 and AC12, checked against the story's exact message text.
- Timing test: 10,000-character inputs are checked against the 100 ms target.
- `package.json` with a `test` script, a Node 20 or later engine requirement and no runtime dependencies.
- `.env.example` with placeholder names only: `JIRA_PERSONAL_TOKEN` (SDLC tooling) and the commented `CLAUDE_PROJECT_DIR` (SDLC hooks). The calculator reads no variables.
- `.gitignore` excludes `.env`, `.env.*` (except `.env.example`) and `.tmp-browser-run/`.
- Agent pipeline configuration in `.claude/` (agents, skills, rules, commands and hooks), with hook regression tests and the static check `scripts/validate-sdlc-config.mjs`. Pipeline records are kept in `docs/` and `.sdlc/`.
- `README.md` with setup, usage, tests and project structure.

### Security

- Input and results are shown as plain text; no HTML is parsed from user input.
- The page makes no network requests and stores no data (no cookies, local storage, session storage or IndexedDB).
- A Content Security Policy restricts connections, form targets, base URLs and embedded objects.
- The calculator has no runtime dependencies.
- Browser runner works only inside its git-ignored `.tmp-browser-run/` folder. It validates run IDs and deletes only UUID-named folders it created (path containment).
- Runner output and error messages contain no absolute local paths, stack traces or tokens (tested).
