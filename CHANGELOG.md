# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Calculator page (`index.html`, `styles.css`) with a Monthly Salary field, a Calculate Annual Salary button, an error area and a result area.
- Validation and calculation (`salary.js`): Annual Salary = Monthly Salary x 12, shown with two decimal places and comma thousands separators.
- The five validation messages defined in `docs/requirements.md`, section 5.
- Node unit tests (`tests/salary.runner-safety.test.js`), run with `node --test`.
- Real-DOM test runner spike (`run-salary-browser.js`, `salary-browser-suite.js`) for Chrome or Edge.
- `package.json` with the `test` script and the Node 20 engine requirement. No runtime dependencies.
- `.env.example` (comments only) and `.gitignore`.
- `README.md` with setup, usage, tests and project structure.

### Security

- User input and all messages are written with `textContent`. No HTML is parsed from user input.
- No network calls, no storage (cookies, `localStorage`, `sessionStorage`, IndexedDB).
- Content Security Policy meta tag in `index.html` (`connect-src 'none'`, `form-action 'none'`, `base-uri 'none'`, `object-src 'none'`).
