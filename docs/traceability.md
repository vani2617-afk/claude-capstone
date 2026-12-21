# Traceability Matrix — Annual Salary Calculator

Based on: docs/requirements.md (Version 1), docs/architecture.md (Version 1), user-story/user-story.txt (JIRA EPMCDMETST-80185)   Version: 1   Status: Draft

Scope: stage 2 (Architecture). The Architecture column is filled from docs/architecture.md section 12 (component names from section 4). Plan task, code file and test columns are `Not Found` because the implementation plan, code and tests do not exist yet. Rebuild this file at each docs-sync run.

## 1. Requirement matrix

Source values: `Story` = traced to a story item in requirements.md §3.2; `Derived (A-n)` = default from assumption A-n; `Added` = added by the analyst, no story item (§3.2 "Added by analyst" rows).

Scenario candidates come from requirements.md §3.1 (candidate tests). Rules used:
1. The row's "Covers" column names the requirement.
2. Requirement text names the scenario (NFR-1 → SC-64; NFR-3 and NFR-6 → SC-01 to SC-78; NFR-8 → SC-47; NFR-9 → SC-24, SC-30, SC-50, SC-64).
3. Expected message key maps to its rule: Msg-R → FR-6, Msg-N → FR-7, Msg-D → FR-8, Msg-Z → FR-9, Msg-M → FR-10.
4. Rows with a formatted result (Expected column is a value) map to FR-4 and FR-5.
5. Rows whose input exercises the FR-11 syntax (grouping, leading zeros, sign, whitespace), and the Edge section SC-50 to SC-69 (header: "FR-11 and FR-7 unless stated"), map to FR-11.
6. Scenarios whose only reference is an assumption map to the requirement that states the rule (A-2 → FR-11; A-3, A-4, A-6 → FR-11; A-5 → FR-8).

Architecture column: component names and section numbers from docs/architecture.md §12 (names as used in §4). A cell names the section that holds the design.

DoD (story) covers FR-1 to FR-22 and NFR-7; it is not repeated per row.

| Requirement ID | Source | Story item(s) | Scenario candidates | Architecture component | Plan task(s) | Code file(s) | Test(s) | Status |
|----|----|----|----|----|----|----|----|----|
| FR-1 | Story | FR01; AC01; steps 1-9 | Not Found | `index.html` (label bound to input); `salary-browser-suite.js` (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| FR-2 | Story | FR02; AC02; steps 1-9 | Not Found | `index.html` (submit button); `salary-browser-suite.js` (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| FR-3 | Story | FR03; steps 1-9 | Not Found | `index.html` (`type="text"`, no `maxlength`, no `pattern`); `salary-browser-suite.js` (§2 T8, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| FR-4 | Story | FR04; AC03; TC01; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`calculateAnnualSalary`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-5 | Story | FR05; AC04; AC05; TC01, TC02, TC03; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`formatCents`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-6 | Story | FR06; VR01; AC06; TC10; message "Monthly Salary is required." | SC-24, SC-39, SC-50 | `SalaryCalculator` step 1 (`MESSAGES.REQUIRED`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-7 | Story | FR06; VR04; VR06; AC09; TC09; message "Please enter a valid numeric salary." | SC-23, SC-48, SC-51 to SC-64, SC-68, SC-69 | `SalaryCalculator` step 2 (`MESSAGES.NOT_NUMERIC`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-8 | Story | FR06; VR05; AC10; TC11; message "Monthly Salary cannot have more than two decimal places." | SC-25, SC-31, SC-33, SC-37, SC-40, SC-41, SC-43, SC-49, SC-66 | `SalaryCalculator` step 3 (`MESSAGES.TOO_MANY_DECIMALS`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-9 | Story | FR06; VR02; VR06; AC07; TC06; TC07; message "Monthly Salary must be greater than 0." | SC-20, SC-21, SC-26, SC-27, SC-28, SC-32, SC-34, SC-38, SC-40, SC-65, SC-72 | `SalaryCalculator` step 4 (`MESSAGES.NOT_POSITIVE`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-10 | Story | FR06; VR03; AC08; TC05; TC08; message "Monthly Salary cannot exceed 1,000,000.00." | SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45, SC-47 | `SalaryCalculator` step 5 (`MESSAGES.TOO_LARGE`, `MAX_MONTHLY_CENTS`) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-11 | Story | FR03; VR04; VR06; AC09 | SC-01, SC-02, SC-05, SC-09, SC-10, SC-11, SC-12, SC-17, SC-19, SC-27, SC-34, SC-38, SC-39, SC-46, SC-48, SC-49, SC-50 to SC-63, SC-65, SC-67, SC-68, SC-69 | `SalaryCalculator` (`SYNTAX` regex, step 2) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-12 | Derived (A-10) | FR06 (rule precedence) | SC-32, SC-33, SC-40, SC-41, SC-61, SC-66 | `SalaryCalculator` (ordered steps 1 to 5, first failure wins) (§4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-13 | Story | FR06; VR07; steps 1-9 | Not Found | `index.html` (`#salary-error` is the next sibling of the input); `styles.css`; `SalaryPage` (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| FR-14 | Story | FR07; AC11; steps 1-9 | SC-70 | `SalaryPage` (`render`, failure branch) (§4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-15 | Story | FR08; AC12; steps 1-9 | SC-71 | `SalaryPage` (`render`, success branch) (§4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-16 | Story | FR04; AC03; TC04; TC12 | SC-04, SC-06, SC-08, SC-13, SC-15 | `SalaryCalculator` (integer cents, string formatting) (§2 T3, T6; §4.1, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-17 | Derived (A-11) | none (story says "click" only) | SC-78 | `index.html` (form with submit button); `SalaryPage` (single `submit` listener) (§2 T7; §4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-18 | Derived (A-12) | none (story silent on field content) | SC-77 | `SalaryPage` (reads the input, never writes it) (§4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-19 | Story | steps 1-9 | SC-75 | `index.html` (empty regions, hidden label); `SalaryPage` (no render at mount) (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-20 | Added (locale; supports FR05) | FR05 | Not Found | `SalaryCalculator` (no locale APIs, manual grouping); `run-salary-browser.js` (`de-DE` run) (§4.1, §9, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| FR-21 | Added (repeat submission) | none | SC-74 | `SalaryPage` (idempotent `render` that replaces text) (§4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| FR-22 | Added (consecutive submissions) | none | SC-72, SC-73 | `SalaryPage` (`render` overwrites all outputs) (§4.2, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-1 | Added (security) | none | SC-64 | `SalaryPage` (`textContent` only); `salary-browser-suite.js` (SC-64); source guard (§8, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-2 | Added (security, privacy) | none | Not Found | `SalaryPage`; `index.html` (no `name`, no external URL); `salary-browser-suite.js` (storage and resource checks) (§8, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-3 | Added (security) | none | SC-01 to SC-78 (per NFR-3 target text) | `SalaryCalculator` (total function, validation at one boundary) (§4.1, §7, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-4 | Added (repository constraint, section 7) | none | Not Found | `index.html`; `salary.js` (classic script); `styles.css`; no dependencies (§2 T1, §10, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-5 | Story | VR07 | Not Found | `index.html` (label, `aria-describedby`, `role="alert"`, tab order); `SalaryPage` (`aria-invalid` set and removed) (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-6 | Derived (A-8) | none (story silent on browsers) | SC-01 to SC-78 (per NFR-6 target text) | `run-salary-browser.js`; `salary-browser-suite.js` (§9, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-7 | Story | Definition of Done | Not Found | `tests/*.test.js`; `salary-browser-suite.js`; `run-salary-browser.js` (§9, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-8 | Added (performance) | none | SC-47 | `SalaryCalculator` (linear regex, length check before conversion); `salary-browser-suite.js` (timing) (§2 T4, T5; §8, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-9 | Added (error handling) | none | SC-24, SC-30, SC-50, SC-64 | `SalaryCalculator` (total function); source guard (no network or file API names) (§7, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found |
| NFR-10 | Story | Expected Error Messages (exact text) | Not Found | `SalaryCalculator` (`MESSAGES`, single owner) (§6, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-11 | Added (readability, WCAG 2.1 AA) | none | Not Found | `styles.css` (colours with at least 4.5:1 contrast; verified by inspection) (§4, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |
| NFR-12 | Added (security, outputs) | none | Not Found | `SalaryCalculator` (constant messages); `SalaryPage`; `run-salary-browser.js` (scrubbed output) (§7, §8, §12) | Not Found | Not Found | Not Found | Defined; architecture mapped; downstream Not Found; no scenario ID |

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

## 4. Not Found and gaps

- Plan task, code file and test columns: `Not Found` for every row (implementation plan, code and tests not produced yet).
- Architecture column: no `Not Found`. Every FR-1 to FR-22 and NFR-1 to NFR-12 has a component and a section reference from docs/architecture.md §12.
- Scenario candidates `Not Found` (no SC ID cites the requirement): FR-1, FR-2, FR-3, FR-13, FR-20; NFR-2, NFR-4, NFR-5, NFR-7, NFR-10, NFR-11, NFR-12. NFR-7 requires automated or real-DOM tests for FR-1 to FR-3, FR-13, FR-20 and NFR-5; test IDs are to be assigned at the testing-strategy stage.
- SC-76 (type after an error without submitting) cites assumption A-7 only. No FR cites A-7.
- Story statement and objective have no requirements §3.2 row.
- Links checked: `docs/requirements.md`, `docs/architecture.md`, `user-story/user-story.txt` and `user-story/_extracted.md` exist.
