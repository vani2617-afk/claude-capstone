# Architecture — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/requirements.md v1   Version: 2   Status: Approved

## 1. Context & Goals

A one-page, client-side calculator. The user types a monthly salary, submits, and sees either `Annual Salary = Monthly Salary x 12` formatted as `#,##0.00`, or one validation message beside the field. There is no server, no storage, no build step and no runtime dependency. The page opens from the file system. The workspace holds no application code yet, so the layout follows the names fixed in `CLAUDE.md` and `.claude/rules/code.md`.

Top drivers:

| Driver | Why it shapes the design |
|--------|--------------------------|
| FR-11, FR-12 (strict syntax, one message by precedence) | One pure validator that returns exactly one outcome code. |
| FR-16 (no binary floating point) | Exact integer-cents arithmetic. No fractional `Number` ever exists. |
| FR-20 (locale independence) | Hand-written grouping. No `toLocaleString`, `Intl`, `parseFloat`. |
| NFR-4 (opens from `file://`, no build) | Classic script. ES module imports are blocked over `file://` in Chrome. |
| NFR-7 (Node tests plus real-DOM tests) | Logic is DOM-free and loadable by `node --test`. The UI layer is thin. |
| NFR-1, NFR-5 | `textContent` only. Fixed accessibility wiring in static markup. |
| NFR-6 (Chrome and Edge automated) | A dependency-free real-DOM runner that is proven by a spike before the suite is written (T12). |

## 2. Technology Choices

Assumptions made here (not blocking):

- AA-1: Node 20 or later is available for `node:test`. `package.json` declares `"engines": { "node": ">=20" }` (T14), so the version floor is recorded in the repository.
- AA-2: The result label wording is "Annual Salary:" (A-9).
- AA-3: Chrome or Edge is installed for the real-DOM run. Its path is passed on the command line.

| # | Concern | Options considered | Decision | Rationale (FR/NFR ids) |
|---|---------|--------------------|----------|------------------------|
| T1 | How logic is shared between the browser (`file://`) and `node --test` | (a) Classic script, IIFE, with a conditional `module.exports` at the bottom. (b) ES module with `<script type="module">`. (c) Two copies (`.js` and `.mjs`). (d) Inline script in `index.html`. (e) Plain browser-only script loaded in Node through `vm.runInNewContext` with a sandbox. | (a) | (b) is blocked by Chrome over `file://` (origin `null`), which breaks NFR-4 and NFR-6. (c) duplicates rules and breaks DRY. (d) cannot be required from Node, so NFR-7 fails. (e) works but needs sandbox plumbing in every test file. (a) needs about 3 lines, creates no browser global, and tests just `require('../salary.js')`. Deviation: `.claude/rules/code.md` calls `src/` ES-module JavaScript. Only the "ES modules" part is waived here, because of the `file://` limit. All other `code.md` rules still apply (camelCase names, UPPER_SNAKE_CASE constants, `const` by default, JSDoc one-liners on exported members, no new globals). No `"type": "module"` may be set in any `package.json`. |
| T2 | File split | (a) One `salary.js` with two strictly separated components. (b) `salary.js` (logic) plus `salary-ui.js` (DOM). (c) One file per function group. | (a) | Requirements section 7 and `CLAUDE.md` fix the shipped files as `index.html`, `salary.js`, `styles.css`. A second script is a layout change nobody asked for. Separation is kept inside the file: `SalaryCalculator` never references `document`, and `SalaryPage` receives its root by injection. If the file grows past about 250 lines, splitting into (b) is a mechanical change. |
| T3 | Exact arithmetic (FR-4, FR-16) | (A) Integer cents held in `Number`; digit strings are parsed to cents only after the range check. (B) `BigInt` cents. (C) Pure decimal-string multiplication with carry loops. (D) `Number` with `Math.round(x * 100)` or `toFixed`. (E) A decimal library. | (A) | After validation the largest monthly value is 100,000,000 cents and the annual value is 1,200,000,000 cents. Both are far below 2^53, so integer `Number` arithmetic is exact and no fractional value ever exists. (B) is also exact, but the range is bounded, so it adds a type and a browser-version floor for nothing. (B) is used in tests only, as an independent oracle (section 9). (C) has the most code and the most bug surface. (D) is binary floating point and violates FR-16 (for example `1.15 * 12` is `13.799999999999999`). (E) violates NFR-4. |
| T4 | Parsing and validating the text (FR-7 to FR-12) | (a) One anchored regex for FR-11 syntax, then string checks for decimals, zero and range. (b) Hand-written character-loop parser. (c) `Number()` or `parseFloat`. | (a) | The regex maps one-to-one to FR-11 and is linear in input length (NFR-8, 10,000 characters). (b) is more code with no gain. (c) accepts `1e3`, `0x10`, `Infinity` and rejects `25,000.00`, so it contradicts FR-11, and it is float-based. |
| T5 | Large input handling (SC-30, SC-35, SC-47) | (a) Compare integer-digit length first (more than 7 digits after stripping leading zeros means too large); convert to `Number` only values of 7 digits or fewer. (b) Convert everything to `BigInt` and compare. | (a) | No huge numeric conversion, no exception path (NFR-3, NFR-9), and every converted value is a safe integer. |
| T6 | Result formatting (FR-5, FR-20) | (a) Integer cents to string, `padStart(3, '0')`, split the last two characters as the fraction, group the integer part with a regex on the digit string. (b) `toLocaleString('en-US')`. (c) `Intl.NumberFormat('en-US')`. (d) `toFixed(2)` plus regex. | (a) | (b) and (c) take a float and depend on the ICU build and runtime. FR-20 and FR-16 forbid that. (d) needs a float. (a) uses string operations only and has no division. |
| T7 | Submit handling (FR-2, FR-17, NFR-5) | (a) `<form>` with `<button type="submit">`; one `submit` listener that calls `preventDefault`. (b) Button `click` listener plus `keydown` Enter listener on the input. (c) Button `click` listener only. | (a) | Enter in a single-line text field triggers implicit submission by the browser, so FR-17 ("exactly as if clicked") holds by construction with one code path. Enter and Space on the button and Tab order (NFR-5) come free. (b) duplicates the trigger and must handle IME composition. (c) fails FR-17. How this is evidenced in tests is decided in T15. |
| T8 | Input control (FR-3) | (a) `<input type="text">` with no `maxlength`, no `pattern`, no `required`, `autocomplete="off"`. (b) `type="number"`. | (a) | FR-3 requires arbitrary text to be typable and FR-11 owns the syntax. `type="number"` blocks or blanks values such as `abc` and `25,000.00`, and exposes a locale-dependent value. The form has `novalidate` so no native bubbles compete with the defined messages. The input has no `name`, so nothing is added to the URL if scripting fails (NFR-2). |
| T9 | Error and result wiring (NFR-5, FR-13, FR-21) | (a) One permanent, empty `<p id="salary-error" role="alert">` immediately after the input; its text is replaced on each submit. (b) Create and remove an error element each time. (c) `aria-live="polite"` instead of `role="alert"`. (d) Move focus to the error. | (a) | A region that already exists in the DOM is announced reliably when its text changes. Replacing text (not appending) guarantees one message (FR-21, FR-22). It is never `display:none` while empty, because toggling visibility on a live region is unreliable in some screen readers. (b) churns the DOM and loses the `aria-describedby` target. (c) is weaker than the `role=alert` the NFR names. (d) conflicts with A-12 (focus not moved). |
| T10 | Result element | (a) `<output id="annual-salary" for="monthly-salary" aria-labelledby="result-label">` (implicit `role=status`) with a sibling label span that is `hidden` until a result exists. (b) `<div aria-live>`. | (a) | Semantic element for a calculation result. The value element holds only the formatted value, so tests compare its `textContent` to `120,000.00` exactly, and it is empty at load and after an invalid submit (FR-14, FR-19). `aria-labelledby` points at the label span so an announcement reads "Annual Salary: 120,000.00" (a hidden element can still name another element). |
| T11 | State management | (a) No state model; the DOM is the only state and `render` is idempotent. (b) A central state object plus a render loop. | (a) | The page has one input and two output regions. Rendering the latest outcome overwrites everything, which gives FR-14, FR-15, FR-21 and FR-22 with no extra code. |
| T12 | Real-DOM test runner without dependencies (NFR-6, NFR-7) | (a) `run-salary-browser.js` copies the page files into a fresh, gitignored directory inside the workspace, injects the suite as one extra `<script>` in the copy of `index.html`, spawns the given Chrome or Edge headless with an argument array, and reads results from `--dump-dom`. (b) Harness page in the temp directory that loads the real `index.html` in an iframe. (c) Drive the browser over the DevTools Protocol with Node's built-in `WebSocket` (Node 22 and later). (d) Selenium or Puppeteer. | (a) | (a) keeps the page and the suite in one document, so there is no cross-frame or cross-directory `file://` access and no `--allow-file-access-from-files` flag. The copy of `index.html` differs from the real one only by the injected script tag, and the runner fails if the injection point is not found exactly once. The real `index.html` markup is covered by source-guard tests (section 9). (b) depends on cross-directory frame access over `file://` that Chrome and Edge may block, so it is dropped. (c) is more code and needs a newer Node. (d) adds a dependency, which NFR-4 and `.claude/rules/testing.md` rule out. (a) uses only `child_process.spawn`. A spike proves (a) before the suite is written (section 9). Details in section 9. |
| T13 | Content-Security-Policy meta tag (NFR-2, NFR-1) | (a) One minimal policy: `connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`, with no `script-src` or `style-src`. (b) A full policy with `default-src 'self'`. (c) No policy. | (a) | The four directives do not restrict loading `salary.js` or `styles.css`, so they carry no `file://` loading risk (NFR-4, NFR-6). They add defence in depth for NFR-2: `fetch`, XHR, WebSocket and beacon are blocked by the browser, and a form submission is blocked if scripting fails (RK-9). (b) is rejected because `'self'` behaves differently over `file://` across browsers and could stop the script loading. (c) is rejected because (a) costs one tag and one source-guard assertion. The policy is a meta tag in `<head>`. The source guard asserts the exact four directives and the absence of `script-src`, `style-src` and `default-src` (section 9). |
| T14 | Package manifest (NFR-4, NFR-7) | (a) `package.json` required: private, `"scripts": { "test": "node --test" }`, no `dependencies`, no `devDependencies`, no `"type"`, `"engines": { "node": ">=20" }`. (b) No manifest. (c) Manifest plus a generated lock file. | (a) | `.claude/rules/testing.md` says tests run with `npm test`, so a manifest is needed. `engines` records the Node floor (AA-1). (c) adds a lock file that pins nothing, because there are no dependencies. Audit evidence: there are no dependencies and no lock file, so `npm audit` is not applicable. The verification report records that reason (`security.md` audit rule). |
| T15 | Evidence for Enter submit and Tab order (FR-17, NFR-5, SC-78) | (a) Synthetic `KeyboardEvent` dispatched by the suite. (b) Structural checks plus `requestSubmit()`, with real keyboard Enter and Tab recorded as a manual check. (c) DevTools Protocol `Input.dispatchKeyEvent` for trusted key events (needs `WebSocket`, see T12 (c)). | (b) PROVISIONAL, to be confirmed by the human at the gate | (a) is misleading: untrusted events do not run the browser's default action, so Enter would not submit and the test would prove nothing. (c) would give real keystrokes but needs a newer Node and much more runner code. (b) is honest and cheap. Structural checks: the input belongs to the form, the form has exactly one `type="submit"` control, no `keydown`, `keypress` or `keyup` handler exists in `salary.js` (source guard), and `input` precedes `button` in document order with no `tabindex` anywhere. `requestSubmit()` proves that exactly one `submit` event renders the outcome and the page does not reload. Real keyboard Enter and Tab are listed as a manual check, or as "not run" in the verification report. See RK-13 for the effect on the NFR-6 target. |

## 3. Component Diagram

Dependencies point inward: UI to logic. `SalaryCalculator` depends on nothing.

```mermaid
flowchart LR
  subgraph Shipped["Shipped files, opened from file system"]
    HTML["index.html (markup, ids, ARIA wiring, CSP meta)"]
    CSS["styles.css"]
    subgraph JS["salary.js (one classic script)"]
      PAGE["SalaryPage (mount, submit handler, render)"]
      CALC["SalaryCalculator (validate, cents math, format, MESSAGES)"]
    end
  end
  PKG["package.json (npm test, engines, no dependencies)"]
  HTML -->|loads| JS
  HTML -->|links| CSS
  PAGE -->|calls| CALC

  subgraph Tests["Tests, not shipped"]
    UNIT["tests/*.test.js (node --test)"]
    SUITE["salary-browser-suite.js"]
    RUNNER["run-salary-browser.js"]
    TMP[".tmp-browser-run/ (gitignored copy of the page plus injected suite)"]
  end
  PKG -->|npm test runs| UNIT
  UNIT -->|require| CALC
  UNIT -->|mount with stub root| PAGE
  UNIT -->|reads text of| HTML
  UNIT -->|reads text of| CSS
  RUNNER -->|copies page files, injects suite| TMP
  RUNNER -->|spawns headless browser| BROWSER["Chrome or Edge"]
  BROWSER -->|loads| TMP
  TMP -->|includes| SUITE
```

## 4. Components & Responsibilities

Component names equal the names used in code and in the test files. Section 12 is the authoritative requirement map. The "Covers" column below is derived from it and must agree with it.

| Component | Responsibility (one sentence) | Inputs | Outputs | Covers (FR/NFR) |
|-----------|-------------------------------|--------|---------|-----------------|
| `index.html` | Static page structure: title, heading, label, input, error region, button, result, with fixed ids, ARIA attributes and the CSP meta tag. | None | DOM described in section 6 | FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5 |
| `styles.css` | Readable layout; error and result colours (named custom properties) with at least 4.5:1 contrast; invalid look keyed to `aria-invalid="true"`. | None | Presentation only | FR-13 (visual adjacency), NFR-4, NFR-11 |
| `SalaryCalculator` | Turn the typed text into either the formatted annual salary or exactly one error outcome, using exact integer arithmetic. | `text` (any value; non-strings handled) | `Outcome` (section 6) | FR-4 to FR-12, FR-16, FR-20, NFR-3, NFR-4, NFR-8, NFR-9, NFR-10, NFR-12 |
| `SalaryPage` | Bind the form to `SalaryCalculator` and render the latest outcome with text-only DOM APIs. | `root` (anything with `getElementById`) | DOM updates | FR-13, FR-14, FR-15, FR-17, FR-18, FR-19, FR-21, FR-22, NFR-1, NFR-2, NFR-4, NFR-5, NFR-12 |
| `package.json` | Declare `npm test`, the Node floor and the absence of dependencies. | None | Manifest | NFR-4, NFR-7 |
| `tests/*.test.js` | Offline checks of `SalaryCalculator`, of `SalaryPage` with stub elements, of the static files (source guards, contrast, page weight) and of the timing of a 10,000-character input. | Source files, tables of inputs | Pass or fail | NFR-7 and every FR/NFR they test (section 9): FR-1 to FR-5, FR-13, FR-16 to FR-20, NFR-1, NFR-2, NFR-4, NFR-5, NFR-8 to NFR-12 and all of FR-4 to FR-12 |
| `salary-browser-suite.js` | Run the SC scenarios against the real page in a real browser, synchronously, and write marked JSON results into the page. | Live `document` | Result element with unique markers | FR-1 to FR-3, FR-13 to FR-15, FR-17 to FR-20, FR-21, FR-22, NFR-1, NFR-2, NFR-5, NFR-6, NFR-8 |
| `run-salary-browser.js` | Copy the page into a gitignored workspace directory, inject the suite, launch the browser headless, collect the marked results, exit non-zero on any failure, timeout or missing result, and clean up. | Browser executable path (CLI arg) | Console summary, exit code | FR-20 (`de-DE` run), NFR-6, NFR-7, NFR-12 |

`SalaryCalculator` and `SalaryPage` are frozen namespace objects (`Object.freeze({ ... })`), not classes and not constructors. They are created inside the one IIFE in `salary.js`.

Export shape (the only one; tests and the traceability matrix rely on it):

```js
module.exports = {
  SalaryCalculator: Object.freeze({
    calculateAnnualSalary, validateMonthlySalary, formatCents,
    MESSAGES, MAX_MONTHLY_CENTS, ANNUAL_FACTOR,
  }),
  SalaryPage: Object.freeze({ mount }),
};
```

Tests use `const { SalaryCalculator, SalaryPage } = require('../salary.js')`. `MESSAGES` is also frozen. Internal helpers (`SYNTAX`, `IDS`, `render`) are not exported.

`SalaryCalculator` public surface:

| Member | Contract |
|--------|----------|
| `calculateAnnualSalary(text)` | Total function. Never throws. Returns `Outcome`. |
| `validateMonthlySalary(text)` | Returns `{ ok: true, cents }` or `{ ok: false, code }`. |
| `formatCents(cents)` | Returns `#,##0.00` text for a non-negative safe integer. Behaviour outside that precondition is undefined. `calculateAnnualSalary` never calls it with such a value (largest argument is 1,200,000,000). |
| `MESSAGES` | Frozen map from error code to exact message text. The single owner of message strings (DRY, NFR-10). |
| `MAX_MONTHLY_CENTS`, `ANNUAL_FACTOR` | `100000000` and `12`. Single owners of the limits. |

`SalaryPage` public surface: `mount(root)` returns `true` when every required element is found and `false` when any is missing (no throw). `render(outcome)` is a closure inside `mount` over the elements it looked up. It is not exported and is reachable in tests only through `mount` and the submit listener.

### 4.1 Validation algorithm (`validateMonthlySalary`)

Each step returns on first failure, which yields the FR-12 precedence by construction.

1. If `text` is `null` or `undefined`, return `REQUIRED`. If it is any other non-string, return `NOT_NUMERIC`. Otherwise `trimmed = text.trim()` (A-2). If `trimmed` is empty, return `REQUIRED`. `trim()` also removes no-break space, U+FEFF and other Unicode separators. That is consistent with A-2 ("whitespace") and is accepted (RK-3). Characters inside the text are still held to the ASCII rule in step 2.
2. Match `SYNTAX = /^(-)?(?:([0-9]+)|([1-9][0-9]{0,2}(?:,[0-9]{3})+))(?:\.([0-9]+))?$/`. No match returns `NOT_NUMERIC`. The pattern uses `[0-9]`, not `\d`, so the ASCII rule is explicit. It has no nested quantifiers, so matching is linear.
3. `fraction = m[4] || ''`. If `fraction.length > 2`, return `TOO_MANY_DECIMALS` (A-5: counted as typed).
4. `whole = (m[2] || m[3]).replace(/,/g, '').replace(/^0+/, '')`. The value is zero when `whole === ''` and `/^0*$/.test(fraction)` is true (the empty fraction counts as all zeros). If `m[1]` (a minus sign) is present or the value is zero, return `NOT_POSITIVE`. Every syntactically valid negative number, including `-0`, ends here, so `-1000000.01` reports "greater than 0" (SC-32).
5. If `whole.length > 7`, return `TOO_LARGE` (T5). Otherwise `cents = Number(whole || '0') * 100 + Number((fraction + '00').slice(0, 2))`. If `cents > MAX_MONTHLY_CENTS`, return `TOO_LARGE`.
6. Return `{ ok: true, cents }`.

Testable invariant: for every valid case, `Number.isSafeInteger(result.cents)` is true and `result.cents` is at most 100,000,000. The annual text equals an independent oracle computed with `BigInt` in the test only (section 9).

`calculateAnnualSalary` then computes `annual = cents * ANNUAL_FACTOR` and `formatCents(annual)`.

`formatCents(c)`: `s = String(c).padStart(3, '0')`; `whole = s.slice(0, -2)`; `fraction = s.slice(-2)`; group `whole` with `whole.replace(/\B(?=(?:[0-9]{3})+$)/g, ',')`; return `whole + '.' + fraction`. This has no division, no `toFixed`, no locale call.

### 4.2 Page behaviour (`SalaryPage`)

`mount(root)`:

1. Looks up the five elements by id (ids live in one `IDS` constant): form, input, error region, result value, result label.
2. If the form exists, adds exactly one `submit` listener to it, even when another element is missing. The listener's first action is `event.preventDefault()` (no reload, FR-17). If any other element is missing, the listener does nothing more, so a broken page stays inert instead of reloading and losing the typed text.
3. Returns `true` when all five elements exist, otherwise `false`. If the form itself is missing there is nothing to bind and the browser has no form to submit.

When all elements exist the listener continues:

1. `outcome = calculateAnnualSalary(input.value)`. The input is read and never written (FR-18). Focus is never moved (A-12).
2. `render(outcome)`.

`render(outcome)` is a closure inside `mount`. It is idempotent and overwrites everything, so repeated or consecutive submits show only the latest outcome (FR-21, FR-22). The result area is `#annual-salary` and the error area is `#salary-error` (section 6). `#result-label` is hidden static text outside both.

| Outcome | `#salary-error` | input `aria-invalid` | `#annual-salary` | `#result-label` |
|---------|-----------------|----------------------|------------------|-----------------|
| Failure | `textContent = message` | set to `"true"` | `textContent = ''` | `hidden = true` |
| Success | `textContent = ''` | attribute removed | `textContent = annual` | `hidden = false` |

No `try/catch` is added. `calculateAnnualSalary` is total, and tests prove that over a table of inputs (NFR-3). A catch would need a sixth message the requirements do not define.

The bootstrap at the bottom of `salary.js` is: export under CommonJS when `module` exists; call `SalaryPage.mount(document)` when `document` exists. The script tag is at the end of `<body>`, so the elements exist. Node has no `document`, so requiring the file has no side effects. No browser globals are created, because everything lives inside the IIFE.

## 5. Data Flow

```mermaid
sequenceDiagram
  actor U as User
  participant F as form (index.html)
  participant P as SalaryPage
  participant C as SalaryCalculator
  participant D as DOM regions

  U->>F: click button, or press Enter in the input
  F->>P: submit event
  P->>P: preventDefault
  P->>C: calculateAnnualSalary(input.value)
  alt text empty after trim
    C-->>P: ok false, REQUIRED, message
  else syntax not FR-11
    C-->>P: ok false, NOT_NUMERIC, message
  else more than two decimals
    C-->>P: ok false, TOO_MANY_DECIMALS, message
  else zero or negative
    C-->>P: ok false, NOT_POSITIVE, message
  else above 1,000,000.00
    C-->>P: ok false, TOO_LARGE, message
  else valid
    C->>C: cents x 12, then format with string operations
    C-->>P: ok true, annual text
  end
  alt failure
    P->>D: error text set, aria-invalid true, result emptied, label hidden
  else success
    P->>D: error emptied, aria-invalid removed, result text set, label shown
  end
  Note over P,D: input text and focus are never touched
```

Main flow: the user submits, the page reads the text, the calculator returns one outcome, and the page overwrites the three output areas.

Failure flows:

| Failure | Detection | What the user sees | State afterwards | Recovery |
|---------|-----------|--------------------|------------------|----------|
| Empty or whitespace-only input | Step 1 | "Monthly Salary is required." | Result emptied, input unchanged | Type a value and submit again |
| Not numeric per FR-11 (letters, `+5`, `1e3`, `5,00`, non-ASCII digits, HTML text) | Step 2 | "Please enter a valid numeric salary." | Same | Same |
| More than two decimals | Step 3 | "Monthly Salary cannot have more than two decimal places." | Same | Same |
| Zero or negative | Step 4 | "Monthly Salary must be greater than 0." | Same | Same |
| Above 1,000,000.00, including 400 or 10,000 digits | Step 5 | "Monthly Salary cannot exceed 1,000,000.00." | Same | Same |
| Another required element missing, form present | `mount` returns `false`; the listener still calls `preventDefault` | Nothing changes; the page does not reload and the typed text stays | No state change | Fix the markup. The browser suite and the stub test fail on this case |
| Form element missing | `mount` returns `false`; no listener | Nothing to submit | No state | Fix the markup. The browser suite fails on this case |
| API failure, missing file | Not applicable (NFR-9): no network, no file access in the page | None | None | None |
| Partial data / `Not Found` | The page has no data sources (requirements section 5). The `Not Found` marker applies only to project documents. | None | None | None |

Test-runner failure flows (`run-salary-browser.js`, not part of the page):

| Failure | Detection | Result | Cleanup |
|---------|-----------|--------|---------|
| CLI argument missing, not one argument, or not a regular file | Argument check before anything is created | Exit 2 with a short message; the path is not printed | Nothing created |
| Injection point for the suite not found exactly once | Check while writing the copy of `index.html` | Exit 2 | Temp directory removed in `finally` |
| Browser hangs | Hard timeout (default 60 s) | `child.kill()`, exit 3 | `finally` |
| Browser exits without a result marker, or the JSON is invalid | Marker search on the dumped DOM | Exit 4 (a zero exit code from the browser is not treated as success) | `finally` |
| Result marker present but `passed` is not equal to `total`, or any scenario failed | JSON check | Exit 1 with failing scenario ids | `finally` |
| Temp directory locked (Windows) | `fs.rmSync` error | Retry with `maxRetries` and `retryDelay`; if it still fails, print a short warning without the path and keep the exit code of the run | n/a |

Editing the field after an error does not clear anything until the next submit (A-7, SC-76), because there is no `input` listener.

## 6. Data Model / File Formats

`Outcome` (returned by `calculateAnnualSalary`):

| Shape | Fields |
|-------|--------|
| Success | `{ ok: true, annual: string }` where `annual` matches `^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$` |
| Failure | `{ ok: false, code: string, message: string }` |

Error codes and messages (the only text sources, FR-6 to FR-10, NFR-10):

| Code | Message (exact) |
|------|-----------------|
| `REQUIRED` | Monthly Salary is required. |
| `NOT_NUMERIC` | Please enter a valid numeric salary. |
| `TOO_MANY_DECIMALS` | Monthly Salary cannot have more than two decimal places. |
| `NOT_POSITIVE` | Monthly Salary must be greater than 0. |
| `TOO_LARGE` | Monthly Salary cannot exceed 1,000,000.00. |

DOM contract between `index.html` and `SalaryPage`, with the accessibility wiring (NFR-5):

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy"
        content="connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'">
  <title>Annual Salary Calculator</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main>
    <h1>Annual Salary Calculator</h1>
    <form id="salary-form" novalidate>
      <div class="field">
        <label for="monthly-salary">Monthly Salary</label>
        <input id="monthly-salary" type="text" autocomplete="off"
               aria-describedby="salary-error">
        <p id="salary-error" class="error" role="alert"></p>
      </div>
      <button type="submit">Calculate Annual Salary</button>
    </form>
    <p class="result">
      <span id="result-label" hidden>Annual Salary:</span>
      <output id="annual-salary" for="monthly-salary" aria-labelledby="result-label"></output>
    </p>
  </main>
  <script src="salary.js"></script>
</body>
</html>
```

Definitions used by the requirements, the tests and the traceability matrix:

- The "result area" (FR-14, FR-15, FR-19) is `#annual-salary`.
- The "error area" (FR-13, FR-19, FR-21) is `#salary-error`.
- `#result-label` is hidden static text outside both. Its text is never rewritten. Only its `hidden` attribute changes. Tests assert on `#annual-salary` and `#salary-error`, never on the `<p class="result">` container, whose `textContent` includes the label.

| Requirement | How the markup meets it |
|-------------|-------------------------|
| FR-1, NFR-5 | `label for` equals the input `id`. The label text is exactly "Monthly Salary". |
| FR-13 | `#salary-error` is the next sibling of the input inside `.field`. No focusable element lies between them. |
| NFR-5 | `aria-describedby` always points at `#salary-error`. `role="alert"` makes the region announce on change. `aria-invalid="true"` is set only during an error and the attribute is removed otherwise. The page has a `<title>`, one `<main>` and one `<h1>`. |
| FR-19 | `#salary-error` and `#annual-salary` are empty at load. `#result-label` is `hidden`. |
| FR-2, FR-17 | One `type="submit"` button with the exact label, inside the form that contains the single text input. Tab order is input, then button, with no `tabindex` attribute anywhere. |
| A-9 | The result label wording is "Annual Salary:" in `#result-label`. It sits outside the value element, so the value element's text is exactly the formatted number. The words "Annual Salary" also appear in the `<title>`, the `<h1>` ("Annual Salary Calculator") and the button ("Calculate Annual Salary"). The `<h1>` text must not equal the button label, so tests and the browser suite select by id and by control type, never by visible text (RK-6). |
| NFR-2 | No `name` on the input, no external URLs, no storage calls. The CSP meta tag (T13) blocks network calls and form submission. |
| NFR-4 | The only external references are the relative `styles.css` and `salary.js`. |

`styles.css` contract for the contrast test (NFR-11): `:root` defines `--color-error-text`, `--color-error-bg`, `--color-result-text` and `--color-result-bg` as six-digit hex colours. The `.error` and `.result` rules use them through `var(...)` for `color` and `background-color`. The other colour values in the file are free.

`package.json` contract (T14): `"private": true`, `"scripts": { "test": "node --test" }`, `"engines": { "node": ">=20" }`, no `dependencies`, no `devDependencies`, no `"type"` field.

The test runner writes a temporary directory `.tmp-browser-run/<unique id>/` inside the workspace. It holds copies of `index.html` (with one injected `<script src="salary-browser-suite.js" data-nonce="...">` tag after the `salary.js` tag), `salary.js`, `styles.css`, `salary-browser-suite.js`, and a `profile/` browser profile directory. The suite writes its result as `<pre id="suite-result">` with the content:

```text
SUITE-RESULT-START:<nonce>
{"total": <n>, "passed": <n>, "failed": [ { "id": "<scenario id>" } ]}
SUITE-RESULT-END:<nonce>
```

The runner generates the nonce with `crypto.randomUUID()` for each run and passes it through the `data-nonce` attribute. The suite reads it from `document.currentScript`.

## 7. Error Handling Strategy

- Validation failures are values, not exceptions. They are returned as `Outcome` objects with one of five fixed messages.
- `calculateAnnualSalary` is a total function. Non-string input, 10,000-character input and `<script>` text all end in a defined message (NFR-3, NFR-9).
- Messages are constants. They never include the user's text, a stack trace or a path (NFR-12), so they cannot be a vector for injected text.
- `mount` failure (missing element) returns `false` and does not throw. If the form exists, the submit listener still calls `preventDefault`, so the page is inert and does not reload (DR-5). A broken page produces no console error. The browser suite and the stub test assert that binding succeeded and that this inert path holds.
- No network or file access exists in the page, so retries, timeouts and idempotency do not apply to it (NFR-9). Nothing is persisted, so there is no read or write failure path.
- `run-salary-browser.js` has its own failure handling (section 5 runner table): a hard timeout with `child.kill()`, a non-zero exit when no result marker is found, a check that `passed` equals `total`, and cleanup in `finally`.
- `run-salary-browser.js` prints scenario ids, pass and fail counts and exit reasons. It prints no absolute local paths, such as the browser path, the workspace path or the temp directory (NFR-12).

## 8. Security Considerations

| Concern | Design response | Requirement |
|---------|-----------------|-------------|
| HTML or script injection from typed text | Only `textContent` and `setAttribute` with fixed values. No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` or `new Function`. The typed value is never written to the DOM at all. A source-guard test searches `salary.js` and `index.html` for these names, as tokens in comment-stripped code (section 9). | NFR-1 |
| Data leaving the page | No `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, forms with an action or a `name` on the input. No storage, cookies or IndexedDB. The CSP meta tag (`connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`, T13) makes the browser enforce the first of these. The source guard checks the names and the exact policy. The browser suite checks that localStorage and sessionStorage are empty and that no new resource entry appears after submits. | NFR-2, NFR-9 |
| Untrusted input | Validated at the single boundary `validateMonthlySalary`. The regex is linear, so there is no regex denial of service. Huge digit strings are never converted to numbers (T5). | NFR-3, NFR-8 |
| Secrets | None needed. No environment variables are used, so `.env.example` has nothing to list. No tokens or credentials appear in code, tests or documents. | NFR-2, NFR-12 |
| Dependencies | No runtime dependencies and no dev dependencies. Node built-ins only (`node:test`, `node:assert/strict`, `node:fs`, `node:path`, `node:url`, `node:crypto`, `node:child_process`). There is no lock file, so `npm audit` is not applicable. The verification report records that reason (T14). | NFR-4 |
| Test runner shell safety | `run-salary-browser.js` starts the browser with `spawn(executable, argsArray, { shell: false })`. It never concatenates input into a command string. It resolves the single CLI argument and requires a regular file. The file URL is built with `url.pathToFileURL`, not by string concatenation. | `security.md` |
| Test runner file scope | The runner writes only inside the workspace, in `.tmp-browser-run/<unique id>/`. The directory is in `.gitignore` and is removed in `finally` with retries. The runner checks that the resolved temp path stays inside the workspace before writing. The OS temp directory is not used (DR-4). The temp path is never printed. | `security.md` |
| Least privilege | The page has no privileged API use. The browser is started with a throw-away profile directory inside the temp directory. No `--no-sandbox` flag is used, and none may be added. `--allow-file-access-from-files` is not needed and is not used, because the page and the suite are in the same directory and the same document (T12). If a browser cannot start with its sandbox, the runner reports a start failure and the case is recorded as not run. | NFR-2 |
| Output scrubbing | Messages are constants. Documents and runner output contain no absolute local paths. A search over the output and docs is part of verification. | NFR-12 |

## 9. Testing Strategy

What is injectable (the test seams):

| Seam | Injected through | Why it exists |
|------|------------------|---------------|
| Input text | Argument of `calculateAnnualSalary` / `validateMonthlySalary` | Pure functions with no globals, no clock and no locale. |
| DOM | `mount(root)`. A stub `root` with `getElementById` returns stub elements that record `textContent`, `hidden`, `setAttribute`, `removeAttribute` and `addEventListener`. The test fires the recorded `submit` listener with a stub event that records `preventDefault`. | Node tests can check the render rules (FR-14, FR-15, FR-21, FR-22, NFR-5 attributes, FR-18 never writing the input) without a browser. `render` is not exported and is reached through the listener. |
| Browser locale | Runner flag `--lang=de-DE` for a second run | FR-20 in a real engine. |

First task in the test plan: the runner spike. Before any suite scenario is written, the implementer builds the smallest `run-salary-browser.js` (copy, inject, spawn, read marker, clean up) with one trivial scenario: at load `#salary-error` and `#annual-salary` are empty, then `120,000.00` appears after setting the input to `10000` and calling `requestSubmit()`. Exit criterion, recorded in the plan:

1. Marker found in `--dump-dom` output and exit code 0 on Chrome and on Edge, once with the default locale and once with `--lang=de-DE`.
2. Exit code non-zero when the scenario is made to fail, when the browser is killed by the timeout, and when the injected tag is removed.
3. The temp directory is gone after each run, and the CSP meta tag does not stop the page, the suite or `requestSubmit()`.

If `--dump-dom` does not return the marker on a browser, the in-design fallback with the same contract is to run the browser with `--enable-logging=stderr`, have the suite also call `console.log` with the marked block, and read stderr. If neither works on a browser, the human is told and NFR-6 for that browser is reported as not run. The suite is written only after the spike passes (RK-1).

Test levels:

| Level | File | Runs with | Checks |
|-------|------|-----------|--------|
| Unit: validation and arithmetic | `tests/salary.validate.test.js` | `node --test` | All SC-01 to SC-69 inputs as table-driven cases. Messages and precedence (FR-6 to FR-12). The FR-16 pairs. For every valid case `Number.isSafeInteger(result.cents)` is true, and the annual text equals an independent oracle computed with `BigInt` in the test only (FR-4, FR-16). At least 30 invalid and 10 valid inputs without an exception (NFR-3). A 400-digit and a 10,000-digit input finish quickly (SC-30, SC-47). String equality on the five messages (NFR-10). `" 25000"` is accepted and trimmed (RK-3, A-2). Timing: `performance.now()` around `calculateAnnualSalary` on a 10,000-character input, best of five runs, bound 100 ms (NFR-8, SC-47). |
| Unit: formatting | `tests/salary.format.test.js` | `node --test` | Grouping thresholds (`0.12`, `1,200.00`, `12,000,000.00`), two decimals always (FR-5). FR-20: one test spawns a child `node` process (argument array, fixed script text, no user input) with `LANG`, `LC_ALL` set to `de_DE.UTF-8` and checks the same outputs. Changing `process.env` inside the running process does not change the ICU locale, so this child-process check is supporting evidence only. The primary FR-20 evidence is the source guard (no `toLocaleString`, `Intl`) and the browser `de-DE` run. |
| Unit: page rendering with stubs | `tests/salary.page.test.js` | `node --test` | Failure then success then failure sequences (SC-70 to SC-74, SC-77). Exactly one message after repeats. `aria-invalid` set and removed. Result emptied on failure. The input value never written. `preventDefault` called. `mount` returns `false` for a missing element. Form present with the error element missing: `mount` returns `false`, a listener is bound, `preventDefault` is still called, nothing is rendered (DR-5). Form missing: `mount` returns `false`, no listener. |
| Source guards | `tests/salary.source-guard.test.js` | `node --test` | Reads the text of `salary.js` and `index.html`. Method: strip `/* */` blocks and `//` line comments (a `//` starts a comment only at line start or after whitespace, so `http://` in a string is kept), then match tokens with word boundaries, for example `\beval\s*\(`, `\bnew Function\b`, `\bIntl\b`, `\.innerHTML\b`, `\.outerHTML\b`, `\binsertAdjacentHTML\b`, `\bdocument\.write\b`, `\btoLocaleString\b`, `\bparseFloat\b`. There is no rule about comment wording. Checks: forbidden DOM-write and eval tokens (NFR-1), network and storage tokens (NFR-2, NFR-9), locale and float tokens (FR-20, FR-16), no `keydown`, `keypress`, `keyup` tokens (T15), no `http://` or `https://` URLs (NFR-4), no absolute paths (NFR-12). The markup wiring from section 6 as strings: label `for`, `aria-describedby`, `aria-labelledby`, `role="alert"`, one `<title>`, one `<h1>` with text different from the button label, one `type="submit"` control, `#salary-error` directly after the input, no `tabindex`, `input` before `button`, empty `#salary-error` and `#annual-salary`, `#result-label` has `hidden`, no `name` on the input (FR-1 to FR-3, FR-13, FR-17, FR-19, NFR-5). The CSP meta tag contains exactly the four directives of T13 and no `script-src`, `style-src` or `default-src` (NFR-2). `package.json` matches the T14 contract. `.gitignore` contains `.tmp-browser-run/` (DR-4). |
| Static assets | `tests/salary.assets.test.js` | `node --test` | Contrast (NFR-11): read the four custom properties from `styles.css`, check the `.error` and `.result` rules use them, compute the WCAG 2.1 contrast ratio for the error pair and the result pair, assert at least 4.5. Page weight (NFR-8): the byte sizes of `index.html`, `salary.js` and `styles.css` sum to less than 100,000 bytes. |
| Real DOM | `salary-browser-suite.js`, run by `run-salary-browser.js` | `node run-salary-browser.js "<browser-executable>"` | SC-01 to SC-77 on the copy of the real page, in typed-text and `button.click()` and `requestSubmit()` forms. The page does not reload and the field text is unchanged after submit. Structural checks for SC-78 (T15): the input belongs to the form, the form has exactly one submit control, and one `requestSubmit()` gives exactly one `submit` event and one render. Tab order is a DOM-order check (`input` before `button`, no `tabindex`). `aria-invalid` toggling, `role=alert` present, error element is the next sibling of the input, empty regions at load, `de-DE` run, storage empty, no new network resources, `<script>` input creates 0 elements (SC-64), the 10,000-character submit gives the `TOO_LARGE` message with no exception (SC-47, functional only; timing is measured in Node, DR-3). The suite does not measure wall-clock time, because `--virtual-time-budget` distorts timers. NFR-8 "click to DOM" is synchronous by construction. |
| Manual (recorded in the verification report) | Not applicable | Human | Real keyboard Enter and Tab order (SC-78). Repeated identical error is not re-announced by a screen reader (RK-4). Firefox and Safari (A-8, RK-7). Anything not run is written as "not run". |

Real-DOM runner design (T12), within the constraints no npm dependency and no shell:

1. The runner validates the single CLI argument (one argument, resolves to a regular file; the path is never printed).
2. It creates `.tmp-browser-run/<unique id>/` inside the workspace and copies in `index.html`, `salary.js`, `styles.css` and `salary-browser-suite.js`. While copying `index.html` it inserts `<script src="salary-browser-suite.js" data-nonce="<nonce>"></script>` after the `salary.js` tag, and fails if that tag is not found exactly once. The nonce comes from `crypto.randomUUID()`.
3. It spawns the browser with `spawn(executable, args, { shell: false, stdio: ['ignore', 'pipe', 'pipe'] })`. The arguments are `--headless=new`, `--disable-gpu`, `--no-first-run`, `--disable-extensions`, `--user-data-dir=<temp>/profile`, `--virtual-time-budget=10000`, `--dump-dom`, optionally `--lang=de-DE`, and last the URL from `url.pathToFileURL`. There is no `--no-sandbox` and no `--allow-file-access-from-files`.
4. A hard timeout (60 s) calls `child.kill()` and exits 3. The runner waits for the child's `close` event before cleanup.
5. The suite is fully synchronous. It runs all scenarios in one pass at load, so the virtual-time budget cannot cut it off. It declares `total` first and writes `passed` and the failed ids at the end between the unique markers (section 6).
6. The runner extracts the text between the markers from stdout and parses the JSON. Exit 0 only if the markers and valid JSON are present, `failed` is empty and `passed` equals `total`. A missing marker gives a non-zero exit even if the browser exited with 0.
7. `finally` removes the temp directory with `fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })`. This also runs after the timeout and after any exception.
8. These two files do not match the `node --test` discovery patterns, so they are not part of `node --test`.

Test naming follows `.claude/rules/testing.md`, for example `fr16_one_point_one_five_gives_13_80`. The traceability document maps every FR and NFR to test ids.

## 10. Project Structure

```text
index.html                     page markup (static), with CSP meta tag
styles.css                     styling, with named colour custom properties
salary.js                      SalaryCalculator + SalaryPage, classic script
package.json                   required: private, "test": "node --test", engines, no dependencies
.gitignore                     must contain .tmp-browser-run/ (and keep .env ignored)
salary-browser-suite.js        real-DOM scenarios (test-only, synchronous)
run-salary-browser.js          headless browser runner (test-only)
.tmp-browser-run/              generated by the runner, gitignored, removed in finally
tests/
  salary.validate.test.js
  salary.format.test.js
  salary.page.test.js
  salary.source-guard.test.js
  salary.assets.test.js
docs/                          pipeline documents
```

Why this layout: the three shipped file names come from requirements section 7 and `CLAUDE.md`. `package.json` is required by T14. The two test-only files at the root come from `.claude/rules/code.md`. Unit tests go under `tests/`, and `tests/` does not match the Node `test/` directory rule, so only the `*.test.js` files are discovered. The runner's temp directory is inside the workspace (DR-4) and its copies do not match the discovery patterns. Application code stays at the repository root, as the repository notes say. The implementation plan assigns the one-line `.gitignore` change.

## 11. Risks & Open Questions

Open questions: none blocking. Assumptions AA-1 to AA-3 are in section 2. Provisional human decisions (T15, T12 temp location, T13, T14) are to be confirmed at the next gate.

| ID | Risk | Likelihood | Mitigation |
|----|------|------------|------------|
| RK-1 | The dependency-free browser runner may be fiddly (headless flags and `--dump-dom` behaviour differ across Chrome and Edge versions). | Medium | The spike is the first task (section 9) and has a recorded exit criterion. The stderr fallback has the same contract. No suite is written before the spike passes. |
| RK-2 | One file holds two layers, so they can blur over time. | Low | `SalaryCalculator` takes only strings. The stub-root tests fail if it touches `document`. Split into two files if it grows (T2). |
| RK-3 | `trim()` removes more characters than space, tab and newline (for example no-break space). | Low | Accepted risk. It is consistent with A-2 ("whitespace"). The named test `" 25000"` is accepted and trimmed makes the behaviour intentional. |
| RK-4 | The same error submitted again does not re-announce, because the text is unchanged. | Low | Accepted risk. FR-21 forbids duplicates, and NFR-5 asks only for announcement when a message appears. Recorded in the manual checks of the verification report. |
| RK-5 | The result may not be announced consistently, because `<output>` is a live region and only the label toggles `hidden`. | Low | NFR-5 requires announcement of the error only. The result is still reachable and visible, and `aria-labelledby` gives it a name. |
| RK-6 | Tests that find elements by visible text ("Annual Salary") hit several elements. | Medium | Documented in section 6. Tests select by id and control type. The `<h1>` text differs from the button label. |
| RK-7 | Firefox and Safari are not automated (A-8). | Known | Manual check, or recorded as not run in the verification report (NFR-6). |
| RK-8 | `.claude/rules/code.md` describes `src/` as ES-module JavaScript, which differs from T1. | Known | Deviation recorded in T1 with the reason. All other `code.md` rules still apply. The orchestrator passes the deviation to `code-reviewer` and `implementer`. |
| RK-9 | If scripting fails, the form would submit to itself and reload. | Low | No `name` on the input, so no typed value reaches the URL. The CSP `form-action 'none'` also blocks the submission in browsers that enforce it (T13). |
| RK-10 | Windows can lock files in the temp directory (the browser profile) so cleanup fails. | Medium | The runner waits for the child to close, then removes with retries. A failed cleanup prints a short warning, and the directory is gitignored. |
| RK-11 | A browser refuses to start without `--no-sandbox` (for example when run as root in a container). | Low | The runner does not weaken the sandbox. It reports a start failure and the case is recorded as not run. |
| RK-12 | The CSP meta tag behaves differently in a browser build and blocks the script or `requestSubmit()`. | Low | The four directives do not touch script or style loading. The spike checks that the page and a submit work with the tag present, and a source guard keeps the policy exactly as designed. |
| RK-13 | NFR-6 says "All of SC-01 to SC-78 pass in Chrome and Edge in automated runs", but T15 verifies SC-78 structurally and manually. | Medium | PROVISIONAL human decision. The verification report states the evidence type for SC-78. The human confirms at the gate that this satisfies NFR-6, or requests the DevTools Protocol option (T15 (c)). |

## 12. Requirement Coverage

This table is the authoritative requirement map. Section 4 "Covers" is derived from it.

| Requirement | Component(s) |
|-------------|--------------|
| FR-1 | `index.html` (label bound to input), `salary-browser-suite.js`, `tests/salary.source-guard.test.js` |
| FR-2 | `index.html` (submit button), `salary-browser-suite.js`, `tests/salary.source-guard.test.js` |
| FR-3 | `index.html` (`type="text"`, no `maxlength`, no `pattern`), `salary-browser-suite.js`, `tests/salary.source-guard.test.js` |
| FR-4 | `SalaryCalculator` (`calculateAnnualSalary`), `tests/salary.validate.test.js` |
| FR-5 | `SalaryCalculator` (`formatCents`), `tests/salary.format.test.js` |
| FR-6 | `SalaryCalculator` (step 1, `MESSAGES.REQUIRED`), `tests/salary.validate.test.js` |
| FR-7 | `SalaryCalculator` (step 2, `MESSAGES.NOT_NUMERIC`), `tests/salary.validate.test.js` |
| FR-8 | `SalaryCalculator` (step 3, `MESSAGES.TOO_MANY_DECIMALS`), `tests/salary.validate.test.js` |
| FR-9 | `SalaryCalculator` (step 4, `MESSAGES.NOT_POSITIVE`), `tests/salary.validate.test.js` |
| FR-10 | `SalaryCalculator` (step 5, `MESSAGES.TOO_LARGE`, `MAX_MONTHLY_CENTS`), `tests/salary.validate.test.js` |
| FR-11 | `SalaryCalculator` (`SYNTAX` regex, step 2), `tests/salary.validate.test.js` |
| FR-12 | `SalaryCalculator` (ordered steps 1 to 5, first failure wins), `tests/salary.validate.test.js` |
| FR-13 | `index.html` (error element is next sibling of the input), `styles.css`, `SalaryPage` (writes into it), `salary-browser-suite.js`, `tests/salary.source-guard.test.js` |
| FR-14 | `SalaryPage` (`render` empties the result on failure), `salary-browser-suite.js`, `tests/salary.page.test.js` |
| FR-15 | `SalaryPage` (`render` empties the error and sets the result on success), `salary-browser-suite.js`, `tests/salary.page.test.js` |
| FR-16 | `SalaryCalculator` (integer cents, string formatting; T3, T6), `tests/salary.validate.test.js`, `tests/salary.source-guard.test.js` |
| FR-17 | `index.html` (form with one submit button), `SalaryPage` (single `submit` listener with `preventDefault`), `salary-browser-suite.js` (`requestSubmit()` and structural checks), `tests/salary.page.test.js`; real keyboard Enter is a manual check (T15) |
| FR-18 | `SalaryPage` (reads the input, never writes it), `salary-browser-suite.js`, `tests/salary.page.test.js` |
| FR-19 | `index.html` (empty `#salary-error` and `#annual-salary`, hidden label), `SalaryPage` (no render at mount), `salary-browser-suite.js`, `tests/salary.source-guard.test.js` |
| FR-20 | `SalaryCalculator` (no locale APIs, manual grouping), `tests/salary.source-guard.test.js`, `tests/salary.format.test.js` (child-process run), `salary-browser-suite.js` and `run-salary-browser.js` (`de-DE` run) |
| FR-21 | `SalaryPage` (idempotent `render` that replaces text), `salary-browser-suite.js`, `tests/salary.page.test.js` |
| FR-22 | `SalaryPage` (`render` overwrites all outputs), `salary-browser-suite.js`, `tests/salary.page.test.js` |
| NFR-1 | `SalaryPage` (`textContent` only), `tests/salary.source-guard.test.js`, `salary-browser-suite.js` (SC-64) |
| NFR-2 | `SalaryPage`, `index.html` (no `name`, no external URL, CSP meta tag), `salary-browser-suite.js` (storage and resource checks), `tests/salary.source-guard.test.js` |
| NFR-3 | `SalaryCalculator` (total function, validation at one boundary), `tests/salary.validate.test.js` |
| NFR-4 | `index.html`, `styles.css`, `SalaryCalculator` and `SalaryPage` in `salary.js` (classic script, T1), `package.json` (no dependencies), `tests/salary.source-guard.test.js` |
| NFR-5 | `index.html` (label, `aria-describedby`, `role="alert"`, tab order, title, heading), `SalaryPage` (`aria-invalid` set and removed), `salary-browser-suite.js`, `tests/salary.page.test.js`, `tests/salary.source-guard.test.js`; screen-reader announcement and real Tab order are manual checks |
| NFR-6 | `run-salary-browser.js`, `salary-browser-suite.js` (see RK-13 for SC-78) |
| NFR-7 | `package.json` (`npm test`), `tests/*.test.js`, `salary-browser-suite.js`, `run-salary-browser.js`; separation of `SalaryCalculator` from `SalaryPage` |
| NFR-8 | `SalaryCalculator` (linear regex, length check before conversion), `tests/salary.validate.test.js` (timing), `tests/salary.assets.test.js` (page weight), `salary-browser-suite.js` (functional check of the 10,000-character input) |
| NFR-9 | `SalaryCalculator` (total function), `tests/salary.source-guard.test.js` (no network or file API names) |
| NFR-10 | `SalaryCalculator` (`MESSAGES`, single owner), `tests/salary.validate.test.js` |
| NFR-11 | `styles.css` (named colour custom properties with at least 4.5:1 contrast), `tests/salary.assets.test.js` (contrast ratio computed) |
| NFR-12 | `SalaryCalculator` (constant messages), `SalaryPage`, `run-salary-browser.js` (scrubbed output), `tests/salary.source-guard.test.js` (no absolute paths) |

Over-engineering check: every component maps to a requirement and every requirement maps to a component. Each abstraction has more than one caller or a test seam: `MESSAGES` (page, tests, browser suite), `mount(root)` (browser and stub tests), `formatCents` (calculation and format tests). There is no state model, config or event layer. The CSP is one meta tag with four directives and one assertion (T13). `package.json` has no dependencies. The runner is the largest piece of test-only code and is justified by NFR-6; the spike limits its risk. Simplest alternative considered: a single inline script using `Number` and `toFixed`. It is rejected because it breaks FR-16, FR-20 and NFR-7.

## 13. Revision History

| Version | Date | Change | Trigger (review finding / human request) |
|---------|------|--------|-------------------------------------------|
| 1 | 2026-12-21 | Initial architecture draft. | Stage 2 brief from the orchestrator (approved `docs/requirements.md` v1). |
| 2 | 2026-12-21 | Runner decided: copy page files into a fresh gitignored workspace directory with the suite injected as one extra script; iframe approach dropped (T12). Spike added as the first test task with an exit criterion. Added hard timeout and kill, non-zero exit without a result marker, unique nonce markers, synchronous suite with `total` and `passed`, cleanup in `finally` with retries, `url.pathToFileURL`, no `--no-sandbox`, no `--allow-file-access-from-files`. Added runner failure table (section 5), RK-10, RK-11. | DR-1 (High) |
| 2 | 2026-12-21 | Enter and Tab evidence: structural checks plus `requestSubmit()`, DOM-order tab check, real keyboard as a manual check or "not run" (new T15, section 9, RK-13). PROVISIONAL human decision, to be confirmed at the gate. | DR-2 |
| 2 | 2026-12-21 | The 100 ms timing moved to a Node unit test (best of five, 10,000 characters). The browser suite only checks the `TOO_LARGE` message for that input. | DR-3 |
| 2 | 2026-12-21 | Runner temp files moved from the OS temp directory into `.tmp-browser-run/` in the workspace (gitignored, removed in `finally`). `.gitignore` line added to section 10 and checked by a source guard. CLI argument must resolve to a regular file. PROVISIONAL human decision. | DR-4 |
| 2 | 2026-12-21 | `mount` binds `preventDefault` whenever the form exists, so a missing element leaves the page inert and does not reload. Failure table, section 7 and the page tests updated. | DR-5 |
| 2 | 2026-12-21 | `package.json` is required (new T14): private, `npm test`, `engines` node >=20, no dependencies, no `"type"`. AA-1 `Not Found` resolved. Audit evidence: no dependencies and no lock file, so `npm audit` is not applicable; the reason is recorded in the verification report. PROVISIONAL human decision. | DR-6 |
| 2 | 2026-12-21 | Export shape fixed as `{ SalaryCalculator, SalaryPage }`, both frozen namespace objects, not classes (section 4). | DR-7 |
| 2 | 2026-12-21 | Added `tests/salary.assets.test.js`: contrast test from four named CSS custom properties and a page-weight test under 100,000 bytes. `styles.css` contract added in section 6. | DR-8 |
| 2 | 2026-12-21 | FR-20 child-process locale test marked as supporting evidence only; primary evidence is the source guard and the `de-DE` browser run. The invariant is reworded as `Number.isSafeInteger(result.cents)` plus a `BigInt` oracle in tests. | DR-9 |
| 2 | 2026-12-21 | Minimal CSP meta tag adopted (`connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`). T13, RK-9 and sections 6, 8 and 9 updated, with one source-guard assertion. PROVISIONAL human decision. | DR-10 |
| 2 | 2026-12-21 | `aria-labelledby="result-label"` added to `<output>` (T10). RK-4 kept as an accepted risk and recorded in the manual checks. | DR-11 |
| 2 | 2026-12-21 | Source guard specified: strip comments, match tokens with word boundaries. The rule on comment wording is removed. | DR-12 |
| 2 | 2026-12-21 | T1 states that all other `code.md` rules still apply and only "ES modules" is waived. RK-8 notes the deviation is passed to `code-reviewer` and `implementer`. | DR-13 |
| 2 | 2026-12-21 | "Result area" is `#annual-salary` and "error area" is `#salary-error`. `#result-label` is hidden static text outside both. Tests assert on the two ids. | DR-14 |
| 2 | 2026-12-21 | One signature: `render(outcome)` is a closure inside `mount` and is not exported. | DR-15 |
| 2 | 2026-12-21 | Added `<title>Annual Salary Calculator</title>`, one `<main>` and one `<h1>Annual Salary Calculator</h1>` to the DOM contract. The heading text differs from the button label. | DR-16 |
| 2 | 2026-12-21 | Section 12 declared authoritative. Section 4 "Covers" rewritten to agree (FR-17, FR-19, NFR-1, FR-20, NFR-12 and others). Test files and `package.json` added as rows. | DR-17 |
| 2 | 2026-12-21 | Zero test written as `/^0*$/.test(fraction)`. `formatCents` behaviour outside its precondition stated as undefined and never reached. RK-3 kept as an accepted risk with the named test. | DR-18 |
