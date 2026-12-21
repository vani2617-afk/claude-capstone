# Architecture — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/requirements.md v1   Version: 1   Status: Approved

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

## 2. Technology Choices

Assumptions made here (not blocking):

- AA-1: Node 20 or later is available for `node:test`. The repository has no `engines` field (`Not Found`).
- AA-2: The result label wording is "Annual Salary:" (A-9).
- AA-3: Chrome or Edge is installed for the real-DOM run. Its path is passed on the command line.

| # | Concern | Options considered | Decision | Rationale (FR/NFR ids) |
|---|---------|--------------------|----------|------------------------|
| T1 | How logic is shared between the browser (`file://`) and `node --test` | (a) Classic script, IIFE, with a conditional `module.exports` at the bottom. (b) ES module with `<script type="module">`. (c) Two copies (`.js` and `.mjs`). (d) Inline script in `index.html`. (e) Plain browser-only script loaded in Node through `vm.runInNewContext` with a sandbox. | (a) | (b) is blocked by Chrome over `file://` (origin `null`), which breaks NFR-4 and NFR-6. (c) duplicates rules and breaks DRY. (d) cannot be required from Node, so NFR-7 fails. (e) works but needs sandbox plumbing in every test file. (a) needs about 3 lines, creates no browser global, and tests just `require('../salary.js')`. Deviation: `.claude/rules/code.md` calls `src/` ES-module JavaScript. That does not apply here because of the `file://` limit. No `"type": "module"` may be set in any `package.json`. |
| T2 | File split | (a) One `salary.js` with two strictly separated components. (b) `salary.js` (logic) plus `salary-ui.js` (DOM). (c) One file per function group. | (a) | Requirements section 7 and `CLAUDE.md` fix the shipped files as `index.html`, `salary.js`, `styles.css`. A second script is a layout change nobody asked for. Separation is kept inside the file: `SalaryCalculator` never references `document`, and `SalaryPage` receives its root by injection. If the file grows past about 250 lines, splitting into (b) is a mechanical change. |
| T3 | Exact arithmetic (FR-4, FR-16) | (A) Integer cents held in `Number`; digit strings are parsed to cents only after the range check. (B) `BigInt` cents. (C) Pure decimal-string multiplication with carry loops. (D) `Number` with `Math.round(x * 100)` or `toFixed`. (E) A decimal library. | (A) | After validation the largest monthly value is 100,000,000 cents and the annual value is 1,200,000,000 cents. Both are far below 2^53, so integer `Number` arithmetic is exact and no fractional value ever exists. (B) is also exact, but the range is bounded, so it adds a type and a browser-version floor for nothing. (C) has the most code and the most bug surface. (D) is binary floating point and violates FR-16 (for example `1.15 * 12` is `13.799999999999999`). (E) violates NFR-4. |
| T4 | Parsing and validating the text (FR-7 to FR-12) | (a) One anchored regex for FR-11 syntax, then string checks for decimals, zero and range. (b) Hand-written character-loop parser. (c) `Number()` or `parseFloat`. | (a) | The regex maps one-to-one to FR-11 and is linear in input length (NFR-8, 10,000 characters). (b) is more code with no gain. (c) accepts `1e3`, `0x10`, `Infinity` and rejects `25,000.00`, so it contradicts FR-11, and it is float-based. |
| T5 | Large input handling (SC-30, SC-35, SC-47) | (a) Compare integer-digit length first (more than 7 digits after stripping leading zeros means too large); convert to `Number` only values of 7 digits or fewer. (b) Convert everything to `BigInt` and compare. | (a) | No huge numeric conversion, no exception path (NFR-3, NFR-9), and every converted value is a safe integer. |
| T6 | Result formatting (FR-5, FR-20) | (a) Integer cents to string, `padStart(3, '0')`, split the last two characters as the fraction, group the integer part with a regex on the digit string. (b) `toLocaleString('en-US')`. (c) `Intl.NumberFormat('en-US')`. (d) `toFixed(2)` plus regex. | (a) | (b) and (c) take a float and depend on the ICU build and runtime. FR-20 and FR-16 forbid that. (d) needs a float. (a) uses string operations only and has no division. |
| T7 | Submit handling (FR-2, FR-17, NFR-5) | (a) `<form>` with `<button type="submit">`; one `submit` listener that calls `preventDefault`. (b) Button `click` listener plus `keydown` Enter listener on the input. (c) Button `click` listener only. | (a) | Enter in a single-line text field triggers implicit submission by the browser, so FR-17 ("exactly as if clicked") holds by construction with one code path. Enter and Space on the button and Tab order (NFR-5) come free. (b) duplicates the trigger and must handle IME composition. (c) fails FR-17. |
| T8 | Input control (FR-3) | (a) `<input type="text">` with no `maxlength`, no `pattern`, no `required`, `autocomplete="off"`. (b) `type="number"`. | (a) | FR-3 requires arbitrary text to be typable and FR-11 owns the syntax. `type="number"` blocks or blanks values such as `abc` and `25,000.00`, and exposes a locale-dependent value. The form has `novalidate` so no native bubbles compete with the defined messages. The input has no `name`, so nothing is added to the URL if scripting fails (NFR-2). |
| T9 | Error and result wiring (NFR-5, FR-13, FR-21) | (a) One permanent, empty `<p id="salary-error" role="alert">` immediately after the input; its text is replaced on each submit. (b) Create and remove an error element each time. (c) `aria-live="polite"` instead of `role="alert"`. (d) Move focus to the error. | (a) | A region that already exists in the DOM is announced reliably when its text changes. Replacing text (not appending) guarantees one message (FR-21, FR-22). It is never `display:none` while empty, because toggling visibility on a live region is unreliable in some screen readers. (b) churns the DOM and loses the `aria-describedby` target. (c) is weaker than the `role=alert` the NFR names. (d) conflicts with A-12 (focus not moved). |
| T10 | Result element | (a) `<output id="annual-salary" for="monthly-salary">` (implicit `role=status`) with a sibling label span that is `hidden` until a result exists. (b) `<div aria-live>`. | (a) | Semantic element for a calculation result. The value element holds only the formatted value, so tests compare its `textContent` to `120,000.00` exactly, and it is empty at load and after an invalid submit (FR-14, FR-19). |
| T11 | State management | (a) No state model; the DOM is the only state and `render` is idempotent. (b) A central state object plus a render loop. | (a) | The page has one input and two output regions. Rendering the latest outcome overwrites everything, which gives FR-14, FR-15, FR-21 and FR-22 with no extra code. |
| T12 | Real-DOM test runner without dependencies (NFR-6, NFR-7) | (a) `run-salary-browser.js` spawns the given Chrome or Edge executable headless with an argument array and reads results from `--dump-dom` of a harness page. (b) Drive the browser over the DevTools Protocol with Node's built-in `WebSocket` (Node 22 and later). (c) Selenium or Puppeteer. | (a) | (c) adds a dependency, which NFR-4 and `.claude/rules/testing.md` rule out. (b) is more code and needs a newer Node. (a) uses only `child_process.spawn`. Details in section 9. |
| T13 | Content-Security-Policy meta tag | (a) Add one (`connect-src 'none'`). (b) Do not add one. | (b) | Behaviour of `'self'` for `file://` pages differs across browsers, and a wrong policy could stop the script from loading (NFR-4, NFR-6). There is no HTML-injection path (NFR-1) and no network code (NFR-2). Both are enforced by tests instead. Revisit if the page is ever served over HTTP. |

## 3. Component Diagram

Dependencies point inward: UI to logic. `SalaryCalculator` depends on nothing.

```mermaid
flowchart LR
  subgraph Shipped["Shipped files, opened from file system"]
    HTML["index.html (markup, ids, ARIA wiring)"]
    CSS["styles.css"]
    subgraph JS["salary.js (one classic script)"]
      PAGE["SalaryPage (mount, submit handler, render)"]
      CALC["SalaryCalculator (validate, cents math, format, MESSAGES)"]
    end
  end
  HTML -->|loads| JS
  HTML -->|links| CSS
  PAGE -->|calls| CALC

  subgraph Tests["Tests, not shipped"]
    UNIT["tests/*.test.js (node --test)"]
    SUITE["salary-browser-suite.js"]
    RUNNER["run-salary-browser.js"]
  end
  UNIT -->|require| CALC
  UNIT -->|mount with stub root| PAGE
  RUNNER -->|spawns headless browser| BROWSER["Chrome or Edge"]
  BROWSER -->|loads| HTML
  BROWSER -->|runs| SUITE
```

## 4. Components & Responsibilities

Component names equal the names used in code and in the test files.

| Component | Responsibility (one sentence) | Inputs | Outputs | Covers (FR/NFR) |
|-----------|-------------------------------|--------|---------|-----------------|
| `index.html` | Static page structure: label, input, error region, button, result, with fixed ids and ARIA attributes. | None | DOM described in section 6 | FR-1, FR-2, FR-3, FR-13, FR-19, NFR-2, NFR-4, NFR-5 |
| `styles.css` | Readable layout; error and result colours with at least 4.5:1 contrast; invalid look keyed to `aria-invalid="true"`. | None | Presentation only | NFR-11, FR-13 (visual adjacency), NFR-4 |
| `SalaryCalculator` | Turn the typed text into either the formatted annual salary or exactly one error outcome, using exact integer arithmetic. | `text` (any value; non-strings handled) | `Outcome` (section 6) | FR-4 to FR-12, FR-16, FR-20, NFR-3, NFR-8, NFR-9, NFR-10 |
| `SalaryPage` | Bind the form to `SalaryCalculator` and render the latest outcome with text-only DOM APIs. | `root` (anything with `getElementById`) | DOM updates | FR-13 to FR-15, FR-17, FR-18, FR-21, FR-22, NFR-1, NFR-2, NFR-5, NFR-12 |
| `tests/*.test.js` | Offline checks of `SalaryCalculator`, of `SalaryPage` with stub elements, and source guards. | Source file, tables of inputs | Pass or fail | NFR-7 and every FR/NFR they test (section 9) |
| `salary-browser-suite.js` | Run the SC scenarios against the real page in a real browser. | Live `document` | JSON results in the page | FR-1 to FR-3, FR-13 to FR-15, FR-17 to FR-19, FR-21, FR-22, NFR-2, NFR-5, NFR-6, NFR-8 |
| `run-salary-browser.js` | Launch the browser headless, load the harness, collect results, exit non-zero on failure. | Browser executable path (CLI arg) | Console summary, exit code | NFR-6, NFR-7 |

`SalaryCalculator` public surface (named in the export object, internal helpers not exported):

| Member | Contract |
|--------|----------|
| `calculateAnnualSalary(text)` | Total function. Never throws. Returns `Outcome`. |
| `validateMonthlySalary(text)` | Returns `{ ok: true, cents }` or `{ ok: false, code }`. |
| `formatCents(cents)` | Returns `#,##0.00` text for a non-negative safe integer. |
| `MESSAGES` | Frozen map from error code to exact message text. The single owner of message strings (DRY, NFR-10). |
| `MAX_MONTHLY_CENTS`, `ANNUAL_FACTOR` | `100000000` and `12`. Single owners of the limits. |

`SalaryPage` public surface: `mount(root)` returns `true` when bound and `false` when a required element is missing (no throw). `render(elements, outcome)` is internal but reachable through `mount` in tests.

### 4.1 Validation algorithm (`validateMonthlySalary`)

Each step returns on first failure, which yields the FR-12 precedence by construction.

1. If `text` is `null` or `undefined`, return `REQUIRED`. If it is any other non-string, return `NOT_NUMERIC`. Otherwise `trimmed = text.trim()` (A-2). If `trimmed` is empty, return `REQUIRED`.
2. Match `SYNTAX = /^(-)?(?:([0-9]+)|([1-9][0-9]{0,2}(?:,[0-9]{3})+))(?:\.([0-9]+))?$/`. No match returns `NOT_NUMERIC`. The pattern uses `[0-9]`, not `\d`, so the ASCII rule is explicit. It has no nested quantifiers, so matching is linear.
3. `fraction = m[4] || ''`. If `fraction.length > 2`, return `TOO_MANY_DECIMALS` (A-5: counted as typed).
4. `whole = (m[2] || m[3]).replace(/,/g, '').replace(/^0+/, '')`. The value is zero when `whole === ''` and the fraction is all zeros. If `m[1]` (a minus sign) is present or the value is zero, return `NOT_POSITIVE`. Every syntactically valid negative number, including `-0`, ends here, so `-1000000.01` reports "greater than 0" (SC-32).
5. If `whole.length > 7`, return `TOO_LARGE` (T5). Otherwise `cents = Number(whole || '0') * 100 + Number((fraction + '00').slice(0, 2))`. If `cents > MAX_MONTHLY_CENTS`, return `TOO_LARGE`.
6. Return `{ ok: true, cents }`.

Invariant checked by tests: every `Number` that is created is a non-negative safe integer, at most 1,200,000,000.

`calculateAnnualSalary` then computes `annual = cents * ANNUAL_FACTOR` and `formatCents(annual)`.

`formatCents(c)`: `s = String(c).padStart(3, '0')`; `whole = s.slice(0, -2)`; `fraction = s.slice(-2)`; group `whole` with `whole.replace(/\B(?=(?:[0-9]{3})+$)/g, ',')`; return `whole + '.' + fraction`. This has no division, no `toFixed`, no locale call.

### 4.2 Page behaviour (`SalaryPage`)

`mount(root)` looks up the five elements by id (ids live in one `IDS` constant), adds one `submit` listener to the form and returns `true`. The handler:

1. `event.preventDefault()` (no reload, FR-17).
2. `outcome = calculateAnnualSalary(input.value)`. The input is read and never written (FR-18). Focus is never moved (A-12).
3. `render(outcome)`.

`render` is idempotent and overwrites everything, so repeated or consecutive submits show only the latest outcome (FR-21, FR-22):

| Outcome | `#salary-error` | input `aria-invalid` | `#annual-salary` | `#result-label` |
|---------|-----------------|----------------------|------------------|-----------------|
| Failure | `textContent = message` | set to `"true"` | `textContent = ''` | `hidden = true` |
| Success | `textContent = ''` | attribute removed | `textContent = annual` | `hidden = false` |

No `try/catch` is added. `calculateAnnualSalary` is total, and tests prove that over a table of inputs (NFR-3). A catch would need a sixth message the requirements do not define.

The bootstrap at the bottom of `salary.js` is: export under CommonJS when `module` exists; call `SalaryPage.mount(document)` when `document` exists. The script tag is at the end of `<body>`, so the elements exist. Node has no `document`, so requiring the file has no side effects. No browser globals are created.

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
| Required element missing from the markup | `mount` returns `false` | Page does not respond; no exception | No state | Fix the markup; the browser suite fails on this case |
| API failure, missing file | Not applicable (NFR-9): no network, no file access | None | None | None |
| Partial data / `Not Found` | The page has no data sources (requirements section 5). The `Not Found` marker applies only to project documents. | None | None | None |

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
  <output id="annual-salary" for="monthly-salary"></output>
</p>
```

| Requirement | How the markup meets it |
|-------------|-------------------------|
| FR-1, NFR-5 | `label for` equals the input `id`. The label text is exactly "Monthly Salary". |
| FR-13 | `#salary-error` is the next sibling of the input inside `.field`. No focusable element lies between them. |
| NFR-5 | `aria-describedby` always points at `#salary-error`. `role="alert"` makes the region announce on change. `aria-invalid="true"` is set only during an error and the attribute is removed otherwise. |
| FR-19 | `#salary-error` and `#annual-salary` are empty at load. `#result-label` is `hidden`. |
| FR-2 | One `type="submit"` button with the exact label. Tab order is input, then button. |
| A-9 | The result label wording is "Annual Salary:" in `#result-label`. It sits outside the value element, so the value element's text is exactly the formatted number. The words "Annual Salary" also appear in the page heading and the button, so tests and the browser suite must select by id, never by visible text. |
| NFR-2 | No `name` on the input, no external URLs, no storage calls. |

Other file notes: `<meta charset="utf-8">`, `<html lang="en">` and a viewport meta tag. The only external references are the relative `styles.css` and `salary.js` (NFR-4). `package.json` is optional. If added, it holds `"private": true`, `"scripts": { "test": "node --test" }`, no `dependencies` and no `"type"` field.

## 7. Error Handling Strategy

- Validation failures are values, not exceptions. They are returned as `Outcome` objects with one of five fixed messages.
- `calculateAnnualSalary` is a total function. Non-string input, 10,000-character input and `<script>` text all end in a defined message (NFR-3, NFR-9).
- Messages are constants. They never include the user's text, a stack trace or a path (NFR-12), so they cannot be a vector for injected text.
- `mount` failure (missing element) returns `false` and does not throw, so a broken page produces no console error. The browser suite asserts that binding succeeded.
- No network or file access exists, so retries, timeouts and idempotency do not apply (NFR-9). Nothing is persisted, so there is no read or write failure path.
- `run-salary-browser.js` prints test names and the browser's exit status. It prints no absolute local paths, such as the browser path or the workspace path (NFR-12).

## 8. Security Considerations

| Concern | Design response | Requirement |
|---------|-----------------|-------------|
| HTML or script injection from typed text | Only `textContent` and `setAttribute` with fixed values. No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` or `new Function`. The typed value is never written to the DOM at all. A source-guard test searches `salary.js` and `index.html` for these names. Comments in `salary.js` must not contain them. | NFR-1 |
| Data leaving the page | No `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, forms with an action or a `name` on the input. No storage, cookies or IndexedDB. The source guard checks the names. The browser suite checks that localStorage and sessionStorage are empty and that no new resource entry appears after submits. | NFR-2, NFR-9 |
| Untrusted input | Validated at the single boundary `validateMonthlySalary`. The regex is linear, so there is no regex denial of service. Huge digit strings are never converted to numbers (T5). | NFR-3, NFR-8 |
| Secrets | None needed. No environment variables are used, so `.env.example` has nothing to list. No tokens or credentials appear in code, tests or documents. | NFR-2, NFR-12 |
| Dependencies | No runtime dependencies and no dev dependencies. Node built-ins only (`node:test`, `node:assert/strict`, `node:fs`, `node:child_process`). `npm audit` has nothing to scan, and the result is recorded in the verification report. | NFR-4 |
| Test runner shell safety | `run-salary-browser.js` starts the browser with `spawn(executable, argsArray)` and no shell. It never concatenates input into a command string. It checks that the argument is a single existing file path before use. It writes temporary files only under the OS temp directory and removes them afterwards. | `security.md` |
| Least privilege | The page has no privileged API use. The browser is started with a throw-away profile directory. `--allow-file-access-from-files` is used only for the test harness, never for the shipped page. | NFR-2 |
| Output scrubbing | Messages are constants. Documents and runner output contain no absolute local paths. A search over the output and docs is part of verification. | NFR-12 |

## 9. Testing Strategy

What is injectable (the test seams):

| Seam | Injected through | Why it exists |
|------|------------------|---------------|
| Input text | Argument of `calculateAnnualSalary` / `validateMonthlySalary` | Pure functions with no globals, no clock and no locale. |
| DOM | `mount(root)`. A stub `root` with `getElementById` returns stub elements that record `textContent`, `hidden`, `setAttribute`, `removeAttribute` and `addEventListener`. | Node tests can check the render rules (FR-14, FR-15, FR-21, FR-22, NFR-5 attributes, FR-18 never writing the input) without a browser. |
| Browser locale | Runner flag `--lang=de-DE` for a second run | FR-20 in a real engine. |

Test levels:

| Level | File | Runs with | Checks |
|-------|------|-----------|--------|
| Unit: validation and arithmetic | `tests/salary.validate.test.js` | `node --test` | All SC-01 to SC-69 inputs as table-driven cases. Messages and precedence (FR-6 to FR-12). The FR-16 pairs. The invariant that every created number is a safe integer. At least 30 invalid and 10 valid inputs without an exception (NFR-3). A 400-digit and a 10,000-digit input finish quickly (SC-30, SC-47, NFR-8). String equality on the five messages (NFR-10). |
| Unit: formatting | `tests/salary.format.test.js` | `node --test` | Grouping thresholds (`0.12`, `1,200.00`, `12,000,000.00`), two decimals always, no locale dependence (run with a changed `process.env.LANG` and `LC_ALL`). FR-5, FR-20. |
| Unit: page rendering with stubs | `tests/salary.page.test.js` | `node --test` | Failure then success then failure sequences (SC-70 to SC-74, SC-77). Exactly one message after repeats. `aria-invalid` set and removed. Result emptied on failure. The input value never written. `preventDefault` called. `mount` returns `false` for a missing element. |
| Source guards | `tests/salary.source-guard.test.js` | `node --test` | Searches `salary.js` and `index.html`: forbidden DOM-write and eval names (NFR-1), network and storage names (NFR-2, NFR-9), `toLocaleString`, `Intl`, `parseFloat` (FR-20, FR-16), no `http://` or `https://` URLs (NFR-4), no absolute paths (NFR-12). Also checks the markup wiring from section 6 as strings: label `for`, `aria-describedby`, `role="alert"`. |
| Real DOM | `salary-browser-suite.js`, run by `run-salary-browser.js` | `node run-salary-browser.js "<browser-executable>"` | SC-01 to SC-78 on the real `index.html`: typed text, button click, Enter key (SC-78), page does not reload, field text unchanged, focus order, `aria-invalid` toggling, `role=alert` present, error element is the next sibling of the input, empty regions at load, `de-DE` run, storage empty, no new network resources, `<script>` input creates 0 elements (SC-64), update time under 100 ms (SC-47). Contrast ratio is checked by inspection (NFR-11). |

Real-DOM runner design (T12), within the constraints no npm dependency and no shell:

1. The runner validates the single CLI argument, writes a harness page into a fresh temporary directory, and spawns the browser with `--headless=new`, `--disable-gpu`, `--allow-file-access-from-files`, `--user-data-dir=<temp>`, `--virtual-time-budget=<ms>` and `--dump-dom`.
2. The harness page loads the real `index.html` in an iframe and runs `salary-browser-suite.js` against it. The suite writes a JSON result into a known element, and the runner parses it from the dumped DOM.
3. If the iframe approach is blocked in a given browser build, the allowed fallback is to inject the suite script into a temporary copy of `index.html`. The implementation plan picks one. The contract stays: no dependency, an argument array, JSON result, a non-zero exit on failure.
4. These two files do not match the `node --test` discovery patterns, so they are not part of `node --test`.

Test naming follows `.claude/rules/testing.md`, for example `fr16_one_point_one_five_gives_13_80`. The traceability document maps every FR and NFR to test ids.

## 10. Project Structure

```text
index.html                     page markup (static)
styles.css                     styling
salary.js                      SalaryCalculator + SalaryPage, classic script
salary-browser-suite.js        real-DOM scenarios (test-only)
run-salary-browser.js          headless browser runner (test-only)
package.json                   optional: private, "test": "node --test", no dependencies
tests/
  salary.validate.test.js
  salary.format.test.js
  salary.page.test.js
  salary.source-guard.test.js
docs/                          pipeline documents
```

Why this layout: the three shipped file names come from requirements section 7 and `CLAUDE.md`. The two test-only files at the root come from `.claude/rules/code.md`. Unit tests go under `tests/`, and `tests/` does not match the Node `test/` directory rule, so only the `*.test.js` files are discovered. Application code stays at the repository root, as the repository notes say.

## 11. Risks & Open Questions

Open questions: none blocking. Assumptions AA-1 to AA-3 are in section 2.

| ID | Risk | Likelihood | Mitigation |
|----|------|------------|------------|
| RK-1 | The dependency-free browser runner may be fiddly (iframe access over `file://`, headless flags differ across Chrome and Edge versions). | Medium | Fallback in section 9, item 3. The implementation plan schedules the runner early and checks it with one trivial scenario first. |
| RK-2 | One file holds two layers, so they can blur over time. | Low | `SalaryCalculator` takes only strings. The stub-root tests fail if it touches `document`. Split into two files if it grows (T2). |
| RK-3 | `trim()` removes more characters than space, tab and newline (for example no-break space). | Low | Consistent with A-2 ("whitespace"). Add one test so the behaviour is intentional. |
| RK-4 | The same error submitted again does not re-announce, because the text is unchanged. | Low | The requirement only needs the message to be announced when it appears. FR-21 forbids duplicates. Accepted. |
| RK-5 | The result may not be announced consistently, because `<output>` is a live region and only the label toggles `hidden`. | Low | NFR-5 requires announcement of the error only. The result is still reachable and visible. |
| RK-6 | Tests that find elements by visible text ("Annual Salary") hit several elements. | Medium | Documented in section 6. Tests select by id. |
| RK-7 | Firefox and Safari are not automated (A-8). | Known | Manual check, or recorded as not run in the verification report (NFR-6). |
| RK-8 | `.claude/rules/code.md` describes `src/` as ES-module JavaScript, which differs from T1. | Known | Deviation recorded in T1 with the reason. The `file://` restriction makes ES modules unsuitable. |
| RK-9 | If scripting fails, the form would submit to itself and reload. | Low | No `name` on the input, so no typed value reaches the URL. Accepted for a page with a single script. |

## 12. Requirement Coverage

| Requirement | Component(s) |
|-------------|--------------|
| FR-1 | `index.html` (label bound to input), `salary-browser-suite.js` |
| FR-2 | `index.html` (submit button), `salary-browser-suite.js` |
| FR-3 | `index.html` (`type="text"`, no `maxlength`, no `pattern`), `salary-browser-suite.js` |
| FR-4 | `SalaryCalculator` (`calculateAnnualSalary`), `tests/salary.validate.test.js` |
| FR-5 | `SalaryCalculator` (`formatCents`), `tests/salary.format.test.js` |
| FR-6 | `SalaryCalculator` (step 1, `MESSAGES.REQUIRED`) |
| FR-7 | `SalaryCalculator` (step 2, `MESSAGES.NOT_NUMERIC`) |
| FR-8 | `SalaryCalculator` (step 3, `MESSAGES.TOO_MANY_DECIMALS`) |
| FR-9 | `SalaryCalculator` (step 4, `MESSAGES.NOT_POSITIVE`) |
| FR-10 | `SalaryCalculator` (step 5, `MESSAGES.TOO_LARGE`, `MAX_MONTHLY_CENTS`) |
| FR-11 | `SalaryCalculator` (`SYNTAX` regex, step 2) |
| FR-12 | `SalaryCalculator` (ordered steps 1 to 5, first failure wins) |
| FR-13 | `index.html` (error element is next sibling of the input), `styles.css`, `SalaryPage` (writes into it) |
| FR-14 | `SalaryPage` (`render` empties the result on failure) |
| FR-15 | `SalaryPage` (`render` empties the error and sets the result on success) |
| FR-16 | `SalaryCalculator` (integer cents, string formatting; T3, T6) |
| FR-17 | `index.html` (form with submit button), `SalaryPage` (single `submit` listener) |
| FR-18 | `SalaryPage` (reads the input, never writes it) |
| FR-19 | `index.html` (empty regions, hidden label), `SalaryPage` (no render at mount) |
| FR-20 | `SalaryCalculator` (no locale APIs, manual grouping), `tests/salary.source-guard.test.js`, `run-salary-browser.js` (`de-DE` run) |
| FR-21 | `SalaryPage` (idempotent `render` that replaces text) |
| FR-22 | `SalaryPage` (`render` overwrites all outputs) |
| NFR-1 | `SalaryPage` (`textContent` only), `tests/salary.source-guard.test.js`, `salary-browser-suite.js` (SC-64) |
| NFR-2 | `SalaryPage`, `index.html` (no `name`, no external URL), `salary-browser-suite.js` (storage and resource checks), source guard |
| NFR-3 | `SalaryCalculator` (total function, validation at one boundary), `tests/salary.validate.test.js` |
| NFR-4 | `index.html`, `salary.js` (classic script, T1), `styles.css`; no dependencies |
| NFR-5 | `index.html` (label, `aria-describedby`, `role="alert"`, tab order), `SalaryPage` (`aria-invalid` set and removed), `salary-browser-suite.js` |
| NFR-6 | `run-salary-browser.js`, `salary-browser-suite.js` |
| NFR-7 | `tests/*.test.js`, `salary-browser-suite.js`, `run-salary-browser.js`; separation of `SalaryCalculator` from `SalaryPage` |
| NFR-8 | `SalaryCalculator` (linear regex, length check before conversion), `salary-browser-suite.js` (timing) |
| NFR-9 | `SalaryCalculator` (total function), `tests/salary.source-guard.test.js` (no network or file API names) |
| NFR-10 | `SalaryCalculator` (`MESSAGES`, single owner), `tests/salary.validate.test.js` |
| NFR-11 | `styles.css` (colours with at least 4.5:1 contrast); verified by inspection |
| NFR-12 | `SalaryCalculator` (constant messages), `SalaryPage`, `run-salary-browser.js` (scrubbed output) |

Over-engineering check: every component maps to a requirement and every requirement maps to a component. Each abstraction has more than one caller or a test seam: `MESSAGES` (page, tests, browser suite), `mount(root)` (browser and stub tests), `formatCents` (calculation and format tests). There is no state model, config, event layer, or CSP. Simplest alternative considered: a single inline script using `Number` and `toFixed`. It is rejected because it breaks FR-16, FR-20 and NFR-7.

## 13. Revision History

| Version | Date | Change | Trigger (review finding / human request) |
|---------|------|--------|-------------------------------------------|
| 1 | 2026-12-21 | Initial architecture draft. | Stage 2 brief from the orchestrator (approved `docs/requirements.md` v1). |
