
const { Builder, By } = require("selenium-webdriver");
const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");

const DynamicControlsPage = require("../pages/DynamicControlsPage");

let driver;
let page;

// Open a fresh browser and page before EACH test
beforeEach(async () => {
    driver = await new Builder()
        .forBrowser("chrome")
        .build();

    page = new DynamicControlsPage(driver);
    await page.open();
});

// Close the browser after EACH test
afterEach(async () => {
    if (driver) {
        await driver.quit();
        driver = null;
    }
});

// TEST 1: Remove Checkbox
test("Test 1: Remove the checkbox", async () => {

    await page.clickRemove();

    await page.waitForCheckboxRemoval();

    const message = await driver
        .findElement(By.css("#checkbox-example #message"))
        .getText();

    const checkboxExists = await page.isCheckboxPresent();

    assert.equal(message, "It's gone!");
    assert.equal(checkboxExists, false);

    console.log("PASS: Checkbox removed successfully!");
});

// TEST 2: Enable Text Field
test("Test 2: Enable the text field", async () => {

    // Check that the field is initially disabled
    const initiallyDisabled = await page.isTextFieldDisabled();

    assert.equal(initiallyDisabled, true);

    // Click Enable and wait
    await page.clickEnable();
    await page.waitForTextFieldEnabled();

    // Enter your name
    const myName = "Your Name";
    await page.enterName(myName);

    // Verify entered name
    const actualValue = await page.getFieldValue();

    assert.equal(actualValue, myName);

    // Verify success message
    const message = await page.getInputMessage();

    assert.equal(message, "It's enabled!");

    console.log("PASS: Text field enabled successfully!");
});
