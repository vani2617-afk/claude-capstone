# SDLC Documents — Annual Salary Calculator

Based on: all pipeline artifacts of the story JIRA EPMCDMETST-80185, generated from the files named in each section (the originals remain the source of truth)   Version: 1   Status: Draft

This file bundles the user story and every SDLC artifact into one document: requirements, architecture, design review, implementation plan, code review, verification report, traceability matrix, PR description draft, changelog and the pipeline state and retry log. It was generated mechanically on 2026-12-22; if an original changes, regenerate this file instead of editing it.

## Contents

1. User story (`user-story/user-story.txt`)
2. Requirements (`docs/requirements.md`)
3. Architecture (`docs/architecture.md`)
4. Design review (`docs/design-review.md`)
5. Implementation plan (`docs/impl-plan.md`)
6. Code review (`docs/code-review.md`)
7. Verification report (`docs/verification-report.md`)
8. Traceability matrix (`docs/traceability.md`)
9. Pull request description (draft) (`docs/pr-description.md`)
10. Changelog (`CHANGELOG.md`)
11. SDLC state (`.sdlc/state.md`)
12. SDLC retry log (`.sdlc/retry-log.md`)


---

## 1. User story

Source: `user-story/user-story.txt`

```text
# Project Requirements
## Jira Story: EPMCDMETST-80185

**Project:** EPM-CDME-TEST  
**Story Title:** Calculate Employee Annual Salary Based on Monthly Salary  
**Issue Type:** Story  
**Priority:** Low  
**Status:** Open  

### 1. User Story

As a user, I want to calculate an employee's annual salary based on their monthly salary so that I can easily determine their yearly earnings.

### 2. Objective

Develop a simple web application that calculates an employee's annual salary based on the monthly salary entered by the user.

### 3. Functional Requirements

FR01: Provide an input field labeled "Monthly Salary".

FR02: Provide a button labeled "Calculate Annual Salary".

FR03: Allow users to enter a valid monthly salary.

FR04: When the user clicks the Calculate Annual Salary button, calculate the annual salary using the formula:

Annual Salary = Monthly Salary × 12

FR05: Display the calculated annual salary with two decimal places and thousands separators.

FR06: Display appropriate error messages for invalid inputs.

FR07: Clear previously calculated annual salary when invalid input is submitted.

FR08: Remove previous validation errors when valid input is submitted.

### 4. Input Validation Rules

VR01: Monthly salary is mandatory.

VR02: Monthly salary must be greater than 0.

VR03: Monthly salary must not exceed 1,000,000.00.

VR04: Monthly salary must be a valid numeric value.

VR05: Monthly salary must contain no more than two decimal places.

VR06: Negative numbers, zero, alphabetic characters, and invalid special characters must be rejected.

VR07: Validation errors must appear beside the Monthly Salary input field.

### 5. Acceptance Criteria

AC01: The application must display a Monthly Salary input field.

AC02: The application must display a Calculate Annual Salary button.

AC03: When a valid monthly salary is entered, the application must calculate the annual salary correctly.

AC04: The calculated annual salary must display exactly two decimal places.

AC05: The calculated annual salary must include thousands separators.

AC06: Empty input must display an appropriate validation error.

AC07: Zero or negative monthly salary must display a validation error.

AC08: Monthly salary greater than 1,000,000.00 must display a validation error.

AC09: Non-numeric input must display a validation error.

AC10: Input containing more than two decimal places must display a validation error.

AC11: Invalid input must clear any previously calculated annual salary.

AC12: Valid input must remove previous errors and display the calculated annual salary.

### 6. Sample Test Scenarios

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

### 7. Expected Error Messages

- Empty input: "Monthly Salary is required."
- Zero or negative input: "Monthly Salary must be greater than 0."
- Salary above maximum: "Monthly Salary cannot exceed 1,000,000.00."
- Non-numeric input: "Please enter a valid numeric salary."
- More than two decimal places: "Monthly Salary cannot have more than two decimal places."

### 8. Expected Application Behavior

1. User opens the application.
2. The Monthly Salary input field is displayed.
3. User enters the monthly salary.
4. User clicks Calculate Annual Salary.
5. Application validates the entered value.
6. If valid, the annual salary is calculated and displayed.
7. If invalid, an appropriate error message appears beside the input field.
8. Previously calculated results are cleared when invalid input is submitted.
9. When corrected input is submitted, the error disappears and the updated annual salary is displayed.

### 9. Definition of Done

- All functional requirements are implemented.
- All acceptance criteria are satisfied.
- Input validation works correctly.
- Annual salary calculation produces accurate results.
- Results display two decimal places and thousands separators.
- Error messages appear correctly.
- Previously calculated results are cleared for invalid submissions.
- All test scenarios pass.
- Code is reviewed and ready for delivery.
```


---

## 2. Requirements

Source: `docs/requirements.md`

### Requirements — Calculate Employee Annual Salary Based on Monthly Salary

Based on: JIRA EPMCDMETST-80185 (user-story/user-story.txt, normalised copy user-story/_extracted.md)   Version: 1   Status: Approved

#### 1. User Story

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

#### 2. Scope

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

#### 3. Functional Requirements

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

##### 3.1 Scenario catalogue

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

##### 3.2 Traceability: story items to requirement IDs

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

#### 4. Non-Functional Requirements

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

#### 5. Data & Interfaces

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

#### 6. Assumptions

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

#### 7. Constraints

- Client-side web application only: `index.html`, `salary.js`, `styles.css`; no server, no build step, no runtime dependencies.
- Maximum accepted monthly salary 1,000,000.00 (inclusive); minimum 0.01; annual factor fixed at 12.
- Messages and labels in English, text exactly as defined.
- Requirements state what the system does; the solution design belongs to `docs/architecture.md`.
- Security rules in `.claude/rules/security.md` apply (no secrets, no absolute local paths in outputs).

#### 8. Open Items

No blocking questions remain. Items for the product owner to confirm (default applied until answered):

1. OI-1: Confirm A-1 (comma thousands separators accepted in input) and the strict grouping rule in FR-11.
2. OI-2: Confirm A-2 (whitespace trimming) and A-3 (reject "+5000", ".5", "5.").
3. OI-3: Confirm A-5 (reject "5000.500") and A-10 (order of precedence).
4. OI-4: Confirm A-11 (Enter submits) and A-9 (result label wording).
5. OI-5: Confirm A-8 (supported browsers; Firefox and Safari manual only).

#### 9. Clarification Log

| # | Question | Answer | Answered by | Date |
|---|----------|--------|-------------|------|
| 1 | None raised as blocking. Defaults A-1 to A-12 applied; see Section 8. | Not Found (no human answers received yet) | Not Found | 2026-12-21 |


---

## 3. Architecture

Source: `docs/architecture.md`

### Architecture — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/requirements.md v1   Version: 2   Status: Approved

#### 1. Context & Goals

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

#### 2. Technology Choices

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

#### 3. Component Diagram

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

#### 4. Components & Responsibilities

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

##### 4.1 Validation algorithm (`validateMonthlySalary`)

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

##### 4.2 Page behaviour (`SalaryPage`)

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

#### 5. Data Flow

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

#### 6. Data Model / File Formats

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

#### 7. Error Handling Strategy

- Validation failures are values, not exceptions. They are returned as `Outcome` objects with one of five fixed messages.
- `calculateAnnualSalary` is a total function. Non-string input, 10,000-character input and `<script>` text all end in a defined message (NFR-3, NFR-9).
- Messages are constants. They never include the user's text, a stack trace or a path (NFR-12), so they cannot be a vector for injected text.
- `mount` failure (missing element) returns `false` and does not throw. If the form exists, the submit listener still calls `preventDefault`, so the page is inert and does not reload (DR-5). A broken page produces no console error. The browser suite and the stub test assert that binding succeeded and that this inert path holds.
- No network or file access exists in the page, so retries, timeouts and idempotency do not apply to it (NFR-9). Nothing is persisted, so there is no read or write failure path.
- `run-salary-browser.js` has its own failure handling (section 5 runner table): a hard timeout with `child.kill()`, a non-zero exit when no result marker is found, a check that `passed` equals `total`, and cleanup in `finally`.
- `run-salary-browser.js` prints scenario ids, pass and fail counts and exit reasons. It prints no absolute local paths, such as the browser path, the workspace path or the temp directory (NFR-12).

#### 8. Security Considerations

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

#### 9. Testing Strategy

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

#### 10. Project Structure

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

#### 11. Risks & Open Questions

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

#### 12. Requirement Coverage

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

#### 13. Revision History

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


---

## 4. Design review

Source: `docs/design-review.md`

### Design Review — Calculate Employee Annual Salary Based on Monthly Salary

Reviewed: docs/architecture.md v1 (Round 1) and v2, Status: In review (Round 2)   Reviewer: design-reviewer   Based on: docs/requirements.md v1, docs/traceability.md, `.claude/rules/code.md`, `.claude/rules/testing.md`, `.claude/rules/security.md`   Version: 2   Status: In review

#### Round 1

##### Summary

The core design is sound and small. The calculator is a pure, total function with exact integer arithmetic. The page layer is thin and idempotent. I traced the validator and formatter by hand against the requirement scenarios and found no logic defect (lens results below). The weak area is the test side: the dependency-free real-DOM runner (T12) is unproven, it leaves a design decision to the plan, and it cannot honestly cover some scenarios it claims. The remaining findings are small contract, rule-conflict and consistency issues. There are no Blockers.

##### Verification of the points raised in the brief

| Point | Result |
|-------|--------|
| (a) Integer cents exactness | No defect. After step 4 `whole` has no leading zeros. The length pre-check (more than 7 digits means `TOO_LARGE`) means `Number(whole)` is at most 9,999,999. So the largest intermediate is `9999999 * 100 + 99 = 999,999,999`, which is far below 2^53. `0000001000000.00` strips to `1000000` (7 digits), gives 100,000,000 cents and is accepted. `1000000.01` gives 100,000,001 and is rejected. `007.50` gives 750 cents and `90.00`. The 400 and 10,000 digit inputs never reach `Number`. `String(c)` for c up to 1,200,000,000 has no exponent form. The grouping regex `\B(?=(?:[0-9]{3})+$)` is correct for lengths 1 to 9 (no leading comma at a multiple of three). Two precision gaps remain (DR-18). |
| (b) FR-11 regex and FR-12 precedence | No defect. Traced: SC-12 `007.50` matches alternative (a). SC-19 `0.5` matches (a) with an empty `whole` after stripping and a non-zero fraction. SC-34 `000` is value zero. SC-48: `12,000` and `123,000` match alternative (b). `1234,000` fails both alternatives. SC-57: `1,00,000`, `,500`, `1,0000`, `0,001` and `1,000,00` all fail. SC-69: `0,500`, `000,500` and `01,000` fail because (b) needs a first digit 1 to 9 and (a) cannot be followed by a comma. `5000.`, `.5`, `-`, `--5` fail. `[0-9]` makes non-ASCII digits fail. The pattern is anchored and has no overlapping quantifiers, so matching is linear (a 10,000-digit input with a trailing letter costs one linear pass per alternative). FR-12 order holds: `-1000000.01` gives `NOT_POSITIVE`, `-5000.123` and `1000000.001` give `TOO_MANY_DECIMALS`, `9`x400 + `.123` gives `TOO_MANY_DECIMALS`, `-abc` gives `NOT_NUMERIC`. |
| (c) Classic script vs `code.md` | The choice is correct. `<script type="module" src>` over `file://` is blocked in Chrome (opaque origin, CORS), so NFR-4 and NFR-6 would fail. `code.md` itself lists root `salary.js` in its `paths`, and `CLAUDE.md` says application code lives at the root. The deviation is recorded (T1, RK-8). Remaining concern is only documentation (DR-13). |
| (d) Headless `--dump-dom` runner | Feasible but unproven and under-specified. See DR-1 to DR-4. |
| (e) Accessibility wiring | Sound. The permanent empty `role="alert"` region, `aria-describedby` always set and `aria-invalid` toggled by attribute are correct. Small gaps: DR-11. |
| (f) Enter key and repeat submit | The `<form>` plus one `submit` listener design is correct. Implicit submission works with a single text field and a submit button. `render` overwrites, so repeats are idempotent. Two gaps: DR-2 (the real-DOM test cannot press Enter) and DR-5 (the `mount` failure path). |
| (g) Over-engineering | No finding on the shipped page. See lens table. |
| (h) Security | No Blocker or High. See DR-4 (temp files outside the workspace) and DR-10 (CSP rationale). |

##### Review lens results

| Lens | Result |
|------|--------|
| Requirement coverage | Every FR and NFR maps to a component in section 12. No component without a requirement. Gaps in automated evidence: NFR-8 page weight under 100 KB has no test, and NFR-11 is "by inspection" although NFR-7 requires a test id for every NFR (DR-8). Section 4 and section 12 disagree on some mappings (DR-17). |
| Correctness of data flow | The flow and ordering are correct. Issues: the `mount` failure description is wrong in fact (DR-5); the render signature is inconsistent (DR-15); a few spec points need tightening (DR-18). |
| Failure modes | Validation failures are values and the function is total, which fits the story. Runner failure modes are missing: no timeout or kill for a hung browser, no behaviour for a browser that exits without a result, and no cleanup on error (DR-1). `mount` failure behaviour is wrong (DR-5). |
| Security | NFR-1 to NFR-3 are met by design (text-only DOM writes, the typed value is never written to the DOM, linear regex, no conversion of huge digit strings). Findings: DR-4 (OS temp directory vs "restrict file operations to the workspace"), DR-10 (CSP rejection reasoning is partly mistaken), DR-12 (brittle source guard). No storage, network or secrets: no issues found. |
| Testability | Seams are good (pure functions, injectable `root`, stub elements). Findings: DR-1 to DR-3 (runner), DR-7 (export shape), DR-8 and DR-9 (test claims that cannot work as written). |
| Maintainability and simplicity | The one-file, two-component split is right-sized for one page (T2). `MESSAGES`, `IDS`, `MAX_MONTHLY_CENTS` and `mount(root)` each have more than one caller or a test seam. No state model, no config, no CSP layer. The cost is concentrated in the runner, which NFR-6 requires. Export shape is undefined (DR-7). |
| Operability and portability | Windows and Linux: the repository path contains a space and backslashes, so file URLs must be built with `url.pathToFileURL`, not string concatenation (DR-1). Chrome and Edge flag differences are acknowledged in RK-1. `package.json` is "optional", which conflicts with `testing.md` (DR-6). |
| Documentation sync | Section 10 (structure) and section 12 (coverage) give docs-sync a source for README and the traceability matrix. Internal inconsistencies make the matrix unreliable (DR-14 to DR-17). Optional `package.json` leaves README setup instructions ambiguous (DR-6). |

##### Findings

| ID | Severity | Area | Finding | Evidence | Recommendation | Status |
|----|----------|------|---------|----------|----------------|--------|
| DR-1 | High | Testability / Failure modes | The real-DOM runner (the only evidence for NFR-6, a Must, and for the real-DOM half of NFR-7) is not decided and not proven. The primary approach is an iframe from a harness in the OS temp directory onto `index.html` in the workspace. That is a cross-directory `file://` frame read that depends on `--allow-file-access-from-files` and on Chrome and Edge both honouring it. The fallback is left to the plan. `--headless=new` plus `--virtual-time-budget` plus `--dump-dom` is asserted, not verified. No timeout, no kill, no result-marker format, no cleanup-on-error. The repository path has a space, so a string-built file URL breaks on Windows. This violates the principle "tie decisions to requirements and write the failure path" and leaves a design decision to the next stage. | architecture.md section 9 "Real-DOM runner design" items 1 to 3 ("The implementation plan picks one"); section 2 T12; section 11 RK-1 | (1) Decide now. Make the primary approach: copy `index.html`, `salary.js`, `styles.css` into a fresh temp directory with the suite script injected as one extra `<script>` in the copy, so the page and suite share one document and no cross-frame access is needed. Keep the iframe only as an optional second mode, or drop it. State that `index.html` itself is covered by the source guard. (2) Add a first implementation task: a spike that proves one trivial scenario on Chrome and on Edge before any suite is written, with the exit criterion recorded. (3) Specify: a hard timeout with `child.kill()`, non-zero exit if the browser exits without a result marker, the result JSON wrapped in unique start and end markers in a dedicated element, the suite fully synchronous (or completion signalled by an attribute) so the virtual-time budget cannot cut it off, temp directory removal in `finally` with a retry for locked files on Windows, file URLs via `url.pathToFileURL`. (4) Say explicitly that no `--no-sandbox` flag is used. | Resolved (R2) |
| DR-2 | Medium | Testability | The real-DOM suite is described as pressing Enter (SC-78, FR-17) and checking focus order. In a script-driven `--dump-dom` run, a synthetic `KeyboardEvent` does not trigger implicit form submission (untrusted events do not run default actions) and `Tab` cannot be pressed. `button.click()` and `form.requestSubmit()` do work. The test level table claims "Enter key (SC-78)" and "focus order" as if they were real. FR-17 would be marked verified by a test that only proves the submit path. | architecture.md section 9, "Real DOM" row ("Enter key (SC-78)", "focus order"); section 2 T7 | State the honest scope: SC-78 is verified structurally (the input is inside the form, the form has exactly one `type="submit"` button, no other control can capture Enter, no `keydown` listener exists) plus a `requestSubmit()` run that proves a single submit event renders and does not reload. Record real keyboard Enter and Tab as a manual check or as "not run" in the verification report. Make the tab-order check a DOM-order check (`input` before `button`, no `tabindex`). | Resolved (R2), human-confirmed at G3; residual wording conflict with NFR-6 is DR-19 |
| DR-3 | Medium | Testability / Performance | The 100 ms timing check (SC-47, NFR-8) is planned inside the browser run that uses `--virtual-time-budget`. Virtual time distorts timers and scheduling, so a wall-clock threshold there is either meaningless or flaky. | architecture.md section 9, "Real DOM" row ("update time under 100 ms"); NFR-8 | Measure the calculator time in a Node unit test (`performance.now()` around `calculateAnnualSalary` on the 10,000-character input, with a generous bound). In the browser suite, only assert that the 10,000-character submit yields the `TOO_LARGE` message and no exception. Note that NFR-8 "click to DOM" is synchronous by construction. | Resolved (R2); Node timing is a proxy for the Chrome measurement, see DR-19 |
| DR-4 | Medium | Security | The runner writes its harness and the browser profile to the OS temp directory. `security.md` says to restrict file operations to the workspace. Section 8 states the temp location as a design decision without recording it as an exception. | architecture.md section 8, "Test runner shell safety" ("only under the OS temp directory"); `.claude/rules/security.md` | Either create the temp directory inside the workspace (for example `.tmp-browser-run/`, added to `.gitignore`, removed in `finally`), or record an explicit, human-approved exception for the OS temp directory with the reason. Also state that the temp path is never printed (already in section 7) and that the single CLI argument is resolved and must be a regular file. | Resolved (R2), human-confirmed at G3; delete-safety residual is DR-21 |
| DR-5 | Medium | Failure modes | When a required element is missing, `mount` returns `false` and "the page does not respond; no exception". That is not true for this markup. If no `submit` listener is attached, the browser performs the native form submission: a GET to the same page with `?`, a reload, and the typed text is lost. The user sees a reset page, not an inert one. | architecture.md section 5 failure table row "Required element missing from the markup"; section 7 bullet 4; section 4.2 | Bind `preventDefault` whenever the form element exists, even if another element is missing, and render nothing. Or document the real behaviour ("page reloads") and keep the browser-suite assertion that `mount` succeeded. Recommend the first option because it is two lines and removes a surprising failure. Add a stub test: form present, error element missing, `preventDefault` still called. | Resolved (R2) |
| DR-6 | Medium | Operability | `package.json` is "optional". `testing.md` says tests run with `npm test`. Section 8 says "`npm audit` has nothing to scan", but `npm audit` needs a manifest and a lock file and fails without them, so the verification step `security.md` requires has no defined evidence. The README setup section cannot be written while this is open. | architecture.md section 6 last paragraph and section 10 (`package.json` "optional"); section 8 "Dependencies"; `.claude/rules/testing.md` last bullet; `.claude/rules/security.md` (vulnerability audit) | Make `package.json` required: `"private": true`, `"scripts": { "test": "node --test" }`, no `dependencies`, no `devDependencies`, no `"type"`, and an `"engines": { "node": ">=20" }` field (this also resolves the `Not Found` in AA-1). State the audit evidence: "no dependencies; `npm audit` reports 0 vulnerabilities" if a lock file is generated, or "not applicable: no dependencies" with that reason recorded in the verification report. | Resolved (R2), human-confirmed at G3 |
| DR-7 | Medium | Maintainability / Testability | The export shape of `salary.js` is not defined. Section 4 lists "`SalaryCalculator` public surface (named in the export object)" and `SalaryPage` `mount`. Section 2 T1 says tests `require('../salary.js')`. It is unclear whether the module exports `{ SalaryCalculator, SalaryPage }` or the flat members. Four test files and the code-to-architecture naming rule depend on it. Also not stated: whether the components are classes, frozen object literals or closures. | architecture.md section 4 (public surface tables) and section 2 T1; `.claude/rules/code.md` ("component names in code match the architecture") | State one shape, for example `module.exports = { SalaryCalculator: Object.freeze({ calculateAnnualSalary, validateMonthlySalary, formatCents, MESSAGES, MAX_MONTHLY_CENTS, ANNUAL_FACTOR }), SalaryPage: Object.freeze({ mount }) }`. State that the components are frozen namespace objects, not classes. | Resolved (R2) |
| DR-8 | Medium | Requirement coverage / Testability | Two requirements have no automated test: NFR-11 (4.5:1 contrast) is "checked by inspection", although NFR-7 requires every NFR to map to a test id in the traceability document. NFR-8's "page load under 100 KB" appears in no test. | architecture.md section 9 "Real DOM" row last sentence; section 12 NFR-8 and NFR-11 rows; NFR-7 and NFR-8 targets | Add to the source-guard tests: (1) a contrast test that reads the two foreground and background colour pairs from named CSS custom properties in `styles.css` and computes the WCAG ratio (about 15 lines, deterministic); (2) a page-weight test that sums the byte sizes of `index.html`, `salary.js` and `styles.css` and asserts under 100 KB. Require that the colours used for the error and the result are defined as custom properties so the test can find them. | Resolved (R2) |
| DR-9 | Medium | Testability | Two stated checks cannot work as written. (1) The FR-20 unit test "run with a changed `process.env.LANG` and `LC_ALL`": changing the environment inside a running Node process does not change the ICU default locale, which is read at start-up, so the test passes whether or not the code uses `toLocaleString`. (2) "Invariant checked by tests: every `Number` that is created is a non-negative safe integer" cannot be observed from outside; only `cents` and `annual` are visible. | architecture.md section 9 "Unit: formatting" row; section 4.1 "Invariant" sentence | (1) Spawn a child `node` process with `LANG`/`LC_ALL`/`NODE_ICU_DATA` set, or drop the claim and rely on the source guard (no `toLocaleString`, `Intl`) plus the browser `de-DE` run. (2) Reword the invariant as testable: `Number.isSafeInteger(result.cents)` on every valid case, and the formatted annual string equals the BigInt-computed expected value over a table (using `BigInt` in the test only, as an independent oracle). | Resolved (R2); the child-process locale check is weak on Windows, see DR-23 |
| DR-10 | Low | Security | T13 rejects a CSP because `'self'` behaves differently over `file://` and "a wrong policy could stop the script from loading". The option that was listed, `connect-src 'none'`, does not restrict script or style loading at all, so the stated risk does not apply to it. A policy with only `connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'` is zero-risk to loading, gives defence in depth for NFR-2 (blocks `fetch`, XHR, WebSocket, beacon), and also removes the RK-9 reload when scripting fails. | architecture.md section 2 T13; section 11 RK-9 | Either adopt the minimal policy above (one `<meta>` tag, one source-guard assertion) or reword the T13 rationale so it does not claim a loading risk for the listed policy. Both are acceptable. Human call (see questions). | Resolved (R2), human-confirmed at G3 |
| DR-11 | Low | Accessibility | (1) `<output>` has no accessible name: the label "Annual Salary:" is a separate `hidden` span, so a screen-reader announcement of the live region reads only "120,000.00". (2) RK-4: repeating the same invalid submit gives no new announcement because the text does not change. | architecture.md section 6 DOM contract; section 11 RK-4 and RK-5; NFR-5 | (1) Add `aria-labelledby="result-label"` to the `<output>` (a hidden element can still be referenced). (2) Keep as Accepted risk; FR-21 forbids duplicates and NFR-5 asks only for announcement when a message appears. Record it in the verification manual checks. | Resolved (R2); part (2) is Accepted risk (RK-4) |
| DR-12 | Low | Testability | The source guard searches for forbidden names as text and requires that "comments in `salary.js` must not contain them". Plain substring search for `eval`, `Intl` or `http://` will match words such as "evaluate", "International" and comment text, and it puts a rule on comment wording. | architecture.md section 8 "HTML or script injection" row; section 9 "Source guards" row | Specify the guard: strip comments first (or match on tokens), use word-boundary patterns (`\beval\s*\(`, `\bnew Function\b`, `\bIntl\b`, `\.innerHTML\b`), and drop the "comments must not contain them" constraint. | Resolved (R2) |
| DR-13 | Low | Documentation sync | `code.md` states "this repository's `src/` is ES-module JavaScript". T1 ("does not apply here") is justified, but the rule file is outside the architect's scope and still reads as a conflict. The code-reviewer may flag the classic script. T1 also does not say which other `code.md` rules still apply. | architecture.md section 2 T1 and section 11 RK-8; `.claude/rules/code.md` JavaScript specifics | Add one sentence to T1: all other `code.md` rules still apply (camelCase, UPPER_SNAKE_CASE constants, `const` by default, JSDoc one-liners on exported members, no new globals); only "ES modules" is waived. Orchestrator: pass the deviation to `code-reviewer` and `implementer` in their briefs. | Resolved (R2); the orchestrator must still pass the deviation in the briefs |
| DR-14 | Low | Consistency (docs-sync item 1) | Confirmed. FR-19 says the result area has no text at load, but `#result-label` ("Annual Salary:") sits inside `<p class="result">` with the attribute `hidden`. `textContent` of the container at load is "Annual Salary:". A test that takes "result area" to mean the container would fail, and `innerText` and `textContent` disagree. Section 6 FR-19 row only says "`#result-label` is `hidden`". | architecture.md section 6 DOM contract (`<p class="result">`) and requirement table FR-19 row; requirements.md FR-19 | Define "result area" as `#annual-salary` (and "error area" as `#salary-error`) in section 6, and state that `#result-label` is hidden static text outside both. Tests must assert on those two ids, not on the container. Alternatively move the label text into CSS generated content, but the first option is simpler. | Resolved (R2) |
| DR-15 | Low | Consistency (docs-sync item 2) | Confirmed. Section 4 says `render(elements, outcome)`; section 4.2 says `render(outcome)` (the elements are looked up once by `mount`). | architecture.md section 4 paragraph after the public surface tables vs section 4.2 step 3 | Use one signature. Recommend `render(outcome)` as a closure inside `mount` over the looked-up elements, and say it is not exported. | Resolved (R2) |
| DR-16 | Low | Consistency (docs-sync item 3) | Confirmed. The A-9 row in section 6 says "The words 'Annual Salary' also appear in the page heading", but the DOM contract defines no heading. Also missing from the markup description: `<title>` and a `<main>` or heading landmark, which help screen-reader users and WCAG 2.1 AA (NFR-11 mentions AA). | architecture.md section 6 table row A-9 vs the HTML block | Add `<title>Annual Salary Calculator</title>` and one `<h1>` to the DOM contract, or remove the heading sentence. Recommend adding both (they cost two lines). Note RK-6: the heading text must not be the string "Calculate Annual Salary" (FR-2: exactly one control with that label, which a text search would also hit). | Resolved (R2) |
| DR-17 | Low | Consistency (docs-sync item 4) | Confirmed. Section 4 "Covers" lists omit mappings that section 12 states. FR-17 missing from `index.html`. FR-19 missing from `SalaryPage`. NFR-1 missing from `salary-browser-suite.js` (SC-64). FR-20 missing from `run-salary-browser.js` (de-DE run) and from the suite. NFR-12 missing from `SalaryCalculator` and `run-salary-browser.js`. The traceability matrix (docs/traceability.md) was built from section 12, so it follows section 12. | architecture.md section 4 "Covers" column vs section 12 rows FR-17, FR-19, FR-20, NFR-1, NFR-12 | Make section 4 and section 12 agree. Suggested: derive section 4 from section 12 (or the reverse) and add one line saying section 12 is authoritative. | Resolved (R2) |
| DR-18 | Low | Correctness / Spec precision | Small gaps an implementer could get wrong. (1) Step 4 says the value is zero "when `whole === ''` and the fraction is all zeros". With an empty fraction (`000`) "all zeros" is vacuously true, but a `/^0+$/` test would be false. (2) `formatCents` states its precondition ("non-negative safe integer") but not what it does otherwise, and it is public. (3) Step 1 `trim()` also removes NBSP, U+FEFF and Unicode separators (RK-3), while FR-11 rejects non-ASCII digits; the test for it is only "one test". | architecture.md section 4.1 steps 1 and 4; `formatCents` paragraph; section 11 RK-3 | (1) Write the zero test as `/^0*$/.test(fraction)`. (2) Say `formatCents` behaviour is undefined outside its precondition and is not called with such values by `calculateAnnualSalary`, or return the `TOO_LARGE`-free string only for safe integers. (3) Keep RK-3 as Accepted risk and name the test (`" 25000"` is accepted and trimmed). | Resolved (R2); part (3) is Accepted risk (RK-3) |

##### Counts

| Severity | Count | IDs |
|----------|-------|-----|
| Blocker | 0 | none |
| High | 1 | DR-1 |
| Medium | 8 | DR-2, DR-3, DR-4, DR-5, DR-6, DR-7, DR-8, DR-9 |
| Low | 9 | DR-10 to DR-18 |

##### Questions for the human

1. DR-2: Accept that real keyboard Enter and Tab order are verified structurally plus a manual check, not by a synthetic keystroke in the automated run?
2. DR-4: Put the runner's temporary files inside the workspace (gitignored), or approve an exception for the OS temp directory?
3. DR-6: Make `package.json` required (private, `npm test`, `engines`, no dependencies)?
4. DR-10: Adopt the minimal `connect-src 'none'; form-action 'none'` meta policy, or keep "no CSP" with a corrected rationale?

##### Verdict: Approve with conditions

Condition: DR-1 (High) must be resolved in `architecture.md` v2 before the implementation plan is written. DR-2 to DR-9 should be fixed in the same revision because they change the test design that the plan will schedule. DR-10 to DR-18 may be fixed in the same pass or deferred with a note. No Blocker was found. The shipped-page design (calculator, page, markup) needs no structural change.

#### Round 2

Reviewed: docs/architecture.md v2 (Status: In review). Final round; remaining Blocker and High findings go to the human at the gate.

##### Summary

v2 resolves all 18 Round 1 findings in the document. The runner is now decided and bounded (copy-and-inject, spike first, timeout, markers, cleanup), and the contract, spec and consistency items are fixed. I re-traced section 4 against section 12 and found the two agree. Round 2 found 7 new findings. One is High and needs a human decision, not a design change: NFR-6 says all of SC-01 to SC-78 pass in automated runs, and the architecture cannot lower that bar by wording alone (DR-19). The four Medium findings are about the runner and suite and can be carried into the implementation plan as constraints. No Blocker.

##### Resolution of Round 1 findings

| ID | Result | Evidence in architecture.md v2 |
|----|--------|--------------------------------|
| DR-1 | Resolved | T12 (line 42) decides copy-and-inject and drops the iframe. Spike with exit criterion in section 9 (lines 351 to 357). Runner failure table (lines 219 to 228): timeout and kill, exit 4 without marker, `finally` cleanup with retries. Section 9 runner design (lines 371 to 380): `url.pathToFileURL`, no `--no-sandbox`, no `--allow-file-access-from-files`, synchronous suite, unique markers. |
| DR-2 | Resolved (human-confirmed at G3) | T15 (line 45): structural checks plus `requestSubmit()`, DOM-order tab check, real Enter and Tab as manual or "not run". Section 9 "Real DOM" and "Manual" rows (lines 368, 369). The effect on NFR-6 is RK-13 and is now DR-19. |
| DR-3 | Resolved | Timing moved to a Node unit test, best of five, 100 ms (line 363). Browser suite does not measure time (line 368). The proxy caveat is DR-19. |
| DR-4 | Resolved (human-confirmed at G3) | `.tmp-browser-run/` inside the workspace, gitignored, removed in `finally` (section 8 line 337, section 6 line 307, section 10 lines 391 and 394). A source guard checks the `.gitignore` line (line 366). Delete safety is DR-21. |
| DR-5 | Resolved | Section 4.2 step 2 (line 148) binds `preventDefault` whenever the form exists. Failure table row (line 214), section 7 (line 322), stub test (line 365). |
| DR-6 | Resolved (human-confirmed at G3) | T14 (line 44) and section 6 contract (line 305): private, `npm test`, `engines`, no dependencies, no `type`. Audit "not applicable" with the reason recorded (line 335). A source guard checks the contract (line 366). |
| DR-7 | Resolved | Export shape and "frozen namespace objects, not classes" (lines 98 to 112). |
| DR-8 | Resolved | `tests/salary.assets.test.js` (line 367) with contrast from named custom properties and page weight under 100,000 bytes. `styles.css` contract (line 303). Section 12 NFR-8 and NFR-11 rows (lines 461, 464). |
| DR-9 | Resolved | Invariant reworded to `Number.isSafeInteger` plus a `BigInt` oracle (lines 137, 363). The child-process locale test is marked supporting evidence (line 364). New weakness on Windows is DR-23. |
| DR-10 | Resolved (human-confirmed at G3) | T13 (line 43) adopts the minimal four-directive policy. The tag is in the DOM contract (lines 259 to 260). A source guard asserts it (line 366). RK-9 and RK-12 updated. |
| DR-11 | Resolved (part 2 is an Accepted risk) | `aria-labelledby="result-label"` on `<output>` (T10 line 40, line 278). RK-4 kept as accepted and moved to the manual checks (lines 369, 415). |
| DR-12 | Resolved | Source guard specified: strip comments, word-boundary tokens, no comment-wording rule (line 366). |
| DR-13 | Resolved | T1 (line 31) states which `code.md` rules still apply. RK-8 (line 419) tells the orchestrator to pass the deviation on. |
| DR-14 | Resolved | "Result area" and "error area" defined (lines 288 to 290, 156). Tests assert on the two ids. |
| DR-15 | Resolved | One signature, `render(outcome)` as a non-exported closure (lines 124, 154 to 156). |
| DR-16 | Resolved | `<title>`, `<main>` and `<h1>` in the DOM contract (lines 261, 265, 266). A-9 row (line 299) and RK-6 consistent. |
| DR-17 | Resolved | Section 12 declared authoritative (lines 85, 428). I checked every row of the section 4 "Covers" column against section 12. They agree. |
| DR-18 | Resolved (part 3 is an Accepted risk) | `/^0*$/.test(fraction)` (line 133). `formatCents` precondition stated (line 120). RK-3 with a named test (lines 363, 414). |

Counts: 18 of 18 Resolved. 0 Partially. 0 Not resolved. Four are resolved on a human-confirmed decision at G3 (DR-2, DR-4, DR-6, DR-10).

##### New review of v2

| Lens | Result |
|------|--------|
| Requirement coverage | Every FR and NFR still maps to a component (section 12). The new `tests/salary.assets.test.js` traces to NFR-8 and NFR-11 and is not gold plating. One acceptance-criterion gap remains: NFR-6 and NFR-8 wording versus T15 and the Node timing (DR-19). |
| Correctness of data flow | Section 4.1, 4.2 and section 5 are consistent. The copy-and-inject design is sound: the page and the suite share one document and the same directory. No issues found in the shipped page flow. |
| Failure modes | Runner failure table is good. Gaps: the suite has no error capture, so one exception loses all results (DR-22); delete safety of `rmSync` (DR-21); the "no reload" claim cannot be observed (DR-20). |
| Security | CSP: with no `script-src`, `style-src` or `default-src`, the same-directory injected suite script and `styles.css` load normally over `file://`. `form-action 'none'` blocks only navigation, so `requestSubmit()` with `preventDefault` is unaffected. `data-nonce` is an ordinary data attribute, not a CSP nonce, so there is no interaction. No loading issue found. Side effect: the CSP can mask regressions in browser-level negative checks (DR-20). Recursive delete (DR-21). |
| Testability | Seams are unchanged and good. New: locale evidence can be vacuous (DR-23). |
| Maintainability and simplicity | The runner is the largest piece but is bounded by NFR-6. The nonce is mild over-engineering (DR-24). |
| Operability and portability | Windows path with a space is handled by `pathToFileURL` and an argument array. Node floor (DR-25). |
| Documentation sync | Section 4 and section 12 agree. `.gitignore` is not in the `CLAUDE.md` ownership table, so the plan must name an owner (already stated in line 404). No new issue. |

##### Judgement on RK-13 (NFR-6 wording)

The architecture wording is not enough. NFR-6 is a Must and its acceptance text says "All of SC-01 to SC-78 pass in Chrome and Edge in automated runs" (requirements.md line 312). T15 verifies SC-78 structurally plus `requestSubmit()` and leaves real Enter and Tab as manual. The verifier and the traceability matrix grade against `docs/requirements.md`, so NFR-6 would be reported as partially met, as in the earlier accepted G7 exception. Only the human can change that. Options are in DR-19. I do not edit requirements.

##### New findings

| ID | Severity | Area | Finding | Evidence | Recommendation | Status |
|----|----------|------|---------|----------|----------------|--------|
| DR-19 | High | Requirement coverage | The design cannot meet the literal acceptance criteria of two requirements. (1) NFR-6 (Must): "All of SC-01 to SC-78 pass in Chrome and Edge in automated runs". T15 makes SC-78 structural plus `requestSubmit()`, with real Enter and Tab manual. (2) NFR-8: "Under 100 ms from click to updated DOM ... measured in Chrome". v2 measures `calculateAnnualSalary` in Node (V8) and says click-to-DOM is synchronous by construction. A reasoned design position is not a change to the acceptance text. Without a human decision the verification report must mark NFR-6 as only partly met. FR-17 itself is a Should, but NFR-6 is a Must and covers SC-78. | requirements.md NFR-6 (line 312), NFR-8 (line 314), SC-78 (line 238); architecture.md T15 (line 45), section 9 lines 363 and 368, RK-13 (line 424), section 12 NFR-6 row (line 459) | Human decides at the gate, one of: (A) approve a change request to `requirements-analyst`: NFR-6 acceptance becomes "SC-01 to SC-77, and SC-78 in its structural and `requestSubmit` form, pass in Chrome and Edge in automated runs; real keyboard Enter and Tab are checked manually", and NFR-8 becomes "calculation under 100 ms measured in Node; click-to-DOM is synchronous". Lowest cost; recommended. (B) Keep the requirements text and record the deviation as an accepted exception at the gate, as was done for G7. (C) Get trusted key events through the DevTools Protocol over `--remote-debugging-pipe` (extra stdio pipes, fds 3 and 4, null-terminated JSON). It needs no `WebSocket` and works on Node 20, so T15's reason for rejecting (c) does not apply. It is unproven and adds runner code, so a spike would come first. Whichever is chosen, the architect or orchestrator records it in T15 and RK-13. | Resolved (human decision at G3: option B, accepted deviation) |
| DR-20 | Medium | Testability | Two browser-suite claims cannot detect the defect they name. (1) "The page does not reload" after submit. The suite is one synchronous pass at load, so it cannot observe a reload. If `preventDefault` were dropped, CSP `form-action 'none'` blocks the navigation silently, so the page stays and the check passes. Without CSP, a reload re-runs the same injected suite with the same nonce and could write the marker again. (2) "No new network resource entry after submits" is also masked, because CSP `connect-src 'none'` blocks the request before it creates an entry. | architecture.md section 9 line 368 ("The page does not reload"; "no new network resources"); T13 line 43 | (1) Assert `event.defaultPrevented === true` from a bubble-phase `submit` listener on `document`, registered by the suite after `mount` so it runs after the page listener. Reword the check as "default prevented". (2) State that the source guard, not the resource-entry check, is the evidence for the no-network rule. The resource-entry check stays as a cheap extra. | Closed (verified at implementation, Stage 5): `salary-browser-suite.js` has `SC-78-DEFAULT-PREVENTED`, `NFR-2-NO-STORAGE` and `NFR-2-RESOURCES-SUPPORTING` (labelled supporting), each able to fail. `securitypolicyviolation` events cannot be observed by the synchronous suite; the resource-entry check is supporting evidence only. |
| DR-21 | Medium | Security (destructive operation) | The runner deletes with `fs.rmSync(dir, { recursive: true, force: true })`, and also after an exception. The only safety check is "the resolved temp path stays inside the workspace before writing". A path equal to the workspace itself, or a workspace derived from `process.cwd()`, passes that wording. One bug in the unique id (empty or undefined) would delete the repository. `security.md` requires care with irreversible deletes. A run killed with Ctrl-C skips `finally` and leaves a directory with a browser profile. | architecture.md section 8 line 337; section 9 runner steps 2 and 7 (lines 374, 379); RK-10 | Derive the workspace from `__dirname` of the runner, not from the current directory. Build the directory as `path.join(base, id)` where `base` is `<workspace>/.tmp-browser-run` and `id` comes from `crypto.randomUUID()` and is checked against `^[0-9a-f-]{36}$`. Run the check "`path.relative(base, dir)` is exactly `id`" immediately before `mkdir` and again immediately before `rmSync`. Never delete `base` or anything above it. Put the check in a small pure function with a unit test (inputs: `..`, empty, absolute path, the workspace itself). Remove stale children of `base` at start-up, or document manual removal after a killed run. | Closed (verified at implementation, Stage 5): `resolveRunDir` in `run-salary-browser.js` checks the UUID pattern and `path.relative(base, dir) === id`, and both `createRunDir` and `removeRunDir` call it; stale cleanup touches only UUID-named children; `tests/salary.runner-safety.test.js` covers `..`, `../x` and `../..`. |
| DR-22 | Medium | Testability / Failure modes | NFR-3 requires "0 uncaught exceptions and 0 console errors" across SC-01 to SC-78, but the browser suite design has no capture of either. The suite is one synchronous pass that writes its marker at the end. One thrown error (a missing element, a `localStorage` access that throws over `file://`) stops the pass. No marker is written and the runner exits 4 with no scenario id, so a single bug hides every other result. A CSP violation shows only as a console error. | requirements.md NFR-3 (line 309); architecture.md section 9 runner step 5 (line 377) and "Real DOM" row (line 368) | Wrap each scenario in `try/catch` and record its id as failed. Wrap the whole pass in `try/finally` so the marker is always written. Install `error` and `securitypolicyviolation` listeners and a `console.error` wrapper before the first scenario, and count any event as a failure of the run. Add one scenario that submits first and checks the page responded, because `mount` ran before the suite loaded. | Closed (verified at implementation, Stage 5): `check()` wraps each scenario in `try/catch`; `error`, `securitypolicyviolation` and `console.error` capture is installed first; `try/finally` always writes the result; `NFR-3-HOSTILE-INPUT-NO-ERRORS` and `RUN-ERRORS` fail on any captured error. |
| DR-23 | Medium | Testability (FR-20, a Must) | The locale evidence can pass without the locale being applied. (1) The spike checks "once with `--lang=de-DE`" but never asserts that the browser default locale actually changed. (2) The Node child-process test sets `LANG` and `LC_ALL`. To my knowledge ICU on Windows takes the default locale from the operating system, not from these variables, so on this Windows repository the check is probably vacuous. (Verify in the spike.) T15 and the spike name the source guard and the `de-DE` run as the primary evidence, so a vacuous `de-DE` run leaves FR-20 weakly evidenced. | architecture.md section 9 lines 349, 353, 364; requirements.md FR-20 (line 129) | In the `de-DE` run, the suite first asserts a precondition, for example `(1234.5).toLocaleString()` is not `"1,234.5"` (expect `"1.234,5"`), or `navigator.language` starts with `de`. If the precondition fails, report "locale not applied" and mark the FR-20 browser evidence as not run, not passed. Add the same precondition to the spike exit criterion. In the child-process test, check the precondition in the child and use `t.skip` with a message when it fails. If `--lang` is not enough, also try `--accept-lang=de-DE` in the spike. | Closed (verified at implementation, Stage 5): `isLocaleApplied` checks `navigator.language` and changed separators; `LOCALE-NOT-APPLIED` is recorded and FR-20 rows run only when applied; the runner reports "FR-20 browser evidence: not run" otherwise. The child-process test skip was not checked here. |
| DR-24 | Low | Maintainability | The per-run nonce is passed in a `data-nonce` attribute of a script in the same document and appears in the dumped DOM, so page code can read it. It does not authenticate anything. In a fresh directory with one run, there is no stale marker to guard against. It is also easy to confuse with a CSP script nonce if `script-src` is added later. Separately, the result JSON travels as text in the HTML-serialised dump, so characters such as `&` and `<` appear escaped. | architecture.md section 6 lines 307 to 315; section 9 runner steps 2 and 6 (lines 374, 378) | Either drop the nonce and use fixed marker strings, or keep it and state its only purpose (guard against accidental duplicate or stale markers). Limit scenario ids to `[A-Za-z0-9-]` so no HTML decoding is needed. | Accepted (verified at implementation, Stage 5): the nonce is kept only as a runner-integrity marker, not a security control. `extractResult` requires exactly one start and end marker, and scenario ids are limited to `[A-Za-z0-9-]`. |
| DR-25 | Low | Operability | `engines` is `node >=20` and AA-1 only assumes Node 20 is installed. Node 20 was scheduled to reach end of life in April 2026, and today is December 2026 (verify against the Node release schedule). A floor of 22 also makes the built-in `WebSocket` available, which would reopen T12 (c) and T15 (c) cheaply. | architecture.md AA-1 (line 25), T14 (line 44), section 6 line 305 | Check the Node version on the target machine. Prefer `>=22` unless an environment constraint prevents it. Record the version actually used in the verification report. | Accepted (keep >=20, human decision at G4) |

##### Counts (Round 2 new findings)

| Severity | Count | IDs |
|----------|-------|-----|
| Blocker | 0 | none |
| High | 1 | DR-19 |
| Medium | 4 | DR-20, DR-21, DR-22, DR-23 |
| Low | 2 | DR-24, DR-25 |

##### Questions for the human

1. DR-19: how is the NFR-6 and NFR-8 acceptance wording to be reconciled with T15: (A) change requirements, (B) accept the deviation, or (C) build trusted keystrokes over the DevTools pipe? This is the only item that blocks a clean verification of NFR-6.
2. Confirm the four provisional defaults: DR-2 / T15 (structural plus `requestSubmit`, real keyboard manual), DR-4 / T12 (runner directory inside the workspace, gitignored), DR-6 / T14 (`package.json` required, no lock file, `npm audit` not applicable), DR-10 / T13 (minimal CSP meta tag).
3. DR-20 to DR-25: accept these as binding constraints for the implementation planner and implementer (no third design round is requested)? They change test and runner code only, not the page design.

##### Verdict (Round 2): Approve with conditions

The page design is sound and all Round 1 findings are resolved. Conditions: (1) the human decides DR-19 at the gate and the choice is recorded in T15 and RK-13 by the architect or orchestrator, without a new review round; (2) the human confirms or changes the four provisional decisions; (3) DR-20 to DR-23 are passed to `implementation-planner` as constraints, with DR-24 and DR-25 optional.

#### Agreed Design Decisions

| ID | Decision | Rationale | Decided by (human / architect) | Round |
|----|----------|-----------|--------------------------------|-------|
| AD-1 | Real-DOM runner copies the page files into a gitignored workspace directory, injects the suite as one script, runs headless Chrome or Edge with `--dump-dom`, reads marked JSON. Iframe approach dropped. A spike with a recorded exit criterion comes before the suite (T12, section 9). | One document and one directory, so no cross-frame `file://` access and no `--allow-file-access-from-files`. Needs only `child_process.spawn`, so NFR-4 holds. | architect (accepted by reviewer) | 2 |
| AD-2 | Enter and Tab are verified structurally plus `requestSubmit()`. Real keyboard Enter and Tab are a manual check or "not run" (T15). | A synthetic `KeyboardEvent` does not run the default submit action. Trusted keystrokes need extra runner code. | orchestrator default, human-confirmed at G3 (see DR-19 for the NFR-6 wording effect) | 2 |
| AD-3 | The 100 ms timing is measured in a Node unit test; the browser suite checks only the `TOO_LARGE` message for the 10,000-character input. | Virtual time distorts wall-clock checks in the browser run. | architect | 2 |
| AD-4 | Runner temporary files live in `.tmp-browser-run/` inside the workspace, gitignored, removed in `finally` (T12, section 8). | `security.md` restricts file operations to the workspace. | orchestrator default, human-confirmed at G3 | 2 |
| AD-5 | `mount` binds `preventDefault` whenever the form exists, even if another element is missing. | A missing element must not cause a native submit and reload. | architect | 2 |
| AD-6 | `package.json` is required (private, `npm test`, `engines`, no dependencies, no `type`). No lock file, so `npm audit` is recorded as not applicable with the reason (T14). | `testing.md` says tests run with `npm test`. A lock file would pin nothing. | orchestrator default, human-confirmed at G3 | 2 |
| AD-7 | `salary.js` exports `{ SalaryCalculator, SalaryPage }`, both frozen namespace objects, not classes. | One shape that tests, code and traceability can rely on (`code.md` naming rule). | architect | 2 |
| AD-8 | Contrast and page weight are tested in `tests/salary.assets.test.js` from named CSS custom properties and file sizes. | NFR-7 requires a test id for every NFR; NFR-8 and NFR-11 had none. | architect | 2 |
| AD-9 | FR-20 primary evidence is the source guard and the `de-DE` browser run. The child-process locale test is supporting only. | Changing `process.env` inside a running process does not change the ICU locale. (See DR-23 for the remaining weakness.) | architect | 2 |
| AD-10 | A minimal CSP meta tag: `connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'`, with no `script-src`, `style-src` or `default-src` (T13). | Defence in depth for NFR-2 with no `file://` script or style loading risk. | orchestrator default, human-confirmed at G3 | 2 |
| AD-11 | `<output>` has `aria-labelledby="result-label"`. A repeated identical error is not re-announced (RK-4), accepted and listed in the manual checks. | Names the live region. FR-21 forbids duplicates and NFR-5 asks only for announcement when a message appears. | architect | 2 |
| AD-12 | Source guard strips comments and matches word-boundary tokens. `trim()` removing Unicode whitespace is accepted (RK-3) with a named test. "Result area" is `#annual-salary`, "error area" is `#salary-error`. One `render(outcome)` signature. `<title>`, `<main>`, `<h1>` added. Section 12 is authoritative over section 4. Zero test is `/^0*$/`. | Closes the Round 1 spec and consistency findings DR-12 to DR-18. | architect | 2 |
| AD-13 | The classic script (no ES modules) is kept. Only the "ES modules" part of `code.md` is waived (T1, RK-8). | Module scripts are blocked over `file://`, which breaks NFR-4 and NFR-6. | architect | 2 |

#### Architecture changes made as a result

| Finding | Change in architecture.md | Version |
|---------|---------------------------|---------|
| DR-1 | T12 decided (copy-and-inject, iframe dropped). Spike with exit criterion added. Hard timeout and kill, non-zero exit without a result marker, unique markers, synchronous suite, `finally` cleanup with retries, `url.pathToFileURL`, no `--no-sandbox`, no `--allow-file-access-from-files`. Runner failure table (section 5), RK-10, RK-11. | 2 |
| DR-2 | New T15: structural checks plus `requestSubmit()`, DOM-order tab check, real keyboard as manual or "not run". Section 9 and RK-13 updated. Human-confirmed at G3. | 2 |
| DR-3 | 100 ms timing moved to a Node unit test (best of five, 10,000 characters). | 2 |
| DR-4 | Runner temp files moved into `.tmp-browser-run/` in the workspace. `.gitignore` line in section 10 and a source guard. CLI argument must be a regular file. Human-confirmed at G3. | 2 |
| DR-5 | `mount` binds `preventDefault` whenever the form exists. Failure table, section 7 and page tests updated. | 2 |
| DR-6 | New T14: `package.json` required. AA-1 `Not Found` resolved. `npm audit` not applicable, reason recorded. Human-confirmed at G3. | 2 |
| DR-7 | Export shape `{ SalaryCalculator, SalaryPage }` as frozen namespace objects (section 4). | 2 |
| DR-8 | `tests/salary.assets.test.js` added (contrast and page weight). `styles.css` contract in section 6. | 2 |
| DR-9 | FR-20 child-process test marked supporting only. Invariant reworded to `Number.isSafeInteger` plus a `BigInt` oracle. | 2 |
| DR-10 | Minimal CSP meta tag adopted. T13, RK-9, sections 6, 8 and 9 updated. Human-confirmed at G3. | 2 |
| DR-11 | `aria-labelledby="result-label"` on `<output>` (T10). RK-4 kept as accepted risk and moved to the manual checks. | 2 |
| DR-12 | Source guard specified: strip comments, word-boundary tokens, no comment-wording rule. | 2 |
| DR-13 | T1 states the other `code.md` rules still apply. RK-8 notes the deviation is passed to `code-reviewer` and `implementer`. | 2 |
| DR-14 | "Result area" and "error area" defined as `#annual-salary` and `#salary-error`. | 2 |
| DR-15 | One signature: `render(outcome)` as a closure inside `mount`, not exported. | 2 |
| DR-16 | `<title>`, `<main>` and `<h1>` added to the DOM contract. | 2 |
| DR-17 | Section 12 declared authoritative. Section 4 "Covers" rewritten. Test files and `package.json` added as rows. | 2 |
| DR-18 | Zero test `/^0*$/.test(fraction)`. `formatCents` precondition stated. RK-3 kept as accepted risk with a named test. | 2 |
| DR-19 to DR-25 | None yet. Round 2 findings are carried to the human gate (DR-19) and to the implementation planner as constraints (DR-20 to DR-25). No third round is requested. | Not Found |


---

## 5. Implementation plan

Source: `docs/impl-plan.md`

### Implementation Plan — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/architecture.md v2, docs/requirements.md v1, docs/design-review.md v2 (Agreed Design Decisions AD-1 to AD-13)   Version: 1   Status: Approved

Conventions for every task:

- Owner is `implementer` unless stated. The implementer edits only the Status column of this file. Status values: Todo, In progress, Done, Blocked.
- One task is one logical commit. Test command is `node --test` unless the task says `node run-salary-browser.js "<browser-executable>"` (real DOM, not part of `node --test`).
- Code tasks follow `.claude/rules/code.md` with the T1 deviation: classic script, no ES modules, no `"type"` field in `package.json`. All other code rules apply (camelCase, UPPER_SNAKE_CASE constants, `const` by default, JSDoc one-liner on exported members, no new globals).
- Test tasks follow `.claude/rules/testing.md`: `node:test` and `node:assert/strict`, specific assertions, test names carry the requirement id (for example `fr16_one_point_one_five_gives_13_80`), fake values only.
- Planner constraints carried from the design review: DR-20, DR-21, DR-22, DR-23 (binding), DR-24 and DR-25 (adopted as stated in the tasks), docs-sync leftovers U1, U2, U4. They are named in the tasks they bind.
- Human-accepted deviation DR-19 (option B): SC-78 (Enter) is verified structurally plus `requestSubmit()`. Real keyboard Enter and Tab are manual or "not run". NFR-8 timing is measured in Node. NFR-6 is therefore reported as partly met by the exception recorded at the gate. The verification report must state this (`docs/impl-plan.md` section 6.1).
- `.gitignore` is not in the `CLAUDE.md` ownership table. Decision: the `implementer` makes the one-line change in T-02, as `docs/architecture.md` section 10 assigns it to the implementation plan. `docs-sync` does not edit it. The orchestrator is asked to add the file to the ownership table or confirm this decision.

#### 1. Task List

| ID | Group | Title | Description / done-when | Covers | Component | Depends on | Status | Blocked? |
|----|-------|-------|--------------------------|--------|-----------|------------|--------|----------|
| T-01 | P0 | Create `package.json` | Files: `package.json`. Content exactly per T14: `"private": true`, `"scripts": { "test": "node --test" }`, `"engines": { "node": ">=20" }`, no `dependencies`, no `devDependencies`, no `"type"`, no secrets. Done when `node --test` starts (zero tests is acceptable at this point) and the file parses as JSON. DR-25: the implementer records the Node version actually used in the task commit message; raising the floor to `>=22` is an optional change that needs the human's approval. Test criteria: asserted later by T-17. | NFR-4, NFR-7 | `package.json` | — | Done | No |
| T-02 | P0 | Add `.tmp-browser-run/` to `.gitignore` | Files: `.gitignore`. Append one line `.tmp-browser-run/`. Keep the existing `.env`, `.env.*`, `!.env.example`, `node_modules/` lines. Owner decision: `implementer` (see conventions). Done when `git check-ignore .tmp-browser-run/x` reports the path as ignored. Test criteria: asserted later by T-17. | NFR-12, NFR-7 | `.gitignore` | — | Done | No |
| T-03 | P0 | Write `index.html` | Files: `index.html`. Exactly the DOM contract of `docs/architecture.md` section 6: `lang="en"`, charset, viewport, CSP meta with exactly `connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'` (no `script-src`, `style-src`, `default-src`), one `<title>Annual Salary Calculator</title>`, one `<main>`, one `<h1>Annual Salary Calculator`, `<form id="salary-form" novalidate>`, `<label for="monthly-salary">Monthly Salary`, `<input id="monthly-salary" type="text" autocomplete="off" aria-describedby="salary-error">` with no `name`, `maxlength`, `pattern`, `required` or `tabindex`, `<p id="salary-error" class="error" role="alert">` empty and the next sibling of the input, one `<button type="submit">Calculate Annual Salary`, `<span id="result-label" hidden>Annual Salary:`, `<output id="annual-salary" for="monthly-salary" aria-labelledby="result-label">` empty, relative `styles.css` link, `<script src="salary.js">` as the last element in `<body>`. No external URL. The `<h1>` text differs from the button label (RK-6). Done when the file loads in a browser from the file system with no console error. Test criteria: T-17 (string checks), T-19 to T-21 (real DOM). | FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5 | `index.html` | — | Done | No |
| T-04 | P0 | Write `styles.css` | Files: `styles.css`. `:root` defines `--color-error-text`, `--color-error-bg`, `--color-result-text`, `--color-result-bg` as six-digit hex colours. `.error` and `.result` use them through `var(...)` for `color` and `background-color`. Readable layout, error visually next to the input, invalid look keyed to `input[aria-invalid="true"]`. Do not use `display:none` on `#salary-error`. No `@import`, no `url(http...)`. Done when the page renders readably. Test criteria: T-18 (contrast at least 4.5:1 for both pairs, page weight). | FR-13, NFR-4, NFR-11 | `styles.css` | T-03 | Done | No |
| T-05 | P0 | Scaffold `salary.js` | Files: `salary.js`. One IIFE, `'use strict'`. Define frozen `MESSAGES` (five exact texts, table in `docs/architecture.md` section 6), `MAX_MONTHLY_CENTS = 100000000`, `ANNUAL_FACTOR = 12`, `SYNTAX`, `IDS` (not exported). Export shape exactly `{ SalaryCalculator: Object.freeze({ calculateAnnualSalary, validateMonthlySalary, formatCents, MESSAGES, MAX_MONTHLY_CENTS, ANNUAL_FACTOR }), SalaryPage: Object.freeze({ mount }) }`. Bootstrap: `module.exports` only when `typeof module !== 'undefined'`; `SalaryPage.mount(document)` only when `typeof document !== 'undefined'`. No browser global is created. Function bodies may be stubs that return a fixed value until T-06 to T-08. Done when `require('./salary.js')` in Node has no side effect and exposes the two frozen namespaces. Test criteria: T-13, T-15 (shape and message equality). | NFR-4, NFR-10 | `SalaryCalculator`, `SalaryPage` | T-01 | Done | No |
| T-06 | P0 | Implement `validateMonthlySalary` | Files: `salary.js`. Steps 1 to 6 of `docs/architecture.md` section 4.1 in order, each returning on first failure: null/undefined to `REQUIRED`, other non-string to `NOT_NUMERIC`, `trim()`, empty to `REQUIRED`; `SYNTAX` match else `NOT_NUMERIC`; more than two fraction digits to `TOO_MANY_DECIMALS`; zero test written as `/^0*$/.test(fraction)`; minus sign or zero to `NOT_POSITIVE`; integer part longer than 7 digits to `TOO_LARGE` before any `Number()` conversion; cents computed with `Number` only on 7 digits or fewer; cents above `MAX_MONTHLY_CENTS` to `TOO_LARGE`. Never throws. No `parseFloat`, `Number(text)` on the whole input, `Intl` or `toLocaleString`. Done when SC-01 to SC-69 give the catalogued outcome in a quick manual `node -e` check. Test criteria: T-13 (full table). | FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, NFR-3, NFR-8, NFR-9 | `SalaryCalculator` | T-05 | Done | No |
| T-07 | P0 | Implement `formatCents` and `calculateAnnualSalary` | Files: `salary.js`. `formatCents`: `String(c).padStart(3,'0')`, split last two characters, group whole part with `/\B(?=(?:[0-9]{3})+$)/g`, no division, no `toFixed`. `calculateAnnualSalary`: total function; validate, then `cents * ANNUAL_FACTOR`, then `formatCents`; returns `{ ok: true, annual }` or `{ ok: false, code, message }`. Done when `10,000` gives `120,000.00` and `1.15` gives `13.80` in a manual `node -e` check. Test criteria: T-13, T-14. | FR-4, FR-5, FR-16, FR-20, NFR-3 | `SalaryCalculator` | T-06 | Done | No |
| T-08 | P0 | Implement `SalaryPage.mount` and `render` | Files: `salary.js`. `mount(root)` looks up five ids from `IDS`; adds exactly one `submit` listener when the form exists, even if another element is missing; the listener calls `event.preventDefault()` first, does nothing more if any element is missing, otherwise reads `input.value` (never writes it, never moves focus), calls `calculateAnnualSalary`, then the closure `render(outcome)` per the table in `docs/architecture.md` section 4.2 (`textContent`, `setAttribute('aria-invalid','true')` or `removeAttribute`, `hidden`). Returns `true` or `false`, never throws. No `try/catch`, no `input` or key listener, no `innerHTML` family. Done when the page in a browser shows `120,000.00` for `10000` and the message for `abc`, one outcome at a time. Test criteria: T-15 (stub root), T-19 to T-21 (real DOM). | FR-13, FR-14, FR-15, FR-17, FR-18, FR-19, FR-21, FR-22, NFR-1, NFR-2, NFR-5, NFR-12 | `SalaryPage` | T-03, T-05, T-07 | Done | No |
| T-09 | P0 | Runner containment helper and its test | Files: `run-salary-browser.js` (helper only), `tests/salary.runner-safety.test.js` (new file, not listed in `docs/architecture.md` section 10; recorded as an addition). DR-21 constraint. The runner derives the workspace from its own `__dirname`, never from `process.cwd()`. Pure function (for example `resolveRunDir(workspace, id)`) builds `base = <workspace>/.tmp-browser-run`, accepts only an `id` that matches `^[0-9a-f-]{36}$` (from `crypto.randomUUID()`), and returns `path.join(base, id)` only when `path.relative(base, dir)` equals `id`; otherwise it throws a short error with no path in the message. The same check is called immediately before `mkdir` and again immediately before `rmSync`; `base` and anything above it is never deleted. `run-salary-browser.js` exports the helper only when `require.main !== module`, so the test can import it without starting a browser. Done when the test passes for: valid UUID accepted; empty, `undefined`, `..`, `../x`, an absolute path, a path separator inside the id, and an id that resolves to `base` or to the workspace are all rejected; error text contains no absolute path. Test command: `node --test`. | NFR-12, NFR-7 | `run-salary-browser.js` | T-02 | Done | No |
| T-10 | P0 | SPIKE: minimal real-DOM runner on Chrome and Edge | Files: `run-salary-browser.js`, `salary-browser-suite.js` (spike scenario only; replaced by T-12). Smallest working runner per `docs/architecture.md` section 9: validate the single CLI argument (one argument, regular file, path never printed); create `.tmp-browser-run/<uuid>/` through the T-09 helper; copy `index.html`, `salary.js`, `styles.css`, suite; inject `<script src="salary-browser-suite.js" data-nonce="...">` after the `salary.js` tag and fail if that tag is not found exactly once; `spawn(executable, args, { shell: false })` with `--headless=new --disable-gpu --no-first-run --disable-extensions --user-data-dir=<temp>/profile --virtual-time-budget=10000 --dump-dom`, optional `--lang=de-DE`, last the URL from `url.pathToFileURL`; no `--no-sandbox`, no `--allow-file-access-from-files`; read marked JSON from stdout; `finally` removes the directory with `rmSync(..., { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })` after the child `close` event. Spike scenario: at load `#salary-error` and `#annual-salary` are empty; after setting the input to `10000` and calling `requestSubmit()`, `#annual-salary` is `120,000.00`. EXIT CRITERION (record the outcome in the task commit message and in the Status change): (1) marker found and exit 0 on Chrome and on Edge, each once with the default locale and once with `--lang=de-DE`; (2) exit non-zero when the scenario is forced to fail, when the timeout kills the browser (use a temporary short timeout), and when the injected tag is removed; (3) the temp directory is gone after each run and the CSP meta tag does not stop the page, the suite or `requestSubmit()`. DR-23 added to the criterion: in the `de-DE` run the suite asserts a precondition (for example `navigator.language` starts with `de`, or `(1234.5).toLocaleString()` is not `1,234.5`); if it fails, try `--accept-lang=de-DE` as well; if the precondition still fails, record "locale not applied" and mark the browser FR-20 evidence as not run. Fallback if `--dump-dom` returns no marker: `--enable-logging=stderr` plus a `console.log` of the same marked block. If neither works on a browser, stop and report to the human; NFR-6 for that browser becomes "not run". Test command: `node run-salary-browser.js "<browser-executable>"` (the path is a runtime argument and is never written to a file). | NFR-6, NFR-7, NFR-12, FR-20 | `run-salary-browser.js`, `salary-browser-suite.js` | T-04, T-08, T-09 | Done | No (conditional) |
| T-11 | P1 | Complete the runner | Files: `run-salary-browser.js`. Extend the spike to the full runner design: hard timeout 60 s with `child.kill()` and exit 3; exit 2 for a missing, non-single or non-file argument and for an injection point not found exactly once; exit 4 when the marker or valid JSON is missing even if the browser exited with 0; exit 1 when `failed` is not empty or `passed` is not equal to `total`, printing only scenario ids; exit 0 only otherwise; extra runs selected by a fixed internal option for `--lang=de-DE` (default run and `de-DE` run are both executed by one invocation, results printed per run); nonce kept only as a guard against stale or duplicate markers (DR-24): scenario ids limited to `[A-Za-z0-9-]` so no HTML decoding is needed; `rmSync` retries, and a short warning without the path if cleanup still fails; stale children of `.tmp-browser-run/` older than the current run removed at start-up through the T-09 containment check (DR-21). Output prints ids, counts and exit reasons only, no absolute path, no browser path, no stack trace. Test criteria: T-26 (tests without a browser); manual re-run of the spike failure cases. Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-6, NFR-7, NFR-12, FR-20 | `run-salary-browser.js` | T-10 | Done | No (conditional) |
| T-12 | P1 | Suite harness with error capture | Files: `salary-browser-suite.js` (replaces the spike scenario). DR-22 constraint. Synchronous single pass at load. Before the first scenario: install `window` `error` and `securitypolicyviolation` listeners and wrap `console.error`; any event counts as a failure of the run (id `RUN-ERRORS`). Each scenario runs inside its own `try/catch` and a throw records its id as failed. The whole pass runs in `try/finally` so the marker block is always written. Helper `check(id, fn)` with ids limited to `[A-Za-z0-9-]`. Result written as `<pre id="suite-result">` with `SUITE-RESULT-START:<nonce>`, JSON `{ total, passed, failed:[{id}] }`, `SUITE-RESULT-END:<nonce>`; `total` is declared first. First scenario `MOUNT-OK`: submits once and checks the page responded (because `mount` ran before the suite loaded). Done when a deliberately thrown error in one scenario fails only that id and the marker is still written. Test criteria: manual failure injection recorded in the commit message; T-19 to T-21 and T-23, T-24 add scenarios. Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-3, NFR-6, NFR-7 | `salary-browser-suite.js` | T-11 | Done | No (conditional) |
| T-13 | P1 | Unit tests: validation and arithmetic | Files: `tests/salary.validate.test.js`. Table-driven for every input of SC-01 to SC-69 (positive, negative, boundary, edge) with the exact message from `MESSAGES`; FR-12 precedence cases (`-5000.123`, `0.001`, `-abc`, `1000000.001`, `-1000000.01`, `-0.001`); FR-16 pairs (`5000.50`, `0.01`, `1.15`, `0.07`, `33.33`, `999999.99`, `123456.78`); for every valid case `Number.isSafeInteger(result.cents)` and cents at most 100,000,000, and the annual text equals an independent oracle computed with `BigInt` in the test only; U1 / NFR-3: at least 30 invalid and 10 valid inputs including `null`, `undefined`, numbers, objects, arrays and `<script>alert(1)</script>`, each asserting a defined outcome and no exception; 400-digit and 10,000-digit inputs give `TOO_LARGE` (SC-30, SC-35, SC-47); `" 25000"` is accepted and trimmed (RK-3, A-2); tab/newline-only gives `REQUIRED` (SC-39); non-ASCII digits give `NOT_NUMERIC`; NFR-10 string equality on all five messages (5 of 5); `MESSAGES` and the namespaces are frozen. Test command: `node --test`. | FR-4, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-16, NFR-3, NFR-9, NFR-10 | `SalaryCalculator` | T-06, T-07 | Done | No |
| T-14 | P1 | Unit tests: formatting | Files: `tests/salary.format.test.js`. `formatCents` and `calculateAnnualSalary` outputs: `0.12`, `12.00`, `1,200.00`, `12,000.00`, `120,000.00`, `1,481,481.36`, `12,000,000.00` (grouping thresholds at 3, 4, 7 and 8 digits); always exactly two decimals; no leading comma; result matches `^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$`. Test command: `node --test`. | FR-5, FR-16 | `SalaryCalculator` | T-07 | Done | No |
| T-15 | P1 | Unit tests: page rendering with stub root | Files: `tests/salary.page.test.js`. Stub `root` with `getElementById` and stub elements recording `textContent`, `hidden`, `setAttribute`, `removeAttribute`, `addEventListener`; the stub event records `preventDefault`. Cases: failure then success then failure (SC-70, SC-71, SC-72, SC-73); three identical submits leave exactly one message and one result (SC-74, FR-21); U1: FR-14 result emptied on failure and label hidden, FR-15 error emptied and `aria-invalid` removed on success, FR-22 only the latest outcome shown, FR-19 nothing rendered by `mount`, FR-18 the input `value` is never assigned and focus is never called (SC-77); `aria-invalid` is `"true"` only during an error (NFR-5); `preventDefault` called on every submit (FR-17); exactly one `submit` listener and none for `keydown`, `keypress`, `keyup`, `input`; `mount` returns `true` with all five elements; form present with the error element missing returns `false`, one listener is bound, `preventDefault` is still called and nothing is rendered (DR-5); form missing returns `false` and binds no listener; `mount` never throws; the calculator is not reached through `document` (requiring `salary.js` in Node does not touch any global). U2 (NFR-5, Space on the button): not testable with stubs; covered by a manual-check note (`docs/impl-plan.md` section 6.1) and the structural check in T-21. Test command: `node --test`. | FR-14, FR-15, FR-17, FR-18, FR-19, FR-21, FR-22, NFR-5, NFR-1, NFR-12 | `SalaryPage` | T-08 | Done | No |
| T-16 | P1 | Source guards: comment-stripped tokens | Files: `tests/salary.source-guard.test.js` (part 1). Read `salary.js` and `index.html` as text; strip `/* */` blocks and `//` line comments (a `//` starts a comment only at line start or after whitespace, so `http://` inside a string is kept); match word-boundary tokens: `\beval\s*\(`, `\bnew Function\b`, `\.innerHTML\b`, `\.outerHTML\b`, `\binsertAdjacentHTML\b`, `\bdocument\.write\b` (NFR-1); `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `import(`, `require(` of `fs` and network modules (NFR-2, NFR-9); `\bIntl\b`, `\btoLocaleString\b` (FR-20); `\bparseFloat\b`, `\btoFixed\b`, `Math.round` (FR-16); `keydown`, `keypress`, `keyup` (T15); no `http://` or `https://` URL in `index.html`, `styles.css`, `salary.js` (NFR-4); no absolute path pattern (`[A-Za-z]:\\`, `/Users/`, `/home/`) in the shipped files and in `docs/impl-plan.md` (NFR-12). Self-test the stripper: a forbidden token inside a comment passes, the same token in code fails, `http://` in a string is not treated as a comment. Done when each forbidden token has a failing-input unit check on the guard function itself, so the guard can fail. Test command: `node --test`. | NFR-1, NFR-2, NFR-4, NFR-9, NFR-12, FR-16, FR-20, FR-17 | `tests/*.test.js` | T-08 | Done | No |
| T-17 | P1 | Source guards: markup, CSP, manifest, ignore file | Files: `tests/salary.source-guard.test.js` (part 2, same file). Markup wiring from `docs/architecture.md` section 6 as string/regex checks: label `for` equals the input id and the label text is `Monthly Salary` (FR-1); exactly one `type="submit"` control labelled `Calculate Annual Salary` (FR-2, FR-17); input `type="text"` with no `maxlength`, `pattern`, `required`, `name`, `tabindex` anywhere (FR-3, NFR-2, NFR-5); `aria-describedby="salary-error"`, `role="alert"`, `aria-labelledby="result-label"` (NFR-5); `#salary-error` is the next sibling right after the input and nothing focusable lies between (FR-13); one `<title>`, one `<main>`, one `<h1>` whose text differs from the button label; `input` precedes `button` in document order; `#salary-error` and `#annual-salary` empty and `#result-label` has `hidden` (FR-19). CSP meta contains exactly the four T13 directives and none of `script-src`, `style-src`, `default-src`. `package.json` matches the T14 contract (private, `scripts.test`, `engines.node`, no `dependencies`, no `devDependencies`, no `type`). `.gitignore` contains `.tmp-browser-run/` and `.env`. Test command: `node --test`. | FR-1, FR-2, FR-3, FR-13, FR-17, FR-19, NFR-2, NFR-4, NFR-5, NFR-7 | `tests/*.test.js` | T-01, T-02, T-03 | Done | No |
| T-18 | P1 | Static asset tests: contrast and page weight | Files: `tests/salary.assets.test.js`. Read the four custom properties from `styles.css` (six-digit hex), assert the `.error` and `.result` rules use them through `var(...)` for `color` and `background-color`, compute the WCAG 2.1 contrast ratio of the error pair and the result pair, assert each at least 4.5 (NFR-11). Add a check of the ratio function against known values (black on white is 21). Assert the byte sizes of `index.html`, `salary.js`, `styles.css` sum to under 100,000 (NFR-8). Test command: `node --test`. | NFR-8, NFR-11, NFR-7 | `tests/*.test.js` | T-04 | Done | No |
| T-19 | P1 | Browser suite: typed-text scenarios | Files: `salary-browser-suite.js`. Real DOM, through typed value and `button.click()`: FR-1 to FR-3 (one labelled input, one button with the exact label, `abc` and `25,000.00` stay in the field unchanged), then SC-01 to SC-69 as a table (value, expected `#annual-salary` text or expected `#salary-error` text), selecting elements by id and control type, never by visible text (RK-6). Done when all ids pass on Chrome and Edge. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-1, FR-2, FR-3, FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-16, NFR-6, NFR-7 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-20 | P1 | Browser suite: state, adjacency, accessibility | Files: `salary-browser-suite.js`. SC-70 to SC-77: load state empty (`#salary-error`, `#annual-salary` empty, `#result-label` hidden, no `aria-invalid`), failure then success then failure, three repeated submits give exactly one message and one result, field text unchanged after every submit (SC-77), message stays while typing until the next submit (SC-76), error element is the next sibling of the input and no focusable element lies between (FR-13), `aria-describedby` target is the error element, `role="alert"` present, `aria-invalid` toggles, `#result-label` hidden/visible with the result. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-13, FR-14, FR-15, FR-18, FR-19, FR-21, FR-22, NFR-5, NFR-6, NFR-7 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-21 | P1 | Browser suite: SC-78 structural check and default-prevented check | Files: `salary-browser-suite.js`. DR-19 option B and DR-20 constraint. Structural: the input belongs to the form, the form has exactly one `type="submit"` control, `input` precedes `button` in DOM order, no `tabindex` in the document. `requestSubmit()` with `1` gives `12.00` and exactly one `submit` event and one render. DR-20 (CSP masks reload checks, so the check must be able to fail): register a bubble-phase `submit` listener on `document` after `mount`, and assert `event.defaultPrevented === true` for the submit; name the check "default prevented", not "no reload". Prove the check can fail: in the commit message record one run with `preventDefault` temporarily removed from `salary.js` and the id failing, then restore. Real keyboard Enter and Tab and Space are not run here; they go to the manual list (`docs/impl-plan.md` section 6.1). Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-17, NFR-5, NFR-6 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-22 | P2 | Node timing test for the 10,000-character input | Files: `tests/salary.timing.test.js` (new file, recorded as an addition to `docs/architecture.md` section 10; alternative: add to `tests/salary.validate.test.js`). `performance.now()` around `calculateAnnualSalary('9'.repeat(10000))`, best of five runs, assert under 100 ms and that the outcome is `TOO_LARGE`; same for 10,000 characters ending in a letter (`NOT_NUMERIC`, regex linearity). Evidence type is Node (V8) timing as a proxy for Chrome click-to-DOM (DR-3, DR-19 option B). Test command: `node --test`. | NFR-8, NFR-9 | `SalaryCalculator` | T-06, T-07 | Done | No |
| T-23 | P2 | Browser suite: security, reliability and resource checks | Files: `salary-browser-suite.js`. SC-64: submitting `<script>alert(1)</script>` gives the `NOT_NUMERIC` message, creates 0 elements in the result and error areas, and sets no global flag (NFR-1). `localStorage` and `sessionStorage` empty and `document.cookie` empty after submits (NFR-2). SC-24, SC-30, SC-50, SC-64 and SC-47 (10,000 characters gives the `TOO_LARGE` message, functional only, no timing) with 0 captured errors from T-12 (NFR-3, NFR-9). DR-20 part 2: the resource-entry check (no new `performance.getEntriesByType('resource')` entry after submits) is kept as a cheap extra, but the CSP `connect-src 'none'` masks it; the evidence for "no network" is the T-16 source guard, and the suite check is labelled "supporting". Test command: `node run-salary-browser.js "<browser-executable>"`. | NFR-1, NFR-2, NFR-3, NFR-9, NFR-6 | `salary-browser-suite.js` | T-12 | Done | No (conditional) |
| T-24 | P2 | Browser suite: FR-20 locale run with precondition | Files: `salary-browser-suite.js`, `run-salary-browser.js` (second run flag only). DR-23 constraint and U4. In the `de-DE` run first assert a locale precondition (`navigator.language` starts with `de` or `(1234.5).toLocaleString()` is not `1,234.5`). If it fails, the suite reports id `LOCALE-NOT-APPLIED`, the runner prints "locale not applied", and the FR-20 browser evidence is reported as not run, not passed. If it passes, submit `25,000.00` (and `1,000,000.00`, `0.01`) and assert `300,000.00`, `12,000,000.00`, `0.12`. `de-DE` is required; `fr-FR` is optional (U4) and, if run, recorded as supporting. Test command: `node run-salary-browser.js "<browser-executable>"`. | FR-20, NFR-6 | `salary-browser-suite.js`, `run-salary-browser.js` | T-11, T-12 | Done | No (conditional) |
| T-25 | P2 | FR-20 child-process locale test (supporting evidence) | Files: `tests/salary.format.test.js` (append). One test spawns `process.execPath` with an argument array and fixed script text (no user input), env `LANG` and `LC_ALL` set to `de_DE.UTF-8`, and compares `formatCents`/`calculateAnnualSalary` output with the default-locale output. DR-23: the child first checks whether `(1234.5).toLocaleString()` differs from the parent's value; if the locale did not change (likely on Windows), the test is skipped with `t.skip` and a message. Marked supporting only; primary FR-20 evidence is T-16 and T-24. Test command: `node --test`. | FR-20 | `SalaryCalculator` | T-14 | Done | No |
| T-26 | P2 | Runner tests without a browser | Files: `tests/salary.runner-safety.test.js` (append). Spawn `node run-salary-browser.js` with an argument array: no argument gives exit 2; two arguments gives exit 2; a directory instead of a file gives exit 2; `process.execPath` given as the "browser" gives exit 4 (no marker; Node ignores the flags and exits without a result) and leaves no `.tmp-browser-run/<id>` directory behind; stdout and stderr of every case contain no absolute path (workspace, executable or temp path) and no stack trace; a seeded fake token in the environment (`ghp_FAKE...`) never appears in the output (secret-leak test required by `testing.md`). Test command: `node --test`. | NFR-12, NFR-7, NFR-6 | `run-salary-browser.js` | T-11 | Done | No |
| T-27 | P3 | Evidence run on Chrome and Edge | Files: none changed (read-only run; if a defect is found, fix it in a new task). Run `node --test` and `node run-salary-browser.js "<browser-executable>"` for Chrome and for Edge, default locale and `de-DE`. Report per browser: total, passed, failed ids, locale precondition result, exit code, and the browser version (no path). A browser that is not installed or will not start is reported as BLOCKED and NFR-6 for it as "not run". Firefox and Safari: not run (A-8, RK-7). Results are handed to the `verifier` through the orchestrator; the implementer writes no verification document. | NFR-6, NFR-7, FR-20 | `run-salary-browser.js` | T-19, T-20, T-21, T-23, T-24, T-25, T-26 | Done | No (conditional) |
| T-28 | P3 | Final self-review and scrub | Files: none planned. Check against `.claude/rules/code.md` and `security.md`: no `var`, JSDoc one-liners on exported members, no new globals, no duplicated logic, no `console` debug output left, no absolute path or token in any shipped or test file (search), no leftover `.tmp-browser-run/` directory, `node --test` is green and does not include the two root runner files. Fix findings in the owning task's files and note the task id in the commit. | NFR-4, NFR-7, NFR-12 | all | T-13, T-14, T-15, T-16, T-17, T-18, T-22, T-25, T-26, T-27 | Done | No |

Items owned by `docs-sync`, not planned as implementer tasks: `README.md` (setup, `npm test`, browser runner usage with `<browser-executable>` as a placeholder, structure), `[Unreleased]` in `CHANGELOG.md`, `docs/traceability.md` (add the new test files and task ids), and `.env.example`. `.env.example` is Not Found and not needed: the page and the runner read no environment variable (`docs/architecture.md` section 8, "Secrets"). `docs-sync` records this reason instead of creating the file. The release entry in `CHANGELOG.md` belongs to `pr-creator`.

#### 2. Dependency Graph

```mermaid
flowchart TD
  T-01 --> T-05
  T-03 --> T-04
  T-02 --> T-09
  T-05 --> T-06
  T-06 --> T-07
  T-03 --> T-08
  T-05 --> T-08
  T-07 --> T-08
  T-04 --> T-10
  T-08 --> T-10
  T-09 --> T-10
  T-10 --> T-11
  T-11 --> T-12
  T-06 --> T-13
  T-07 --> T-13
  T-07 --> T-14
  T-08 --> T-15
  T-08 --> T-16
  T-01 --> T-17
  T-02 --> T-17
  T-03 --> T-17
  T-04 --> T-18
  T-12 --> T-19
  T-12 --> T-20
  T-12 --> T-21
  T-06 --> T-22
  T-07 --> T-22
  T-12 --> T-23
  T-11 --> T-24
  T-12 --> T-24
  T-14 --> T-25
  T-11 --> T-26
  T-19 --> T-27
  T-20 --> T-27
  T-21 --> T-27
  T-23 --> T-27
  T-24 --> T-27
  T-25 --> T-27
  T-26 --> T-27
  T-13 --> T-28
  T-14 --> T-28
  T-15 --> T-28
  T-16 --> T-28
  T-17 --> T-28
  T-18 --> T-28
  T-22 --> T-28
  T-25 --> T-28
  T-26 --> T-28
  T-27 --> T-28
```

Every edge goes from an earlier or same-group task to a later or same-group task. The graph has no cycle: ids rise along every edge, and the table order is a valid topological order. Every `Depends on` id exists in section 1.

#### 3. Blocked Tasks

| Task | Blocked until | Reason |
|------|---------------|--------|
| None blocked now | Not applicable | Chrome and Edge were both found in their standard install locations on the planning machine (paths are not recorded here, NFR-12). |
| T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-27 (conditional) | A Chrome or Edge executable exists and starts headless | They need a real browser. If none is available, or a browser cannot start without `--no-sandbox` (RK-11), the task is set to Blocked, the browser is reported as "not run", and the human is told. `--no-sandbox` must not be added. |
| T-10 (spike, browser-specific) | `--dump-dom` returns the marker, or the stderr fallback does | If neither works on a browser (RK-1), no suite is written for it (T-12 onward) and NFR-6 for that browser is "not run". |

#### 4. Critical Path

T-01, T-05, T-06, T-07, T-08, T-10 (spike), T-11, T-12, T-21 (or T-19, T-20, T-23, T-24), T-27, T-28. The spike (T-10) is the first test task and gates all browser-suite work, so it is scheduled directly after the shipped page exists. Tasks T-13 to T-18, T-22 and T-25 run in parallel with the runner work after T-08, and the order in the table is one valid sequence.

#### 5. Test Strategy per Task Group

| Group | Tasks | Tests and commands |
|-------|-------|--------------------|
| P0 (foundation) | T-01 to T-10 | Manual `node -e` checks for the calculator; `tests/salary.runner-safety.test.js` for the delete-safety helper (`node --test`); the spike on Chrome and Edge (`node run-salary-browser.js "<browser-executable>"`) with the recorded exit criterion. |
| P1 (core) | T-11 to T-21 | `node --test` for validation (T-13), formatting (T-14), page stubs (T-15), source guards (T-16, T-17), assets (T-18). Browser runner for the real-DOM suite (T-19 to T-21). Every FR has an offline test or a real-DOM test; NFR-7 requires a test id for every FR and NFR. |
| P2 (hardening) | T-22 to T-26 | Node timing, security and reliability checks in the browser, FR-20 locale with a precondition, child-process locale test (supporting), runner behaviour without a browser. Checks that could pass vacuously (DR-20, DR-23) carry a proof that they can fail. |
| P3 (evidence, polish) | T-27, T-28 | Full runs on both browsers in two locales; final scrub and rule check. |

Constraint map:

| Item | Binds | How it is met |
|------|-------|---------------|
| DR-20 | T-21, T-23 | "Default prevented" check with a recorded fail-run; resource-entry check labelled supporting; source guard is the network evidence. |
| DR-21 | T-09, T-10, T-11 | Containment function with its unit test, called before `mkdir` and before `rmSync`; workspace from `__dirname`; stale-directory cleanup. |
| DR-22 | T-12, T-23 | Per-scenario `try/catch`, `try/finally` marker, `error`, `securitypolicyviolation` and `console.error` capture. |
| DR-23 | T-10, T-24, T-25 | Locale precondition in the browser and in the child process; "not run" when it fails; `--accept-lang` tried in the spike. |
| DR-24 | T-11, T-12 | Nonce limited to a stale or duplicate marker guard; ids limited to `[A-Za-z0-9-]`. |
| DR-25 | T-01 | Node version used is recorded; `>=20` kept per the approved architecture, `>=22` is an optional human decision. |
| U1 | T-13, T-15 | FR-14, FR-15, FR-21, FR-22 in `tests/salary.page.test.js`; NFR-3 table in `tests/salary.validate.test.js`. The tests-row "Covers" in `docs/architecture.md` section 4 is left as is; `docs/architecture.md` is not edited by this plan, and its section 12 stays authoritative. |
| U2 | T-15, T-17, T-21, `docs/impl-plan.md` section 6.1 | Space on the button is not automatable here: structural check (one native `type="submit"` button, which the browser activates with Space) plus a manual-check note. |
| U4 | T-24 | `de-DE` required, `fr-FR` optional and supporting. |

#### 6. Risks to Delivery

| ID | Risk | Mitigation |
|----|------|------------|
| RK-1 | Headless flags or `--dump-dom` behave differently across Chrome and Edge versions. | Spike T-10 first, exit criterion recorded, stderr fallback, no suite before the spike passes. |
| RK-10 | Windows locks files in the browser profile, so cleanup fails. | Wait for `close`, `rmSync` retries, short warning without the path. |
| DR-21 | A bug in the run id could delete the repository. | T-09 containment function with its own tests before any runner code deletes. |
| DR-23 | The locale run passes without the locale being applied. | Precondition assertion and "not run" reporting (T-10, T-24, T-25). |
| DR-19 | NFR-6 text says all of SC-01 to SC-78 pass in automated runs. | Human-accepted exception (option B). The verification report states it (`docs/impl-plan.md` section 6.1). |
| RK-13 / RK-4 / RK-7 | Real Enter and Tab, repeated-error announcement, Firefox and Safari are not automated. | Manual or "not run" entries in the verification report. |
| Plan | T-09 and T-22 add two test files not in `docs/architecture.md` section 10. | Recorded here as additions; they trace to DR-21 and DR-3. `docs-sync` adds them to the traceability matrix. |
| Plan | `.gitignore` has no owner in `CLAUDE.md`. | Implementer edits the single line (T-02); orchestrator asked to confirm. |

##### 6.1 What the verification report must state

- DR-19 option B: SC-78 is verified structurally plus `requestSubmit()` (T-21). Real keyboard Enter and Tab are manual or "not run". NFR-8 timing is measured in Node (T-22), and click-to-DOM is synchronous by construction. NFR-5 and NFR-6 are reported against this accepted exception; NFR-6 stays partly met.
- U2: keyboard activation of the button with Space is a manual check or "not run".
- Manual or not run: screen-reader announcement and the RK-4 repeated error, Firefox and Safari (A-8, RK-7).
- FR-20: the browser `de-DE` result with its locale precondition, and the child-process test as supporting evidence or skipped.
- Dependency audit: no dependencies and no lock file, so `npm audit` is not applicable (T14). Record the Node and browser versions used (DR-25), without paths.

#### 7. Requirement → Task Coverage

| Requirement | Tasks |
|-------------|-------|
| FR-1 | T-03, T-17, T-19 |
| FR-2 | T-03, T-17, T-19 |
| FR-3 | T-03, T-17, T-19 |
| FR-4 | T-07, T-13, T-19 |
| FR-5 | T-07, T-14, T-19 |
| FR-6 | T-06, T-13, T-19 |
| FR-7 | T-06, T-13, T-19 |
| FR-8 | T-06, T-13, T-19 |
| FR-9 | T-06, T-13, T-19 |
| FR-10 | T-06, T-13, T-19 |
| FR-11 | T-06, T-13, T-19 |
| FR-12 | T-06, T-13, T-19 |
| FR-13 | T-03, T-04, T-08, T-17, T-20 |
| FR-14 | T-08, T-15, T-20 |
| FR-15 | T-08, T-15, T-20 |
| FR-16 | T-07, T-13, T-14, T-16, T-19 |
| FR-17 | T-03, T-08, T-15, T-16, T-17, T-21 |
| FR-18 | T-08, T-15, T-20 |
| FR-19 | T-03, T-08, T-15, T-17, T-20 |
| FR-20 | T-07, T-10, T-11, T-16, T-24, T-25, T-27 |
| FR-21 | T-08, T-15, T-20 |
| FR-22 | T-08, T-15, T-20 |
| NFR-1 | T-08, T-15, T-16, T-23 |
| NFR-2 | T-03, T-08, T-16, T-17, T-23 |
| NFR-3 | T-06, T-07, T-12, T-13, T-23 |
| NFR-4 | T-01, T-03, T-04, T-05, T-16, T-17, T-28 |
| NFR-5 | T-03, T-08, T-15, T-17, T-20, T-21 |
| NFR-6 | T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-26, T-27 |
| NFR-7 | T-01, T-02, T-09, T-10, T-11, T-12, T-17, T-18, T-19, T-20, T-26, T-27, T-28 |
| NFR-8 | T-06, T-18, T-22 |
| NFR-9 | T-06, T-13, T-16, T-22, T-23 |
| NFR-10 | T-05, T-13 |
| NFR-11 | T-04, T-18 |
| NFR-12 | T-02, T-08, T-09, T-10, T-11, T-15, T-16, T-26, T-28 |


---

## 6. Code review

Source: `docs/code-review.md`

### Code Review — Calculate Employee Annual Salary Based on Monthly Salary

Based on: docs/requirements.md v1, docs/architecture.md v2, docs/design-review.md, docs/impl-plan.md v1   Version: 1 (round 1)   Status: Approved

Scope: branch `feature/annual-salary-calculator`, commits `33df773..20e5974` (application files only): `salary.js`, `index.html`, `styles.css`, `package.json`, `run-salary-browser.js`, `salary-browser-suite.js`, `tests/*.test.js` (7 files), `.gitignore`, `.env.example`, `README.md`, `CHANGELOG.md`.   Reviewer: code-reviewer

Accepted decisions not reported as defects: classic IIFE with conditional `module.exports` (architecture T1); DR-19 option B (SC-78 real keyboard manual, NFR-8 timing in Node, Firefox/Safari not automated); FR-20 child-process test skipped on Windows; extra test files `salary.runner-safety` and `salary.timing`; Node `>=20`; `.gitignore` edit by the implementer; empty untracked `.codemie/`. Each was checked for correct implementation and none is implemented wrongly.

#### Read-only checks run

| Check | Command | Result |
|-------|---------|--------|
| Unit tests | `node --test` (Node v26.14.0, Windows 11) | 501 tests, 500 pass, 0 fail, 0 cancelled, 1 skipped (the FR-20 German-locale child-process test, accepted), about 1.3 s |
| Browser suite | `node run-salary-browser.js "<browser>"` | Not re-run by this review (the runner writes a temporary folder; the review is read-only). The README and `docs/traceability.md` section 8 record 127/127 (default) and 131/131 (de-DE) on Chrome and Edge. The suite row count was re-counted from source: 104 scenario rows + 23 checks = 127; +1 locale precondition +3 locale rows = 131. Consistent |
| Linter / type checker | none configured | Not Found: eslint config, tsconfig |
| Dependency audit | `npm audit` | Not applicable: exits `ENOLOCK`; there are no dependencies and no lock file (architecture T14). See Dependency Audit |
| Secrets / paths / debug scan | search of shipped files and tests for token shapes, `C:\Users`, `/Users/`, `/home/`, `console.log`, `debugger`, `TODO` | No secret, no absolute local path, no debug leftover. The only `console.log` calls are the runner's result summary (`run-salary-browser.js:250`) and the fixed child script in `tests/salary.format.test.js:94` |
| Files changed by this review | `git status` | Only `docs/code-review.md` (new). `.sdlc/pending-doc-sync.txt` is an untracked hook file that this review did not create |
| Hand probes of `salary.js` (`node -e`, no file written) | see "Hand-trace evidence" | All as required |

#### Checklist Result

| # | Area | Result | Notes (file:line) |
|---|------|--------|-------------------|
| 1 | Functional correctness | Pass | Hand-traced; see "Hand-trace evidence". Regex `salary.js:16` matches FR-11 exactly (optional `-`; ungrouped `[0-9]+` or first group `[1-9][0-9]{0,2}` plus `(,[0-9]{3})+`; optional fraction). Precedence is the order of returns at `salary.js:32-61`. Boundary: `1,000,000.00` gives 100,000,000 cents and is accepted (`:59` uses `>`); `1000000.01` gives 100,000,001 and is rejected. `cents * 12` is at most 1,200,000,000 (safe integer). `formatCents` (`:66-70`) is string-only. Renderers overwrite all three outputs on every submit (`:81-93`) |
| 2 | Requirement compliance | Pass | FR-1 to FR-22, NFR-1 to NFR-12 map to code and tests (trace table below). Five message texts equal the story text (`salary.js:5-9`, pinned literally at `tests/salary.validate.test.js:347-351`). Limit and factor constants at `salary.js:12-13`. Nothing is implemented that no requirement asks for. Open gaps are the accepted ones (SC-78 real keyboard, Firefox/Safari) |
| 3 | JS naming conventions | Pass with notes | camelCase functions, UPPER_SNAKE constants, kebab-case file names, no `var`. Notes: single-letter constants `R N D Z M` in `tests/salary.validate.test.js:10-14` and `salary-browser-suite.js:16-20` (CR-7) |
| 4 | SOLID | Pass | SRP: `SalaryCalculator` functions (`salary.js:31-79`) are DOM-free and `SalaryPage` (`:81-128`) holds all DOM access; file is 146 lines, below the 250-line split trigger in T2. DIP: `mount(root)` receives its root, the only global access is the bootstrap at `:140-145`. No class hierarchy, so LSP/ISP are not applicable |
| 5 | DRY and KISS | Pass with notes | Messages, limits and ids each have one owner in `salary.js` (`MESSAGES`, `MAX_MONTHLY_CENTS`, `ANNUAL_FACTOR`, `IDS`). Scenario table duplicated between the Node tests and the browser suite (CR-6) |
| 6 | Design patterns | Pass | Frozen namespace objects and an injected root (`salary.js:130-138`) match architecture section 4. No pattern added for its own sake |
| 7 | Readability and maintainability | Pass | Functions are short (longest `validateMonthlySalary`, 33 lines, early returns). Comments explain intent (`salary.js:30`, `:65`, `:72`). No dead or commented-out code |
| 8 | Duplicate code | Pass with notes | The two scenario tables and the five message strings in the browser suite (`salary-browser-suite.js:8-14`, `:23-128`) repeat `tests/salary.validate.test.js:41-146`. The suite cannot `require`, and re-stating the messages pins the contract independently. Drift is unguarded (CR-6). `isLocaleApplied()` is evaluated twice (`salary-browser-suite.js:436-437`), harmless |
| 9 | Error and exception handling | Pass with notes | `salary.js` has no `try/catch` by design and is total (probed to 2x10^7 characters, no throw). The `mount` inert path is as designed (DR-5). Runner: every `catch` converts to a path-free message and cleanup is in `finally` (`run-salary-browser.js:252-259`). Notes: a suite abort is not recorded as a failure (CR-3); a killed browser may keep the pipe open (CR-4) |
| 10 | Input validation | Pass with notes | Type, then trim, then syntax, then decimals, then zero, then length pre-check, then range (`salary.js:32-61`); non-strings never call user methods (test `tests/salary.validate.test.js:336-344`). Runner validates the one argument (`run-salary-browser.js:53-63`), the run id and the result JSON shape (`:140-150`). Notes: `formatCents` and `mount(null)` are unguarded on misuse (CR-9, CR-10); run-id pattern is looser than a UUID (CR-12) |
| 11 | Security vulnerabilities | Pass | `textContent` and `setAttribute` with fixed values only (`salary.js:82-92`); the typed value is never written to the DOM. No `innerHTML`/`eval`/inline handler. CSP meta has the four designed directives (`index.html:6-7`). Runner: `spawn(..., { shell: false })` with an argument array (`run-salary-browser.js:113`), `pathToFileURL` for the URL (`:105`), nonce and `lang` are generated constants (`:70-71`), no `--no-sandbox`. Recursive delete is contained: id must match the pattern (`:31`), path is rebuilt and checked with `path.relative` (`:34-37`), stale scan uses `lstat` and skips symlinks (`:174`), only the `.tmp-browser-run` folder is touched. Output carries scenario ids validated against `[A-Za-z0-9-]` (`:137`) and no paths. No secrets in the repository; `.env.example` holds a placeholder only |
| 12 | Performance | Pass | Single linear regex pass; no conversion of long digit strings (`salary.js:55`). Probed: 10^7 characters in 6 to 18 ms; 5x10^6 comma groups in 422 ms (far beyond the 10,000-character target). Timing test margin is about 1000x (`tests/salary.timing.test.js`) so it is not flaky |
| 13 | Regression risks | Pass | New application on a scaffold baseline; the only existing file touched is `.gitignore` (+1 line, `.tmp-browser-run/`). No weakened or removed tests. Export shape matches architecture section 4 and is asserted (`tests/salary.page.test.js:272-273`) |
| 14 | Test coverage | Pass with notes | All 78 scenarios are covered across layers; 501 tests; exact-value assertions; boundary and negative cases present; BigInt oracle; guards have self-tests that can fail. Notes: vacuous Windows-path regex (CR-1), workspace coupling in one runner test (CR-2), suite false-green path (CR-3), no pinned NBSP test (CR-8), unit test reads `docs/impl-plan.md` (CR-13) |
| 15 | Dependency and configuration safety | Pass | No dependencies; `package.json` matches T14 (private, `test` script, `engines.node >=20`, no `type`) and is asserted. `.gitignore` covers `.env`, `.env.*` (not `.env.example`), `.tmp-browser-run/`, `node_modules/`. `.env.example` placeholder is consistent with the README Configuration section. No remote or credential change |

#### Hand-trace evidence

| Input | Traced result (matches requirement) |
|-------|--------------------------------------|
| `1,000,000.00` | cents 100,000,000, accepted, annual `12,000,000.00` (FR-10) |
| `1,000,000.01`, `1000000.01`, `1000000.1` | cents above the maximum, `TOO_LARGE` (FR-10) |
| `1000000.001`, `-5000.123`, `0.001`, `-0.001` | `TOO_MANY_DECIMALS` wins over zero/negative/maximum (FR-12) |
| `-1000000.01`, `-0`, `-0.00`, `000`, `0.0` | `NOT_POSITIVE` (FR-12, SC-27, SC-32, SC-34) |
| `-0,000`, `0,500`, `01,000`, `1234,000`, `1,000.5,5` | `NOT_NUMERIC` (FR-11, SC-48, SC-57, SC-59, SC-69) |
| `'0'*1000 + '1'` | accepted, `12.00` (leading zeros stripped before the 7-digit check) |
| 400, 10,000 and 10^7 digits; 10^7 letters; 10^6 comma groups with and without a trailing letter | `TOO_LARGE` or `NOT_NUMERIC`, no throw, at most 422 ms |
| NBSP-padded and CRLF-terminated values | trimmed and accepted (RK-3, accepted) |
| `null`, `undefined`, `5000`, `NaN`, `{}`, `Symbol()`, objects with throwing `toString` | `REQUIRED` for null/undefined, `NOT_NUMERIC` otherwise, no method called on the object |
| `formatCents(12)`, `(1200000000)` | `0.12`, `12,000,000.00` |
| `formatCents(-5)`, `(1.5)`, `(NaN)` | `0.-5`, `1..5`, `N.aN` (outside the documented precondition; CR-9) |
| `SalaryPage.mount(null)` | throws `TypeError` (CR-10) |

#### Findings

| ID | Severity | Area | File:line | Finding | Recommendation | Status |
|----|----------|------|-----------|---------|----------------|--------|
| CR-1 | Minor | 14 Test coverage | `tests/salary.runner-safety.test.js:184` | The generic absolute-path check `/[A-Za-z]:\|[A-Za-z]:\/|\/Users\/|\/home\//` escapes the pipe, so its first alternative means "letter colon pipe letter colon slash". It never matches a Windows backslash path (probed: `C:` + backslash + `Users...` is not matched). The NFR-12 guard on runner output is therefore vacuous for Windows paths. The exact-string checks in `SENSITIVE_STRINGS` (`:190`) still catch the paths the runner could print today, so no defect is hidden now | Replace with two patterns, a drive-letter pattern that accepts a backslash or slash after the colon (`/\b[A-Za-z]:[\\/]/`) and a POSIX home pattern (`/\/(?:Users|home)\//`), and add a one-line self-test that a backslash path is detected (as done for the source guard at `tests/salary.source-guard.test.js:94-105`) | Open |
| CR-2 | Minor | 14 Test coverage | `tests/salary.runner-safety.test.js:217-224`, `run-salary-browser.js:269` | `nfr6_runner_without_a_result_marker_exits_4...` runs the real runner against the real `.tmp-browser-run/`, and the runner calls `removeStaleRunDirs` on start. If a run folder older than 10 minutes exists (an interrupted earlier run), it is removed during the test and `assert.deepEqual(listRunDirectories(), directoriesBefore)` fails. A real browser run in parallel changes the listing too. The test depends on machine state, against `testing.md` ("deterministic and independent") | Compare only that no folder created during the run remains (take the listing, run, assert the set difference is empty of new ids), or run the child with a temporary copy of the workspace layout | Open |
| CR-3 | Minor | 9 Error handling / 14 Test coverage | `salary-browser-suite.js:479-494`, `run-salary-browser.js:140-150` | The main block is `try { ... } finally { ...; writeResult(); }` with no `catch`. If any statement outside `check()` threw (for example `checkLocaleScenarios`, `salary-browser-suite.js:432-440`, calls `isLocaleApplied()` directly), the `finally` would write `total` and `passed` for the scenarios that ran, with an empty `failed` list, and the runner would exit 0 because `passed === total` and `failed` is empty. The runner does not pin an expected `total` either, so deleting scenarios also stays green. No such throw exists today, so this is a latent false green | In the suite, catch at the top level and `failedIds.push('SUITE-ABORTED')` (and count it in `total`). In the runner, optionally require `total` to equal the suite's declared constant (or at least a minimum) | Open |
| CR-4 | Minor | 9 Error handling | `run-salary-browser.js:114-125` | On timeout the runner calls `child.kill()`, which ends only the browser's main process. The runner then waits for `close`, which also waits for stdout to end. Browser child processes that inherited the stdout pipe could keep it open, so the 60-second limit might not end the run (hang). `stdout` is also appended without a size bound (`:118-120`). The design (architecture section 5) promises exit 3 after the timeout | After `child.kill()`, add a short second timer that resolves the promise with `timedOut: true` and calls `child.stdout.destroy()`; cap the collected `stdout` length (for example 5 MB) and treat overflow as no result | Open |
| CR-5 | Minor | 7 Readability / 2 Requirement compliance (FR-19, NFR-11) | `styles.css:55-60`, `styles.css:68-75` | The empty `.error` region keeps `min-height: 1.5rem` and a pink `background-color`, and the empty `.result` paragraph keeps padding and a green background. At first load, and after a valid submit, a pink error band is visible with no message; before any submit an empty green result box is visible. This reads as "an error and a result are shown" and conflicts with the intent of FR-19 (no result and no error on first load), although the text content is empty. Found by static CSS inspection, not rendered | Apply the background only when there is content, for example `.error:not(:empty)` and `.result:has(output:not(:empty))`, or keep `min-height` but drop the background for the empty state. Keep the region in the layout (T9: never `display: none`). Re-run the contrast test | Open |
| CR-6 | Minor | 8 Duplicate code | `salary-browser-suite.js:23-128`, `tests/salary.validate.test.js:41-146` | The SC-01 to SC-69 table (about 104 rows) exists in two files in different shapes. Nothing checks that they agree, so a changed scenario can be updated in one layer only and both layers stay green | Add a small Node test that reads the suite source, extracts the `[id, typed, expected]` rows and compares them to the unit table, or generate both from one data file loaded by both (the suite can read it through the runner copy). If the cost is not wanted, record it as an accepted duplication | Open |
| CR-7 | Suggestion | 3 Naming | `tests/salary.validate.test.js:10-14`, `salary-browser-suite.js:16-20` | Single-letter constants `R`, `N`, `D`, `Z`, `M` (and `R`..`M` used in tables). `js-implementation` section 2 asks for intent-revealing names outside tiny loops | Use `REQUIRED`, `NOT_NUMERIC`, `TOO_MANY_DECIMALS`, `NOT_POSITIVE`, `TOO_LARGE` (the table rows stay readable) | Open |
| CR-8 | Suggestion | 14 Test coverage | `tests/salary.validate.test.js:233-235` | RK-3 says the NBSP/Unicode-whitespace behaviour of `trim()` is intentional "with a named test", but the test only covers an ASCII space. The probe shows `\u00a025000\u00a0` is accepted | Add one test for NBSP and `\ufeff` padding so the accepted behaviour is pinned | Open |
| CR-9 | Suggestion | 10 Input validation | `salary.js:65-70` | `formatCents` is exported but has no guard: `-5` gives `0.-5`, `1.5` gives `1..5`, `NaN` gives `N.aN`. The contract (architecture section 4, DR-18) says behaviour outside a non-negative safe integer is undefined and `calculateAnnualSalary` never goes there, so this is accepted by design | Optional: state the precondition in the JSDoc (it is already there) and keep a test that pins the documented range only. No code change required | Open |
| CR-10 | Suggestion | 10 Input validation | `salary.js:100-101` | `SalaryPage.mount(null)` throws `TypeError`. The documented "no throw" covers missing elements, not a missing root, and the only caller passes `document`. A programmer error, so a throw is defensible | Optional: add one test that documents the behaviour either way | Open |
| CR-11 | Suggestion | 7 Readability (README accuracy) | `README.md:106`, `README.md:120-128`, `salary-browser-suite.js:436` | When the de-DE locale is not applied, the suite records `LOCALE-NOT-APPLIED` as a failed id, so the runner exits 1. The README says the rows are "not run" and the runner prints "locale not applied", but the exit-code table does not say that this case returns 1. This agrees with the plan (T-24: reported, not passed) but a reader may expect exit 0 | Add one sentence to the README: "A de-DE run where the locale is not applied exits 1 and names `LOCALE-NOT-APPLIED`." | Open |
| CR-12 | Suggestion | 11 Security | `run-salary-browser.js:11`, `:34-37`, `:185` | `RUN_ID_PATTERN` `/^[0-9a-f-]{36}$/` accepts 36 hyphens or other non-UUID strings. Containment still holds (no separator and no dot is possible). Containment is lexical; if `.tmp-browser-run` were replaced by a junction, `removeStaleRunDirs` would follow it when listing | Tighten to `/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/` and `lstat` the base folder before scanning. Low risk, local tool | Open |
| CR-13 | Suggestion | 14 Test coverage | `tests/salary.source-guard.test.js:135` | The NFR-12 path check loops over `docs/impl-plan.md`, so a unit test depends on a pipeline document that can be renamed or regenerated (hidden coupling between code tests and docs) | Keep path scrubbing of docs in the verification stage, or tolerate a missing file | Open |

Counts: Blocker 0, Major 0, Minor 6, Suggestion 7. No finding is a defect in `salary.js`, `index.html` or the page behaviour.

#### Requirement → Code → Test Trace

| Requirement | Code | Test | Verdict |
|-------------|------|------|---------|
| FR-1, FR-2, FR-3 | `index.html:14-21` | `tests/salary.source-guard.test.js:163-184`; suite `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS` | Covered |
| FR-4, FR-16 | `salary.js:50-62`, `:73-79` | `tests/salary.validate.test.js:152-231` (SC rows, BigInt oracle, 2,000-value sweep, seven FR-16 pairs); source guard bans `parseFloat`, `toFixed`, `Math.round` | Covered |
| FR-5, FR-20 | `salary.js:66-70` (no locale API) | `tests/salary.format.test.js:32-82`; source guard `:144-148`; child-process test (skipped on Windows, accepted); suite de-DE rows `salary-browser-suite.js:230-234` | Covered; fr-FR not run (optional) |
| FR-6 to FR-10 | `salary.js:32-61`, `:4-10` | `tests/salary.validate.test.js:41-146`, `:346-353` | Covered |
| FR-11 | `salary.js:16` | SC-48 to SC-69 rows, `tests/salary.validate.test.js:97-146`, `:241-244` | Covered |
| FR-12 | `salary.js:32-61` (order of returns) | `tests/salary.validate.test.js:180-194` | Covered |
| FR-13 | `index.html:19` | source guard `:194-199`; suite `FR-13-ADJACENT` | Covered |
| FR-14, FR-15, FR-21, FR-22 | `salary.js:81-93` | `tests/salary.page.test.js:111-164`; suite SC-70 to SC-74 | Covered |
| FR-17 | `index.html:14,21`, `salary.js:118-126` | `tests/salary.page.test.js:206-221`; suite `SC-78-*`; real keyboard Enter is manual (accepted, DR-19) | Partly covered (accepted) |
| FR-18 | `salary.js:124` (read-only) | `tests/salary.page.test.js:181-192`; suite SC-77 | Covered |
| FR-19 | `index.html:19,24-25` | `tests/salary.page.test.js:172-179`; source guard `:214-218`; suite SC-75 | Covered (see CR-5 for the visual state) |
| NFR-1, NFR-2 | `salary.js:82-92`, `index.html:6-7` | source guard `:64-120`, `:231-241`; suite `SC-64-NO-INJECTION`, `NFR-2-NO-STORAGE` | Covered |
| NFR-3, NFR-9 | `salary.js:31-63` | `tests/salary.validate.test.js:246-344`; suite `RUN-ERRORS`, `NFR-3-HOSTILE-INPUT-NO-ERRORS` | Covered |
| NFR-4 | `index.html:9,28`, `package.json` | source guard `:122-133`, `:225-229`, `:243-251`; `tests/salary.page.test.js:266-274` | Covered |
| NFR-5 | `index.html:16-25`, `salary.js:83,90` | `tests/salary.page.test.js:194-204`; source guard `:186-192`; suite `NFR-5-ARIA`; Space and screen reader are manual (accepted) | Partly covered (accepted) |
| NFR-6 | `run-salary-browser.js`, `salary-browser-suite.js` | Chrome and Edge runs recorded; Firefox/Safari not run (accepted); `tests/salary.runner-safety.test.js` | Partly covered (accepted) |
| NFR-7 | `package.json`, `tests/` | 501 tests via `node --test` | Covered |
| NFR-8 | `salary.js:16`, `:55` | `tests/salary.timing.test.js:25-47`; `tests/salary.assets.test.js:91-97` | Covered (Node only, accepted) |
| NFR-10 | `salary.js:4-10` | `tests/salary.validate.test.js:346-365` | Covered |
| NFR-11 | `styles.css:1-9`, `:55-60`, `:68-75` | `tests/salary.assets.test.js:55-89` | Covered (see CR-5) |
| NFR-12 | `run-salary-browser.js:34-37`, messages are constants | `tests/salary.runner-safety.test.js:15-67`, `:192-224`; source guard `:135-142` | Covered (see CR-1) |

#### Dependency Audit

| Package | Version | Issue | Action |
|---------|---------|-------|--------|
| None (no `dependencies`, no `devDependencies`) | n/a | `npm audit` exits `ENOLOCK`: Not Found: lock file. Nothing to audit (architecture T14) | None. Record the reason in the verification report |
| Node.js engine | `>=20` (review machine: v26.14.0) | Node 20 is past end of life (DR-25) | Accepted by the human at G4; no action |
| `.mcp.json` (baseline, outside this change) | `mcp-atlassian==0.24.8` pinned | Not part of the app and not changed here; not audited | None for this review |

#### Verdict: Approve with notes

No Blocker and no Major. `salary.js`, `index.html` and the DOM layer match the approved design and every requirement, and the hand traces of the boundary, precedence, grouping, length and non-string cases all agree with FR-6 to FR-12 and FR-16. The six Minor findings concern test and runner robustness (CR-1 to CR-4, CR-6) and one visual state (CR-5). They may be fixed before G6 or accepted with a note. The seven Suggestions need no action.


---

## 7. Verification report

Source: `docs/verification-report.md`

### Verification Report — Calculate Employee Annual Salary Based on Monthly Salary

Date: 2026-12-21   Status: PASS (G7 approved 2026-12-22)

Based on: docs/requirements.md (Version 1, Approved), docs/architecture.md (Version 2), docs/design-review.md, docs/impl-plan.md, docs/code-review.md (Approve with notes), docs/traceability.md, user-story/user-story.txt (JIRA EPMCDMETST-80185)   Version: 1   Status: Draft

Headline: PASS. Every Must requirement that can be automated passed in this session. The limitations are listed in section "Limitations and Accepted Decisions". Most were accepted earlier by the human (DR-19 option B at G3, the partial-coverage hand-over at G5 (P3), CR-1 to CR-13 at G6, as recorded in `.sdlc/state.md`). Gate G7 was approved by the human on 2026-12-22 with the limitations in that section accepted as listed (items 1 to 8). The manual checks M1 to M10 remain NOT RUN by any agent and are for the human to perform. No separate G7 exception exists beyond these accepted limitations.

#### Baseline

| Item | Value |
|------|-------|
| Commit | b5357ae (`docs(review): approve Stage 6 code review (approve with notes)`) |
| Working tree at start | `M docs/code-review.md` (uncommitted), `?? .sdlc/pending-doc-sync.txt` (hook file) |
| Node | v26.14.0 (Windows 11) |
| Chrome | `Google Chrome 159.0.8154.112` (`<chrome-executable> --version`) |
| Edge | `Microsoft Edge 159.0.4402.72` (`<edge-executable> --version`) |
| Added by this stage | `tests/salary.story-acceptance.test.js` (15 tests, verifier gap tests), `docs/verification-report.md` |

#### Commands Run

| Command | Result | Duration |
|---------|--------|----------|
| `node --test` (before adding the gap test file) | exit 0; 501 tests, 500 pass, 0 fail, 0 cancelled, 1 skipped | 1316 ms |
| `node --test tests/salary.story-acceptance.test.js` | exit 0; 15 tests, 15 pass, 0 fail | 188 ms |
| `node --test` (final, includes the gap test file) | exit 0; 516 tests, 515 pass, 0 fail, 0 cancelled, 1 skipped | 1291 ms |
| `node run-salary-browser.js "<chrome-executable>"` | exit 0; default 127/127, de-DE 131/131 | Not Found (not timed) |
| `node run-salary-browser.js "<edge-executable>"` | exit 0; default 127/127, de-DE 131/131 | Not Found (not timed) |
| `node --test .claude/hooks/` | exit 0; 8 tests, 8 pass, 0 fail | 4915 ms |
| `node scripts/validate-sdlc-config.mjs` | 383 passed, 0 failed | Not Found (not timed) |
| `node -e` over `require('./salary.js')` for TC01 to TC12 | 12 of 12 MATCH (section "Output Quality Check") | not timed |
| grep for banned tokens, secrets, absolute paths | see section "Security and Regression Checks" | not timed |

#### Test Results

Unit (Node): 516 tests; 515 passed / 0 failed / 1 skipped.   Integration (real DOM, Chrome): 127 of 127 default, 131 of 131 de-DE.   Integration (real DOM, Edge): 127 of 127 default, 131 of 131 de-DE.   Coverage: Not Found: coverage tool (none configured; `node --test --experimental-test-coverage` was not run).

The one skipped test is `FR-20 output is identical under a German locale environment (skipped when the locale did not change)`. It skips itself at run time with the reason `locale not applied by LANG/LC_ALL in this Node build or platform; FR-20 child-process evidence not run`. It was skipped before this stage (baseline 501 = 500 pass + 1 skipped).

#### Raw Test Output (trimmed)

`node --test`, final run, tail:

```text
✔ NFR-3 valid input "123456.78" gives 1,481,481.36 and does not throw (0.0693ms)
✔ NFR-3 an object whose conversion methods throw is rejected without calling them (0.0712ms)
✔ NFR-10 the five messages equal the story text exactly (5 of 5) (0.117ms)
✔ NFR-10 MESSAGES, SalaryCalculator and SalaryPage are frozen (0.0875ms)
✔ NFR-10 constants: maximum is 100,000,000 cents and the annual factor is 12 (0.0377ms)
✔ NFR-3 the validation never returns a code without a message (0.1916ms)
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

The skipped line in that run:

```text
﹣ FR-20 output is identical under a German locale environment (skipped when the locale did not change) # locale not applied by LANG/LC_ALL in this Node build or platform; FR-20 child-process evidence not run
```

Gap test file, `node --test tests/salary.story-acceptance.test.js`:

```text
✔ TC01 story test case "25,000.00" gives the story result (1.4096ms)
✔ TC02 story test case "10,000" gives the story result (0.1707ms)
✔ TC03 story test case "1" gives the story result (0.0798ms)
✔ TC04 story test case "0.01" gives the story result (0.0919ms)
✔ TC05 story test case "1,000,000.00" gives the story result (0.1168ms)
✔ TC06 story test case "0" gives the story result (0.1091ms)
✔ TC07 story test case "-5000" gives the story result (0.0712ms)
✔ TC08 story test case "1,000,000.01" gives the story result (0.056ms)
✔ TC09 story test case "abc" gives the story result (0.0806ms)
✔ TC10 story test case "" gives the story result (0.1553ms)
✔ TC11 story test case "25000.123" gives the story result (0.0768ms)
✔ TC12 story test case "5000.50" gives the story result (0.0805ms)
✔ AC01 AC02 index.html shows one Monthly Salary input and one Calculate Annual Salary button (0.6864ms)
✔ AC11 invalid input clears a previously calculated annual salary (TC01 then TC09, TC06, TC10) (0.5824ms)
✔ AC12 valid input removes the previous error and shows the annual salary (TC09 then TC02) (0.0873ms)
ℹ tests 15
ℹ pass 15
ℹ fail 0
ℹ skipped 0
```

Real-DOM runs (the executable path is replaced by a placeholder; the runner itself prints no path):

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

Other suites:

```text
node --test .claude/hooks/        -> tests 8, pass 8, fail 0, skipped 0 (exit 0)
node scripts/validate-sdlc-config.mjs -> 383 passed, 0 failed
```

#### Acceptance Criteria Coverage

##### Story acceptance criteria AC01 to AC12

Node tests are in `tests/`. Browser ids are checks in `salary-browser-suite.js`; they ran in both Chrome and Edge, default and de-DE (`failed=[]`).

| Criterion | Test(s) (file: name or browser id) | Result |
|-----------|-----------------------------------|--------|
| AC01 Monthly Salary input shown | `tests/salary.story-acceptance.test.js`: `AC01 AC02 index.html shows one Monthly Salary input ...`; `tests/salary.source-guard.test.js`: `FR-1 the label is bound to the input by id and reads exactly "Monthly Salary"`; browser `FR-1-LABELLED-INPUT` | PASS |
| AC02 Calculate Annual Salary button shown | same AC01 AC02 test; `tests/salary.source-guard.test.js`: `FR-2 FR-17 exactly one submit control labelled "Calculate Annual Salary"`; browser `FR-2-BUTTON` | PASS |
| AC03 correct calculation | `tests/salary.validate.test.js`: `SC-01 ... via calculateAnnualSalary`, `SC-06 ...`, `FR-16 exact decimal product of ...` (7 pairs), `FR-16 exhaustive cents sweep 1 to 2,000 matches the BigInt oracle`; browser rows SC-01 to SC-19 | PASS |
| AC04 exactly two decimals | `tests/salary.format.test.js`: `FR-5 every result has exactly two decimals, no leading comma and no currency symbol`; `FR-5 a sweep of cents values 1 to 5,000 always matches the result pattern`; story-acceptance TC01 to TC05, TC12 (regex check) | PASS |
| AC05 thousands separators | `tests/salary.format.test.js`: `FR-5 formatCents(100000) is 1,000.00` and the other FORMAT_CASES; `FR-5 FR-16 grouping thresholds through calculateAnnualSalary at 3, 4, 7 and 8 whole digits` | PASS |
| AC06 empty input error | `tests/salary.validate.test.js`: `SC-24 (FR-6) "" -> REQUIRED ...`; `tests/salary.page.test.js`: `SC-24 FR-6 an empty submit shows the required message`; browser SC-24 | PASS |
| AC07 zero or negative error | `SC-20 (FR-9) "0" -> NOT_POSITIVE`, `SC-21 (FR-9) "-5000" -> NOT_POSITIVE` (validate); browser SC-20, SC-21 | PASS |
| AC08 above 1,000,000.00 error | `SC-22 (FR-10) "1,000,000.01" -> TOO_LARGE` (validate); `FR-16 boundary values around the maximum keep cents safe and at most 100,000,000`; browser SC-22 | PASS |
| AC09 non-numeric error | `SC-23 (FR-7) "abc" -> NOT_NUMERIC` and rows SC-51 to SC-63, SC-68 (validate); browser SC-23 and the same rows | PASS |
| AC10 more than two decimals error | `SC-25 (FR-8) "25000.123" -> TOO_MANY_DECIMALS` (validate); browser SC-25 | PASS |
| AC11 invalid input clears the result | `tests/salary.page.test.js`: `SC-70 FR-14 a failure after a success empties the result and shows the error`; story-acceptance `AC11 invalid input clears ...`; browser SC-70 | PASS |
| AC12 valid input removes errors, shows result | `tests/salary.page.test.js`: `SC-71 FR-15 a success after a failure removes the error and aria-invalid`; story-acceptance `AC12 valid input removes ...`; browser SC-71 | PASS |

##### Story test cases TC01 to TC12

Each is covered by the story-acceptance test of the same id, by the matching `SC-nn` row in `tests/salary.validate.test.js` (via `calculateAnnualSalary` and via `validateMonthlySalary`) and by the matching row in the browser suite.

| TC | Input | Validate row | Browser row | Result |
|----|-------|--------------|-------------|--------|
| TC01 | 25,000.00 | SC-01 | SC-01 | PASS |
| TC02 | 10,000 | SC-02 | SC-02 | PASS |
| TC03 | 1 | SC-03 | SC-03 | PASS |
| TC04 | 0.01 | SC-04 | SC-04 | PASS |
| TC05 | 1,000,000.00 | SC-05 | SC-05 | PASS |
| TC06 | 0 | SC-20 | SC-20 | PASS |
| TC07 | -5000 | SC-21 | SC-21 | PASS |
| TC08 | 1,000,000.01 | SC-22 | SC-22 | PASS |
| TC09 | abc | SC-23 | SC-23 | PASS |
| TC10 | empty | SC-24 | SC-24 | PASS |
| TC11 | 25000.123 | SC-25 | SC-25 | PASS |
| TC12 | 5000.50 | SC-06 | SC-06 | PASS |

##### FR-1 to FR-22

| Requirement | Test(s) | Result |
|-------------|---------|--------|
| FR-1 label "Monthly Salary" | `tests/salary.source-guard.test.js`: `FR-1 the label is bound to the input by id ...`, `FR-1 FR-2 document structure ...`; browser `FR-1-LABELLED-INPUT` | PASS |
| FR-2 button label | source-guard `FR-2 FR-17 exactly one submit control ...`; browser `FR-2-BUTTON` | PASS |
| FR-3 any text can be typed | source-guard `FR-3 NFR-2 NFR-5 the input is type text without maxlength, pattern, required, name or tabindex`; browser `FR-3-TEXT-STAYS` | PASS |
| FR-4 annual = monthly x 12 | validate rows tagged FR-4 (SC-01, SC-09, SC-40); `FR-16 exact decimal product of 5000.50 and 12 is 60,006.00` | PASS |
| FR-5 two decimals, comma, full stop | `tests/salary.format.test.js`: all `FR-5 ...` tests (19) | PASS |
| FR-6 required message | validate SC-24, SC-39, SC-50; page `SC-24 FR-6 ...`; `SC-24 FR-6 null and undefined are REQUIRED` | PASS |
| FR-7 numeric message | validate SC-23, SC-51 to SC-64, SC-68, SC-69 rows | PASS |
| FR-8 decimals message | validate SC-25, SC-31, SC-37, SC-40, SC-41, SC-43, SC-49 rows | PASS |
| FR-9 greater-than-0 message | validate SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-65 rows | PASS |
| FR-10 maximum message, exact maximum accepted | validate SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45 rows; `SC-30 SC-35 SC-47 NFR-9 a 400, 10,000 and 100,000 digit input gives TOO_LARGE without throwing` | PASS |
| FR-11 accepted syntax | validate rows SC-01, SC-02, SC-10 to SC-12, SC-17, SC-19, SC-46, SC-48, SC-50 to SC-63, SC-67 to SC-69; `FR-11 SC-63 non-ASCII digits are NOT_NUMERIC ...`; `RK-3 A-2 a leading space is accepted and trimmed` | PASS |
| FR-12 precedence | validate `FR-12 precedence ...` (6 cases) | PASS |
| FR-13 message beside the field | source-guard `FR-13 the error element directly follows the input and nothing focusable lies between`; browser `FR-13-ADJACENT` | PASS |
| FR-14 invalid clears result | page `SC-70 FR-14 ...`; browser SC-70 | PASS |
| FR-15 valid clears error | page `SC-71 FR-15 ...`; browser SC-71 | PASS |
| FR-16 no floating-point error | validate `FR-16 exact decimal product ...` (7), `FR-16 exhaustive cents sweep ...`; source-guard `FR-16 salary.js contains no parseFloat / toFixed / Math.round` (3, plus 3 for `index.html`) | PASS |
| FR-17 Enter submits (Should) | page `FR-17 preventDefault is called on every submit ...`, `FR-17 T15 exactly one submit listener ...`; source-guard `FR-17 the form is a novalidate form ...`; browser `SC-78-STRUCTURE`, `SC-78-REQUEST-SUBMIT`, `SC-78-DEFAULT-PREVENTED`. Real Enter key: NOT RUN (manual) | PARTIAL |
| FR-18 field text unchanged | page `SC-77 FR-18 the input value is never assigned and focus is never moved`; browser SC-77 | PASS |
| FR-19 empty on load | page `SC-75 FR-19 mount renders nothing ...`; source-guard `FR-19 the error and result areas are empty ...`; browser SC-75 | PASS |
| FR-20 locale independence | source-guard `FR-20 salary.js reads no locale, window or navigator state`, `FR-20 salary.js contains no Intl / toLocaleString` (and for `index.html`); format `FR-20 the child-process harness returns the calculator output for fixed inputs`; browser `LOCALE-NOT-APPLIED`, `FR-20-LOCALE-25000`, `FR-20-LOCALE-1000000`, `FR-20-LOCALE-ONE-CENT` (de-DE run, Chrome and Edge, locale applied). The child-process German-locale Node test is SKIPPED here; fr-FR browser run NOT RUN (optional) | PARTIAL |
| FR-21 repeat submission | page `SC-74 FR-21 three identical failures ...`, `... successes ...`; browser SC-74-ERROR, SC-74-RESULT | PASS |
| FR-22 latest submission only | page `SC-72 FR-22 ...` (2), `SC-73 FR-22 ...`; browser SC-72, SC-73 | PASS |

FR-20 is PARTIAL only because the supporting Node child-process test skips and fr-FR was not run. Its primary evidence, the de-DE browser run, passed on both browsers with the locale precondition satisfied.

##### NFR-1 to NFR-12

| Requirement | Test(s) | Result |
|-------------|---------|--------|
| NFR-1 text-only DOM, no dynamic code | source-guard `NFR-1 salary.js / index.html contains no eval, new Function, innerHTML, outerHTML, insertAdjacentHTML, document.write outside comments` (12); validate `SC-64 ... NFR-1 NFR-3` rows; browser `SC-64-NO-INJECTION`, SC-64 | PASS |
| NFR-2 no network, no storage | source-guard `NFR-2 ... contains no fetch / XMLHttpRequest / WebSocket / sendBeacon / localStorage / sessionStorage / indexedDB / document.cookie` (16); `NFR-2 the CSP meta contains exactly the four directives ...`; browser `NFR-2-NO-STORAGE` (resource check `NFR-2-RESOURCES-SUPPORTING` is supporting only) | PASS |
| NFR-3 untrusted input never throws | validate `NFR-3 the table holds at least 30 invalid and 10 valid inputs`, `NFR-3 invalid input ... does not throw` and `NFR-3 valid input ... does not throw` cases, `NFR-3 an object whose conversion methods throw is rejected ...`; page `DR-5 NFR-3 ...` (5); browser `RUN-ERRORS`, `NFR-3-HOSTILE-INPUT-NO-ERRORS` | PASS |
| NFR-4 no dependencies, no build step | source-guard `NFR-4 NFR-7 package.json matches the contract ...`, `NFR-4 ... contains no http:// or https:// URL` (3), `NFR-4 ... contains no @import ...` (3), `NFR-4 salary.js is the last element in body and the only script`; page `NFR-4 requiring salary.js in Node touches no global ...`; browser runs load the page from the file system | PASS |
| NFR-5 accessibility | source-guard `NFR-5 aria wiring: describedby, role alert, labelledby`, `FR-1 FR-2 NFR-5 the input precedes the button in document order`; page `NFR-5 aria-invalid is "true" only while an error is shown`; browser `NFR-5-ARIA`. Space on the button: structural only (native submit button). Real Tab/Enter/Space and screen reader: NOT RUN (manual) | PARTIAL |
| NFR-6 browsers | browser suite, default and de-DE, Chrome and Edge, exit 0; `tests/salary.runner-safety.test.js` `nfr6_*` (14). Firefox and Safari NOT RUN | PARTIAL |
| NFR-7 offline and DOM testability | the 516-test `node --test` run plus the real-DOM suite; every FR and NFR maps to a test in docs/traceability.md section 1 and in this report | PASS |
| NFR-8 performance | `tests/salary.timing.test.js`: three `NFR-8 NFR-9 ...` tests (under 100 ms for 10,000 characters, measured in Node); `tests/salary.assets.test.js`: `NFR-8 index.html, salary.js and styles.css together are under 100,000 bytes`. No Chrome click-to-DOM timing | PARTIAL |
| NFR-9 error handling | validate `SC-30 SC-35 SC-47 NFR-9 ...`, SC-24, SC-50, SC-64 rows; source-guard `NFR-2 NFR-9 ... no fetch / XMLHttpRequest`, `NFR-4 NFR-9 ... no import() / require()`; browser `NFR-3-HOSTILE-INPUT-NO-ERRORS` | PASS |
| NFR-10 exact message text | validate `NFR-10 the five messages equal the story text exactly (5 of 5)`; story-acceptance TC06 to TC11 use literals copied from the story | PASS |
| NFR-11 contrast 4.5:1 | `tests/salary.assets.test.js`: `NFR-11 the error text on the error background has a contrast ratio of at least 4.5`, `NFR-11 the result text on the result background ...`, `NFR-11 contrast function self-test` (2) | PASS |
| NFR-12 no secrets, stack traces, absolute paths | source-guard `NFR-12 index.html / styles.css / salary.js / docs/impl-plan.md contains no absolute local path`, `NFR-12 NFR-7 .gitignore lists .tmp-browser-run/ and .env`; runner-safety `nfr12_*` (25, each runner case also asserts no path, no stack trace, no seeded fake token); my own scans below | PASS |

PARTIAL items are FR-17, FR-20, NFR-5, NFR-6 and NFR-8. They are the partial coverage handed over at G5 (P3) and accepted there (see "Limitations and Accepted Decisions"). FR-17 is Should; the others are Must but their automatable part passed. The unrun part rests on DR-19 option B (G3), assumption A-8 (G1) and the G5 (P3) hand-over; all were accepted at G7 on 2026-12-22.

#### Requirements-to-Test Traceability

Full scenario layering for SC-01 to SC-78 is in docs/traceability.md section 6. Category check, from this run:

| Requirement | Scenario (positive/negative/boundary/edge) | Test | Result |
|-------------|--------------------------------------------|------|--------|
| FR-4, FR-5, FR-16 | positive: SC-01 to SC-19 | validate rows, format tests, browser rows | PASS |
| FR-6 to FR-10, FR-12 | negative: SC-20 to SC-39 | validate rows (via both functions), browser rows | PASS |
| FR-10, FR-8, FR-9 | boundary: SC-40 to SC-49 (0, 0.001, 0.01, 1,000,000.00, 1,000,000.001, 1,000,000.01, 5000.5 / .50 / .500) | validate rows, browser rows, `tests/salary.timing.test.js` | PASS |
| FR-7, FR-11, NFR-1, NFR-9 | edge: SC-50 to SC-69 (whitespace, exponent, plus sign, commas, currency, Unicode digits, script text) | validate rows, browser rows, `SC-64-NO-INJECTION` | PASS |
| FR-14, FR-15, FR-17 to FR-19, FR-21, FR-22 | state transitions: SC-70 to SC-78 | page tests, browser rows. SC-78 is structural and `requestSubmit()` only; SC-76 is browser-only | PASS (SC-78 real key: NOT RUN) |

Missing categories: none for FR-1 to FR-22 at the automated level. No Node unit test exists for SC-76 (browser only) and SC-78 (browser plus structural). Both are recorded in docs/traceability.md section 5.

#### Regression Check

Test count before this stage: 501 (500 pass, 1 skipped), as recorded in README, docs/traceability.md section 8 and `.sdlc/retry-log.md`, and reproduced by my first `node --test` run. Now: 516 (515 pass, 1 skipped). The difference is +15 tests, all in the new file `tests/salary.story-acceptance.test.js`. No test was removed, weakened or newly skipped: `git status --short` shows no modified file under `tests/`, only the new untracked file. The one skip existed before and is self-skipping (see Test Results). Browser counts are unchanged: 127 default, 131 de-DE.

#### Edge-case Matrix

| Case | Test | Result |
|------|------|--------|
| Happy path | TC01 to TC05, TC12; SC-01 to SC-19 | PASS |
| Not Found / missing field (DOM element missing) | `DR-5 NFR-3 form present and <id> missing: false, one listener, preventDefault, nothing rendered` (4 ids); `DR-5 form missing: mount returns false ...`; `DR-5 NFR-3 mount on an empty page does not throw and returns false` | PASS |
| Missing value (null, undefined) | `SC-24 FR-6 null and undefined are REQUIRED` | PASS |
| API failure / timeout | Not applicable: the app has no network or API (NFR-2, NFR-9). Runner timeout: `nfr6_runner_without_a_result_marker_exits_4_and_leaves_no_run_directory`; the 60 s kill path itself is not exercised (see CR-4) | PASS (N/A for the app) |
| Missing file | `nfr12_runner_with_a_missing_file_exits_2`, `nfr12_runner_with_a_directory_instead_of_a_file_exits_2`, `nfr12_runner_without_argument_exits_2` | PASS |
| Empty input | TC10, SC-24, SC-39, SC-50 | PASS |
| Malformed input | SC-51 to SC-63, SC-68, SC-69, TC09, TC11 | PASS |
| Very long input | SC-30, SC-47, `SC-30 SC-35 SC-47 NFR-9 ...` (400, 10,000, 100,000 digits) | PASS |
| Injection text | SC-64 validate row; browser `SC-64-NO-INJECTION` | PASS |
| Secret leakage | runner-safety cases assert no seeded fake token, absolute path or stack trace in runner output; scans below | PASS |

#### Output Quality Check

The "output document" of this system is the page output: the result text and the error text. I ran the calculator for all twelve story test cases with a throwaway `node -e` using `require('./salary.js')`. The expected values come from the story (section 7), not from the code.

```text
TC01 | input="25,000.00" | output="300,000.00" | expected="300,000.00" | MATCH
TC02 | input="10,000" | output="120,000.00" | expected="120,000.00" | MATCH
TC03 | input="1" | output="12.00" | expected="12.00" | MATCH
TC04 | input="0.01" | output="0.12" | expected="0.12" | MATCH
TC05 | input="1,000,000.00" | output="12,000,000.00" | expected="12,000,000.00" | MATCH
TC06 | input="0" | output="Monthly Salary must be greater than 0." | expected="Monthly Salary must be greater than 0." | MATCH
TC07 | input="-5000" | output="Monthly Salary must be greater than 0." | expected="Monthly Salary must be greater than 0." | MATCH
TC08 | input="1,000,000.01" | output="Monthly Salary cannot exceed 1,000,000.00." | expected="Monthly Salary cannot exceed 1,000,000.00." | MATCH
TC09 | input="abc" | output="Please enter a valid numeric salary." | expected="Please enter a valid numeric salary." | MATCH
TC10 | input="" | output="Monthly Salary is required." | expected="Monthly Salary is required." | MATCH
TC11 | input="25000.123" | output="Monthly Salary cannot have more than two decimal places." | expected="Monthly Salary cannot have more than two decimal places." | MATCH
TC12 | input="5000.50" | output="60,006.00" | expected="60,006.00" | MATCH
mismatches=0
```

| Check | Result | Evidence |
|-------|--------|----------|
| Every required field present: result and each of the five messages | PASS | 12 of 12 MATCH above; all five story messages appear |
| Absent data never blank, `null`, `undefined` or invented in the output | PASS | Failure outcomes carry the message and no `annual` key (story-acceptance TC06 to TC11 assert `'annual' in outcome === false`); success outcomes carry a string matching `^[0-9]{1,3}(,[0-9]{3})*\.[0-9]{2}$` |
| No secrets, tokens, absolute local paths, stack traces in the output | PASS | Messages are constants; runner output asserted free of paths and stack traces by `nfr12_error_text_contains_no_absolute_path` and the runner cases; scans below |
| Valid structure | PASS | `index.html`: one label bound by `for`, one `input`, one `p#salary-error[role=alert]` directly after the input, one submit button, one `output`; browser `FR-13-ADJACENT` and `NFR-5-ARIA` pass |
| Factual accuracy, spot-check 5 values | PASS | TC01 300,000.00 (25000 x 12), TC04 0.12, TC12 60,006.00 (5000.50 x 12), TC05 12,000,000.00, and the FR-16 value 123456.78 x 12 = 1,481,481.36 (BigInt oracle test) |
| Consistent terminology; no duplicated sections | PASS | Message strings in `salary.js` equal the story literals (`NFR-10` test and TC06 to TC11 use independent literals); this report has one section per heading |
| Idempotent | PASS | FR-21 tests: three identical submits leave one result or one message |
| This report: fences balanced, table column counts consistent, no absolute local path, browser paths shown as `<chrome-executable>` and `<edge-executable>` | PASS | Checked by reading before saving; see scan below |

#### Security and Regression Checks

| Check | Command or method | Result |
|-------|-------------------|--------|
| Banned tokens in shipped code | `grep -nE "innerHTML\|outerHTML\|insertAdjacentHTML\|document\.write\|eval\(\|new Function\|parseFloat\|toLocaleString\|Intl" salary.js index.html styles.css` | 0 matches (grep exit 1) |
| Token-shaped secrets | `grep -rnE "ghp_\|AKIA\|-----BEGIN\|xox[bp]-\|sk-[A-Za-z0-9]{20}"` over the repository (excluding `.git`) | Matches only in pattern lists and prose: `.claude/hooks/pre-tool-guard.*`, `.claude/rules/testing.md`, `.claude/skills/verification/SKILL.md`, `scripts/validate-sdlc-config.mjs`, `.sdlc/*`, `docs/impl-plan.md`, `docs/traceability.md`, and `tests/salary.runner-safety.test.js:187` (`assert.equal(output.includes('ghp_'), false, ...)`, a check string, not a token). I read the matching lines; none contains a token value. The fake token in the runner-safety test is built at runtime |
| Absolute local paths | `grep -rnE "[A-Za-z]:[\\/](Users\|Program Files)\|/Users/\|/home/[a-z]"` over shipped files, README, CHANGELOG, `.env.example`, `docs/`, `.sdlc/state.md`, `.sdlc/retry-log.md` | Shipped files, README, CHANGELOG, `.env.example`: 0 matches. `docs/code-review.md:17` and `docs/impl-plan.md:34` match only because they quote the search patterns (`C:\Users`, `/Users/`, `/home/`); they hold no real path |
| `.env` files | `ls -a`, `git ls-files` | Only `.env.example` exists and is tracked; it holds the placeholder `JIRA_PERSONAL_TOKEN=your-jira-personal-access-token-here` and no real value |
| `.gitignore` coverage | `git check-ignore -v` | `.env`, `.env.local` (`.env.*`), `.tmp-browser-run`, `.sdlc/logs` ignored. `node_modules/` is listed in `.gitignore` (line 4) |
| Dependency audit | `package.json` has no `dependencies` or `devDependencies`; no `node_modules/` and no lock file | `npm audit` is not applicable: there is no dependency tree to audit and nothing is installed. Test and runner code use only the Node standard library. Recorded as a statement, not a run |
| Network and storage in shipped code | source-guard tests (see NFR-2) and browser `NFR-2-NO-STORAGE` | PASS |
| Stray files | `.tmp-browser-run/` was created empty by the runner-safety tests during `node --test`; removed after the final run (`ls -a` shows none). `/tmp` scratch output is outside the repository | Clean |

#### Docs-sync Check

| Check | Result | Evidence |
|-------|--------|----------|
| Messages in docs equal code constants | PASS | NFR-10 test; docs/requirements.md section 5 equals `salary.js` `MESSAGES` |
| README commands exist and run | PASS | `node --test`, `node run-salary-browser.js "<browser-executable>"`, `node --test .claude/hooks/`, `node scripts/validate-sdlc-config.mjs` all ran as written |
| README and traceability test counts match this run | MISMATCH (Mechanical, expected) | README lines 67 and 80 and docs/traceability.md section 8 state 501 tests (500 pass, 1 skipped). The run now shows 516 (515 pass, 1 skipped) because this stage added 15 tests. Owner: docs-sync. Browser counts (127 and 131) still match |
| docs/traceability.md still says `docs/verification-report.md` does not exist | MISMATCH (Mechanical, expected) | Resolved by this file; owner: docs-sync |
| FR and NFR ids in requirements.md all appear in traceability.md | PASS | traceability.md section 1 has 34 rows (FR-1 to FR-22, NFR-1 to NFR-12) |

These two mismatches are documentation updates caused by this stage. They do not contradict the code and do not affect the status. I did not edit README or docs/traceability.md (not my files).

#### Limitations and Accepted Decisions (not defects)

Earlier human decisions, as recorded in `.sdlc/state.md`: DR-19 option B at G3 (Enter and Tab verified structurally plus `requestSubmit()`, real keyboard manual or not run; NFR-8 timing measured in Node); the partial-coverage hand-over at G5 (P3) (NFR-6 Firefox and Safari not automated, NFR-8 timing in Node, FR-20 child-process test skipped on Windows with the de-DE browser run as evidence, NFR-5 Space on the button structural or manual); CR-1 to CR-13 at G6. Gate G7 was approved by the human on 2026-12-22 with the limitations below accepted as listed (items 1 to 8). The manual checks M1 to M10 remain NOT RUN by any agent and are for the human to perform. No separate G7 exception exists beyond these accepted limitations. The tag on each item says what was accepted earlier.

1. NFR-6: Firefox and Safari were not run (assumption A-8, RK-7). Only Chrome 159.0.8154.112 and Edge 159.0.4402.72 were run. Accepted earlier at G1 (A-8) and in the G5 (P3) hand-over; accepted at G7 (2026-12-22).
2. NFR-6, FR-17, NFR-5: real keyboard Enter and Tab were not run; they are manual (impl-plan section 6.1). The browser suite proves the structure, `requestSubmit()` and `defaultPrevented`, not physical key presses. Accepted earlier: DR-19 option B at G3 and the G5 (P3) hand-over; accepted at G7 (2026-12-22).
3. NFR-5: Space on the button is structural only (a native `button type="submit"`); screen-reader announcement is manual (RK-4). The Space-on-button part was handed over at G5 (P3); the screen-reader part was not separately accepted before G7. Accepted at G7 (2026-12-22).
4. NFR-8: the under-100 ms timing was measured in Node (`tests/salary.timing.test.js`), not in Chrome from click to DOM update. Accepted earlier: DR-19 option B at G3 and the G5 (P3) hand-over; accepted at G7 (2026-12-22).
5. FR-20: the child-process German-locale test in `tests/salary.format.test.js` is skipped on this Windows machine because `LANG` and `LC_ALL` do not change the locale. The de-DE browser run (131 of 131, locale applied, on Chrome and Edge) is the evidence. Accepted earlier in the G5 (P3) hand-over; accepted at G7 (2026-12-22). fr-FR was not run (optional); accepted at G7 (2026-12-22).
6. Code-review notes: CR-1 to CR-6 (Minor) and CR-7 to CR-13 (Suggestion), detail in docs/code-review.md. Accepted at G6 as known limitations, not fixed. In particular: CR-1 the Windows absolute-path regex in the runner-safety test does not match backslash paths, and `SENSITIVE_STRINGS` still covers today's output; CR-2 a test reads the real `.tmp-browser-run/` listing; CR-3 the browser suite has no top-level `catch`; CR-4 the runner timeout kill may wait on an inherited pipe; CR-5 empty `.error` and `.result` boxes are visible by CSS reading; CR-6 the SC table is duplicated in two files. I did not re-assess these; no failure of this stage traces to them.
7. No coverage tool is configured (`Not Found: coverage tool`). Not covered by any earlier decision; accepted at G7 (2026-12-22).
8. The manual checks M1 to M10 below were not run by any agent; G7 (2026-12-22) accepted this limitation, and the checks are for the human to perform.

#### Manual Checks for the Human (NOT RUN by the agent)

Open `index.html` from the file system in a desktop browser and confirm each item. Status of every row: NOT RUN.

| # | Check | Expected | Status |
|---|-------|----------|--------|
| M1 | Page loads | Heading, labelled "Monthly Salary" field, "Calculate Annual Salary" button, no result and no error visible | NOT RUN |
| M2 | TC01 25,000.00, TC02 10,000, TC03 1, TC04 0.01, TC05 1,000,000.00, TC12 5000.50 | 300,000.00, 120,000.00, 12.00, 0.12, 12,000,000.00, 60,006.00 | NOT RUN |
| M3 | TC06 0, TC07 -5000, TC08 1,000,000.01, TC09 abc, TC10 empty, TC11 25000.123 | Message beside the field: greater than 0, greater than 0, cannot exceed 1,000,000.00, valid numeric, required, two decimal places; no result | NOT RUN |
| M4 | Valid, then invalid, then valid | Result clears on the invalid submit; error disappears and the new result shows on the next valid submit | NOT RUN |
| M5 | Keyboard: Tab from the page start | Focus goes to the field, then to the button | NOT RUN |
| M6 | Keyboard: press Enter in the field with `1` | `12.00` shows and the page does not reload | NOT RUN |
| M7 | Keyboard: focus the button, press Space | Calculation runs | NOT RUN |
| M8 | Appearance | Error and result are readable and clearly distinct from the field; no empty coloured band before the first submit (see CR-5) | NOT RUN |
| M9 | Optional: Firefox and Safari run of M1 to M7 | Same results | NOT RUN |
| M10 | Optional: screen reader | The error is announced when it appears | NOT RUN |

#### Defects Found

| ID | Severity | Description | Repro | Suggested owner |
|----|----------|-------------|-------|-----------------|
| None | - | No test failed and no output differed from the story. The only findings are the two documentation count mismatches in "Docs-sync Check", which this stage caused | `node --test` | docs-sync (README and traceability counts) |

#### Not Verified / Limitations

- Everything under "Limitations and Accepted Decisions" and "Manual Checks for the Human".
- Browser run duration was not captured.
- Coverage percentage: Not Found: coverage tool.
- Visual rendering (CSS appearance, CR-5) was not rendered or inspected by me.
- I did not re-run the optional fr-FR browser run.
- This stage did not push, merge or commit anything.


---

## 8. Traceability matrix

Source: `docs/traceability.md`

### Traceability Matrix — Annual Salary Calculator

Based on: docs/requirements.md (Version 1, Approved), docs/architecture.md (Version 2, Approved), docs/design-review.md (Version 2, Round 1 and Round 2), docs/impl-plan.md (Version 1, Approved, tasks T-01 to T-28), docs/verification-report.md (Version 1, status PASS), user-story/user-story.txt (JIRA EPMCDMETST-80185)   Version: 11   Status: Draft

Scope: stage 7 complete (verification, status PASS; `docs/verification-report.md` exists). Version 11 is the final-scope docs-sync pass before stage 8 (DR statuses re-read from `docs/design-review.md`; `CLAUDE_PROJECT_DIR` closed). The verifier added `tests/salary.story-acceptance.test.js` (15 tests: story TC01 to TC12 and AC01, AC02, AC11, AC12). Stage 6 (code review, verdict Approve with notes; findings CR-1 to CR-6 are listed in section 9, none fixed) is unchanged. Task status is unchanged: all 28 tasks in docs/impl-plan.md v1 are Done (P0 T-01 to T-10, P1 T-11 to T-21, P2 T-22 to T-26, P3 T-27 and T-28). The P3 evidence run (T-27) and the final scrub (T-28) are recorded in section 8. No task is Todo. The Test column lists the test files in `tests/` and the browser suite `salary-browser-suite.js` as they exist now. The Code file column is unchanged from version 7. Rebuild this file at each docs-sync run.

Status legend (section 1): `Covered` = an automated test exists for every criterion the requirement names, in the layer named. `Partly covered` = at least one named criterion or layer is manual, not run, or skipped; the gap is named in the cell. `Pending` = no test yet. The Chrome and Edge evidence run (T-27, Done) is recorded in section 8.

`Not Found` in a Test cell means the test does not exist yet. Pending tasks are named in the cell.

#### 1. Requirement matrix

Source values: `Story` = traced to a story item in requirements.md §3.2; `Derived (A-n)` = default from assumption A-n; `Added` = added by the analyst, no story item (§3.2 "Added by analyst" rows).

Scenario candidates come from requirements.md §3.1 (candidate tests). Scenario ids in the Test column are the ids that appear in the test names or rows: `tests/salary.validate.test.js` rows are tagged with requirement ids in their labels, and the browser suite rows use the same SC ids. Section 6 gives the layer for every scenario.

Architecture column: component names and section numbers from docs/architecture.md v2 §12 (names as used in §4).

Plan task column: task ids exactly as listed in docs/impl-plan.md §7. §7 and the task "Covers" column agree for all 34 requirements.

Design review column: DR findings from docs/design-review.md that touch the requirement. Status values follow docs/design-review.md. Where design-review.md shows `Resolved` with a human confirmation at G3 or G4, that is shown. Plan constraints (impl-plan v1) are noted with their task ids.

DoD (story) covers FR-1 to FR-22 and NFR-7; it is not repeated per row.

| Requirement ID | Source | Story item(s) | Scenario candidates | Architecture component (architecture v2) | Planned test file(s) (arch §9, §12; plan additions marked) | Plan task(s) (impl-plan v1 §7) | Code file(s) | Test(s) (version 11) | Design review (DR) | Status |
|----|----|----|----|----|----|----|----|----|----|----|
| FR-1 | Story | FR01; AC01; steps 1-9 | Not Found | `index.html` (label bound to input, §6); `salary-browser-suite.js` (§9, §12); `tests/salary.source-guard.test.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.story-acceptance.test.js` (`AC01 AC02 index.html shows one Monthly Salary input and one Calculate Annual Salary button`); `tests/salary.source-guard.test.js` (`FR-1 the label is bound to the input by id and reads exactly "Monthly Salary"`; `FR-1 FR-2 document structure: one title, one main, one h1 different from the button label`; `FR-1 FR-2 NFR-5 the input precedes the button in document order`); `salary-browser-suite.js` check `FR-1-LABELLED-INPUT`. Scenario ids: none (no SC id cites FR-1). | No DR finding | Covered |
| FR-2 | Story | FR02; AC02; steps 1-9 | Not Found | `index.html` (submit button, §6); `salary-browser-suite.js` (§9, §12); `tests/salary.source-guard.test.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.story-acceptance.test.js` (`AC01 AC02 index.html shows one Monthly Salary input and one Calculate Annual Salary button`); `tests/salary.source-guard.test.js` (`FR-2 FR-17 exactly one submit control labelled "Calculate Annual Salary"`; `FR-1 FR-2 document structure ...`); `salary-browser-suite.js` check `FR-2-BUTTON`. Scenario ids: none. | DR-16 (Resolved; heading text differs from button label) | Covered |
| FR-3 | Story | FR03; steps 1-9 | Not Found | `index.html` (`type="text"`, no `maxlength`, no `pattern`; §2 T8, §12); `salary-browser-suite.js` | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-17, T-19 | `index.html` (T-03) | `tests/salary.source-guard.test.js` (`FR-3 NFR-2 NFR-5 the input is type text without maxlength, pattern, required, name or tabindex`); `salary-browser-suite.js` check `FR-3-TEXT-STAYS` (`abc` and `25,000.00` typed and kept). Scenario ids: none. | No DR finding | Covered |
| FR-4 | Story | FR04; AC03; TC01; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`calculateAnnualSalary`) (§4.1, §12) | `tests/salary.validate.test.js` | T-07, T-13, T-19 | `salary.js` (`calculateAnnualSalary`, T-07) | `tests/salary.story-acceptance.test.js` (`TC01` story test case "25,000.00" gives "300,000.00"); `tests/salary.validate.test.js` (SC rows tagged FR-4: SC-01, SC-09, SC-40 row `0.01`; all SC-01 to SC-69 rows via `calculateAnnualSalary`; `FR-16 exact decimal product ...`). `salary-browser-suite.js` rows SC-01 to SC-19, SC-40-3, SC-41-1, SC-42 to SC-46, SC-48-1, SC-48-2, SC-49-1, SC-67, and SC-78-REQUEST-SUBMIT (`1` gives `12.00`). Scenario ids: SC-01 to SC-19, SC-40, SC-42 to SC-46, SC-48, SC-49, SC-67, SC-78. | DR-18 (formatCents precision gaps, Resolved) | Covered |
| FR-5 | Story | FR05; AC04; AC05; TC01, TC02, TC03; steps 1-9 | SC-01 to SC-19, SC-40 to SC-46, SC-48, SC-49, SC-67, SC-71, SC-73, SC-78 | `SalaryCalculator` (`formatCents`) (§4.1, §12) | `tests/salary.format.test.js` | T-07, T-14, T-19 | `salary.js` (`formatCents`, T-07) | `tests/salary.story-acceptance.test.js` (`TC01` to `TC05` and `TC12` story results, each with the two-decimal pattern check); `tests/salary.format.test.js` (`FR-5 formatCents(...) is ...` cases; `FR-5 formatCents pads small values to at least three digits`; `FR-5 FR-16 grouping thresholds through calculateAnnualSalary at 3, 4, 7 and 8 whole digits`; `FR-5 every result has exactly two decimals, no leading comma and no currency symbol`; `FR-5 a sweep of cents values 1 to 5,000 always matches the result pattern`; `FR-5 formatCents uses a comma for thousands and a full stop for decimals only`). `tests/salary.validate.test.js` rows tagged FR-5: SC-01, SC-02, SC-03, SC-14, SC-16, SC-18, SC-42. Browser rows as FR-4. Scenario ids: SC-01, SC-02, SC-03, SC-14, SC-16, SC-18, SC-42. | DR-18 (Resolved) | Covered |
| FR-6 | Story | FR06; VR01; AC06; TC10; message "Monthly Salary is required." | SC-24, SC-39, SC-50 | `SalaryCalculator` step 1 (`MESSAGES.REQUIRED`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (`validateMonthlySalary` step 1, T-06) | `tests/salary.story-acceptance.test.js` (`TC10` story test case "" gives "Monthly Salary is required."); `tests/salary.validate.test.js` (SC-24, SC-39, SC-50 tagged FR-6; `SC-24 FR-6 null and undefined are REQUIRED`); `tests/salary.page.test.js` (`SC-24 FR-6 an empty submit shows the required message`); `salary-browser-suite.js` rows SC-24, SC-39, SC-50. Scenario ids: SC-24, SC-39, SC-50. | No DR finding | Covered |
| FR-7 | Story | FR06; VR04; VR06; AC09; TC09; message "Please enter a valid numeric salary." | SC-23, SC-48, SC-51 to SC-64, SC-68, SC-69 | `SalaryCalculator` step 2 (`MESSAGES.NOT_NUMERIC`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 2, T-06) | `tests/salary.story-acceptance.test.js` (`TC09` story test case "abc" gives the numeric message); `tests/salary.validate.test.js` (SC rows tagged FR-7: SC-23, SC-51 to SC-64, SC-68; SC-69 rows via `validateMonthlySalary`); `salary-browser-suite.js` rows for the same ids (expected message). Scenario ids: SC-23, SC-48, SC-51 to SC-64, SC-68, SC-69. | No DR finding | Covered |
| FR-8 | Story | FR06; VR05; AC10; TC11; message "Monthly Salary cannot have more than two decimal places." | SC-25, SC-31, SC-33, SC-37, SC-40, SC-41, SC-43, SC-49, SC-66 | `SalaryCalculator` step 3 (`MESSAGES.TOO_MANY_DECIMALS`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 3, T-06) | `tests/salary.story-acceptance.test.js` (`TC11` story test case "25000.123" gives the two-decimal message); `tests/salary.validate.test.js` (SC-25, SC-31, SC-37, SC-40 `0.001`, SC-41 `1000000.001`, SC-43 `5000.500`, SC-49 `1,000.000` tagged FR-8); `salary-browser-suite.js` rows for the same ids. Scenario ids: SC-25, SC-31, SC-37, SC-40, SC-41, SC-43, SC-49. SC-33 and SC-66 are D outcomes tagged FR-12. | No DR finding | Covered |
| FR-9 | Story | FR06; VR02; VR06; AC07; TC06; TC07; message "Monthly Salary must be greater than 0." | SC-20, SC-21, SC-26, SC-27, SC-28, SC-32, SC-34, SC-38, SC-40, SC-65, SC-72 | `SalaryCalculator` step 4 (`MESSAGES.NOT_POSITIVE`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 4, T-06) | `tests/salary.story-acceptance.test.js` (`TC06` "0" and `TC07` "-5000" give the greater-than-0 message); `tests/salary.validate.test.js` (SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-40 `0`, SC-65 tagged FR-9); `salary-browser-suite.js` rows for the same ids; SC-72 in section 6 (browser and page). Scenario ids: SC-20, SC-21, SC-26, SC-27, SC-28, SC-34, SC-38, SC-40, SC-65, SC-72. | No DR finding | Covered |
| FR-10 | Story | FR06; VR03; AC08; TC05; TC08; message "Monthly Salary cannot exceed 1,000,000.00." | SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45, SC-47 | `SalaryCalculator` step 5 (`MESSAGES.TOO_LARGE`, `MAX_MONTHLY_CENTS`) (§4.1, §6, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (step 5, T-06) | `tests/salary.story-acceptance.test.js` (`TC05` "1,000,000.00" gives the story result; `TC08` "1,000,000.01" gives the maximum message); `tests/salary.validate.test.js` (SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45 tagged FR-10); `tests/salary.validate.test.js` `FR-16 boundary values around the maximum ...`; `salary-browser-suite.js` rows for the same ids, SC-47 included. Scenario ids: SC-05, SC-07, SC-22, SC-29, SC-30, SC-35, SC-36, SC-41, SC-45, SC-47. | No DR finding | Covered |
| FR-11 | Story | FR03; VR04; VR06; AC09 | SC-01, SC-02, SC-05, SC-09, SC-10, SC-11, SC-12, SC-17, SC-19, SC-27, SC-34, SC-38, SC-39, SC-46, SC-48, SC-49, SC-50 to SC-63, SC-65, SC-67, SC-68, SC-69 | `SalaryCalculator` (`SYNTAX` regex, step 2) (§2 T4, §4.1, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (`SYNTAX`, T-06) | `tests/salary.story-acceptance.test.js` (`TC01` "25,000.00" and `TC02` "10,000" give the story results); `tests/salary.validate.test.js` (SC rows tagged FR-11: SC-01, SC-02, SC-10, SC-11, SC-12, SC-17, SC-19, SC-46, SC-48, SC-67, SC-69; syntax rows SC-50 to SC-63 and SC-68 through the FR-7 tag); `salary-browser-suite.js` rows for the same ids. Scenario ids: SC-01, SC-02, SC-10, SC-11, SC-12, SC-17, SC-19, SC-46, SC-48, SC-50 to SC-63, SC-67, SC-68, SC-69. | No DR finding | Covered |
| FR-12 | Derived (A-10) | FR06 (rule precedence) | SC-32, SC-33, SC-40, SC-41, SC-61, SC-66 | `SalaryCalculator` (ordered steps 1 to 5, first failure wins) (§4.1, §12) | `tests/salary.validate.test.js` | T-06, T-13, T-19 | `salary.js` (ordered steps, T-06) | `tests/salary.validate.test.js` (`FR-12 precedence ...` cases for `-5000.123`, `0.001`, `-abc`, `1000000.001`, `-1000000.01`, `-0.001`; SC-32, SC-33, SC-61, SC-66 tagged FR-12); `salary-browser-suite.js` rows SC-32, SC-33, SC-61-3, SC-66. Scenario ids: SC-32, SC-33, SC-61, SC-66. | No DR finding | Covered |
| FR-13 | Story | FR06; VR07; steps 1-9 | Not Found | `index.html` (`#salary-error` is the next sibling of the input, §6); `styles.css` (§4); `SalaryPage` (§4.2, §12) | `salary-browser-suite.js`; `tests/salary.source-guard.test.js`; `tests/salary.page.test.js` | T-03, T-04, T-08, T-17, T-20 | `index.html` (T-03); `styles.css` (T-04); `salary.js` (`SalaryPage`, T-08) | `tests/salary.source-guard.test.js` (`FR-13 the error element directly follows the input and nothing focusable lies between`); `tests/salary.assets.test.js` (`NFR-11 FR-13 the invalid look is keyed to aria-invalid and the error element is not hidden with display none`); `salary-browser-suite.js` check `FR-13-ADJACENT`. Scenario ids: none. | DR-14 (result and error area ids, Resolved) | Covered |
| FR-14 | Story | FR07; AC11; steps 1-9 | SC-70 | `SalaryPage` (`render`, failure branch) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` failure branch, T-08) | `tests/salary.story-acceptance.test.js` (`AC11 invalid input clears a previously calculated annual salary`); `tests/salary.page.test.js` (`SC-70 FR-14 a failure after a success empties the result and shows the error`); `salary-browser-suite.js` row SC-70. Scenario ids: SC-70. | DR-14, DR-15 (Resolved) | Covered |
| FR-15 | Story | FR08; AC12; steps 1-9 | SC-71 | `SalaryPage` (`render`, success branch) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` success branch, T-08) | `tests/salary.story-acceptance.test.js` (`AC12 valid input removes the previous error and shows the annual salary`); `tests/salary.page.test.js` (`SC-71 FR-15 a success after a failure removes the error and aria-invalid`); `salary-browser-suite.js` row SC-71. Scenario ids: SC-71. | DR-14, DR-15 (Resolved) | Covered |
| FR-16 | Story | FR04; AC03; TC04; TC12 | SC-04, SC-06, SC-08, SC-13, SC-15 | `SalaryCalculator` (integer cents, string formatting) (§2 T3, T6; §4.1, §12) | `tests/salary.validate.test.js`; `tests/salary.source-guard.test.js` | T-07, T-13, T-14, T-16, T-19 | `salary.js` (integer cents, `formatCents`, T-07) | `tests/salary.story-acceptance.test.js` (`TC04` "0.01" gives "0.12"; `TC12` "5000.50" gives "60,006.00"); `tests/salary.validate.test.js` (SC-04, SC-06, SC-08, SC-13 four rows, SC-15, SC-17, SC-44 tagged FR-16; `FR-16 exact decimal product of ... and 12 is ...` for seven pairs; `FR-16 exhaustive cents sweep 1 to 2,000 matches the BigInt oracle`; `FR-16 boundary values around the maximum keep cents safe ...`); `tests/salary.source-guard.test.js` (`FR-16` token tests for `parseFloat`, `toFixed`, `Math.round` in `salary.js` and `index.html`); `salary-browser-suite.js` rows SC-04, SC-06, SC-08, SC-13-1 to SC-13-4, SC-15, SC-17, SC-44. Scenario ids: SC-04, SC-06, SC-08, SC-13, SC-15, SC-17, SC-44. | DR-9 (`Number.isSafeInteger` invariant, Resolved); DR-18 (Resolved) | Covered |
| FR-17 | Derived (A-11) | none (story says "click" only) | SC-78 | `index.html` (form with submit button, §6); `SalaryPage` (single `submit` listener, §4.2); structural checks and `requestSubmit()` (T15, §9) | `salary-browser-suite.js`; `tests/salary.page.test.js`; `tests/salary.source-guard.test.js` | T-03, T-08, T-15, T-16, T-17, T-21 | `index.html` (T-03); `salary.js` (submit listener, T-08) | `tests/salary.page.test.js` (`FR-17 preventDefault is called on every submit, valid or invalid`; `FR-17 T15 exactly one submit listener and no key or input listeners`); `tests/salary.source-guard.test.js` (`FR-17 the form is a novalidate form with the id the script looks up`; keydown, keypress and keyup token tests tagged `FR-17 T15`); `salary-browser-suite.js` rows SC-78-STRUCTURE, SC-78-REQUEST-SUBMIT, SC-78-DEFAULT-PREVENTED. Scenario ids: SC-78 (structural and `requestSubmit()` forms only). Real keyboard Enter is Not Found as an automated test; it is a manual check (impl-plan §6.1). | DR-2 (Resolved, human-confirmed at G3); DR-5 (Resolved); DR-19 (High, Resolved: option B, human decision at G3); DR-20 (Closed at Stage 5 in design-review.md; `defaultPrevented` check present in SC-78-DEFAULT-PREVENTED) | Partly covered: real Enter key is manual (DR-19 option B) |
| FR-18 | Derived (A-12) | none (story silent on field content) | SC-77 | `SalaryPage` (reads the input, never writes it) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`mount` reads input, T-08) | `tests/salary.page.test.js` (`SC-77 FR-18 the input value is never assigned and focus is never moved`); `salary-browser-suite.js` row SC-77 and check `FR-3-TEXT-STAYS`. Scenario ids: SC-77. | DR-5 (Resolved; reload would lose typed text) | Covered |
| FR-19 | Story | steps 1-9 | SC-75 | `index.html` (empty `#salary-error` and `#annual-salary`, hidden label; §6); `SalaryPage` (no render at mount) (§12) | `salary-browser-suite.js`; `tests/salary.source-guard.test.js` | T-03, T-08, T-15, T-17, T-20 | `index.html` (T-03); `salary.js` (no render at mount, T-08) | `tests/salary.page.test.js` (`SC-75 FR-19 mount renders nothing: no text writes, no attributes, label untouched`); `tests/salary.source-guard.test.js` (`FR-19 the error and result areas are empty and the result label is hidden in the markup`); `salary-browser-suite.js` row SC-75. Scenario ids: SC-75. | DR-14 (Resolved) | Covered (see CR-5, section 9; accepted at G6) |
| FR-20 | Added (locale; supports FR05) | FR05 | Not Found | `SalaryCalculator` (no locale APIs, manual grouping; §4.1, §12); `run-salary-browser.js` (`de-DE` run; §9) | `tests/salary.format.test.js`; `tests/salary.source-guard.test.js`; `salary-browser-suite.js`; `run-salary-browser.js` | T-07, T-10, T-11, T-16, T-24, T-25, T-27 | `salary.js` (no locale APIs, T-07); `run-salary-browser.js` (`de-DE` option, T-10 spike) | `tests/salary.source-guard.test.js` (`FR-20 salary.js reads no locale, window or navigator state`; `Intl` and `toLocaleString` tokens tagged FR-20 in `salary.js` and `index.html`); `tests/salary.validate.test.js` (SC-58 tagged `FR-7 FR-20`); `tests/salary.format.test.js` (`FR-20 the child-process harness returns the calculator output for fixed inputs`, runs; `FR-20 output is identical under a German locale environment (skipped when the locale did not change)`, SKIPPED on the Windows machine used for stage 5 P2 because `LANG` and `LC_ALL` do not change the locale; supporting only, T-25). Browser: `salary-browser-suite.js` check `LOCALE-NOT-APPLIED` and rows `FR-20-LOCALE-25000`, `FR-20-LOCALE-1000000`, `FR-20-LOCALE-ONE-CENT`, which run only in the `de-DE` run after the precondition passes. The `de-DE` run passed on Chrome and Edge (stage 5 P2 run, 131 checks). This browser run is the locale evidence. Scenario ids: SC-58 (Node); browser rows in the `de-DE` run. T-27 evidence record: section 8 (Done). fr-FR browser run: not run (optional, U4). | DR-9 (Resolved, child-process check is supporting only); DR-23 (Medium, Closed at Stage 5 in design-review.md; precondition present in the suite, T-24 Done) | Partly covered: fr-FR not run (optional, U4); child-process locale test skipped on this Windows machine (supporting only); de-DE browser run recorded in section 8 |
| FR-21 | Added (repeat submission) | none | SC-74 | `SalaryPage` (idempotent `render` that replaces text) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (idempotent `render`, T-08) | `tests/salary.page.test.js` (`SC-74 FR-21 three identical failures leave exactly one message`; `SC-74 FR-21 three identical successes leave exactly one result`); `salary-browser-suite.js` rows SC-74-ERROR, SC-74-RESULT. Scenario ids: SC-74. Repeated-error announcement to assistive technology is Not Found (manual, RK-4, impl-plan §6.1). | DR-11 (RK-4 accepted risk); DR-15 (Resolved) | Covered (announcement is manual) |
| FR-22 | Added (consecutive submissions) | none | SC-72, SC-73 | `SalaryPage` (`render` overwrites all outputs) (§4.2, §12) | `tests/salary.page.test.js`; `salary-browser-suite.js` | T-08, T-15, T-20 | `salary.js` (`render` overwrites outputs, T-08) | `tests/salary.page.test.js` (`SC-72 FR-22 a second different failure shows only the latest message`; `SC-73 FR-22 a second different success shows only the latest result`; `SC-72 FR-22 failure then success then failure shows only the last outcome`); `salary-browser-suite.js` rows SC-72, SC-73. Scenario ids: SC-72, SC-73. | DR-15 (Resolved) | Covered |
| NFR-1 | Added (security) | none | SC-64 | `SalaryPage` (`textContent` only; §8); `salary-browser-suite.js` (SC-64); source guard (§9, §12) | `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-08, T-15, T-16, T-23 | `salary.js` (`textContent` only, T-08) | `tests/salary.source-guard.test.js` (`innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` tokens tagged NFR-1 in `salary.js` and `index.html`; self-tests); `tests/salary.validate.test.js` (`SC-64 FR-7 NFR-1 NFR-3` via both calculator functions); `salary-browser-suite.js` row SC-64 (`NOT_NUMERIC` message) and check `SC-64-NO-INJECTION` (`<script>alert(1)</script>` gives the `NOT_NUMERIC` message, adds 0 child elements to the result and error areas, adds no script element, does not call `alert` and adds no `window` key). Scenario ids: SC-64. | DR-12 (Resolved, source guard tokens) | Covered |
| NFR-2 | Added (security, privacy) | none | Not Found | `SalaryPage`; `index.html` (no `name`, no external URL, CSP meta tag; T13); `salary-browser-suite.js` (storage and resource checks) (§8, §12) | `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-03, T-08, T-16, T-17, T-23 | `index.html` (T-03); `salary.js` (T-08) | `tests/salary.source-guard.test.js` (`NFR-2 the CSP meta contains exactly the four directives and no script-src, style-src or default-src`; `FR-3 NFR-2 NFR-5 ...`; `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`, `WebSocket`, `sendBeacon`, `fetch` and `XMLHttpRequest` token tests); `salary-browser-suite.js` check `NFR-2-NO-STORAGE` (`localStorage` and `sessionStorage` have length 0 and `document.cookie` is empty after three submits). Supporting only: check `NFR-2-RESOURCES-SUPPORTING` (no new `performance.getEntriesByType('resource')` entry after submits); the CSP `connect-src 'none'` masks it, so the source guard is the network evidence. Scenario ids: none. | DR-10 (Resolved, human-confirmed at G3); DR-20 (Closed at Stage 5; source guard is the network evidence) | Covered (resource check is supporting only) |
| NFR-3 | Added (security) | none | SC-01 to SC-78 (per NFR-3 target text) | `SalaryCalculator` (total function, validation at one boundary) (§4.1, §7, §12) | `tests/salary.validate.test.js`; `salary-browser-suite.js` (exception capture, DR-22) | T-06, T-07, T-12, T-13, T-23 | `salary.js` (T-06, T-07) | `tests/salary.validate.test.js` (`NFR-3 the table holds at least 30 invalid and 10 valid inputs`; `NFR-3 invalid input ... does not throw` and `NFR-3 valid input ... does not throw` cases; `NFR-3 an object whose conversion methods throw is rejected without calling them`; `NFR-3 the validation never returns a code without a message`; `SC-30 SC-35 SC-47 NFR-9 ...`); `tests/salary.page.test.js` (`DR-5 NFR-3 mount on an empty page does not throw and returns false`); `salary-browser-suite.js` check `RUN-ERRORS` (window `error`, `securitypolicyviolation` and `console.error` capture across the whole run, T-12) and check `NFR-3-HOSTILE-INPUT-NO-ERRORS` (rows SC-24, SC-30, SC-47, SC-50 and SC-64 each give their expected outcome, and the captured error count does not change across them, T-23). Scenario ids: SC-24, SC-30, SC-47, SC-50, SC-64 (browser check). | DR-22 (Medium, Closed at Stage 5 in design-review.md; capture (T-12) and per-id checks (T-23) implemented) | Covered |
| NFR-4 | Added (repository constraint, section 7) | none | Not Found | `index.html`; `styles.css`; `salary.js` as classic script (T1); `package.json` (no dependencies, T14); §10 | `tests/salary.source-guard.test.js`; `tests/salary.assets.test.js`; `package.json` contract check | T-01, T-03, T-04, T-05, T-16, T-17, T-28 | `index.html` (T-03); `styles.css` (T-04); `salary.js` (T-05); `package.json` (T-01) | `tests/salary.source-guard.test.js` (`NFR-4 <file> contains no http:// or https:// URL`; `NFR-4 <file> contains no @import and no external url(...)`; `NFR-4 salary.js is the last element in body and the only script`; `NFR-4 NFR-7 package.json matches the contract ...`; `NFR-4 guard self-test` cases); `tests/salary.page.test.js` (`NFR-4 requiring salary.js in Node touches no global and has no side effect`). Browser runs load the page from the file system (`run-salary-browser.js`, file URL). Scenario ids: none. | DR-6 (Resolved, human-confirmed at G3); DR-10 (Resolved, human-confirmed at G3) | Covered |
| NFR-5 | Story | VR07 | Not Found | `index.html` (label, `aria-describedby`, `role="alert"`, title, heading, tab order; §6); `SalaryPage` (`aria-invalid` set and removed) (§4.2, §12) | `tests/salary.page.test.js`; `tests/salary.source-guard.test.js`; `salary-browser-suite.js` | T-03, T-08, T-15, T-17, T-20, T-21 | `index.html` (T-03); `salary.js` (`aria-invalid` set and removed, T-08) | `tests/salary.page.test.js` (`NFR-5 aria-invalid is "true" only while an error is shown`; `FR-17 T15 exactly one submit listener ...`); `tests/salary.source-guard.test.js` (`NFR-5 aria wiring: describedby, role alert, labelledby`; `FR-3 NFR-2 NFR-5 ...`; `FR-1 FR-2 NFR-5 ...`); `tests/salary.assets.test.js` (`NFR-11 FR-13 ...`); `salary-browser-suite.js` checks `NFR-5-ARIA` and `FR-13-ADJACENT`. Scenario ids: none cite NFR-5 (candidates Not Found). Manual: Space on the button and screen-reader announcement (U2, impl-plan §6.1, RK-4). | DR-2 (Enter and Tab manual, Resolved, human-confirmed at G3); DR-11 (Resolved); DR-16 (Resolved) | Partly covered: Space and screen reader are manual |
| NFR-6 | Derived (A-8) | none (story silent on browsers) | SC-01 to SC-78 (per NFR-6 target text) | `run-salary-browser.js`; `salary-browser-suite.js` (§9, §12; RK-13, T15) | `run-salary-browser.js`; `salary-browser-suite.js` | T-10, T-11, T-12, T-19, T-20, T-21, T-23, T-24, T-26, T-27 | `run-salary-browser.js` (T-10 spike, T-11 full runner); `salary-browser-suite.js` (T-12, T-19 to T-21, T-23, T-24) | `salary-browser-suite.js`: the scenario table rows (SC-01 to SC-69 with sub-ids) and 23 check rows: `MOUNT-OK`, `SC-75`, `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS`, `SC-70`, `SC-71`, `SC-72`, `SC-73`, `SC-74-ERROR`, `SC-74-RESULT`, `SC-76`, `SC-77`, `FR-13-ADJACENT`, `NFR-5-ARIA`, `SC-78-STRUCTURE`, `SC-78-REQUEST-SUBMIT`, `SC-78-DEFAULT-PREVENTED`, `RUN-ERRORS`, `SC-64-NO-INJECTION`, `NFR-2-NO-STORAGE`, `NFR-2-RESOURCES-SUPPORTING`, `NFR-3-HOSTILE-INPUT-NO-ERRORS`. Totals at version 7: 127 checks in the default run; 131 in the `de-DE` run, which adds `LOCALE-NOT-APPLIED` and the three `FR-20-LOCALE-*` rows. Not part of `node --test`. `tests/salary.runner-safety.test.js` (`nfr6_extract_result_accepts_one_valid_block`, `nfr6_extract_result_rejects_*`, `nfr6_runner_without_a_result_marker_exits_4_and_leaves_no_run_directory`). Scenario ids: SC-01 to SC-78. Chrome and Edge evidence run recorded in section 8 (T-27, Done). Firefox and Safari not run (A-8, RK-7); `docs/verification-report.md` (stage 7) records Firefox and Safari as NOT RUN and lists them as accepted limitations. | DR-1 (High, Resolved); DR-2 (Resolved, human-confirmed at G3); DR-4 (Resolved, human-confirmed at G3); DR-19 (High, Resolved: option B, human decision at G3); DR-21 (Closed at Stage 5 in design-review.md; containment and stale cleanup in T-09, T-11); DR-24 (Low, Accepted at Stage 5) | Partly covered: Chrome and Edge recorded (section 8); Firefox and Safari not run (A-8); DR-19 option B limits apply; see CR-2, CR-3, CR-4, CR-6 (section 9; accepted at G6) |
| NFR-7 | Story | Definition of Done | Not Found | `tests/*.test.js`; `salary-browser-suite.js`; `run-salary-browser.js`; `package.json` (`npm test`) (§9, §10, §12) | `tests/salary.validate.test.js`; `tests/salary.format.test.js`; `tests/salary.page.test.js`; `tests/salary.source-guard.test.js`; `tests/salary.assets.test.js`; `tests/salary.runner-safety.test.js` (plan addition); `tests/salary.timing.test.js` (plan addition, T-22) | T-01, T-02, T-09, T-10, T-11, T-12, T-17, T-18, T-19, T-20, T-22, T-26, T-27, T-28 | `package.json` (T-01) | Every FR and NFR has at least one test row in this matrix (section 1). Node files: `tests/salary.validate.test.js`, `tests/salary.story-acceptance.test.js` (stage 7), `tests/salary.format.test.js`, `tests/salary.page.test.js`, `tests/salary.source-guard.test.js`, `tests/salary.assets.test.js`, `tests/salary.runner-safety.test.js`, `tests/salary.timing.test.js`. Real-DOM: `salary-browser-suite.js` (T-19 to T-21, T-12, T-23). Node run at version 10 (stage 7 verifier run): 516 tests, 515 pass, 0 fail, 1 skipped (the FR-20 child-process test, T-25). Before stage 7: 501 tests, 500 pass, 1 skipped. Evidence run on Chrome and Edge recorded in section 8 (T-27, Done). Scenario ids: see section 6. | DR-6 (Resolved, human-confirmed at G3); DR-7 (Resolved); DR-8 (Resolved); DR-21 (Closed at Stage 5) and DR-24 (Accepted at Stage 5); DR-25 (Low, Accepted at G4: keep `>=20`) | Covered: T-27 and T-28 Done. The one skipped Node test (FR-20 child-process) is supporting only; the other FR-20 offline tests run |
| NFR-8 | Added (performance) | none | SC-47 | `SalaryCalculator` (linear regex, length check before conversion; §2 T4, T5; §4.1, §8, §12); Node timing (§9); `salary-browser-suite.js` (functional check only) | `tests/salary.validate.test.js` (timing, architecture §9 and §12); `tests/salary.timing.test.js` (plan T-22, plan addition); `tests/salary.assets.test.js`; `salary-browser-suite.js` | T-06, T-18, T-22 | `salary.js` (linear regex, length check, T-06) | `tests/salary.timing.test.js` (Node timing, DR-19 option B; T-22, Done): `NFR-8 NFR-9 a 10,000-digit input is rejected as too large in under 100 ms (best of five)`; `NFR-8 NFR-9 a 10,000-character input ending in a letter is rejected as not numeric in under 100 ms (regex linearity)`; `NFR-8 NFR-9 a 10,000-character comma-and-digit input with a trailing letter stays under 100 ms`. These three tests are the NFR-8 evidence. No Chrome click-to-DOM timing is measured. `tests/salary.assets.test.js` (`NFR-8 index.html, salary.js and styles.css together are under 100,000 bytes`); `tests/salary.validate.test.js` (SC-47 tagged `NFR-8 NFR-9`, functional `TOO_LARGE` outcome; no timing assertion in this file); `salary-browser-suite.js` row SC-47 (functional only, DR-3). Scenario ids: SC-47. | DR-3 (Resolved); DR-8 (Resolved); DR-19 (Resolved: option B, timing measured in Node) | Partly covered: Node timing only; no Chrome click-to-DOM timing (DR-19 option B; verification-report.md NFR-8 PARTIAL) |
| NFR-9 | Added (error handling) | none | SC-24, SC-30, SC-50, SC-64 | `SalaryCalculator` (total function; §7); source guard (no network or file API names; §9, §12) | `tests/salary.validate.test.js`; `tests/salary.source-guard.test.js`; `tests/salary.timing.test.js` (plan T-22, plan addition) | T-06, T-13, T-16, T-22, T-23 | `salary.js` (total function, T-06) | `tests/salary.validate.test.js` (`SC-30 SC-35 SC-47 NFR-9 a 400, 10,000 and 100,000 digit input gives TOO_LARGE without throwing`; SC-50 tagged `FR-6 NFR-9`; SC-47); `tests/salary.timing.test.js` (the three `NFR-8 NFR-9` tests, 10,000-character inputs under 100 ms); `tests/salary.source-guard.test.js` (`fetch`, `XMLHttpRequest`, `import()`, `require()` token tests tagged NFR-2 NFR-9 or NFR-4 NFR-9); `salary-browser-suite.js` rows SC-24, SC-30, SC-47, SC-50, SC-64, check `NFR-3-HOSTILE-INPUT-NO-ERRORS` (per-id outcome, 0 captured errors) and check `RUN-ERRORS`. Scenario ids: SC-24, SC-30, SC-47, SC-50, SC-64. | DR-22 (Medium, Closed at Stage 5 in design-review.md; capture T-12 and per-id checks T-23 implemented) | Covered |
| NFR-10 | Added (usability, exact text) | Expected Error Messages (exact text) | Not Found | `SalaryCalculator` (`MESSAGES`, single owner) (§4, §6, §12) | `tests/salary.validate.test.js` | T-05, T-13 | `salary.js` (`MESSAGES`, T-05) | `tests/salary.story-acceptance.test.js` (`TC06` to `TC11`: story message literals compared with `assert.equal`); `tests/salary.validate.test.js` (`NFR-10 the five messages equal the story text exactly (5 of 5)`; `NFR-10 MESSAGES, SalaryCalculator and SalaryPage are frozen`; `NFR-10 constants: maximum is 100,000,000 cents and the annual factor is 12`). Browser rows compare the expected message text. Scenario ids: none. | No DR finding | Covered |
| NFR-11 | Added (readability, WCAG 2.1 AA) | none | Not Found | `styles.css` (named colour custom properties with at least 4.5:1 contrast; §6 styles contract, §12); contrast ratio test | `tests/salary.assets.test.js` | T-04, T-18 | `styles.css` (T-04) | `tests/salary.assets.test.js` (`NFR-11 contrast function self-test` cases; `NFR-11 the .error and .result rules use the custom properties through var(...)`; `NFR-11 the error text on the error background has a contrast ratio of at least 4.5`; `NFR-11 the result text on the result background has a contrast ratio of at least 4.5`). Scenario ids: none. | DR-8 (Resolved) | Covered (see CR-5, section 9; accepted at G6) |
| NFR-12 | Added (security, outputs) | none | Not Found | `SalaryCalculator` (constant messages); `SalaryPage`; `run-salary-browser.js` (scrubbed output) (§7, §8, §12) | `tests/salary.source-guard.test.js`; `tests/salary.runner-safety.test.js` (plan addition) | T-02, T-08, T-09, T-10, T-11, T-15, T-16, T-26, T-28 | `.gitignore` (T-02); `run-salary-browser.js` (containment helper, T-09); `salary.js` (T-05, T-08) | `tests/salary.runner-safety.test.js` (`nfr12_valid_uuid_resolves_inside_run_base`; `nfr12_rejects_run_id_*`; `nfr12_rejects_non_string_workspace`; `nfr12_error_text_contains_no_absolute_path`; `nfr12_stale_cleanup_removes_only_old_uuid_directories_inside_the_run_base`; `nfr12_stale_cleanup_without_a_run_base_removes_nothing_and_does_not_throw`; runner exit 2 without a browser: `nfr12_runner_without_argument_exits_2`, `nfr12_runner_with_two_arguments_exits_2`, `nfr12_runner_with_a_directory_instead_of_a_file_exits_2`, `nfr12_runner_with_a_missing_file_exits_2`; runner exit 4 without a browser: `nfr6_runner_without_a_result_marker_exits_4_and_leaves_no_run_directory`). Each runner case asserts that stdout and stderr contain no absolute path, no stack trace and no seeded fake token (`GITHUB_TOKEN` set to a `ghp_FAKE...` value in the child environment). `tests/salary.source-guard.test.js` (`NFR-12 <file> contains no absolute local path` for `index.html`, `styles.css`, `salary.js`, `docs/impl-plan.md`; `NFR-12 NFR-7 .gitignore lists .tmp-browser-run/ and .env`). Final self-review and scrub recorded in section 8 (T-28, Done). Scenario ids: none. | DR-4 (Resolved, human-confirmed at G3; temp path not printed) | Covered: T-28 Done (scrub search at version 8, section 8); see CR-1 and CR-4 (section 9; accepted at G6) |

#### 2. Story item coverage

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

#### 3. Derived and added items (no story item)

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

#### 4. Open items, mismatches and gaps

Each item is reported, not fixed, by docs-sync. The owner resolves it. Items closed since version 6 are listed as closed with the evidence.

| Item | Requirements touched | Owner to resolve | Status |
|----|----|----|----|
| DR-19 (High): NFR-6 "All of SC-01 to SC-78 pass in Chrome and Edge in automated runs" and NFR-8 "measured in Chrome" versus T15 structural SC-78 and Node timing. Option B accepted at G3 per `.sdlc/state.md` (Decisions [3]) and recorded in `docs/design-review.md` as Resolved (human decision at G3). Impl-plan v1 applies it (preamble, §6, §6.1, T-10, T-21, T-22). | NFR-6, NFR-8, FR-17 | No owner (closed) | Closed in version 6: design-review.md and state agree. The partly-met status of NFR-6 remains (Firefox and Safari not run). |
| DR-20 (Medium): browser "page does not reload" and "no new network resource" cannot be observed by the suite | FR-17, NFR-2 | Planner constraint: impl-plan v1 T-21 (defaultPrevented check, present as SC-78-DEFAULT-PREVENTED), T-23 (Done; resource check labelled supporting, `NFR-2-RESOURCES-SUPPORTING`) | Closed at Stage 5 in design-review.md (verified at implementation). No action. |
| DR-21 (Medium): recursive delete safety in the runner | NFR-6, NFR-7, NFR-12 | Planner constraint: impl-plan v1 T-09 (containment helper, tests present), T-10, T-11 (stale cleanup, tests present) | Closed at Stage 5 in design-review.md; constraint implemented in code and tests |
| DR-22 (Medium): no capture of uncaught exceptions or console errors | NFR-3, NFR-9 | Planner constraint: impl-plan v1 T-12 (check RUN-ERRORS), T-23 (checks `NFR-3-HOSTILE-INPUT-NO-ERRORS` and `SC-64-NO-INJECTION`) | Closed at Stage 5 in design-review.md; capture and per-id checks both implemented (T-12, T-23 Done). |
| DR-23 (Medium): locale precondition not asserted in the `de-DE` run | FR-20 | Planner constraint: impl-plan v1 T-10, T-24 (Done), T-25 (Done; child-process test skipped on this Windows machine) | Closed at Stage 5 in design-review.md. Precondition check `LOCALE-NOT-APPLIED` exists in `salary-browser-suite.js`; the runner prints "locale not applied" when it fails. The T-27 evidence record is in section 8. |
| DR-24 (Low): nonce | NFR-6, NFR-7 | Planner constraint: impl-plan v1 T-11, T-12 (nonce as stale-marker guard only) | Accepted at Stage 5 in design-review.md (the nonce is a runner-integrity marker only) |
| Stage 7 (version 10), new: `tests/salary.story-acceptance.test.js` (verifier addition, 15 tests) is not named in architecture §9, §10 or §12. Plan binds no task to it. Both the file and the story ids are in section 1 | FR-1, FR-2, FR-4 to FR-11, FR-14 to FR-16, NFR-10 | architect: amend architecture §9, §10, §12 or accept the verifier addition | Accepted at G7 (`.sdlc/state.md` [7]); architecture.md not amended |
| Stage 7 (version 10), new: `CLAUDE_PROJECT_DIR` is read by `.claude/hooks/session-start.mjs`, `session-end.mjs` and `post-tool-docsync.mjs` (set by Claude Code, not a secret). It is not in `.env.example`. README Configuration now names it | NFR-2, NFR-12 | docs-sync | Closed in version 11: `.env.example` lists `CLAUDE_PROJECT_DIR` as a commented placeholder, and README Configuration names it |
| `docs/verification-report.md` (version 1) cites `docs/traceability.md` (Version 10) in its metadata line. This file is now Version 11; no content in the report depends on the version number | Verification metadata | verifier (cosmetic) | Open |
| DR-25 (Low): Node floor | NFR-7 | Planner constraint: impl-plan v1 T-01 (version recorded; `>=22` optional, needs human approval) | Accepted at G4 in design-review.md and `.sdlc/state.md` (keep `>=20`). Closed. |
| U1: architecture §4 tests-row "Covers" omits FR-14, FR-15, FR-21, FR-22 and NFR-3 | FR-14, FR-15, FR-21, FR-22, NFR-3 | architect | Open; plan binds it in impl-plan v1 (T-13, T-15) |
| U2: NFR-5 "Space on the button" has no named evidence in architecture v2 | NFR-5 | architect | Open; plan uses a structural check and manual note (T-15, T-17, T-21, impl-plan §6.1) |
| U4: `fr-FR` locale run is not in architecture v2 | FR-20 | architect (note) | Open; plan requires `de-DE` and makes `fr-FR` optional (T-24) |
| ~~impl-plan §7 vs task "Covers": FR-20 omitted T-11; NFR-6 omitted T-26; NFR-7 range "T-13 to T-21" included tasks whose Covers do not list NFR-7~~ | FR-20, NFR-6, NFR-7 | implementation-planner | Resolved in impl-plan v1 (§7 now equals the task Covers column for all 34 requirements). |
| Two test files not in architecture §10: `tests/salary.runner-safety.test.js` (T-09, T-26) and `tests/salary.timing.test.js` (T-22). T-22 also moves the NFR-8 timing test out of `tests/salary.validate.test.js`, which architecture §9 and §12 name | NFR-6, NFR-7, NFR-8, NFR-9, NFR-12 | architect: amend architecture §9, §10, §12 or accept the plan addition. Impl-plan §6 records them as additions. | Accepted at G4 (`.sdlc/state.md` [4] (3)); architecture.md not amended. Both files exist: `tests/salary.runner-safety.test.js` (T-09, T-26) and `tests/salary.timing.test.js` (T-22, Done). |
| `.env.example`: `.claude/rules/security.md` says "Provide `.env.example` with placeholders". Architecture §8 and impl-plan line 48 say no environment variable is read. `.sdlc/state.md` Decisions [4] (2) asks docs-sync to create a placeholder-only file. | NFR-2, NFR-12 | docs-sync | Closed in version 6: `.env.example` exists and is placeholder-only. It lists only the optional `JIRA_PERSONAL_TOKEN` name, for SDLC tooling; the calculator reads no environment variables. No `process.env` reference was found in the shipped or test files. |
| `.gitignore` edit (T-02, implementer) is not in the `CLAUDE.md` artifact-ownership table. Impl-plan line 13 asks the orchestrator to confirm. The edit is present (`.tmp-browser-run/` at line 7). | NFR-7, NFR-12 | orchestrator | Open; docs-sync does not edit `.gitignore` |
| `package.json` has `name` and `version` fields beyond the T14 list. | NFR-4, NFR-7 | No owner (closed) | Closed: accepted at G5 (`.sdlc/state.md` [5 P0]: "package.json keeps name/version beyond T14 list"). `tests/salary.source-guard.test.js` checks the T14 keys only. |
| T-01 to T-08 are Done, but none had an automated test. | Requirements covered by T-01 to T-08 (section 7) | orchestrator and implementer | Closed in version 6: P1 tests now cover them (T-13 to T-21, see section 1). |
| At version 7, `.tmp-browser-run/` was an empty directory at the workspace root. T-28 requires no leftover `.tmp-browser-run/` directory. Git does not track empty directories, so it is not committed. | NFR-12 | implementer (T-28) | Closed in version 8: the directory is absent at the workspace root (checked with `ls -la`). |
| impl-plan T-24 showed Todo while the browser suite already had the `de-DE` precondition (`LOCALE-NOT-APPLIED`). | FR-20, NFR-6 | implementer (status) and orchestrator (confirm) | Closed in version 7: impl-plan T-24 is Done, and the suite has `LOCALE-NOT-APPLIED` and the three `FR-20-LOCALE-*` rows. |
| ~~Impl-plan wording: T-05 cited "section 6 table" and T-08 cited "the table in 4.2" without naming `docs/architecture.md`~~ | FR-6 to FR-10, NFR-10, FR-14, FR-15 | implementation-planner | Resolved in impl-plan v1. |

#### 5. Not Found and gaps

- Plan task column: filled from docs/impl-plan.md §7 for every FR-1 to FR-22 and NFR-1 to NFR-12. No plan task cell is `Not Found`.
- Code file column: no `Not Found`. Every FR and NFR has at least one P0 file that implements it.
- Test column: every FR and NFR has at least one test row or check id (section 1). Status counts at version 10: 29 rows `Covered`, 5 rows `Partly covered` (FR-17, FR-20, NFR-5, NFR-6, NFR-8). NFR-8 moved from `Covered` to `Partly covered` to match `docs/verification-report.md` (NFR-8 PARTIAL). NFR-7 and NFR-12 moved to `Covered` when T-27 and T-28 were recorded. No cell names T-27 or T-28 as pending. The FR-20 child-process test (T-25) is skipped on this Windows machine and is supporting only; the `de-DE` browser run is the locale evidence.
- Architecture column: no `Not Found`. Every FR-1 to FR-22 and NFR-1 to NFR-12 has a component and a section reference from docs/architecture.md v2 §12.
- Scenario candidates `Not Found` (no SC ID cites the requirement): FR-1, FR-2, FR-3, FR-13, FR-20; NFR-2, NFR-4, NFR-5, NFR-7, NFR-10, NFR-11, NFR-12. The test cells name check ids or test names for these instead.
- SC-76 (type after an error without submitting) cites assumption A-7 only. No FR cites A-7. It has a browser row (section 6) and no Node test.
- SC-78 has no Node unit test for the Enter key. Its structural and `requestSubmit()` forms are in the browser suite and in the source guard. Real Enter is manual (impl-plan §6.1).
- Story statement and objective have no requirements §3.2 row.
- NFR-5 says "Enter/Space activates the button; verified by DOM test". Architecture v2 gives no named evidence for Space on the button (U2, section 4 above).
- Links checked at version 10: `tests/` holds `salary.story-acceptance.test.js` (new) and the seven earlier suites; `docs/` holds `verification-report.md`; `.tmp-browser-run/` is absent at the workspace root.
- Links checked at version 8: existence of the paths named in sections 1 and 6 (`ls` of `docs/`, `tests/`, the workspace root, `scripts/`, `user-story/`), including `tests/salary.timing.test.js` and `tests/salary.runner-safety.test.js`, and the dotfiles `.env.example` and `.gitignore`. `docs/traceability.md` is the file rebuilt here. `README.md` and `CHANGELOG.md` are owned by docs-sync and are not rows of this matrix.

#### 6. Scenario-to-test layers (SC-01 to SC-78)

Layers: `Node unit` = `tests/salary.validate.test.js` table rows (`validate`), `tests/salary.page.test.js` stub-root cases (`page`), or `tests/salary.timing.test.js` timing cases (`timing`), run by `node --test`. The story cases in `tests/salary.story-acceptance.test.js` (stage 7) pin TC01 to TC12 and AC01, AC02, AC11, AC12 with the story's literal text; their SC equivalents are in section 2 (TC01 = SC-01, TC02 = SC-02, TC03 = SC-03, TC04 = SC-04, TC05 = SC-05, TC06 = SC-20, TC07 = SC-21, TC08 = SC-22, TC09 = SC-23, TC10 = SC-24, TC11 = SC-25, TC12 = SC-06). `Browser suite` = row ids and check ids in `salary-browser-suite.js` (real DOM, run by `node run-salary-browser.js "<browser-executable>"`, not part of `node --test`). The browser suite runs the same rows in the default run (127 checks) and in the `de-DE` run (131 checks, adds `LOCALE-NOT-APPLIED` and the three `FR-20-LOCALE-*` rows). `Structural or manual` = static source-guard evidence or a manual check. `Not Found` = no test or manual evidence exists in that layer at this version.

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
| SC-24 | validate; page (`SC-24 FR-6 an empty submit shows the required message`) | SC-24; `NFR-3-HOSTILE-INPUT-NO-ERRORS` (expected message, 0 captured errors) | Not Found |
| SC-25 | validate | SC-25 | Not Found |
| SC-26 | validate | SC-26 | Not Found |
| SC-27 | validate (2 rows) | SC-27-1, SC-27-2 | Not Found |
| SC-28 | validate | SC-28 | Not Found |
| SC-29 | validate | SC-29 | Not Found |
| SC-30 | validate (also `SC-30 SC-35 SC-47 NFR-9` case) | SC-30; `NFR-3-HOSTILE-INPUT-NO-ERRORS` (expected message, 0 captured errors) | Not Found |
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
| SC-47 | validate (`NFR-8 NFR-9`, functional `TOO_LARGE`); timing (`tests/salary.timing.test.js`, 10,000 characters under 100 ms, DR-19 option B) | SC-47 (functional only); `NFR-3-HOSTILE-INPUT-NO-ERRORS` (0 captured errors) | Not Found |
| SC-48 | validate (3 rows) | SC-48-1 to SC-48-3 | Not Found |
| SC-49 | validate (2 rows) | SC-49-1, SC-49-2 | Not Found |
| SC-50 | validate | SC-50; `NFR-3-HOSTILE-INPUT-NO-ERRORS` (expected message, 0 captured errors) | Not Found |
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
| SC-64 | validate (row tagged `FR-7 NFR-1 NFR-3`) | SC-64; `SC-64-NO-INJECTION` (no script run, 0 child elements, no `alert` call, no new `window` key) | Structural: source guard NFR-1 tokens (static, not scenario-specific) |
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

Browser check rows that are not SC ids: `MOUNT-OK`, `FR-1-LABELLED-INPUT`, `FR-2-BUTTON`, `FR-3-TEXT-STAYS`, `FR-13-ADJACENT`, `NFR-5-ARIA`, `RUN-ERRORS`, `SC-64-NO-INJECTION`, `NFR-2-NO-STORAGE`, `NFR-2-RESOURCES-SUPPORTING` (supporting only), and `NFR-3-HOSTILE-INPUT-NO-ERRORS` (default and `de-DE` runs). `LOCALE-NOT-APPLIED` and `FR-20-LOCALE-25000`, `FR-20-LOCALE-1000000`, `FR-20-LOCALE-ONE-CENT` are `de-DE` run only. Section 1 lists which requirement each one covers.

#### 7. Checks run at version 11 and version 10

Checks run at version 11 (final-scope docs-sync pass, no browser run):

- `node --test` from the repository root: 516 tests, 515 pass, 0 fail, 1 skipped. The skip is the FR-20 child-process test, reported as "FR-20 child-process evidence not run".
- `node --test .claude/hooks/`: 8 of 8 pass. `node scripts/validate-sdlc-config.mjs`: 383 passed, 0 failed.
- Browser counts were not re-run. Source count: 104 scenario rows plus 23 check ids in the default run (127). The de-DE run adds `LOCALE-NOT-APPLIED` and the three `FR-20-LOCALE-*` rows (131). Every check id named in section 1 exists in `salary-browser-suite.js`.
- Every FR-1 to FR-22 and NFR-1 to NFR-12 id appears in `docs/requirements.md`, in `docs/architecture.md` section 12 and in `docs/impl-plan.md` section 7. Impl-plan task status: 28 Done, 0 Todo.
- DR statuses re-read from `docs/design-review.md`: DR-19 Resolved; DR-20, DR-21, DR-22 and DR-23 Closed at Stage 5; DR-24 Accepted at Stage 5; DR-25 Accepted at G4. Cells updated to match.
- Env vars read by code: the calculator app reads none. `CLAUDE_PROJECT_DIR` is read by the SDLC hooks. `JIRA_PERSONAL_TOKEN` is referenced by name in `.mcp.json`. Test code copies or seeds `LANG`, `LC_ALL`, `LANGUAGE` and a fake `GITHUB_TOKEN`. `.env.example` names `JIRA_PERSONAL_TOKEN` and the commented `CLAUDE_PROJECT_DIR`.
- Scrub: no absolute local path, no token-shaped literal and no internal hostname in `README.md`, `CHANGELOG.md`, `.env.example` or `docs/`. Matches are quoted search patterns only. Fence counts are even. No `TBD`.
- `node --test` recreated an empty `.tmp-browser-run/` at the workspace root. It is git-ignored (`.gitignore` line 7) and not committed. It should be removed before the PR (owner: orchestrator; not deleted by docs-sync).

Checks run at version 10 (stage 7 complete, docs-sync stage-scope):

- Stage 7 counts: `node --test` 516 tests, 515 pass, 1 skipped (orchestrator and verifier values). The story-acceptance file exists and holds 15 test definitions (12 TC, AC01 and AC02, AC11, AC12), counted by reading the file.
- Verification-report counts, checked against the file names and test names: `tests/salary.runner-safety.test.js` has literal `nfr12_` and `nfr6_` test names and loop-generated names (the report's totals of 25 and 14 include loop cases, which were not re-counted); `tests/salary.format.test.js` has literal `FR-5` and `FR-20` test names and the FORMAT_CASES loop. Only the runner-safety and format groups were grepped at this version; every literal name cited for them exists. The loop-generated totals are not confirmed. Other verification-report names were not grepped.
- Env vars read by code: `process.env` appears in the SDLC hooks (`CLAUDE_PROJECT_DIR`), in `tests/salary.format.test.js` (copy of the environment for the child process) and in `tests/salary.runner-safety.test.js` (fake `GITHUB_TOKEN` seeded for the child process). The calculator app and `run-salary-browser.js` read none. See section 4 for `.env.example`.
- `.tmp-browser-run/` is absent at the workspace root. The stage 6 note about an empty folder is closed.
- `.sdlc/pending-doc-sync.txt` is empty. Stage 7 did not change it.

Checks run at version 9 (stage 6 complete, docs-sync stage-scope):

- Plan status: `docs/impl-plan.md` task rows show 28 `Done` and 0 `Todo`. Section 7 of the plan lists every FR and NFR.
- Paths: every file path named in sections 1 and 6 exists (`tests/` has the seven suites named in section 1; `scripts/`, `user-story/`, `docs/`, `.env.example` and `.gitignore` exist at the root).
- Browser and Node facts: the evidence values in section 8 were supplied by the orchestrator from the T-27 run. docs-sync did not re-run the tests or the browsers.
- Scrub search (T-28 check, repeated): no absolute local user path, no real browser executable path and no token-shaped literal in the repository files. The only matches are a test regex, a pattern list in the hook and validator, and fake values built at runtime.

Added at version 9 (stage 6, code review):

- `node --test` re-run from the repository root (Node v26.14.0, Windows 11): 501 tests, 500 pass, 0 fail, 0 cancelled, 1 skipped. Matches section 8, README and `docs/code-review.md`.
- Browser counts were not re-run (no browser run at stage 6). Source count: `salary-browser-suite.js` has 104 scenario rows (`TYPED_ROWS`, lines 24 to 127) and 23 check ids in the default run, 127 in total. The de-DE run adds `LOCALE-NOT-APPLIED` and the three `LOCALE_ROWS`, 131 in total. Matches section 8, README and `docs/code-review.md`.
- All 34 FR and NFR ids in `docs/requirements.md` appear in this file, `docs/architecture.md` and `docs/impl-plan.md`.
- Test names: all names in sections 1 and 8 were grepped at version 9 and found, except the SC-64 entry, which is a table row tag (corrected in section 6).
- Code-review line references: about 25 spot-checked, all pointing at the cited code except the nonce and `lang` note (`run-salary-browser.js:70-71`). That note is reported to the code-reviewer; `docs/code-review.md` was not edited.
- `.tmp-browser-run/`: the runner-safety tests create the base folder and remove only the run folder. After `node --test` at version 9 an empty `.tmp-browser-run/` was present at the workspace root. docs-sync did not delete it (outside its files). Owner: orchestrator or implementer.

Earlier version 7 and 8 note: test names in section 1 and section 6 were verified by grep at version 7 and not re-grepped at version 8.

#### 8. Evidence record (T-27) and scrub (T-28)

| Item | Record |
|------|--------|
| Node | v26.14.0 (Windows 11) |
| `node --test` | 516 tests: 515 pass, 1 skipped, 0 fail (stage 7, verifier; 501 before the story-acceptance file was added). Skipped: FR-20 child-process test, because `LANG` and `LC_ALL` did not change the locale on this machine |
| Chrome | 159.0.8154.112. Default locale: 127 of 127. de-DE: 131 of 131, locale applied, FR-20 browser evidence run. Exit code 0 |
| Edge | 159.0.4402.72. Default locale: 127 of 127. de-DE: 131 of 131, locale applied, FR-20 browser evidence run. Exit code 0 |
| Firefox, Safari | Not run (A-8, RK-7). Not automated |
| Keyboard | Real Enter and Tab keys: manual (DR-19 option B, impl-plan §6.1). Not in the automated run |
| T-28 scrub | Fake token fixture in `tests/salary.runner-safety.test.js` is built at runtime. `.tmp-browser-run/` is absent at the workspace root. Scrub search at version 8 as in section 7 |

Source of the T-27 values: orchestrator verification, recorded in `.sdlc/retry-log.md` (stage 5 P3 entry). Stage 7 values (verifier, `docs/verification-report.md`): `node --test .claude/hooks/` 8 of 8 pass; `node scripts/validate-sdlc-config.mjs` 383 passed, 0 failed; Chrome and Edge 127 of 127 default and 131 of 131 de-DE, exit 0 each. Browser counts were not re-run by docs-sync.

#### 9. Code-review findings (stage 6)

Source: `docs/code-review.md` version 1 (round 1), verdict Approve with notes. Counts: Blocker 0, Major 0, Minor 6 (CR-1 to CR-6), Suggestion 7 (CR-7 to CR-13, not listed here). At the G6 gate the human accepted CR-1 to CR-6 as known limitations, not fixed (`.sdlc/state.md` [6]). CR-7 to CR-13 were accepted the same way. Docs-sync records status from the gate record.

| Finding | Severity | Requirement(s) touched | Location (`docs/code-review.md`) | Summary | Status | Owner to resolve |
|----|----|----|----|----|----|----|
| CR-1 | Minor | NFR-12 | `tests/salary.runner-safety.test.js:184` | The absolute-path regex for runner output escapes the pipe, so its drive-letter alternative never matches a Windows backslash path. `SENSITIVE_STRINGS` (`:190`) still covers today's output. | Accepted at G6 (known limitation, not fixed) | implementer |
| CR-2 | Minor | NFR-6, NFR-7 | `tests/salary.runner-safety.test.js:217-224`; `run-salary-browser.js:269` | The test compares the real `.tmp-browser-run/` listing. Stale cleanup or a parallel browser run changes it, so the test depends on machine state. | Accepted at G6 (known limitation, not fixed) | implementer |
| CR-3 | Minor | NFR-3, NFR-6 | `salary-browser-suite.js:479-494`; `run-salary-browser.js:140-150` | The suite has no top-level `catch`. A throw outside `check()` can write `passed` equal to `total` with an empty `failed` list, and the runner exits 0. No such throw exists today. | Accepted at G6 (known limitation, not fixed) | implementer |
| CR-4 | Minor | NFR-6, NFR-12 | `run-salary-browser.js:114-125` | After the timeout kill, `close` can wait for an inherited stdout pipe, so the 60-second limit and exit 3 may not hold. `stdout` has no size bound (`:118-120`). | Accepted at G6 (known limitation, not fixed) | implementer |
| CR-5 | Minor | FR-19, NFR-11 | `styles.css:55-60`; `styles.css:68-75` | Empty `.error` and `.result` keep their background and spacing, so an empty error band and an empty result box are visible. Found by CSS reading, not rendered. | Accepted at G6 (known limitation, not fixed) | implementer |
| CR-6 | Minor | FR-4 to FR-12, NFR-6 | `salary-browser-suite.js:23-128`; `tests/salary.validate.test.js:41-146` | The SC-01 to SC-69 table (104 rows) is duplicated in two files. Nothing checks that they agree. | Accepted at G6 (known limitation, not fixed) | implementer, or human to accept the duplication |

Section 1 status cells for FR-19, NFR-6, NFR-11 and NFR-12 point to these rows. No status value in section 1 was changed by the findings.


---

## 9. Pull request description (draft)

Source: `docs/pr-description.md`

### feat: add annual salary calculator from monthly salary

#### 🤖 AI-Assisted Pull Request

This pull request was created with the assistance of an AI-driven SDLC workflow.

AI assistance was used for requirements analysis, planning, design, implementation and supporting documentation, as applicable to this PR.

**Human Review Required:**
All generated changes and supporting evidence must be reviewed and validated by a human before approval and merging.

#### Summary

This pull request adds a client-side Annual Salary Calculator: `index.html`, `salary.js` and `styles.css`, with no build step and no runtime dependencies. The user types a Monthly Salary and selects Calculate Annual Salary; the page shows Monthly Salary x 12 with two decimal places and comma thousands separators, or one of five exact validation messages. It implements JIRA story EPMCDMETST-80185, "Calculate Employee Annual Salary Based on Monthly Salary", and carries the requirements, design, review and verification records approved at each gate.

#### Changes Made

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

#### Test Evidence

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

#### Known Limitations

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

#### Reviewer Checklist

- [ ] Requirements in docs/requirements.md are met (FR/NFR table checked)
- [ ] Architecture matches docs/architecture.md; deviations are documented
- [ ] No secrets/tokens in code, config, fixtures, logs, or output
- [ ] Input validation and error handling reviewed (API failure, missing file, empty input)
- [ ] Tests cover happy path and Not Found / missing-field cases; all pass
- [ ] Dependencies reviewed; no known-vulnerable versions
- [ ] Docs in sync: README, CHANGELOG, traceability.md, .env.example
- [ ] Known limitations acceptable

#### Not yet done (pre-publish note: delete this section before the PR is opened)

- This pull request has NOT been created. The branch has NOT been pushed, and nothing has been sent to `origin`.
- Publishing waits for human approval at gate G8. No agent merges this pull request.
- Commands for the human to run later, after approval (not run by any agent):

```bash
git push -u origin feature/annual-salary-calculator
gh pr create --title "feat: add annual salary calculator from monthly salary" --body-file docs/pr-description.md --base main
```

- If `gh` is not installed or not authenticated, open the pull request manually with the same title and the body from `docs/pr-description.md`. The body already contains the AI-Assisted Pull Request section.

🤖 Generated with [Claude Code](https://claude.com/claude-code)


---

## 10. Changelog

Source: `CHANGELOG.md`

### Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

#### [Unreleased]

#### [1.0.0] - 2026-12-22

##### Added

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

##### Security

- Input and results are shown as plain text; no HTML is parsed from user input.
- The page makes no network requests and stores no data (no cookies, local storage, session storage or IndexedDB).
- A Content Security Policy restricts connections, form targets, base URLs and embedded objects.
- The calculator has no runtime dependencies.
- Browser runner works only inside its git-ignored `.tmp-browser-run/` folder. It validates run IDs and deletes only UUID-named folders it created (path containment).
- Runner output and error messages contain no absolute local paths, stack traces or tokens (tested).


---

## 11. SDLC state

Source: `.sdlc/state.md`

### SDLC State
Story: Calculate Employee Annual Salary Based on Monthly Salary (user-story/user-story.txt, JIRA EPMCDMETST-80185)
Slug: annual-salary-calculator   Branch: feature/annual-salary-calculator 
Current stage: 8 Pull request   Status: COMPLETE (local draft; PR not created, nothing pushed)

#### Stages
| Stage | Status | Approved at | Commit |
|-------|--------|-------------|--------|
| 0 Preflight | APPROVED | 2026-12-21 | see git log (G0 commit) |
| 1 Requirements | APPROVED | 2026-12-21 | see git log (G1 commit) |
| 2 Architecture | APPROVED | 2026-12-21 | see git log (G2 commit) |
| 3 Design review | APPROVED | 2026-12-21 | see git log (G3 commit) |
| 4 Implementation planning | APPROVED | 2026-12-21 | see git log (G4 commit) |
| 5 Implementation | APPROVED (P0-P3, all 28 tasks Done) 2026-12-21 | 2026-12-21 | see git log |
| 6 Code review | APPROVED | 2026-12-21 | see git log (G6 commit) |
| 7 Verification | APPROVED (PASS) | 2026-12-22 | see git log (G7 commit) |
| 8 Pull request | APPROVED (Phase A local draft; Phase B push/PR NOT run) | 2026-12-22 | see git log (G8 commit) |

#### Retry counters
| Stage unit | Attempts used (max 2) | Status | Last failure reason |
|------------|-----------------------|--------|---------------------|
| 0 Preflight | 1 | SUCCEEDED | - |
| 1 Requirements | 1 of fresh budget (earlier 2 used, BLOCKED, human resume) | SUCCEEDED |
| 2 Architecture | 1 (+1 revision v2, loop-back) | SUCCEEDED | - |
| 3 Design review | 2 rounds (loop limit) | SUCCEEDED | - |
| 8 Pull request Phase A | 1 | SUCCEEDED | - |
| 7 Verification | 1 | SUCCEEDED | - |
| 6 Code review | 1 (0 remediation loops) | SUCCEEDED | - |
| 5 Implementation P3 | 1 | SUCCEEDED | - |
| 5 Implementation P2 | 1 | SUCCEEDED | - |
| 5 Implementation P1 | 1 | SUCCEEDED | - |
| 5 Implementation P0 | 1 | SUCCEEDED | - |
| docs-sync after 5 P0 | 2 (attempt 1 stalled 600s) | SUCCEEDED | - |
| 4 Implementation planning | 2 | SUCCEEDED | docs-sync found section 7 vs Covers drift in attempt 1 (fixed) | FR-16 acceptance criteria lacks a When clause |

#### Decisions (human answers)
- [0] Use remote https://github.com/vani2617-afk/claude-capstone.git; run everything locally; do NOT push anything (no push, no PR creation) until the human says otherwise.
- [0] G0 approved. Baseline commit of the scaffold made on local `main` (33df773); branch `feature/annual-salary-calculator` created. `.gitignore` excludes `.env*`, `.claude/settings.local.json`, `.sdlc/logs/`.
- [1] docs-sync findings (SC range gaps, FR-11 vs SC-57, Based-on label) fixed in attempt 2. Remaining: FR-16 lacked When; fixed after human resume.
- [1] Human said resume: fresh 2-attempt budget granted to Stage 1 (logged).
- [1] G1 approved with analyst defaults A-1..A-12 (incl. comma thousands accepted, precedence order, trim whitespace). Remaining semantic notes accepted: CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2.
- [2] G2 approved. The 4 low docs-sync inconsistencies are forwarded to Stage 3 design review.
- [3] PROVISIONAL (reviewer-recommended defaults, to be confirmed by human at G3): DR-2 verify Enter/Tab structurally + requestSubmit, real keyboard as manual check; DR-4 runner temp dir inside workspace (gitignored), not OS temp; DR-6 package.json required (private, npm test, engines node>=20, no deps); DR-10 adopt minimal CSP meta (connect-src/form-action/base-uri/object-src none). DR-13: pass the classic-script deviation from code.md to code-reviewer and implementer briefs.
- [3] G3 approved (human said approve; DR-19 choice not stated, so default B applied): DR-19 = B, accept the deviation: SC-78 (Enter) verified structurally + requestSubmit, real keyboard Enter/Tab manual or not run; NFR-8 timing measured in Node. requirements.md NOT changed. Four provisional decisions DR-2, DR-4, DR-6, DR-10 confirmed. DR-20..DR-25 and docs-sync leftovers U1, U2, U4 passed to the planner as constraints.
- [4] G4 approved with orchestrator suggestions: (1) implementer owns the .gitignore edit (T-02); (2) docs-sync creates a placeholder-only .env.example stating there are no environment variables; (3) two extra test files (tests/salary.runner-safety.test.js, tests/salary.timing.test.js) accepted, delta vs architecture section 10 recorded here, architecture.md not edited; (4) DR-25: Node engines stays >=20. design-reviewer to correct DR-19 status to Resolved (option B, human decision at G3).
- [5 P0] G5 (P0) approved. Accepted: T-01..T-08 verified manually, automated tests land in P1; package.json keeps name/version beyond T14 list.
- [5 P1] G5 (P1) approved.
- [5 P2] G5 (P2) approved.
- [5 P3] G5 (P3) approved: Stage 5 complete. Accepted partial coverage handed to verification: NFR-6 (Firefox/Safari not automated, real keyboard Enter/Tab manual), NFR-8 (timing in Node), FR-20 (child-process test skipped on Windows; browser de-DE run is the evidence), NFR-5 (Space on button structural/manual).
- [6] G6 approved as is: CR-1..CR-6 (Minor) and CR-7..CR-13 (Suggestion) accepted as known limitations, not fixed; to be listed in the PR Known Limitations.
- [7] G7 approved (status PASS). Human accepted the limitations listed in docs/verification-report.md section Limitations and Accepted Decisions (items 1-8 incl. no coverage tool; manual checks M1-M10 remain NOT RUN by agents); story-acceptance test file delta vs architecture accepted. Stage 8 stops at local draft: no push, no gh pr create without explicit instruction.
- [8] G8 approved for the local draft only. Human has NOT authorised push or PR creation; no agent has contacted origin. Open decision for the human: how to publish given that the local main baseline commit is not on the remote.
- [8] Human explicitly asked to publish the entire project (2026-12-22). Branch feature/annual-salary-calculator published to origin and verified (remote SHA equals local HEAD 0584cda). Publishing the main branch was BLOCKED by the repo guard hook (pre-tool-guard); not bypassed. No PR created.
- [8] Human then said hooks were disabled and to proceed with publishing main, but rejected that tool call and redirected: do NOT publish main; instead create one combined document of all SDLC documents (docs/sdlc-documents.md, generated mechanically from the artifacts) and publish it to the feature branch. Main remains unpublished.
- [0] `git init -b main` and `git remote add origin <url>` run locally per the human's pasted commands (push commands excluded).

#### Assumptions accepted
- [1] Requirements assumptions A-1..A-12 (docs/requirements.md section 6) accepted at G1.
- [3] Accepted deviation DR-19 (option B): NFR-6 acceptance text says SC-01..78 automated in Chrome/Edge, NFR-8 says timing measured in Chrome; the verification report must state these two items as Not run automated / measured in Node.

#### Docs-sync log
- [0] n/a (no artifacts yet)
- [1] stage-scope run 1: created docs/traceability.md; 5 findings reported; 3 fixed by analyst; 
- [1] stage-scope run 2: in sync for mechanical items; 3 unresolved semantic notes (CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2)
- [2] stage-scope: traceability Architecture column filled; 4 low unresolved items for architect (FR-19 result-area text vs hidden label span; render() signature mismatch; page heading undefined in DOM contract; section 4 Covers vs section 12 gaps) - forwarded to Stage 3 design review
- [3] stage-scope: traceability rebuilt (v2); 4 unresolved: U1 section 4 tests-row Covers omits FR-14/15/21/22/NFR-3 (architect); U2 no evidence for Space on button, NFR-5 (architect); U3 DR-19 NFR-6/NFR-8 acceptance text vs T15 structural SC-78 and Node timing (human); U4 FR-20 de-DE only (architect, note)
- [4] stage-scope run 2: traceability v4 in sync with plan; 4 unresolved: extra test files not in architecture section 10 (architect/human); DR-19 shows Open in design-review.md though state records option B (design-reviewer/orchestrator); .env.example vs security.md (human); .gitignore ownership (human)
- [5 P0] stage-scope: README.md, CHANGELOG.md created; traceability v5; 2 unresolved: package.json has name/version beyond T14 list (implementer remove or architect amend); T-01..T-08 Done with only manual evidence, automated tests sit in P1 tasks T-13..T-21
- [5 P1] stage-scope: traceability v6, README testing section, CHANGELOG updated; 5 unresolved semantic: T-24 plan status Todo although LOCALE-NOT-APPLIED check exists from spike; DR-21..DR-24 still Open in design-review.md though implemented (design-reviewer to close after P2); U1/U2/U4 + extra test files (architect); .gitignore ownership accepted at G4
- [5 P2] stage-scope: traceability v7 (28 Covered, 6 Partly), README, CHANGELOG; unresolved: DR-20/22/23 still Open in design-review.md though implemented (design-reviewer to close); NFR-8 requirements text says measured in Chrome vs Node timing (accepted DR-19 B); empty .tmp-browser-run/ at root (gitignored, T-28 scrub); fake ghp_ token fixture in tests/salary.runner-safety.test.js:151 to be built at runtime in T-28
- [5 P3] stage-scope: traceability v8 (30 Covered / 4 Partly), README last-verified, CHANGELOG; DR-20..DR-24 closed/accepted by design-reviewer; .env.example to document JIRA_PERSONAL_TOKEN name only; docs/verification-report.md is Stage 7 (verifier), NFR-6 Firefox/Safari note goes there
- [6] stage-scope: traceability v9 (CR-1..CR-6 listed Open); unresolved: CR-1..CR-6 (implementer fix or accept), docs/code-review.md wrong line ref run-salary-browser.js:70-71 for nonce/lang (code-reviewer), CR-11 README sentence (human)
- [7] stage-scope: traceability v10, README 516 tests, CHANGELOG; unresolved: story-acceptance test file not in architecture sections 9/10/12 (architect, accepted delta); .env.example lacks CLAUDE_PROJECT_DIR read by .claude hooks (docs-sync, final-scope pass); verification-report.md metadata cites traceability v9, now v10 (verifier, cosmetic)
- [8] final-scope docs-sync: in sync (CHANGELOG [Unreleased] reset after 1.0.0 entry reconciled). Note: .claude/ and scripts/ are in the local main baseline commit, not in the PR diff; remote main may not contain that baseline.


---

## 12. SDLC retry log

Source: `.sdlc/retry-log.md`

### SDLC Retry Log
| Time | Stage unit | Attempt | Outcome | Failure class | Failure reason / error details | Retry result | Final status |
|------|-----------|---------|---------|---------------|--------------------------------|--------------|--------------|
| 2026-12-21 | 0 Preflight | 1 | PASS | - | - | - | SUCCEEDED |
| 2026-12-21 | 1 Requirements | 1 | PASS | - | Validated: sections 1-9, 22 FR with G/W/T, 12 NFR with targets, unique IDs, no TBD | - | SUCCEEDED |
| 2026-12-21 | 1 Requirements | 1 (re-assessed) | FAIL | VALIDATION | docs-sync: SC range cited as SC-01..SC-78 but only 58 SC ids defined (gaps 15-19, 32-39, 44-49, 69); FR-11(b) vs SC-57 conflict on '0,001'; metadata label 'Source' vs 'Based on' | Attempt 2 delegated to requirements-analyst | RETRYING |
| 2026-12-21 | 1 Requirements | 2 | FAIL | VALIDATION | FR-16 acceptance criteria has Given/Then but no When (all other checks pass: 78 contiguous SC, 22 FR, 12 NFR, no TBD, Based-on label fixed) | none (budget exhausted) | BLOCKED |
| 2026-12-21 | 1 Requirements | human resume (fresh budget) | - | - | Human said resume; fresh 2-attempt budget granted | Attempt 1 of new budget delegated: add When to FR-16 | RETRYING |
| 2026-12-21 | 1 Requirements | 1 (after resume) | PASS | - | FR-16 When clause added; re-validated: 22 FR G/W/T, 12 NFR, 78 contiguous SC, no TBD/abs paths; docs-sync re-run done | - | SUCCEEDED |
| 2026-12-21 | 2 Architecture | 1 | PASS | - | Validated: 13 template sections, every FR-1..22/NFR-1..12 in section 12, 13 choices with >=2 options, 2 mermaid blocks balanced, no TBD/abs paths | - | SUCCEEDED |
| 2026-12-21 | 3 Design review (round 1) | 1 | PASS | - | Validated: Round section, 18 findings each with severity/evidence/recommendation, lenses answered, verdict 'Approve with conditions' (1 High DR-1) | Loop-back: architect revision v2 then one re-review | SUCCEEDED |
| 2026-12-21 | 2 Architecture (v2 revision, Stage 3 loop-back) | 1 | PASS | - | Validated: v2, 13 sections, sec12 covers all FR/NFR, fences balanced, T1-T15, RK-1..13, DR-1..18 referenced in history | Re-review round 2 follows | SUCCEEDED |
| 2026-12-21 | 3 Design review (round 2) | 1 | PASS | - | Validated: Round 2 section; DR-1..18 all Resolved; 7 new findings DR-19..25 (1 High DR-19, 4 Medium, 2 Low); verdict Approve with conditions; decision tables filled | Escalate DR-19 and provisional decisions to human at G3 (max 2 rounds reached) | SUCCEEDED |
| 2026-12-21 | 4 Implementation planning | 1 | PASS | - | Validated: 28 tasks (P0 10, P1 11, P2 5, P3 2), unique ids, all Depends-on resolve, no cycle, no dependency on later group, section 7 covers FR-1..22 and NFR-1..12, all Status Todo, no TBD/abs paths | - | SUCCEEDED |
| 2026-12-21 | 4 Implementation planning | 1 (re-assessed) | FAIL | VALIDATION | docs-sync: section 7 vs task Covers mismatch (FR-20 omits T-11; NFR-6 omits T-26; NFR-7 range T-13..T-21 includes tasks whose Covers lack NFR-7); T-05/T-08 cite section tables without naming docs/architecture.md | Attempt 2 delegated to implementation-planner | RETRYING |
| 2026-12-21 | 4 Implementation planning | 2 | PASS | - | Re-validated by script: section 7 == Covers for all 34 FR/NFR (0 diffs), deps resolve, no cycle, all Todo; bare section refs now name docs/architecture.md | - | SUCCEEDED |
| 2026-12-21 | 5 Implementation P0 (T-01..T-10) | 1 | PASS | - | Validated independently: node --test 19/19 pass; forbidden-token/secret/abs-path scan clean; Status changed only T-01..T-10 to Done; spike re-run by orchestrator on Chrome and Edge: default 2/2, de-DE 3/3, exit 0, .tmp-browser-run empty | - | SUCCEEDED |
| 2026-12-21 | docs-sync after 5 P0 | 1 | FAIL | EXECUTION | Agent stalled: no progress for 600s (stream watchdog). Last note: hooks regression 8/8 passed; about to rebuild docs/traceability.md | Attempt 2 with retry brief | RETRYING |
| 2026-12-21 | docs-sync after 5 P0 | 2 | PASS | - | Retry split into two runs: README.md+CHANGELOG.md created; traceability v5 (Code column for 34 rows, Test only NFR-12/NFR-6); validated: no abs paths, 5/5 messages match | - | SUCCEEDED |
| 2026-12-21 | 5 Implementation P1 (T-11..T-21) | 1 | PASS | - | Validated independently: node --test 491/491; Chrome and Edge 123/123 default and 124/124 de-DE, exit 0, .tmp-browser-run empty; salary.js/index.html/styles.css/package.json unchanged vs HEAD; forbidden-token/abs-path/secret scan clean; Status changed T-11..T-21 only | - | SUCCEEDED |
| 2026-12-21 | docs-sync after 5 P1 | 1 | PASS | - | traceability v6 (Test column for 34 rows, 78-row scenario layer table); README testing section and CHANGELOG updated; no abs/browser paths | - | SUCCEEDED |
| 2026-12-21 | 5 Implementation P2 (T-22..T-26) | 1 | PASS | - | Validated independently: node --test 501 (500 pass, 1 skipped, 0 fail); Chrome and Edge each run twice: default 127/127, de-DE 131/131 locale applied, exit 0; shipped code unchanged; Status T-22..T-26 Done only; note: tests/salary.runner-safety.test.js:151 holds a fake ghp_ token fixture -> rebuild at runtime in T-28 | - | SUCCEEDED |
| 2026-12-21 | docs-sync after 5 P2 | 1 | PASS | - | traceability v7 (28 Covered, 6 Partly), README testing/status, CHANGELOG updated; no abs paths | - | SUCCEEDED |
| 2026-12-21 | 5 Implementation P3 (T-27, T-28) | 1 | PASS | - | Validated independently: node 26.14.0; node --test 501 (500 pass, 1 skipped, 0 fail); Chrome 159.0.8154.112 and Edge 159.0.4402.72: 127/127 default, 131/131 de-DE, exit 0; token-shaped literal scan clean (fake ghp_ fixture now built at runtime); .tmp-browser-run removed; all 28 tasks Done | - | SUCCEEDED |
| 2026-12-21 | docs-sync after 5 P3 (Stage 5 complete) | 1 | PASS | - | traceability v8 (30 Covered, 4 Partly, evidence record), README last-verified section, CHANGELOG; follow-up: .env.example documents JIRA_PERSONAL_TOKEN name only | - | SUCCEEDED |
| 2026-12-21 | 6 Code review (round 1) | 1 | PASS | - | Validated: all 15 areas, 13 findings (0 Blocker, 0 Major, 6 Minor, 7 Suggestion) each with severity and file:line, verdict Approve with notes, git status shows no source file changed by reviewer, node --test 500/501 green; orchestrator confirmed CR-1 by reading line 184 | No Blocker/Major so no remediation loop required | SUCCEEDED |
| 2026-12-21 | docs-sync after Stage 6 | 1 | PASS | - | traceability v9 with CR-1..CR-6 section; 25 line refs spot-checked by docs-sync | - | SUCCEEDED |
| 2026-12-21 | 7 Verification | 1 | PASS | - | Validated independently: node --test 516 (515 pass, 1 skipped, 0 fail); hooks 8/8; validate-sdlc-config 383 passed 0 failed; Chrome and Edge 127/127 default, 131/131 de-DE, exit 0; report has raw output, explicit PASS, no abs paths, all AC01-12/TC01-12/FR/NFR present; only docs/verification-report.md and tests/salary.story-acceptance.test.js added | - | SUCCEEDED |
| 2026-12-22 | docs-sync after Stage 7 | 1 | PASS | - | traceability v10, README 516 tests, CHANGELOG; 35 fixes; 4 unresolved semantic | - | SUCCEEDED |
| 2026-12-22 | 7 Verification (correction) | 2 | PASS | - | Report corrected: removed unsupported G7-exception claim; limitations tagged with the approving gate or 'for human decision at G7'; traceability version cite fixed | - | SUCCEEDED |
| 2026-12-22 | docs-sync final-scope | 1 | PASS | - | .env.example CLAUDE_PROJECT_DIR, README, CHANGELOG [Unreleased], traceability v11; verification-report stale G7 wording corrected by verifier | - | SUCCEEDED |
| 2026-12-22 | 8 Pull request Phase A (draft) | 1 | PASS | - | Validated: docs/pr-description.md has AI-Assisted Pull Request disclosure + Summary/Changes Made/Test Evidence/Known Limitations/Reviewer Checklist; all 27 diff files listed; CHANGELOG 1.0.0 entry present; no TBD/abs paths/tokens; final-scope docs-sync in sync after CHANGELOG reconciliation; nothing pushed (no remote branches, no upstream) | Phase B (push/PR) NOT run at that time: human said local only | SUCCEEDED |
| 2026-12-22 | 8 Phase B sub-step: publish feature branch | 1 | PASS | SIDE_EFFECT | Human explicitly requested publishing; remote was empty (ls-remote); branch published to origin; reconciled with ls-remote: remote SHA equals local HEAD 0584cda. Publishing main was blocked by the pre-tool-guard hook and not bypassed. PR creation not requested | none | SUCCEEDED |
