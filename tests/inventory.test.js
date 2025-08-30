const { Builder } = require('selenium-webdriver');
const LoginPage = require('../pages/loginPage');
const InventoryPage = require('../pages/inventoryPage');

describe('Inventory Page Tests', () => {
    let driver;
    let loginPage;
    let inventoryPage;

    beforeAll(async () => {
        driver = await new Builder().forBrowser('chrome').build();
        loginPage = new LoginPage(driver);
        inventoryPage = new InventoryPage(driver);
    });

    afterAll(async () => {
        await driver.quit();
    });

    test('Verify Inventory Page Title', async () => {
        await loginPage.navigateTo('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');
        const title = await inventoryPage.getPageTitle();
        expect(title).toBe('Products'); // Check if title matches
    });

    test('Count Products on Inventory Page', async () => {
        const count = await inventoryPage.countProducts();
        expect(count).toBeGreaterThan(0); // Check if there are products on the page
    });
});