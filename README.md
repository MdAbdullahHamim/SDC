
# Selenium Dynamic Controls Automation

## Project Description
This project automates two test cases on the Dynamic Controls page using JavaScript and Selenium WebDriver.

Website: https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used
- JavaScript
- Node.js
- Selenium WebDriver
- Google Chrome
- VS Code

## Test Cases

### Test 1: Remove Checkbox
1. Open the Dynamic Controls page.
2. Click the Remove button.
3. Wait for the message "It's gone!".
4. Verify that the checkbox is no longer present.

### Test 2: Enable Text Field
1. Open a fresh Dynamic Controls page.
2. Verify that the text field is disabled.
3. Click the Enable button.
4. Wait until the text field is enabled.
5. Enter your name.
6. Verify that your name appears in the field.
7. Verify the message "It's enabled!".

## Project Structure

selenium-dynamic-controls/
- pages/
  - DynamicControlsPage.js
- tests/
  - dynamicControls.test.js
- screenshots/
  - test-results.png
- .gitignore
- package.json
- README.md

## How to Run

Install dependencies:

npm install

Run tests:

npm test

## Test Results

Both automated test cases should pass.

![Terminal Test Results](screenshots/test-results.png)

## Important Notes
- Explicit waits are used.
- driver.sleep() is not used.
- Each test runs on a freshly opened page.
- node_modules is excluded using .gitignore.
