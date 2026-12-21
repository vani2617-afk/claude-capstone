# Traceability Matrix — Annual Salary Calculator

Based on: docs/requirements.md (Version 1, Approved), docs/architecture.md (Version 2, Approved), docs/design-review.md (Version 2, Round 1 and Round 2), docs/impl-plan.md (Version 1, Approved, tasks T-01 to T-28), user-story/user-story.txt (JIRA EPMCDMETST-80185)   Version: 6   Status: Draft

Scope: stage 5, group P1 (docs/impl-plan.md v1 tasks T-11 to T-21, all Done). P0 tasks T-01 to T-10 are Done. P2 tasks T-22 to T-26 and P3 tasks T-27 and T-28 are Todo. Their coverage is marked `Not Found` or pending in section 1 and section 6. The Test column lists the test files in `tests/` and the browser suite `salary-browser-suite.js` as they exist now. The Code file column is unchanged from version 5. Rebuild this file at each docs-sync run.

Status legend (section 1): `Covered` = an automated test exists for every criterion the requirement names, in the layer named. `Partly covered` = at least one named criterion or layer is Todo, manual, or not run; the gap is named in the cell. `Pending` = no test yet. The Chrome and Edge evidence run is T-27 (Todo); browser test rows exist and pass locally, but the formal run record is pending.

`Not Found` in a Test cell means the test does not exist yet. Pending tasks are named in the cell.

## 1. Requirement matrix

Source values: `Story` = traced to a story item in requirements.md §3.2; `Derived (A-n)` = default from assumption A-n; `Added` = added by the analyst, no story item (§3.2 "Added by analyst" rows).

Scenario candidates come from requirements.md §3.1 (candidate tests). Scenario ids in the Test column are the ids that appear in the test names or rows: `tests/salary.validate.test.js` rows are tagged with requirement ids in their labels, and the browser suite rows use the same SC ids. Section 6 gives the layer for every scenario.

Architecture column: component names and section numbers from docs/architecture.md v2 §12 (names as used in §4).

Plan task column: task ids exactly as listed in docs/impl-plan.md §7. §7 and the task "Covers" column agree for all 34 requirements.

Design review column: DR findings from docs/design-review.md that touch the requirement. Status values follow docs/design-review.md. Where design-review.md shows `Resolved` with a human confirmation at G3 or G4, that is shown. Plan constraints (impl-plan v1) are noted with their task ids.

DoD (story) covers FR-1 to FR-22 and NFR-7; it is not repeated per row.

| Requirement ID | Source | Story item(s) | Scenario candidates | Architecture component (architecture v2) | Planned test file(s) (arch §9, §12; plan additions marked) | Plan task(s) (impl-plan v1 §7) | Code file(s) | Test(s) (version 6) | Design review (DR) | Status |
|----|----|----|----|----|----|----|----|----|----|----|
| FR-1 | Story | FR01; AC01; steps 1-9 | Not Found | `index.html` (label bound to input, §6); `salary-browser-suite.js` (§9, §12); `tests/salary.source-guard.test.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.source-guard.test.js` (`FR-1 the label is bound to the input by id and reads exactly "Monthly Salary"`; `FR-1 FR-2 document structure: one title, one main, one h1 different from the button label`; `FR-1 FR-2 NFR-5 the input precedes the button in document order`); `salary-browser-suite.js` check `FR-1-LABELLED-INPUT`. Scenario ids: none (no SC id cites FR-1). | None | Covered |
| FR-2 | Story | FR02; AC02; steps 1-9 | Not Found | `index.html` (submit button, §6); `salary-browser-suite.js` (§9, §12); `tests/salary.source-guard.test.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.source-guard.test.js` (`FR-2 FR-17 exactly one submit control labelled "Calculate Annual Salary"`; `FR-1 FR-2 document structure ...`); `salary-browser-suite.js` check `FR-2-BUTTON`. Scenario ids: none. | DR-16 (Resolved; heading text differs from button label) | Covered |
| FR-3 | Story | FR03; steps 1-9 | Not Found | `index.html` (`type="text"`, no `maxlength`, no `pattern`; §2 T8, §12); `salary-browser-suite.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.source-guard.test.js` (`FR-3 NFR-2 NFR-5 the input is type text without maxlength, pattern, required, name or tabindex`); `salary-browser-suite.js` check `FR-3-TEXT-STAYS` (`abc` and `25,000.00` typed and kept). Scenario ids: none. | None | Covered |
| FR-4 | Story | FR04; AC03; TC01; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`calculateAnnualSalary`) (§4.1, §12) | `tests/salary.validate.test.js` | T-07, T-13, T-19 | `salary.js` (`calculateAnnualSalary`, T-07) | `tests/salary.validate.test.js` (SC rows tagged FR-4: SC-01, SC-09, SC-40 row `0.01`; all SC-01 to SC-69 rows via `calculateAnnualSalary`; `FR-16 exact decimal product ...`). `salary-browser-suite.js` rows SC-01 to SC-19, SC-40-3, SC-41-1, SC-42 to SC-46, SC-48-1, SC-48-2, SC-49-1, SC-67, and SC-78-REQUEST-SUBMIT (`1` gives `12.00`). Scenario ids: SC-01 to SC-19, SC-40, SC-42 to SC-46, SC-48, SC-49, SC-67, SC-78. | DR-18 (formatCents precision gaps, Resolved) | Covered |
| FR-5 | Story | FR05; AC04; AC05; TC01, TC02, TC03; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`formatCents`) (§4.1, §12) | `tests/salary.format.test.js` | T-07, T-14, T-19 | `salary.js` (`formatCents`, T-07) | `tests/salary.format.test.js` (`FR-5 formatCents(...) is ...` cases; `FR-5 formatCents pads small values to at least three digits`; `FR-5 FR-16 grouping thresholds through calculateAnnualSalary at 3, 4, 7 and 8 whole digits`; `FR-5 every result has exactly two decimals, no leading comma and no currency symbol`; `FR-5 a sweep of cents values 1 to 5,000 always matches the result pattern`; `FR-5 formatCents uses a comma for thousands and a full stop for decimals only`). `tests/salary.validate.test.js` rows tagged FR-5: SC-01, SC-02, SC-03, SC-14, SC-16, SC-18, SC-42. Browser rows as FR-4. Scenario ids: SC-01, SC-02, SC-03, SC-14, SC-16, SC-18, SC-42. | DR-18 (Resolved) | Covered |
| FR-6 | Story | FR06; VR01; AC06; TC10; message "Monthly Salary is required." | SC-24, SC-39, SC-50 | `SalaryCalculator` step 1 (`MESSAGES.REQUIRED`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (`validateMonthlySalary` step 1, T-06) | `tests/salary.validate.test.js` (SC-24, SC-39, SC-50 tagged FR-6; `SC-24 FR-6 null and undefined are REQUIRED`); `tests/salary.page.test.js` (`SC-24 FR-6 an empty submit shows the required message`); `salary-browser-suite.js` rows SC-24, SC-39, SC-50. Scenario ids: SC-24, SC-39, SC-50. | None | Covered |
| FR-7 | Story | FR06; VR04; VR06; AC09; TC09; message "Please enter a valid numeric salary." | SC-23, SC-48, SC-51 to SC-64, SC-68, SC-69 | `SalaryCalculator` step 2 (`MESSAGES.NOT_NUMERIC`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 2, T-06) | `tests/salary.validate.test.js` (SC rows tagged FR-7: SC-23, SC-51 to SC-64, SC-68; SC-69 rows via `validateMonthlySalary`); `salary-browser-suite.js` rows for the same ids (expected message). Scenario ids: SC-23, SC-48, SC-51 to SC-64, SC-68, SC-69. | None | Covered |
| FR-8 | Story | FR06; VR05; AC10; TC11; message "Monthly Salary cannot have more than two decimal places." | SC-25, SC-31, SC-33, SC-37, SC-40, SC-41, SC-43, SC-49, SC-66 | `SalaryCalculator` step 3 (`MESSAGES.TOO_MANY_DECIMALS`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 3, T-06) | `tests/salary.validate.test.js` (SC-25, SC-31, SC-37, SC-40 `0.001`, SC-41 `1000000.001`, SC-43 `5000.500`, SC-49 `1,000.000` tagged FR-8); `salary-browser-suite.js` rows for the same ids. Scenario ids: SC-25, SC-31, SC-37, SC-40, SC-41, SC-43, SC-49. SC-33 and SC-66 are D outcomes tagged FR-12. | None | Covered |
| FR-9 | Story | FR06; VR02; VR06; AC07; TC06; TC07; message "Monthly Salary must be greater than 0." | SC-20, SC-21, SC-26, SC-27, SC-28, SC-32, SC-34, SC-38, SC-40, SC-65, SC-72 | `SalaryCalculator` step 4 (`MESSAGES.NOT_POSITIVE`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 4, T-06) | `tests/salary.validate.test.js` (SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-40 `0`, SC-65 tagged FR-9); `salary-browser-suite.js` rows for the same ids; SC-72 in section 6 (browser and page). Scenario ids: SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-40, SC-65, SC-72. | None | Covered |
| FR-10 | Story | FR06; VR03; AC08; TC05; TC08; message "Monthly Salary cannot exceed 1,000,000.00." | SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45, SC-47 | `SalaryCalculator` step 5 (`MESSAGES.TOO_LARGE`, `MAX_MONTHLY_CENTS`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 5, T-06) | `tests/salary.validate.test.js` (SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45 tagged FR-10); `tests/salary.validate.test.js` `FR-16 boundary values around the maximum ...`; `salary-browser-suite.js` rows for the same ids, SC-47 included. Scenario ids: SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45, SC-47. | None | Covered |
| FR-11 | Story | FR03; VR04; VR06; AC09 | SC-01, SC-02, SC-05, SC-09, SC-10, SC-11, SC-12, SC-17, SC-19, SC-27, SC-34, SC-38, SC-39, SC-46, SC-48, SC-49, SC-50 to SC-63, SC-65, SC-67, SC-68, SC-69 | `SalaryCalculator` (`SYNTAX` regex, step 2) (§2 T4, §4.1, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (`SYNTAX`, T-06) | `tests/salary.validate.test.js` (SC rows tagged FR-11: SC-01, SC-02, SC-10, SC-11, SC-12, SC-17, SC-19, SC-46, SC-48, SC-67, SC-69; syntax rows SC-50 to SC-63 and SC-68 through the FR-7 tag); `salary-browser-suite.js` rows for the same ids. Scenario ids: SC-01, SC-02, SC-10, SC-11, SC-12, SC-17, SC-19, SC-46, SC-48, SC-50 to SC-63, SC-67, SC-68, SC-69. | None | Covered |
| FR-12 | Derived (A-10) | FR06 (rule precedence) | SC-32, SC-33, SC-40, SC-41, SC-61, SC-66 | `SalaryCalculator` (ordered steps 1 to 5, first failure wins) (§4.1, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (ordered steps, T-06) | `tests/salary.validate.test.js` (`FR-12 precedence ...` cases for `-5000.123`, `0.001`, `-abc`, `1000000.001`, `-1000000.01`, `-0.001`; SC-32, SC-33, SC-61, SC-66 tagged FR-12); `salary-browser-suite.js` rows SC-32, SC-33, SC-61-3, SC-66. Scenario ids: SC-32, SC-33, SC-61, SC-66. | None | Covered |
| FR-13 | Story | FR06; VR07; steps 1-9 | Not Found | `index.html` (`#salary-error` is the next sibling of the input, §6); `styles.css` (§4); `SalaryPage` (§4.2, §12) | `salary-browser-suite.js`; `tests/salary.source-guard.test.js`; `tests/salary.page.test.js` | T-03, T-04, T-08, T-17, T-20 | `index.html` (T-03); `styles.css` (T-04); `salary.js` (`SalaryPage`, T-08) | `tests/salary.source-guard.test.js` (`FR-13 the error element directly follows the input and nothing focusable lies between`); `tests/salary.assets.test.js` (`NFR-11 FR-13 the invalid look is keyed to aria-invalid and the error element is not hidden with display none`); `salary-browser-suite.js` check `FR-13-ADJACENT`. Scenario ids: none. | DR-14 (result and error area ids, Resolved) | Covered |
| FR-14 | Story | FR07; AC11; steps 1-9 | SC-70 | `SalaryPage` (`render`, failure branch) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` failure branch, T-08) | `tests/salary.page.test.js` (`SC-70 FR-14 a failure after a success empties the result and shows the error`); `salary-browser-suite.js` row SC-70. Scenario ids: SC-70. | DR-14, DR-15 (Resolved) | Covered |
| FR-15 | Story | FR08; AC12; steps 1-9 | SC-71 | `SalaryPage` (`render`, success branch) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` success branch, T-08) | `tests/salary.page.test.js` (`SC-71 FR-15 a success after a failure removes the error and aria-invalid`); `salary-browser-suite.js` row SC-71. Scenario ids: SC-71. | DR-14, DR-15 (Resolved) | Covered |
| FR-16 | Story | FR04; AC03; TC04; TC12 | SC-04, SC-06, SC-08, SC-13, SC-15 | `SalaryCalculator` (integer cents, string formatting) (§2 T3, T6; §4.1, §12) | `tests/salary.validate.test.js`; `tests/salary.source-guard.test.js` | T-07, T-13, T-14, T-16, T-19 | `salary.js` (integer cents, `formatCents`, T-07) | `tests/salary.validate.test.js` (SC-04, SC-06, SC-08, SC-13 four rows, SC-15, SC-17, SC-44 tagged FR-16; `FR-16 exact decimal product of ... and 12 is ...` for seven pairs; `FR-16 exhaustive cents sweep 1 to 2,000 matches the BigInt oracle`; `FR-16 boundary values around the maximum keep cents safe ...`); `tests/salary.source-guard.test.js` (`FR-16` token tests for `parseFloat`, `toFixed`, `Math.round` in `salary.js` and `index.html`); `salary-browser-suite.js` rows SC-04, SC-06, SC-08, SC-13-1 to SC-13-4, SC-15, SC-17, SC-44. Scenario ids: SC-04, SC-06, SC-08, SC-13, SC-15, SC-17, SC-44. | DR-9 (`Number.isSafeInteger` invariant, Resolved); DR-18 (Resolved) | Covered |
| FR-17 | Derived (A-11) | none (story says "click" only) | SC-78 | `index.html` (form with submit button, §6); `SalaryPage` (single `submit` listener, §4.2); structural checks and `requestSubmit()` (T15, §9) | `salary-browser-suite.js`; `tests/salary.page.test.js`; `tests/salary.source-guard.test.js` | T-03, T-08, T-15, T-16, T-17, T-21 | `index.html` (T-03); `salary.js` (submit listener, T-08) | `tests/salary.page.test.js` (`FR-17 preventDefault is called on every submit, valid or invalid`; `FR-17 T15 exactly one submit listener and no key or input listeners`); `tests/salary.source-guard.test.js` (`FR-17 the form is a novalidate form with the id the script looks up`; keydown, keypress and keyup token tests tagged `FR-17 T15`); `salary-browser-suite.js` rows SC-78-STRUCTURE, SC-78-REQUEST-SUBMIT, SC-78-DEFAULT-PREVENTED. Scenario ids: SC-78 (structural and `requestSubmit()` forms only). Real keyboard Enter is Not Found as an automated test; it is a manual check (impl-plan §6.1). | DR-2 (Resolved, human-confirmed at G3); DR-5 (Resolved); DR-19 (High, Resolved: option B, human decision at G3); DR-20 (Open in design-review.md; `defaultPrevented` check present in SC-78-DEFAULT-PREVENTED) | Partly covered: real Enter key is manual (DR-19 option B) |
| FR-18 | Derived (A-12) | none (story silent on field content) | SC-77 | `SalaryPage` (reads the input, never writes it) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`mount` reads input, T-08) | `tests/salary.page.test.js` (`SC-77 FR-18 the input value is never assigned and focus is never moved`); `salary-browser-suite.js` row SC-77 and check `FR-3-TEXT-STAYS`. Scenario ids: SC-77. | DR-5 (Resolved; reload would lose typed text) | Covered |
| FR-19 | Story | steps 1-9 | SC-75 | `index.html` (empty `#salary-error` and `#annual-salary`, hidden label; §6); `SalaryPage` (no render at mount) (§12) | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-08, T-15, T-17, T-20 | `index.html` (T-03); `salary.js` (no render at mount, T-08) | `tests/salary.page.test.js` (`SC-75 FR-19 mount renders nothing: no text writes, no attributes, label untouched`); `tests/salary.source-guard.test.js` (`FR-19 the error and result areas are empty and the result label is hidden in the markup`); `salary-browser-suite.js` row SC-75. Scenario ids: SC-75. | DR-14 (Resolved) | Covered |
| FR-20 | Added (locale; supports FR05) | FR05 | Not Found | `SalaryCalculator` (no locale APIs, manual grouping; §4.1, §12); `run-salary-browser.js` (`de-DE` run; §9) | `tests/salary.format.test.js`; `tests/salary.source-guard.test.js`; `salary-browser-suite.js`; `run-salary-browser.js` | T-07, T-10, T-11, T-16, T-24, T-25, T-27 | `salary.js` (no locale APIs, T-07); `run-salary-browser.js` (`de-DE` option, T-10 spike) | `tests/salary.source-guard.test.js` (`FR-20 salary.js reads no locale, window or navigator state`; `Intl` and `toLocaleString` tokens tagged FR-20 in `salary.js` and `index.html`); `tests/salary.validate.test.js` (SC-58 tagged `FR-7 FR-20`). Browser: `salary-browser-suite.js` check `LOCALE-NOT-APPLIED` (de-DE run only) and the same SC rows. Scenario ids: SC-58 (Node); browser rows in the `de-DE` run. Not Found: child-process locale test `tests/salary.format.test.js` (T-25, Todo); de-DE evidence run (T-24 Todo, T-27 Todo). | DR-9 (Resolved, child-process check is supporting only); DR-23 (Medium, Open; precondition present in the suite, T-24 still Todo) | Partly covered: T-24, T-25, T-27 pending |
| FR-21 | Added (repeat submission) | none | SC-74 | `SalaryPage` (idempotent `render` that replaces text) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (idempotent `render`, T-08) | `tests/salary.page.test.js` (`SC-74 FR-21 three identical failures leave exactly one message`; `SC-74 FR-21 three identical successes leave exactly one result`); `salary-browser-suite.js` rows SC-74-ERROR, SC-74-RESULT. Scenario ids: SC-74. Repeated-error announcement to assistive technology is Not Found (manual, RK-4, impl-plan §6.1). | DR-11 (RK-4 accepted risk); DR-15 (Resolved) | Covered (announcement is manual) |
| FR-22 | Added (consecutive submissions) | none | SC-72, SC-73 | `SalaryPage` (`render` overwrites all outputs) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` overwrites outputs, T-08) | `tests/salary.page.test.js` (`SC-72 FR-22 a second different failure shows only the latest message`; `SC-73 FR-22 a second different success shows only the latest result`; `SC-72 FR-22 failure then success then failure shows only the last outcome`); `salary-browser-suite.js` rows SC-72, SC-73. Scenario ids: SC-72, SC-73. | DR-15 (Resolved) | Covered |
| NFR-1 | Added (security) | none | SC-64 | `SalaryPage` (`textContent` only; §8); `salary-browser-suite.js` (SC-64); source guard (§9, §12) | `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-08, T-15, T-16, T-23 | `salary.js` (`textContent` only, T-08) | `tests/salary.source-guard.test.js` (`innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` tokens tagged NFR-1 in `salary.js` and `index.html`; self-tests); `tests/salary.validate.test.js` (`SC-64 FR-7 NFR-1 NFR-3` via both calculator functions); `salary-browser-suite.js` row SC-64 (`NOT_NUMERIC` message). Scenario ids: SC-64. Not Found: script-run and zero-element DOM check for SC-64 (T-23, Todo). | DR-12 (Resolved, source guard tokens) | Partly covered: T-23 DOM check Todo |
| NFR-2 | Added (security, privacy) | none | Not Found | `SalaryPage`; `index.html` (no `name`, no external URL, CSP meta tag; T13); `salary-browser-suite.js` (storage and resource checks) (§8, §12) | `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-03, T-08, T-16, T-17, T-23 | `index.html` (T-03); `salary.js` (T-08) | `tests/salary.source-guard.test.js` (`NFR-2 the CSP meta contains exactly the four directives and no script-src, style-src or default-src`; `FR-3 NFR-2 NFR-5 ...`; `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `WebSocket`, `sendBeacon`, `fetch` and `XMLHttpRequest` token tests). Not Found: browser storage and cookie checks after submits (T-23, Todo); resource-entry check is supporting only (DR-20). Scenario ids: none. | DR-10 (Resolved, human-confirmed at G3); DR-20 (Open; source guard is the network evidence) | Partly covered: T-23 browser storage checks Todo |
| NFR-3 | Added (security) | none | SC-01 to SC-78 (per NFR-3 target text) | `SalaryCalculator` (total function, validation at one boundary) (§4.1, §7, §12) | `tests/salary.validate.test.js`; `salary-browser-suite.js` (exception capture, DR-22) | T-06, T-07, T-12, T-13, T-23 | `salary.js` (T-06, T-07) | `tests/salary.validate.test.js` (`NFR-3 the table holds at least 30 invalid and 10 valid inputs`; `NFR-3 invalid input ... does not throw` and `NFR-3 valid input ... does not throw` cases; `NFR-3 an object whose conversion methods throw is rejected without calling them`; `NFR-3 the validation never returns a code without a message`; `SC-30 SC-35 SC-47 NFR-9 ...`); `tests/salary.page.test.js` (`DR-5 NFR-3 mount on an empty page does not throw and returns false`); `salary-browser-suite.js` check `RUN-ERRORS` (window `error`, `securitypolicyviolation` and `console.error` capture across the whole run, T-12). Not Found: explicit per-id 0-exception checks for SC-24, SC-30, SC-47, SC-50, SC-64 (T-23, Todo). | DR-22 (Medium, Open; capture implemented in T-12, per-id checks T-23) | Partly covered: T-23 Todo |
| NFR-4 | Added (repository constraint, section 7) | none | Not Found | `index.html`; `styles.css`; `salary.js` as classic script (T1); `package.json` (no dependencies, T14); §10 | `tests/salary.source-guard.test.js`; `tests/salary.assets.test.js`; `package.json` contract check | T-01, T-03, T-04, T-05, T-16, T-17, T-28 | `index.html` (T-03); `styles.css` (T-04); `salary.js` (T-05); `package.json` (T-01) | `tests/salary.source-guard.test.js` (`NFR-4 <file> contains no http:// or https:// URL`; `NFR-4 <file> contains no @import and no external url(...)`; `NFR-4 salary.js is the last element in body and the only script`; `NFR-4 NFR-7 package.json matches the contract ...`; `NFR-4 guard self-test` cases); `tests/salary.page.test.js` (`NFR-4 requiring salary.js in Node touches no global and has no side effect`). Browser runs load the page from the file system (`run-salary-browser.js`, file URL). Scenario ids: none. | DR-6 (Resolved, human-confirmed at G3); DR-10 (Resolved, human-confirmed at G3) | Covered |
| NFR-5 | Story | VR07 | Not Found | `index.html` (label, `aria-describedby`, `role="alert"`, title, heading, tab order; §6); `SalaryPage` (`aria-invalid` set and removed) (§4.2, §12) | `tests/salary.page.test.js`; `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-03, T-08, T-15, T-17, T-20, T-21 | `index.html` (T-03); `salary.js` (`aria-invalid` set and removed, T-08) | `tests/salary.page.test.js` (`NFR-5 aria-invalid is "true" only while an error is shown`; `FR-17 T15 exactly one submit listener ...`); `tests/salary.source-guard.test.js` (`NFR-5 aria wiring: describedby, role alert, labelledby`; `FR-3 NFR-2 NFR-5 ...`; `FR-1 FR-2 NFR-5 ...`); `tests/salary.assets.test.js` (`NFR-11 FR-13 ...`); `salary-browser-suite.js` checks `NFR-5-ARIA` and `FR-13-ADJACENT`. Scenario ids: none cite NFR-5 (candidates Not Found). Manual: Space on the button and screen-reader announcement (U2, impl-plan §6.1, RK-4). | DR-2 (Enter and Tab manual, Resolved, human-confirmed at G3); DR-11 (Resolved); DR-16 (Resolved) | Partly covered: Space and screen reader are manual |
| NFR-6 | Derived (A-8) | none (story silent on browsers) | SC-01 to SC-78 (per NFR-6 target text) | `run-salary-browser.js`; `salary-browser-suite.js` (§9, §12; RK-13, T15) | `run-salary-browser.js`; `salary-browser-suite.js` | T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-26, T-27 | `run-salary-browser.js` (T-10 spike, T-11 full runner); `salary-browser-suite.js` (T-12, T-19 to T-21) | `salary-browser-suite.js`: 104 table rows (SC-01 to SC-69 with sub-ids) and 19 check rows (`MOUNT-OK`, `SC-75`, `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS`, `SC-70`, `SC-71`, `SC-72`, `SC-73`, `SC-74-ERROR`, `SC-74-RESULT`, `SC-76`, `SC-77`, `FR-13-ADJACENT`, `NFR-5-ARIA`, `SC-78-STRUCTURE`, `SC-78-REQUEST-SUBMIT`, `SC-78-DEFAULT-PREVENTED`, `RUN-ERRORS`): 123 in the default run, 124 with `LOCALE-NOT-APPLIED` in the `de-DE` run. Not part of `node --test`. `tests/salary.runner-safety.test.js` (`nfr6_extract_result_accepts_one_valid_block`, `nfr6_extract_result_rejects_*`). Scenario ids: SC-01 to SC-78. Not Found: Chrome and Edge evidence run record (T-27, Todo); Firefox and Safari not run (A-8, RK-7). | DR-1 (High, Resolved); DR-2 (Resolved, human-confirmed at G3); DR-4 (Resolved, human-confirmed at G3); DR-19 (High, Resolved: option B, human decision at G3); DR-21 (Open in design-review.md; containment and stale cleanup in T-09, T-11); DR-24 (Low, Open) | Partly covered: T-27 evidence run pending; NFR-6 partly met under DR-19 option B |
| NFR-7 | Story | Definition of Done | Not Found | `tests/*.test.js`; `salary-browser-suite.js`; `run-salary-browser.js`; `package.json` (`npm test`) (§9, §10, §12) | `tests/salary.validate.test.js`; `tests/salary.format.test.js`; `tests/salary.page.test.js`; `tests/salary.source-guard.test.js`; `tests/salary.assets.test.js`; `tests/salary.runner-safety.test.js` (plan addition) | T-01, T-02, T-09, T-10, T-11, T-12, T-17, T-18, T-19, T-20, T-26, T-27, T-28 | `package.json` (T-01) | Every FR and NFR has at least one test row in this matrix (section 1). Node files: `tests/salary.validate.test.js`, `tests/salary.format.test.js`, `tests/salary.page.test.js`, `tests/salary.source-guard.test.js`, `tests/salary.assets.test.js`, `tests/salary.runner-safety.test.js`. Real-DOM: `salary-browser-suite.js` (T-19 to T-21, T-12). Not Found: `tests/salary.timing.test.js` (T-22, Todo); browser security and reliability checks (T-23, Todo); FR-20 child-process test (T-25, Todo); evidence run (T-27, Todo). Scenario ids: see section 6. | DR-6 (Resolved, human-confirmed at G3); DR-7 (Resolved); DR-8 (Resolved); DR-21 and DR-24 (Open); DR-25 (Low, Accepted at G4: keep `>=20`) | Partly covered: P2 and P3 tasks pending |
| NFR-8 | Added (performance) | none | SC-47 | `SalaryCalculator` (linear regex, length check before conversion; §2 T4, T5; §4.1, §8, §12); Node timing (§9); `salary-browser-suite.js` (functional check only) | `tests/salary.validate.test.js` (timing, architecture §9 and §12); `tests/salary.timing.test.js` (plan T-22, plan addition); `tests/salary.assets.test.js`; `salary-browser-suite.js` | T-06, T-18, T-22 | `salary.js` (linear regex, length check, T-06) | `tests/salary.assets.test.js` (`NFR-8 index.html, salary.js and styles.css together are under 100,000 bytes`); `tests/salary.validate.test.js` (SC-47 tagged `NFR-8 NFR-9`, functional `TOO_LARGE` outcome; the 100 ms timing assertion is not in this file); `salary-browser-suite.js` row SC-47 (functional only, DR-3). Not Found: `tests/salary.timing.test.js` (100 ms timing, T-22, Todo). Scenario ids: SC-47. | DR-3 (Resolved); DR-8 (Resolved); DR-19 (Resolved: option B, timing measured in Node) | Partly covered: timing test Not Found (T-22) |
| NFR-9 | Added (error handling) | none | SC-24, SC-30, SC-50, SC-64 | `SalaryCalculator` (total function; §7); source guard (no network or file API names; §9, §12) | `tests/salary.validate.test.js`; `tests/salary.source-guard.test.js`; `tests/salary.timing.test.js` (plan T-22, plan addition) | T-06, T-13, T-16, T-22, T-23 | `salary.js` (total function, T-06) | `tests/salary.validate.test.js` (`SC-30 SC-35 SC-47 NFR-9 a 400, 10,000 and 100,000 digit input gives TOO_LARGE without throwing`; SC-50 tagged `FR-6 NFR-9`; SC-47); `tests/salary.source-guard.test.js` (`fetch`, `XMLHttpRequest`, `import()`, `require()` token tests tagged NFR-2 NFR-9 or NFR-4 NFR-9); `salary-browser-suite.js` rows SC-24, SC-30, SC-50, SC-64 and check `RUN-ERRORS`. Scenario ids: SC-24, SC-30, SC-47, SC-50, SC-64. Not Found: explicit per-id 0-exception checks (T-23, Todo); timing file (T-22, Todo). | DR-22 (Medium, Open; per-id checks T-23) | Partly covered: T-23 and T-22 pending |
| NFR-10 | Added (usability, exact text) | Expected Error Messages (exact text) | Not Found | `SalaryCalculator` (`MESSAGES`, single owner) (§4, §6, §12) | `tests/salary.validate.test.js` | T-05, T-13 | `salary.js` (`MESSAGES`, T-05) | `tests/salary.validate.test.js` (`NFR-10 the five messages equal the story text exactly (5 of 5)`; `NFR-10 MESSAGES, SalaryCalculator and SalaryPage are frozen`; `NFR-10 constants: maximum is 100,000,000 cents and the annual factor is 12`). Browser rows compare the expected message text. Scenario ids: none. | None | Covered |
| NFR-11 | Added (readability, WCAG 2.1 AA) | none | Not Found | `styles.css` (named colour custom properties with at least 4.5:1 contrast; §6 styles contract, §12); contrast ratio test | `tests/salary.assets.test.js` | T-04, T-18 | `styles.css` (T-04) | `tests/salary.assets.test.js` (`NFR-11 contrast function self-test` cases; `NFR-11 the .error and .result rules use the custom properties through var(...)`; `NFR-11 the error text on the error background has a contrast ratio of at least 4.5`; `NFR-11 the result text on the result background has a contrast ratio of at least 4.5`). Scenario ids: none. | DR-8 (Resolved) | Covered |
| NFR-12 | Added (security, outputs) | none | Not Found | `SalaryCalculator` (constant messages); `SalaryPage`; `run-salary-browser.js` (scrubbed output) (§7, §8, §12) | `tests/salary.source-guard.test.js`; `tests/salary.runner-safety.test.js` (plan addition) | T-02, T-08, T-09, T-10, T-11, T-15, T-16, T-26, T-28 | `.gitignore` (T-02); `run-salary-browser.js` (containment helper, T-09); `salary.js` (T-05, T-08) | `tests/salary.runner-safety.test.js` (`nfr12_valid_uuid_resolves_inside_run_base`; `nfr12_rejects_run_id_*`; `nfr12_rejects_non_string_workspace`; `nfr12_error_text_contains_no_absolute_path`; `nfr12_stale_cleanup_removes_only_old_uuid_directories_inside_the_run_base`; `nfr12_stale_cleanup_without_a_run_base_removes_nothing_and_does_not_throw`); `tests/salary.source-guard.test.js` (`NFR-12 <file> contains no absolute local path` for `index.html`, `styles.css`, `salary.js`, `docs/impl-plan.md`; `NFR-12 NFR-7 .gitignore lists .tmp-browser-run/ and .env`). Not Found: runner exit codes, no path in output, and fake-token leak test without a browser (T-26, Todo). Scenario ids: none. | DR-4 (Resolved, human-confirmed at G3; temp path not printed) | Partly covered: T-26 and T-28 pending |

## 2. Story item coverage

Each story item must map to at least one requirement ID.

| Story item | Requirement ID(s) | Status |
|----|----|----|
| FR01 | FR-1 | Traced |
| FR02 | FR-2 | Traced |
| FR03 | FR-3, FR-11 | Traced |
| FR04 | FR-4, FR-16 | Traced |
| FR05 | FR-5 (story); FR-20 (added) | Traced |
| FR06 | FR-6, FR-7, FR-8, FR-9, FR-10, FR-12, FR-13 | Traced |
| FR07 | FR-14 | Traced |
| FR08 | FR-15 | Traced |
| VR01 | FR-6 | Traced |
| VR02 | FR-9 | Traced |
| VR03 | FR-10 | Traced |
| VR04 | FR-7, FR-11 | Traced |
| VR05 | FR-8 | Traced |
| VR06 | FR-7, FR-9, FR-11 | Traced |
| VR07 | FR-13, NFR-5 | Traced |
| AC01 | FR-1 | Traced |
| AC02 | FR-2 | Traced |
| AC03 | FR-4, FR-16 | Traced |
| AC04 | FR-5 | Traced |
| AC05 | FR-5 | Traced |
| AC06 | FR-6 | Traced |
| AC07 | FR-9 | Traced |
| AC08 | FR-10 | Traced |
| AC09 | FR-7, FR-11 | Traced |
| AC10 | FR-8 | Traced |
| AC11 | FR-14 | Traced |
| AC12 | FR-15 | Traced |
| TC01 | SC-01 (FR-4, FR-5, FR-11) | Traced |
| TC02 | SC-02 (FR-5, FR-11) | Traced |
| TC03 | SC-03 (FR-5) | Traced |
| TC04 | SC-04 (FR-16) | Traced |
| TC05 | SC-05 (FR-10) | Traced |
| TC06 | SC-20 (FR-9) | Traced |
| TC07 | SC-21 (FR-9) | Traced |
| TC08 | SC-22 (FR-10) | Traced |
| TC09 | SC-23 (FR-7) | Traced |
| TC10 | SC-24 (FR-6) | Traced |
| TC11 | SC-25 (FR-8) | Traced |
| TC12 | SC-06 (FR-16) | Traced |
| Message "Monthly Salary is required." | FR-6 | Traced |
| Message "Monthly Salary must be greater than 0." | FR-9 | Traced |
| Message "Monthly Salary cannot exceed 1,000,000.00." | FR-10 | Traced |
| Message "Please enter a valid numeric salary." | FR-7 | Traced |
| Message "Monthly Salary cannot have more than two decimal places." | FR-8 | Traced |
| Expected Error Messages (exact text) | NFR-10 | Traced |
| Expected behaviour steps 1-9 | FR-1, FR-2, FR-3, FR-4, FR-5, FR-13, FR-14, FR-15, FR-19 | Traced |
| Definition of Done | FR-1 to FR-22, NFR-7 | Traced (range) |
| Story statement and objective (story lines "Story" and "Objective") | Not Found in requirements §3.2 | Not Found |

## 3. Derived and added items (no story item)

| Item (requirements.md §3.2) | Source | Requirement ID(s) |
|----|----|----|
| Derived: A-8 (story is silent on browsers) | Derived | NFR-6 |
| Derived: A-10 (story gives no precedence order) | Derived | FR-12 |
| Derived: A-11 (story says "click" only) | Derived | FR-17 |
| Derived: A-12 (story is silent on field content after submit) | Derived | FR-18 |
| Added by analyst: locale independence, supports FR05 | Added | FR-20 |
| Added by analyst: repeat submission | Added | FR-21 |
| Added by analyst: consecutive submissions | Added | FR-22 |
| Added by analyst: security rules (`.claude/rules/security.md`) | Added | NFR-1, NFR-2, NFR-3, NFR-12 |
| Added by analyst: repository constraint (section 7) | Added | NFR-4 |
| Added by analyst: performance and error-handling policy | Added | NFR-8, NFR-9 |
| Added by analyst: readability, WCAG 2.1 AA | Added | NFR-11 |

## 4. Open items, mismatches and gaps

Each item is reported, not fixed, by docs-sync. The owner resolves it. Items closed since version 5 are listed as closed with the evidence.

| Item | Requirements touched | Owner to resolve | Status |
|----|----|----|----|
| DR-19 (High): NFR-6 "All of SC-01 to SC-78 pass in Chrome and Edge in automated runs" and NFR-8 "measured in Chrome" versus T15 structural SC-78 and Node timing. Option B accepted at G3 per `.sdlc/state.md` (Decisions [3]) and recorded in `docs/design-review.md` as Resolved (human decision at G3). Impl-plan v1 applies it (preamble, §6, §6.1, T-10, T-21, T-22). | NFR-6, NFR-8, FR-17 | None | Closed in version 6: design-review.md and state agree. The partly-met status of NFR-6 remains (T-27 pending). |
| DR-20 (Medium): browser "page does not reload" and "no new network resource" cannot be observed by the suite | FR-17, NFR-2 | Planner constraint: impl-plan v1 T-21 (defaultPrevented check, present as SC-78-DEFAULT-PREVENTED), T-23 (resource check labelled supporting) | Open in design-review.md; carried to impl-plan v1 |
| DR-21 (Medium): recursive delete safety in the runner | NFR-6, NFR-7, NFR-12 | Planner constraint: impl-plan v1 T-09 (containment helper, tests present), T-10, T-11 (stale cleanup, tests present) | Open in design-review.md; constraint implemented in code and tests |
| DR-22 (Medium): no capture of uncaught exceptions or console errors | NFR-3, NFR-9 | Planner constraint: impl-plan v1 T-12 (capture present as check RUN-ERRORS), T-23 (per-id checks Todo) | Open in design-review.md; capture implemented, per-id checks pending |
| DR-23 (Medium): locale precondition not asserted in the `de-DE` run | FR-20 | Planner constraint: impl-plan v1 T-10, T-24, T-25 | Open in design-review.md. Precondition check `LOCALE-NOT-APPLIED` exists in `salary-browser-suite.js` and the runner prints "locale not applied"; impl-plan T-24 still shows Todo. Owner: implementer (status) or orchestrator (confirm). |
| DR-24 (Low): nonce | NFR-6, NFR-7 | Planner constraint: impl-plan v1 T-11, T-12 (nonce as stale-marker guard only) | Open in design-review.md; carried to impl-plan v1 |
| DR-25 (Low): Node floor | NFR-7 | Planner constraint: impl-plan v1 T-01 (version recorded; `>=22` optional, needs human approval) | Accepted at G4 in design-review.md and `.sdlc/state.md` (keep `>=20`). Closed. |
| U1: architecture §4 tests-row "Covers" omits FR-14, FR-15, FR-21, FR-22 and NFR-3 | FR-14, FR-15, FR-21, FR-22, NFR-3 | architect | Open; plan binds it in impl-plan v1 (T-13, T-15) |
| U2: NFR-5 "Space on the button" has no named evidence in architecture v2 | NFR-5 | architect | Open; plan uses a structural check and manual note (T-15, T-17, T-21, impl-plan §6.1) |
| U4: `fr-FR` locale run is not in architecture v2 | FR-20 | architect (note) | Open; plan requires `de-DE` and makes `fr-FR` optional (T-24) |
| ~~impl-plan §7 vs task "Covers": FR-20 omitted T-11; NFR-6 omitted T-26; NFR-7 range "T-13 to T-21" included tasks whose Covers do not list NFR-7~~ | FR-20, NFR-6, NFR-7 | implementation-planner | Resolved in impl-plan v1 (§7 now equals the task Covers column for all 34 requirements). |
| Two test files not in architecture §10: `tests/salary.runner-safety.test.js` (T-09, T-26) and `tests/salary.timing.test.js` (T-22). T-22 also moves the NFR-8 timing test out of `tests/salary.validate.test.js`, which architecture §9 and §12 name | NFR-6, NFR-7, NFR-8, NFR-9, NFR-12 | architect: amend architecture §9, §10, §12 or accept the plan addition. Impl-plan §6 records them as additions. | Open. `tests/salary.runner-safety.test.js` exists (T-09, with `nfr6_*` and `nfr12_*` tests). `tests/salary.timing.test.js` Not Found (T-22, Todo). |
| `.env.example`: `.claude/rules/security.md` says "Provide `.env.example` with placeholders". Architecture §8 and impl-plan line 48 say no environment variable is read. `.sdlc/state.md` Decisions [4] (2) asks docs-sync to create a placeholder-only file. | NFR-2, NFR-12 | docs-sync | Closed in version 6: `.env.example` exists, is placeholder-only and names no variables. No `process.env` reference was found in the shipped or test files. |
| `.gitignore` edit (T-02, implementer) is not in the `CLAUDE.md` artifact-ownership table. Impl-plan line 13 asks the orchestrator to confirm. The edit is present (`.tmp-browser-run/` at line 7). | NFR-7, NFR-12 | orchestrator | Open; docs-sync does not edit `.gitignore` |
| `package.json` has `name` and `version` fields beyond the T14 list. | NFR-4, NFR-7 | None | Closed: accepted at G5 (`.sdlc/state.md` [5 P0]: "package.json keeps name/version beyond T14 list"). `tests/salary.source-guard.test.js` checks the T14 keys only. |
| T-01 to T-08 are Done, but none had an automated test. | Requirements covered by T-01 to T-08 (section 7) | orchestrator and implementer | Closed in version 6: P1 tests now cover them (T-13 to T-21, see section 1). |
| impl-plan T-24 status is Todo, but the browser suite already contains the `de-DE` precondition (`LOCALE-NOT-APPLIED`) and the runner reports "locale not applied". The `de-DE` run also repeats the SC table. | FR-20, NFR-6 | implementer (status) and orchestrator (confirm) | Open (new in version 6). Code is ahead of the plan status. Not changed here. |
| ~~Impl-plan wording: T-05 cited "section 6 table" and T-08 cited "the table in 4.2" without naming `docs/architecture.md`~~ | FR-6 to FR-10, NFR-10, FR-14, FR-15 | implementation-planner | Resolved in impl-plan v1. |

## 5. Not Found and gaps

- Plan task column: filled from docs/impl-plan.md §7 for every FR-1 to FR-22 and NFR-1 to NFR-12. No plan task cell is `Not Found`.
- Code file column: no `Not Found`. Every FR and NFR has at least one P0 file that implements it.
- Test column: every FR and NFR has at least one test row or check id (section 1). Status counts: 23 rows `Covered`, 11 rows `Partly covered` (FR-17, FR-20, NFR-1, NFR-2, NFR-3, NFR-5, NFR-6, NFR-7, NFR-8, NFR-9, NFR-12). Pending Not Found items named in the cells: `tests/salary.timing.test.js` (T-22), browser storage, cookie and per-id error checks (T-23), `de-DE` locale run status (T-24), child-process locale test (T-25), runner tests without a browser (T-26), Chrome and Edge evidence run (T-27), final scrub (T-28).
- Architecture column: no `Not Found`. Every FR-1 to FR-22 and NFR-1 to NFR-12 has a component and a section reference from docs/architecture.md v2 §12.
- Scenario candidates `Not Found` (no SC ID cites the requirement): FR-1, FR-2, FR-3, FR-13, FR-20; NFR-2, NFR-4, NFR-5, NFR-7, NFR-10, NFR-11, NFR-12. The test cells name check ids or test names for these instead.
- SC-76 (type after an error without submitting) cites assumption A-7 only. No FR cites A-7. It has a browser row (section 6) and no Node test.
- SC-78 has no Node unit test for the Enter key. Its structural and `requestSubmit()` forms are in the browser suite and in the source guard. Real Enter is manual (impl-plan §6.1).
- Story statement and objective have no requirements §3.2 row.
- NFR-5 says "Enter/Space activates the button; verified by DOM test". Architecture v2 gives no named evidence for Space on the button (U2, section 4 above).
- Links checked at version 6 (see section 7): `docs/requirements.md`, `docs/architecture.md`, `docs/design-review.md`, `docs/impl-plan.md`, `user-story/user-story.txt`, `user-story/_extracted.md`, `.sdlc/state.md`, `.env.example`, `index.html`, `styles.css`, `salary.js`, `package.json`, `.gitignore`, `run-salary-browser.js`, `salary-browser-suite.js` and the six files in `tests/`. `docs/traceability.md` is the file rebuilt here. `README.md` and `CHANGELOG.md` are owned by docs-sync and are not rows of this matrix.

## 6. Scenario-to-test layers (SC-01 to SC-78)

Layers: `Node unit` = `tests/salary.validate.test.js` table rows (`validate`) or `tests/salary.page.test.js` stub-root cases (`page`), run by `node --test`. `Browser suite` = row ids in `salary-browser-suite.js` (real DOM, run by `node run-salary-browser.js "<browser-executable>"`, not part of `node --test`). The browser suite runs the same rows in the default run (123 checks) and in the `de-DE` run (124 checks, adds `LOCALE-NOT-APPLIED`). `Structural or manual` = static source-guard evidence or a manual check. `Not Found` = no test or manual evidence exists in that layer at this version.

| SC | Node unit | Browser suite (row ids) | Structural or manual |
|----|----|----|----|
| SC-01 | validate | SC-01 | Not Found |
| SC-02 | validate | SC-02 | Not Found |
| SC-03 | validate | SC-03 | Not Found |
| SC-04 | validate | SC-04 | Not Found |
| SC-05 | validate | SC-05 | Not Found |
| SC-06 | validate | SC-06 | Not Found |
| SC-07 | validate | SC-07 | Not Found |
| SC-08 | validate | SC-08 | Not Found |
| SC-09 | validate | SC-09 | Not Found |
| SC-10 | validate | SC-10 | Not Found |
| SC-11 | validate | SC-11 | Not Found |
| SC-12 | validate | SC-12 | Not Found |
| SC-13 | validate (4 rows) | SC-13-1 to SC-13-4 | Not Found |
| SC-14 | validate | SC-14 | Not Found |
| SC-15 | validate | SC-15 | Not Found |
| SC-16 | validate | SC-16 | Not Found |
| SC-17 | validate | SC-17 | Not Found |
| SC-18 | validate | SC-18 | Not Found |
| SC-19 | validate | SC-19 | Not Found |
| SC-20 | validate | SC-20 | Not Found |
| SC-21 | validate | SC-21 | Not Found |
| SC-22 | validate | SC-22 | Not Found |
| SC-23 | validate | SC-23 | Not Found |
| SC-24 | validate; page (`SC-24 FR-6 an empty submit shows the required message`) | SC-24 | Not Found |
| SC-25 | validate | SC-25 | Not Found |
| SC-26 | validate | SC-26 | Not Found |
| SC-27 | validate (2 rows) | SC-27-1, SC-27-2 | Not Found |
| SC-28 | validate | SC-28 | Not Found |
| SC-29 | validate | SC-29 | Not Found |
| SC-30 | validate (also `SC-30 SC-35 SC-47 NFR-9` case) | SC-30 | Not Found |
| SC-31 | validate | SC-31 | Not Found |
| SC-32 | validate | SC-32 | Not Found |
| SC-33 | validate | SC-33 | Not Found |
| SC-34 | validate | SC-34 | Not Found |
| SC-35 | validate (also `SC-30 SC-35 SC-47 NFR-9` case) | SC-35 | Not Found |
| SC-36 | validate | SC-36 | Not Found |
| SC-37 | validate | SC-37 | Not Found |
| SC-38 | validate | SC-38 | Not Found |
| SC-39 | validate | SC-39 | Not Found |
| SC-40 | validate (3 rows) | SC-40-1 to SC-40-3 | Not Found |
| SC-41 | validate (3 rows) | SC-41-1 to SC-41-3 | Not Found |
| SC-42 | validate | SC-42 | Not Found |
| SC-43 | validate (3 rows) | SC-43-1 to SC-43-3 | Not Found |
| SC-44 | validate | SC-44 | Not Found |
| SC-45 | validate (2 rows) | SC-45-1, SC-45-2 | Not Found |
| SC-46 | validate (3 rows) | SC-46-1 to SC-46-3 | Not Found |
| SC-47 | validate (`NFR-8 NFR-9`, functional `TOO_LARGE`); timing Not Found (`tests/salary.timing.test.js`, T-22, Todo) | SC-47 (functional only, no timing, DR-3) | Not Found |
| SC-48 | validate (3 rows) | SC-48-1 to SC-48-3 | Not Found |
| SC-49 | validate (2 rows) | SC-49-1, SC-49-2 | Not Found |
| SC-50 | validate | SC-50 | Not Found |
| SC-51 | validate | SC-51 | Not Found |
| SC-52 | validate (3 rows) | SC-52-1 to SC-52-3 | Not Found |
| SC-53 | validate | SC-53 | Not Found |
| SC-54 | validate | SC-54 | Not Found |
| SC-55 | validate | SC-55 | Not Found |
| SC-56 | validate (2 rows) | SC-56-1, SC-56-2 | Not Found |
| SC-57 | validate (5 rows) | SC-57-1 to SC-57-5 | Not Found |
| SC-58 | validate | SC-58 | Not Found |
| SC-59 | validate | SC-59 | Not Found |
| SC-60 | validate (3 rows) | SC-60-1 to SC-60-3 | Not Found |
| SC-61 | validate (3 rows) | SC-61-1 to SC-61-3 | Not Found |
| SC-62 | validate (5 rows) | SC-62-1 to SC-62-5 | Not Found |
| SC-63 | validate (2 rows) | SC-63-1, SC-63-2 | Not Found |
| SC-64 | validate (`SC-64 FR-7 NFR-1 NFR-3`) | SC-64 (text check only; script-run and 0-element check Not Found, T-23, Todo) | Structural: source guard NFR-1 tokens (static, not scenario-specific) |
| SC-65 | validate | SC-65 | Not Found |
| SC-66 | validate | SC-66 | Not Found |
| SC-67 | validate | SC-67 | Not Found |
| SC-68 | validate (2 rows) | SC-68-1, SC-68-2 | Not Found |
| SC-69 | validate (3 rows) | SC-69-1 to SC-69-3 | Not Found |
| SC-70 | page (`SC-70 FR-14 ...`) | SC-70 | Not Found |
| SC-71 | page (`SC-71 FR-15 ...`) | SC-71 | Not Found |
| SC-72 | page (2 cases, `SC-72 FR-22 ...`) | SC-72 | Not Found |
| SC-73 | page (`SC-73 FR-22 ...`) | SC-73 | Not Found |
| SC-74 | page (2 cases, `SC-74 FR-21 ...`) | SC-74-ERROR, SC-74-RESULT | Manual: repeated-error announcement to assistive technology (RK-4, impl-plan §6.1) |
| SC-75 | page (`SC-75 FR-19 ...`) | SC-75 | Not Found |
| SC-76 | Not Found | SC-76 (typing after an error keeps the message until submit) | Not Found |
| SC-77 | page (`SC-77 FR-18 ...`) | SC-77 | Not Found |
| SC-78 | Not Found (no Node scenario row) | SC-78-STRUCTURE, SC-78-REQUEST-SUBMIT, SC-78-DEFAULT-PREVENTED | Structural: source guard (`FR-2 FR-17` submit control, `FR-17 T15` key-listener tokens); manual: real Enter key (DR-19 option B, impl-plan §6.1) |

Browser check rows that are not SC ids: `MOUNT-OK`, `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS`, `FR-13-ADJACENT`, `NFR-5-ARIA`, `RUN-ERRORS` (default run and `de-DE` run), and `LOCALE-NOT-APPLIED` (`de-DE` run only). Section 1 lists which requirement each one covers.

## 7. Checks run at version 6

Checks run for this version are recorded in the DOCS-SYNC REPORT for the stage-5 P1 run. The Test column in section 1 was built from the test names and rows in `tests/*.test.js` and `salary-browser-suite.js` at version 6.

