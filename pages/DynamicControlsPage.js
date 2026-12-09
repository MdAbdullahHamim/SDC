
const { By } = require("selenium-webdriver");

class DynamicControlsPage {
    constructor(driver) {
        this.driver = driver;

        this.removeButton = By.css("#checkbox-example button");
        this.checkbox = By.id("checkbox");
        this.checkboxMessage = By.css("#checkbox-example #message");

        this.enableButton = By.css("#input-example button");
        this.textField = By.css("#input-example input");
        this.inputMessage = By.css("#input-example #message");
    }

    async open() {
        await this.driver.get(
            "https://the-internet.herokuapp.com/dynamic_controls"
        );
    }

    async clickRemove() {
        await this.driver.findElement(this.removeButton).click();
    }

    async waitForCheckboxRemoval() {
        await this.driver.wait(async () => {
            const messages = await this.driver.findElements(
                this.checkboxMessage
            );

            const checkboxes = await this.driver.findElements(
                this.checkbox
            );

            if (messages.length === 0) return false;

            const message = await messages[0].getText();

            return message.includes("It's gone!") &&
                   checkboxes.length === 0;
        }, 10000);
    }

    async isCheckboxPresent() {
        const elements = await this.driver.findElements(this.checkbox);
        return elements.length > 0;
    }

    async isTextFieldDisabled() {
        const field = await this.driver.findElement(this.textField);
        return !(await field.isEnabled());
    }

    async clickEnable() {
        await this.driver.findElement(this.enableButton).click();
    }

    async waitForTextFieldEnabled() {
        await this.driver.wait(async () => {
            const field = await this.driver.findElement(this.textField);

            const messages = await this.driver.findElements(
                this.inputMessage
            );

            if (messages.length === 0) return false;

            const enabled = await field.isEnabled();
            const message = await messages[0].getText();

            return enabled && message.includes("It's enabled!");
        }, 10000);
    }

    async enterName(name) {
        await this.driver.findElement(this.textField).sendKeys(name);
    }

    async getFieldValue() {
        return await this.driver
            .findElement(this.textField)
            .getAttribute("value");
    }

    async getInputMessage() {
        return await this.driver
            .findElement(this.inputMessage)
            .getText();
    }
}

module.exports = DynamicControlsPage;
