const { By } = require('selenium-webdriver');

class BasePage {
    constructor(driver) {
        this.driver = driver;
    }

    async findElement(locator) {
        return await this.driver.findElement(locator);
    }

    async clickElement(locator) {
        const element = await this.findElement(locator);
        await element.click();
    }

    async typeText(locator, text) {
        const element = await this.findElement(locator);
        await element.sendKeys(text);
    }

    async navigateTo(url) {
        await this.driver.get(url);
    }

    async getText(locator) {
        const element = await this.findElement(locator);
        return await element.getText();
    }
}

module.exports = BasePage;