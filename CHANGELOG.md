# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Calculator page (`index.html`, `styles.css`) with a Monthly Salary field, a Calculate Annual Salary button, an error area and a result area.
- Validation and calculation (`salary.js`): Annual Salary = Monthly Salary x 12, shown with two decimal places and comma thousands separators.
- The five validation messages defined in `docs/requirements.md`, section 5.
- Node unit test suites in `tests/` (`salary.validate`, `salary.format`, `salary.page`, `salary.source-guard`, `salary.assets`, `salary.runner-safety`, `salary.timing`, `salary.story-acceptance`), run with `node --test`.
- Node timing test (`tests/salary.timing.test.js`) for the 100 ms target on 10,000-character inputs (NFR-8).
- Story acceptance tests (`tests/salary.story-acceptance.test.js`, 15 tests): story test cases TC01 to TC12 and acceptance criteria AC01, AC02, AC11 and AC12, checked against the story's exact message text.
- Real-DOM browser suite (`salary-browser-suite.js`) with calculation, message, label, ARIA and form-submit checks, plus checks for no HTML injection, no storage, no uncaught errors on hostile input, and resource timing as supporting evidence only.
- FR-20 locale checks in the browser suite, which run only when the de-DE locale is applied.
- Browser runner (`run-salary-browser.js`) for Chrome or Edge: a default-locale run and a `--lang=de-DE` run, a report of whether the locale was applied, a 60-second limit per run, exit codes 0 to 4, and cleanup of its temporary run folders in the git-ignored `.tmp-browser-run/`, including stale folders older than 10 minutes.
- `package.json` with the `test` script and the Node 20 engine requirement. No runtime dependencies.
- `.env.example` with placeholder names only: `JIRA_PERSONAL_TOKEN` (SDLC tooling) and the commented `CLAUDE_PROJECT_DIR` (SDLC hooks). The calculator reads no variables. Also `.gitignore`, which excludes `.env`, `.env.*` (except `.env.example`) and `.tmp-browser-run/`.
- Agent pipeline configuration for AI-assisted delivery: agents, skills, rules, commands and hooks in `.claude/`, pipeline records in `docs/` and `.sdlc/`, the hook regression tests in `.claude/hooks/` and the static check `scripts/validate-sdlc-config.mjs`.
- `README.md` with setup, usage, tests and project structure.

### Security

- User input and all messages are written with `textContent`. No HTML is parsed from user input.
- No network calls, no storage (cookies, `localStorage`, `sessionStorage`, IndexedDB).
- Content Security Policy meta tag in `index.html` (`connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, `object-src 'none'`).
- Browser runner works only inside its git-ignored `.tmp-browser-run/` folder. It validates run IDs and deletes only UUID-named folders it created (path containment).
- Runner output and error messages contain no absolute local paths, stack traces or tokens (tested).
- `.gitignore` excludes `.env`, `.env.*` (except `.env.example`) and `.tmp-browser-run/`.
