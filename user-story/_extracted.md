Source: user-story/user-story.txt   Extracted: 2026-12-18   Method: direct read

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
