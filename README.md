# Annual Salary Calculator

A single-page, client-side web app. The user types a monthly salary and the page shows the annual salary (Monthly Salary x 12) with two decimal places and comma thousands separators.

The app runs entirely in the browser. It has no build step, no server, no runtime dependencies and no network calls.

## Setup

No installation is needed to use the app.

1. Clone or download this repository.
2. Open `index.html` in a desktop browser (Chrome, Edge, Firefox or Safari). Double-clicking the file or using File > Open is enough.

For running the tests, Node.js 20 or later is required (see `engines` in `package.json`). No `npm install` is needed because the project has no dependencies.

## Usage

1. Type a monthly salary into the **Monthly Salary** field.
2. Click **Calculate Annual Salary** (or press Enter in the field).
3. Read the annual salary below the button, or the error message beside the field.

Examples:

| Monthly Salary | Result shown |
|----------------|--------------|
| `25,000.00` | `300,000.00` |
| `5000.50` | `60,006.00` |
| `10,000` | `120,000.00` |
| `0.01` | `0.12` |
| `1,000,000.00` | `12,000,000.00` |

Errors and results are replaced on every submit. An invalid submit clears the previous result. A valid submit removes the previous error. The text in the field is never changed by the app.

## Validation rules

| Condition | Message shown |
|-----------|---------------|
| Empty or whitespace only | Monthly Salary is required. |
| Not a valid number (see syntax below) | Please enter a valid numeric salary. |
| More than two decimal places | Monthly Salary cannot have more than two decimal places. |
| Zero or negative | Monthly Salary must be greater than 0. |
| Greater than 1,000,000.00 | Monthly Salary cannot exceed 1,000,000.00. |

Limits: the minimum is 0.01 and the maximum is 1,000,000.00 (inclusive). When several rules fail, only one message is shown, using the order in the table above.

## Accepted input syntax

Leading and trailing whitespace is removed before checking. After that:

- An optional leading `-` (a negative value is then rejected by the "greater than 0" rule).
- Either digits without separators (`25000`, `007.50`, `0.5`), or comma-grouped digits where the first group has 1 to 3 digits, starts with 1 to 9, and each later group has exactly 3 digits (`25,000.00`, `1,000,000`).
- An optional full stop followed by one or more digits.

Rejected as not a valid number include: `+5000`, `.5`, `5.`, `1e3`, `25 000`, `5000,50`, `$5000`, `0x10`, `NaN`, `1,00,000`, `0,500`. The full rules are in `docs/requirements.md` (FR-11 and assumptions A-1 to A-6).

## Testing

### Unit tests (Node)

```
node --test
```

or `npm test`, which runs the same command. No browser is needed. Node.js 20 or later is required.

At the time of writing, 491 tests run and all pass. The suites are in `tests/`:

| Suite file | What it covers |
|------------|----------------|
| `salary.validate.test.js` | Validation rules, the five messages, their order and the accepted input syntax |
| `salary.format.test.js` | Result formatting (two decimals, comma thousands separators) and the calculation at the grouping thresholds |
| `salary.page.test.js` | Page wiring with fake DOM objects: messages written as text, error and result replaced on each submit |
| `salary.source-guard.test.js` | Checks on the source files: no forbidden APIs (for example `innerHTML`, `eval`, `fetch`, storage APIs, `Intl`, `toLocaleString`), no absolute local paths, the four Content Security Policy directives and the `package.json` contract |
| `salary.assets.test.js` | Text contrast of at least 4.5:1 for the error and result colours, and a combined page size under 100,000 bytes |
| `salary.runner-safety.test.js` | Browser runner helpers: run-folder containment, result-marker parsing and stale-folder cleanup |

### Browser tests (real DOM)

Real-DOM tests need a local Chrome or Edge executable. Pass its path as the only argument. Replace the placeholder with the path to your browser on your machine:

```
node run-salary-browser.js "<path-to-chrome-or-edge-executable>"
```

The runner is not part of `node --test` discovery and must be run separately. It works as follows:

- It copies the page files into a run folder under `.tmp-browser-run/`, which is git-ignored, and adds the browser suite to the copy. The project files are not changed.
- It runs the copy twice in headless mode: once with the browser's default locale and once with `--lang=de-DE`. The locale check runs only in the de-DE run.
- It stops any single run that takes longer than 60 seconds.
- It deletes its run folder after each run. Run folders left by an interrupted run and older than 10 minutes are deleted when the next run starts.

The browser suite checks the calculation and message scenarios from the scenario table, the label, button and ARIA wiring, that the entered text is kept, and that the form is submitted with `requestSubmit()`.

At the time of writing, the default-locale run has 123 scenarios and the de-DE run has 124. All of them pass on Chrome and Edge.

Exit codes:

| Exit code | Meaning |
|-----------|---------|
| `0` | Both runs pass every scenario |
| `1` | A scenario failed. The output names the run and the failed scenario IDs |
| `2` | The argument is not exactly one existing file, or the `salary.js` script tag in `index.html` is not found exactly once |
| `3` | A run exceeded the 60-second limit |
| `4` | The browser did not start, returned no valid result, or the runner hit an error |

If both runs fail, the exit code is the one from the first failing run.

## Project structure

```
index.html                     Page: Monthly Salary field, button, error and result areas
salary.js                      Validation, calculation and DOM wiring (classic script, no modules)
styles.css                     Page styling
package.json                   Project metadata and the test script (no dependencies)
run-salary-browser.js          Real-DOM test runner for Chrome or Edge
salary-browser-suite.js        Real-DOM test scenarios injected into the runner's copy of the page
tests/                         Node unit tests (run by node --test)
  salary.validate.test.js      Validation rules and messages
  salary.format.test.js        Result formatting and calculation
  salary.page.test.js          Page wiring with fake DOM objects
  salary.source-guard.test.js  Source checks: forbidden APIs, CSP, paths, package contract
  salary.assets.test.js        Colour contrast and page size
  salary.runner-safety.test.js Browser runner helpers
.tmp-browser-run/              Temporary run folders made by the browser runner (git-ignored)
.env.example                   Environment template (comments only; the app reads no variables)
.gitignore                     Files excluded from git (including .env)
docs/                          Requirements, architecture and pipeline documents
.claude/, .sdlc/, user-story/  Agent pipeline configuration, pipeline state and the source user story
CLAUDE.md                      Project instructions for the AI-assisted delivery pipeline
```

## Documentation

The `docs/` folder holds the approved requirements, the architecture and the review records. Start with [docs/requirements.md](docs/requirements.md).

## Configuration

The app has no configuration. It reads no environment variables and no config files. `.env.example` lists no variables and exists only as a template. If a variable is ever added, its name will be listed there with a placeholder value, and the real value will stay in a git-ignored `.env` file.

## Security and privacy

- User input and all messages are written with `textContent`. No HTML is parsed from user input, and `innerHTML` is not used.
- The page sends no data over the network. The Content Security Policy meta tag in `index.html` sets `connect-src 'none'` and `form-action 'none'`.
- The app does not store the entered salary. It uses no cookies, `localStorage`, `sessionStorage` or IndexedDB.
- No secrets, tokens or credentials are needed or stored.

## Status and known limitations

- The calculator page, its validation and calculation, the Node unit suites and the Chrome and Edge browser suite are in place. At the time of writing, all of them pass.
- Still to add (P2 and P3 items): a Node timing test for the 100 ms target (NFR-8); a de-DE locale precondition test (the de-DE run already reports `LOCALE-NOT-APPLIED` when the locale is not applied); browser security checks (no network requests and no page reload); a final scrub of the outputs; and an evidence run.
- The Enter key behaviour (FR-17) is checked in two ways. The test verifies the form structure and calls `requestSubmit()`. Real keyboard Enter and Tab behaviour is checked by hand. This is a documented deviation from a fully automated keyboard test (design review finding DR-19, option B).
- Timing (NFR-8) is not yet tested. The Node timing test is still to be added.
- Firefox and Safari are not tested automatically. Chrome and Edge are the automated browsers.
