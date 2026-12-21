# Requirements — Calculate Employee Annual Salary Based on Monthly Salary

Based on: JIRA EPMCDMETST-80185 (user-story/user-story.txt, normalised copy user-story/_extracted.md)   Version: 1   Status: Approved

## 1. User Story

Verbatim from the source.

**Story:** As a user, I want to calculate an employee's annual salary based on their monthly salary so that I can easily determine their yearly earnings.

**Objective:** Develop a simple web application that calculates an employee's annual salary based on the monthly salary entered by the user.

**Functional Requirements (story)**

- FR01: Provide an input field labeled "Monthly Salary".
- FR02: Provide a button labeled "Calculate Annual Salary".
- FR03: Allow users to enter a valid monthly salary.
- FR04: When the user clicks the Calculate Annual Salary button, calculate the annual salary using the formula: Annual Salary = Monthly Salary × 12
- FR05: Display the calculated annual salary with two decimal places and thousands separators.
- FR06: Display appropriate error messages for invalid inputs.
- FR07: Clear previously calculated annual salary when invalid input is submitted.
- FR08: Remove previous validation errors when valid input is submitted.

**Input Validation Rules (story)**

- VR01: Monthly salary is mandatory.
- VR02: Monthly salary must be greater than 0.
- VR03: Monthly salary must not exceed 1,000,000.00.
- VR04: Monthly salary must be a valid numeric value.
- VR05: Monthly salary must contain no more than two decimal places.
- VR06: Negative numbers, zero, alphabetic characters, and invalid special characters must be rejected.
- VR07: Validation errors must appear beside the Monthly Salary input field.

**Acceptance Criteria (story)**

- AC01: The application must display a Monthly Salary input field.
- AC02: The application must display a Calculate Annual Salary button.
- AC03: When a valid monthly salary is entered, the application must calculate the annual salary correctly.
- AC04: The calculated annual salary must display exactly two decimal places.
- AC05: The calculated annual salary must include thousands separators.
- AC06: Empty input must display an appropriate validation error.
- AC07: Zero or negative monthly salary must display a validation error.
- AC08: Monthly salary greater than 1,000,000.00 must display a validation error.
- AC09: Non-numeric input must display a validation error.
- AC10: Input containing more than two decimal places must display a validation error.
- AC11: Invalid input must clear any previously calculated annual salary.
- AC12: Valid input must remove previous errors and display the calculated annual salary.

**Sample Test Scenarios (story)**

| Test Case | Monthly Salary | Expected Result |
|---|---|---|
| TC01 | 25,000.00 | 300,000.00 |
| TC02 | 10,000 | 120,000.00 |
| TC03 | 1 | 12.00 |
| TC04 | 0.01 | 0.12 |
| TC05 | 1,000,000.00 | 12,000,000.00 |
| TC06 | 0 | Validation error |
| TC07 | -5000 | Validation error |
| TC08 | 1,000,000.01 | Validation error |
| TC09 | abc | Validation error |
| TC10 | Empty input | Validation error |
| TC11 | 25000.123 | Validation error |
| TC12 | 5000.50 | 60,006.00 |

**Expected Error Messages (story)**

- Empty input: "Monthly Salary is required."
- Zero or negative input: "Monthly Salary must be greater than 0."
- Salary above maximum: "Monthly Salary cannot exceed 1,000,000.00."
- Non-numeric input: "Please enter a valid numeric salary."
- More than two decimal places: "Monthly Salary cannot have more than two decimal places."

**Expected Application Behavior (story)**

1. User opens the application.
2. The Monthly Salary input field is displayed.
3. User enters the monthly salary.
4. User clicks Calculate Annual Salary.
5. Application validates the entered value.
6. If valid, the annual salary is calculated and displayed.
7. If invalid, an appropriate error message appears beside the input field.
8. Previously calculated results are cleared when invalid input is submitted.
9. When corrected input is submitted, the error disappears and the updated annual salary is displayed.

**Definition of Done (story):** All functional requirements are implemented; all acceptance criteria are satisfied; input validation works correctly; annual salary calculation produces accurate results; results display two decimal places and thousands separators; error messages appear correctly; previously calculated results are cleared for invalid submissions; all test scenarios pass; code is reviewed and ready for delivery.

## 2. Scope

In scope:
- A single-page, client-side web page with one Monthly Salary input, one Calculate Annual Salary button, one error area and one result area.
- Validation of the entered text, calculation of Annual Salary = Monthly Salary × 12, and display of the result or the error.
- Clearing/replacing results and errors between submissions.

Out of scope:
- Currency symbols, currency selection or conversion.
- Tax, deductions, bonuses, pay-period options other than monthly.
- Persisting, saving, exporting or printing results; history of calculations.
- Server-side processing, authentication, databases, network calls.
- Localised number input or output (e.g. comma decimal separator), translations.
- Live (as-you-type) validation.
- Multiple employees or multiple salary fields.

## 3. Functional Requirements

Terminology: "Monthly Salary field" is the input; "error message" is the text shown beside the field; "result" is the displayed Annual Salary; "submit" is a click on the Calculate Annual Salary button (or the Enter key, see FR-17); "digits" means the ASCII characters 0-9.

| ID | Requirement | Priority (MoSCoW) | Acceptance criteria (Given/When/Then) |
|----|-------------|-------------------|----------------------------------------|
| FR-1 | The system shall display a text input field whose visible label is exactly "Monthly Salary". | Must | Given the page is loaded, When the user views the page, Then exactly one input labelled "Monthly Salary" is displayed. |
| FR-2 | The system shall display a button whose visible label is exactly "Calculate Annual Salary". | Must | Given the page is loaded, When the user views the page, Then exactly one button labelled "Calculate Annual Salary" is displayed. |
| FR-3 | The system shall let the user type any text characters into the Monthly Salary field, so that invalid values can be entered and validated. | Must | Given the page is loaded, When the user types "abc" or "25,000.00" into the field, Then the typed characters appear in the field unchanged. |
| FR-4 | When the user submits a valid Monthly Salary, the system shall calculate Annual Salary = Monthly Salary × 12. | Must | Given the field contains "5000.50", When the user clicks Calculate Annual Salary, Then the annual salary calculated is 60006.00 (displayed per FR-5). |
| FR-5 | The system shall display the Annual Salary with exactly two decimal places, a comma as the thousands separator (groups of three digits) and a full stop as the decimal separator, with no currency symbol. | Must | Given the field contains "10,000", When the user clicks Calculate Annual Salary, Then the result text is "120,000.00". Given "1", Then "12.00". Given "1,000,000.00", Then "12,000,000.00". |
| FR-6 | The system shall reject an empty Monthly Salary (VR01) and show the message "Monthly Salary is required.". | Must | Given the field is empty, When the user clicks Calculate Annual Salary, Then the message "Monthly Salary is required." is shown and no result is shown. |
| FR-7 | The system shall reject a Monthly Salary that is not a valid number per the accepted syntax in FR-11 and show the message "Please enter a valid numeric salary.". | Must | Given the field contains "abc", When the user clicks Calculate Annual Salary, Then the message "Please enter a valid numeric salary." is shown and no result is shown. |
| FR-8 | The system shall reject a numeric Monthly Salary with more than two digits after the decimal point and show the message "Monthly Salary cannot have more than two decimal places.". | Must | Given the field contains "25000.123", When the user clicks Calculate Annual Salary, Then the message "Monthly Salary cannot have more than two decimal places." is shown and no result is shown. |
| FR-9 | The system shall reject a numeric Monthly Salary that is zero or negative and show the message "Monthly Salary must be greater than 0.". | Must | Given the field contains "0", When the user clicks Calculate Annual Salary, Then "Monthly Salary must be greater than 0." is shown. Given "-5000", Then the same message is shown. |
| FR-10 | The system shall reject a Monthly Salary greater than 1,000,000.00 and show the message "Monthly Salary cannot exceed 1,000,000.00."; a value of exactly 1,000,000.00 shall be accepted. | Must | Given the field contains "1,000,000.01", When the user clicks Calculate Annual Salary, Then "Monthly Salary cannot exceed 1,000,000.00." is shown. Given "1,000,000.00", Then "12,000,000.00" is shown and no error is shown. |
| FR-11 | The system shall define accepted Monthly Salary syntax as follows, after removing leading and trailing whitespace (see A-2): an optional leading "-"; then either (a) one or more digits (ungrouped; leading zeros allowed, so "0", "0.5" and "007.50" are accepted as numeric), or (b) a first group of 1 to 3 digits whose first digit is 1 to 9 (so a first group of "0", "00" or "01" is not allowed) followed by one or more groups of a comma and exactly three digits; then optionally a full stop followed by one or more digits. Any other text (including "+", exponent notation, currency symbols, spaces inside the value, a full stop with no digit before or after it, more than one full stop, misplaced commas, non-ASCII digits, "NaN", "Infinity", hexadecimal) is non-numeric (FR-7). | Must | Given "25,000.00", "10,000", "007.50", "0", "0.5", "1,000.5" and "-5", When submitted, Then none is rejected as non-numeric. Given "1e3", "+5000", "5000.", ".5", "1.2.3", "1,00,000", "0,001", "0,500", "000,500", "01,000", "25 000", "5000,50", "$5000", "0x10", "NaN", "Infinity", "٢٥٠٠", Then each is rejected with "Please enter a valid numeric salary.". |
| FR-12 | When more than one validation rule fails, the system shall show exactly one message, chosen by this precedence: (1) required, (2) valid numeric, (3) more than two decimal places, (4) greater than 0, (5) maximum. | Must | Given "-5000.123", When submitted, Then only the decimal-places message is shown. Given "0.001", Then only the decimal-places message is shown. Given "-abc", Then only "Please enter a valid numeric salary." is shown. Given "1000000.001", Then only the decimal-places message is shown. |
| FR-13 | The system shall display each validation message beside the Monthly Salary field (VR07): in the same row/group as the field, immediately after it in reading order, and visually adjacent with no other interactive element between them. | Must | Given any invalid submission, When the message is displayed, Then the message element is a sibling of or inside the same field group as the input, and no focusable element lies between the input and the message in DOM order. |
| FR-14 | When an invalid Monthly Salary is submitted, the system shall clear any previously displayed result (FR07, AC11). | Must | Given a previous submission of "25,000.00" displayed "300,000.00", When the user changes the field to "abc" and clicks Calculate Annual Salary, Then the result area contains no annual salary text (empty) and the error message is shown. |
| FR-15 | When a valid Monthly Salary is submitted, the system shall remove any previously displayed validation message and display the newly calculated result (FR08, AC12). | Must | Given a previous submission of "abc" displayed an error, When the user changes the field to "10,000" and clicks Calculate Annual Salary, Then no error message is displayed and the result "120,000.00" is displayed. |
| FR-16 | The system shall compute the Annual Salary without binary floating-point rounding error, so the displayed value equals the exact decimal product of the Monthly Salary and 12 for every accepted input. | Must | Given the field contains one of the values below, When the user clicks Calculate Annual Salary, Then the result equals the paired value: "5000.50" -> "60,006.00"; "0.01" -> "0.12"; "1.15" -> "13.80"; "0.07" -> "0.84"; "33.33" -> "399.96"; "999999.99" -> "11,999,999.88"; "123456.78" -> "1,481,481.36". |
| FR-17 | When the focus is in the Monthly Salary field and the user presses Enter, the system shall behave exactly as if the user had clicked Calculate Annual Salary. | Should | Given the field contains "1", When the user presses Enter in the field, Then "12.00" is displayed and the page does not reload. |
| FR-18 | The system shall leave the text in the Monthly Salary field unchanged after every submission, valid or invalid. | Must | Given the field contains "25,000.00", When the user submits (valid or invalid), Then the field still contains exactly the same text. |
| FR-19 | On first load, and before any submission, the system shall show no result and no error message. | Must | Given the page has just loaded, When the user views the page, Then the result area and the error area contain no text. |
| FR-20 | The system shall format the result identically regardless of the browser or operating-system locale, and shall interpret input using the syntax in FR-11 regardless of locale. | Must | Given the browser locale is de-DE or fr-FR, When "25,000.00" is submitted, Then the result is "300,000.00" (comma thousands, full stop decimal). |
| FR-21 | When the user submits repeatedly without changing the field, the system shall produce the same result or the same single error message each time, with no duplicated messages or results. | Must | Given the field contains "abc", When the user clicks the button three times, Then exactly one error message is displayed. Given "1", When clicked three times, Then exactly one result "12.00" is displayed. |
| FR-22 | When an invalid value is replaced by a different invalid value, or a valid value by another valid value, the system shall show only the message or result for the latest submission. | Must | Given "abc" produced "Please enter a valid numeric salary.", When "0" is submitted, Then only "Monthly Salary must be greater than 0." is shown. Given "1" produced "12.00", When "2" is submitted, Then only "24.00" is shown. |

### 3.1 Scenario catalogue

Each scenario is a candidate test. "Msg-R/N/D/Z/M" = the required / numeric / decimal-places / greater-than-0 / maximum message. The catalogue holds 78 scenarios, SC-01 to SC-78, with no gaps: positive SC-01 to SC-19 (19), negative SC-20 to SC-39 (20), boundary SC-40 to SC-49 (10), edge SC-50 to SC-69 (20), state transitions SC-70 to SC-78 (9). A scenario row may list several inputs of the same kind.

**Positive (story test cases and valid values)**

| ID | Input | Expected | Covers |
|----|-------|----------|--------|
| SC-01 | `25,000.00` | `300,000.00` | TC01, FR-4, FR-5, FR-11 |
| SC-02 | `10,000` | `120,000.00` | TC02, FR-5, FR-11 |
| SC-03 | `1` | `12.00` | TC03, FR-5 |
| SC-04 | `0.01` | `0.12` | TC04, boundary minimum, FR-16 |
| SC-05 | `1,000,000.00` | `12,000,000.00` | TC05, boundary maximum, FR-10 |
| SC-06 | `5000.50` | `60,006.00` | TC12, FR-16 |
| SC-07 | `1000000` | `12,000,000.00` | boundary maximum, no decimals |
| SC-08 | `999999.99` | `11,999,999.88` | just below maximum |
| SC-09 | `25000` | `300,000.00` | plain digits, no separators |
| SC-10 | `1,000.5` | `12,006.00` | grouped with one decimal |
| SC-11 | `  25000  ` (leading/trailing spaces) | `300,000.00` | whitespace trimmed (A-2) |
| SC-12 | `007.50` | `90.00` | leading zeros (A-4) |
| SC-13 | `1.15`, `0.07`, `33.33`, `123456.78` | `13.80`, `0.84`, `399.96`, `1,481,481.36` | floating-point precision, FR-16 |
| SC-14 | `0.10` | `1.20` | trailing zero kept in two decimals |
| SC-15 | `0.99` | `11.88` | below one unit, FR-16 |
| SC-16 | `100` | `1,200.00` | whole number, first thousands separator in result |
| SC-17 | `999,999.99` | `11,999,999.88` | grouped input with decimals just below maximum |
| SC-18 | `12345.6` | `148,147.20` | one decimal place padded to two |
| SC-19 | `0.5` | `6.00` | ungrouped value with leading "0" accepted (FR-11, A-4) |

**Negative (each must show exactly the stated message and no result)**

| ID | Input | Expected | Covers |
|----|-------|----------|--------|
| SC-20 | `0` | Msg-Z | TC06, FR-9 |
| SC-21 | `-5000` | Msg-Z | TC07, FR-9 |
| SC-22 | `1,000,000.01` | Msg-M | TC08, FR-10 |
| SC-23 | `abc` | Msg-N | TC09, FR-7 |
| SC-24 | (empty) | Msg-R | TC10, FR-6 |
| SC-25 | `25000.123` | Msg-D | TC11, FR-8 |
| SC-26 | `0.00` | Msg-Z | zero with decimals |
| SC-27 | `-0`, `-0.00` | Msg-Z | negative zero |
| SC-28 | `-0.01` | Msg-Z | smallest negative |
| SC-29 | `1000000.01` (no separators) | Msg-M | max without grouping |
| SC-30 | 400 digits (e.g. "9" repeated 400 times) | Msg-M, no exception | very large value |
| SC-31 | `5000.500` | Msg-D | trailing zero still counts as third decimal (A-5) |
| SC-32 | `-1000000.01` | Msg-Z | negative value beyond maximum magnitude; "greater than 0" outranks maximum (FR-12) |
| SC-33 | `-0.001` | Msg-D | negative with three decimals; decimal places outrank "greater than 0" (FR-12) |
| SC-34 | `000` | Msg-Z | ungrouped zeros are numeric, value zero (A-4) |
| SC-35 | `9999999999` | Msg-M | ten-digit value |
| SC-36 | `1000001` | Msg-M | whole number just above maximum |
| SC-37 | `25000.1234567` | Msg-D | many decimal places |
| SC-38 | `-1,000,000.00` | Msg-Z | negative grouped value at maximum magnitude |
| SC-39 | tab and newline only | Msg-R | non-space whitespace-only is empty (A-2) |

**Boundary**

| ID | Input | Expected | Covers |
|----|-------|----------|--------|
| SC-40 | `0` / `0.001` / `0.01` | Msg-Z / Msg-D / `0.12` | lower boundary |
| SC-41 | `1000000.00` / `1000000.001` / `1000000.01` | `12,000,000.00` / Msg-D / Msg-M | upper boundary |
| SC-42 | `1` | `12.00` | smallest whole number |
| SC-43 | `5000.5` / `5000.50` / `5000.500` | `60,006.00` / `60,006.00` / Msg-D | decimal-place count 1, 2, 3 |
| SC-44 | `0.02` | `0.24` | second-smallest valid value |
| SC-45 | `1000000.0` / `1000000.1` | `12,000,000.00` / Msg-M | one decimal place at the maximum |
| SC-46 | `999` / `1,000` / `999,999` | `11,988.00` / `12,000.00` / `11,999,988.00` | grouping thresholds in the input |
| SC-47 | 10,000 characters, all `9` | Msg-M, update under 100 ms | input length bound (NFR-8) |
| SC-48 | `12,000` / `123,000` / `1234,000` | `144,000.00` / `1,476,000.00` / Msg-N | first comma group of 2, 3 and 4 digits (FR-11) |
| SC-49 | `1,000.00` / `1,000.000` | `12,000.00` / Msg-D | decimal-place boundary on a grouped value |

**Edge (syntax, FR-11 and FR-7 unless stated)**

| ID | Input | Expected | Notes |
|----|-------|----------|-------|
| SC-50 | `   ` (spaces only) | Msg-R | whitespace-only is empty (A-2) |
| SC-51 | `25 000` | Msg-N | internal whitespace |
| SC-52 | `1e3`, `1E3`, `1e-2` | Msg-N | exponent notation |
| SC-53 | `+5000` | Msg-N | leading plus (A-3) |
| SC-54 | `5000.` | Msg-N | trailing dot |
| SC-55 | `.5` | Msg-N | leading dot (A-3) |
| SC-56 | `1.2.3`, `5..00` | Msg-N | multiple dots |
| SC-57 | `1,00,000`, `,500`, `1,0000`, `0,001`, `1,000,00` | Msg-N | misplaced commas |
| SC-58 | `5000,50` | Msg-N | comma used as decimal separator (locale) |
| SC-59 | `1,000.5,5` | Msg-N | comma after decimal point |
| SC-60 | `$5000`, `5000$`, `€100` | Msg-N | currency symbols (A-6) |
| SC-61 | `-`, `--5`, `-abc` | Msg-N | sign-only / double sign |
| SC-62 | `NaN`, `Infinity`, `-Infinity`, `0x10`, `0b1` | Msg-N | language numeric literals |
| SC-63 | `٢٥٠٠`, `２５００` (non-ASCII digits) | Msg-N | Unicode digits |
| SC-64 | `<script>alert(1)</script>` | Msg-N; no script runs; text not interpreted as HTML | NFR-1 |
| SC-65 | `-1,000` | Msg-Z | negative grouped value |
| SC-66 | `-5000.123` | Msg-D | precedence (FR-12) |
| SC-67 | `5000\n` (pasted newline/tab) | `60,000.00` | trailing whitespace trimmed |
| SC-68 | `12abc`, `abc12` | Msg-N | mixed alphanumeric |
| SC-69 | `0,500`, `000,500`, `01,000` | Msg-N | first comma group starts with 0 (FR-11) |

**State transitions**

| ID | Sequence | Expected | Covers |
|----|----------|----------|--------|
| SC-70 | `25,000.00`, then `abc` | after 2nd submit: error shown, result empty | FR-14, AC11 |
| SC-71 | `abc`, then `10,000` | after 2nd submit: error gone, `120,000.00` shown | FR-15, AC12 |
| SC-72 | `abc`, then `0` | only Msg-Z shown | FR-22 |
| SC-73 | `1`, then `2` | only `24.00` shown | FR-22 |
| SC-74 | `abc` clicked 3 times | one error message only | FR-21 |
| SC-75 | page load, nothing entered | no result, no error | FR-19 |
| SC-76 | type into field after an error without submitting | message stays until next submit | A-7 |
| SC-77 | any submission | field text unchanged | FR-18 |
| SC-78 | focus in field, press Enter with `1` | `12.00`, no page reload | FR-17 |

### 3.2 Traceability: story items to requirement IDs

| Story item | Satisfied by |
|------------|--------------|
| FR01 | FR-1 |
| FR02 | FR-2 |
| FR03 | FR-3, FR-11 |
| FR04 | FR-4, FR-16 |
| FR05 | FR-5, FR-20 |
| FR06 | FR-6, FR-7, FR-8, FR-9, FR-10, FR-12, FR-13 |
| FR07 | FR-14 |
| FR08 | FR-15 |
| VR01 | FR-6 |
| VR02 | FR-9 |
| VR03 | FR-10 |
| VR04 | FR-7, FR-11 |
| VR05 | FR-8 |
| VR06 | FR-7, FR-9, FR-11 |
| VR07 | FR-13, NFR-5 |
| AC01 | FR-1 |
| AC02 | FR-2 |
| AC03 | FR-4, FR-16 |
| AC04 | FR-5 |
| AC05 | FR-5 |
| AC06 | FR-6 |
| AC07 | FR-9 |
| AC08 | FR-10 |
| AC09 | FR-7, FR-11 |
| AC10 | FR-8 |
| AC11 | FR-14 |
| AC12 | FR-15 |
| TC01 | SC-01 (FR-4, FR-5, FR-11) |
| TC02 | SC-02 (FR-5, FR-11) |
| TC03 | SC-03 (FR-5) |
| TC04 | SC-04 (FR-16) |
| TC05 | SC-05 (FR-10) |
| TC06 | SC-20 (FR-9) |
| TC07 | SC-21 (FR-9) |
| TC08 | SC-22 (FR-10) |
| TC09 | SC-23 (FR-7) |
| TC10 | SC-24 (FR-6) |
| TC11 | SC-25 (FR-8) |
| TC12 | SC-06 (FR-16) |
| Message "Monthly Salary is required." | FR-6 |
| Message "Monthly Salary must be greater than 0." | FR-9 |
| Message "Monthly Salary cannot exceed 1,000,000.00." | FR-10 |
| Message "Please enter a valid numeric salary." | FR-7 |
| Message "Monthly Salary cannot have more than two decimal places." | FR-8 |
| Expected behaviour steps 1-9 | FR-1, FR-2, FR-3, FR-4, FR-5, FR-13, FR-14, FR-15, FR-19 |
| Definition of Done | FR-1 to FR-22, NFR-7 (all scenarios SC-01 to SC-78 pass) |
| Derived: A-10 (story gives no precedence order) | FR-12 |
| Derived: A-11 (story says "click" only) | FR-17 |
| Derived: A-12 (story is silent on field content after submit) | FR-18 |
| Added by analyst: no story item (completeness checklist, repeat submission) | FR-21 |
| Added by analyst: no story item (completeness checklist, consecutive submissions) | FR-22 |
| Added by analyst: no story item (locale independence, supports FR05) | FR-20 |
| Added by analyst: no story item (security rules, `.claude/rules/security.md`) | NFR-1, NFR-2, NFR-3, NFR-12 |
| Added by analyst: no story item (repository constraint, section 7) | NFR-4 |
| Derived: A-8 (story is silent on browsers) | NFR-6 |
| Added by analyst: no story item (performance and error-handling policy) | NFR-8, NFR-9 |
| Added by analyst: no story item (readability, WCAG 2.1 AA) | NFR-11 |
| Expected Error Messages (exact text) | NFR-10 |

## 4. Non-Functional Requirements

| ID | Category (security, performance, reliability, usability, maintainability, portability) | Requirement | Measurable target |
|----|----|----|----|
| NFR-1 | Security | The system shall render user-entered text and all messages and results using text-only DOM APIs (no HTML parsing of user input) and shall not use dynamic code evaluation. | 0 uses of `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` on user-derived data (verified by static search and by test SC-64: the string `<script>alert(1)</script>` creates 0 elements and runs 0 scripts). |
| NFR-2 | Security / Privacy | The system shall run entirely in the browser and shall send no data anywhere; it shall not store the entered salary (no cookies, localStorage, sessionStorage, IndexedDB). | 0 network requests after the page load (verified in a browser test); 0 storage entries after any submission; 0 secrets, tokens or credentials in source, output or logs. |
| NFR-3 | Security | The system shall treat every entered value as untrusted input: validate it before use and never let any input value cause an unhandled exception. | For all scenarios SC-01 to SC-78, 0 uncaught exceptions and 0 console errors; unit test over a table of at least 30 invalid and 10 valid inputs. |
| NFR-4 | Portability | The system shall have no runtime dependencies and no build step: it shall run by opening the HTML file in a browser. | 0 entries under runtime `dependencies`; 0 external scripts, stylesheets, fonts or CDN URLs; page works when opened from the file system with no server. |
| NFR-5 | Usability / Accessibility | The Monthly Salary field shall have a programmatically associated visible label; the error message shall be programmatically associated with the field and announced to assistive technology when it appears; the field shall be marked invalid while an error is shown; and the button and field shall be operable by keyboard alone. | `label` associated with the input by id; input references the error element via `aria-describedby`; input has `aria-invalid="true"` while an error shows and not otherwise; error region has `role="alert"` or `aria-live`; Tab reaches input then button in that order; Enter/Space activates the button; verified by DOM test. |
| NFR-6 | Portability | The system shall work in the current stable releases of Chrome, Edge, Firefox and Safari on desktop (see A-8). | All of SC-01 to SC-78 pass in Chrome and Edge in automated runs; Firefox and Safari checked manually or noted as not run in the verification report. |
| NFR-7 | Maintainability / Testability | The validation and calculation rules shall be verifiable without a network and without a browser, and the DOM behaviour verifiable in a real browser. | 100% of FR-4 to FR-12, FR-16 and FR-20 have an automated test runnable offline via `node --test`; FR-1 to FR-3, FR-13 to FR-15, FR-17 to FR-19, FR-21, FR-22 and NFR-5 have a real-DOM test; every FR and NFR maps to at least one test ID in the traceability document. |
| NFR-8 | Performance | The system shall display the result or error promptly after a submission. | Under 100 ms from click to updated DOM for any input up to 10,000 characters, measured in Chrome on a typical developer laptop; page load transfers under 100 KB total. |
| NFR-9 | Reliability / Error handling | The system shall handle empty input, whitespace-only input, very long input and unexpected characters by showing the defined message rather than failing; the failure modes "API failure" and "missing file" are not applicable because the system has no network or file access. | SC-24, SC-30, SC-50 and SC-64 pass with 0 uncaught exceptions; 0 `fetch`/`XMLHttpRequest`/file API usages in source. |
| NFR-10 | Usability | Messages shall use the exact text defined in FR-6 to FR-10, including the final full stop, in English. | String-equality test on all five messages, 5 of 5 equal. |
| NFR-11 | Usability | The result and the error message shall be visibly distinct from the input and shall be readable in the default browser styling. | Text colour contrast ratio at least 4.5:1 for the error message and the result against their backgrounds (WCAG 2.1 AA), verified by inspection or a contrast check. |
| NFR-12 | Security | Output documents and error messages shall not contain secrets, stack traces or absolute local paths. | 0 matches for tokens, stack traces or absolute paths in the page output and the project documents (verified by search). |

## 5. Data & Interfaces

**Input**
- One free-text field "Monthly Salary", one submit action (button click; Enter key per FR-17).
- Accepted syntax defined in FR-11; limits 0.01 to 1,000,000.00 inclusive, at most two decimal places.

**Output**
- Success: one result text, the Annual Salary formatted `#,##0.00` (comma thousands, full stop decimal, no currency symbol), range 0.12 to 12,000,000.00.
- Failure: one of the five message texts below, shown beside the field, and no result.
- A short label for the result (for example "Annual Salary") is permitted but its text is not fixed by the story (A-9).

**Messages (exact text)**

| Condition | Text |
|-----------|------|
| Empty or whitespace-only | Monthly Salary is required. |
| Not numeric per FR-11 | Please enter a valid numeric salary. |
| More than two decimal places | Monthly Salary cannot have more than two decimal places. |
| Zero or negative | Monthly Salary must be greater than 0. |
| Greater than 1,000,000.00 | Monthly Salary cannot exceed 1,000,000.00. |

**External systems / APIs:** none. No network, no storage, no files, no JIRA access at runtime.

**Missing-data rule:** the system itself has no data sources. Where a document or report cannot supply a value it renders `Not Found`.

## 6. Assumptions

Each assumption is a default applied because the story is silent or ambiguous. Owner to confirm: the product owner / story author. None blocks design or testing; each has a test, so a change is a localised edit.

| ID | Assumption (default) | Reason / story evidence |
|----|----------------------|-------------------------|
| A-1 | Commas are accepted in the input as thousands separators when correctly grouped (FR-11), because story test cases TC01, TC02, TC05 and TC08 list inputs "25,000.00", "10,000", "1,000,000.00", "1,000,000.01" and expect valid results or the maximum-exceeded error (not the non-numeric error). | Test table in the story. |
| A-2 | Leading and trailing whitespace is trimmed before validation; whitespace-only counts as empty (required message); whitespace inside the value is non-numeric. | Story is silent. Friendly to copy-paste. |
| A-3 | A leading "-" is numeric (and then rejected as not greater than 0); a leading "+" is non-numeric; ".5" and "5." are non-numeric. | VR06 rejects "invalid special characters"; AC07 requires the "greater than 0" message for negatives (TC07). |
| A-4 | Leading zeros are accepted in ungrouped values ("007.50" = 7.50, "0", "0.5"); a grouped value must start with a first group of 1 to 3 digits beginning 1 to 9, so "0,001" and "01,000" are non-numeric. | Story is silent; numerically unambiguous. |
| A-5 | Decimal places are counted as typed: "5000.500" has three decimal places and is rejected, even though its value has only two significant decimals. | VR05 "no more than two decimal places" on the input. |
| A-6 | There is no currency symbol in the input or the output; a currency symbol typed in the input is non-numeric. | Story shows none. |
| A-7 | Validation runs only on submit; editing the field does not clear the message or result until the next submit. | Story step 5 and 7-9 describe submit-driven behaviour. |
| A-8 | Supported browsers are current desktop Chrome, Edge, Firefox and Safari; mobile layout is not specified but the page shall not break. | Story is silent; the repository tests with Chrome/Edge. |
| A-9 | The result is shown below the button with a label such as "Annual Salary"; its exact wording and position are the architect's choice but must not alter the formatted value. | Story fixes only the value format. |
| A-10 | Precedence of rules (FR-12): required, numeric, decimal places, greater than 0, maximum; exactly one message shown. | Story gives no order; this order lets the user fix input in the natural sequence. |
| A-11 | Enter key in the field submits (FR-17, Should). | Story only says "click"; Enter is standard form behaviour. |
| A-12 | After a valid or invalid submission the typed text is kept as typed (not reformatted) and focus is not moved (FR-18). | Story is silent. |

## 7. Constraints

- Client-side web application only: `index.html`, `salary.js`, `styles.css`; no server, no build step, no runtime dependencies.
- Maximum accepted monthly salary 1,000,000.00 (inclusive); minimum 0.01; annual factor fixed at 12.
- Messages and labels in English, text exactly as defined.
- Requirements state what the system does; the solution design belongs to `docs/architecture.md`.
- Security rules in `.claude/rules/security.md` apply (no secrets, no absolute local paths in outputs).

## 8. Open Items

No blocking questions remain. Items for the product owner to confirm (default applied until answered):

1. OI-1: Confirm A-1 (comma thousands separators accepted in input) and the strict grouping rule in FR-11.
2. OI-2: Confirm A-2 (whitespace trimming) and A-3 (reject "+5000", ".5", "5.").
3. OI-3: Confirm A-5 (reject "5000.500") and A-10 (order of precedence).
4. OI-4: Confirm A-11 (Enter submits) and A-9 (result label wording).
5. OI-5: Confirm A-8 (supported browsers; Firefox and Safari manual only).

## 9. Clarification Log

| # | Question | Answer | Answered by | Date |
|---|----------|--------|-------------|------|
| 1 | None raised as blocking. Defaults A-1 to A-12 applied; see Section 8. | Not Found (no human answers received yet) | Not Found | 2026-12-21 |
