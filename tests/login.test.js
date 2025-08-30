const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');

describe('Login Page Tests', () => {
    let driver;
    let loginPage;

    beforeAll(async () => {
        driver = await new Builder().forBrowser('chrome').build();
        loginPage = new LoginPage(driver);
    });

    afterAll(async () => {
        await driver.quit();
    });

    test('Successful Login Test', async () => {
        await loginPage.navigateTo('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce'); // Valid credentials
        const url = await driver.getCurrentUrl();
        expect(url).toBe('https://www.saucedemo.com/inventory.html');
    });

    test('Unsuccessful Login Test', async () => {
        await loginPage.navigateTo('https://www.saucedemo.com/');
        await loginPage.login('locked_out_user', 'secret_sauce'); // Invalid credentials
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain('Epic sadface'); // Check if the error message contains expected text
    });
});
