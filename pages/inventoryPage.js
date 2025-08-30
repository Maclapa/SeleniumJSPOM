const BasePage = require('./basePage');

class InventoryPage extends BasePage {
    constructor(driver) {
        super(driver);
        this.pageHeader = { className: 'title' }; // Locator for Inventory header
        this.productContainer = { className: 'inventory_item' }; // Locator for product containers
    }

    async getPageTitle() {
        return await this.getText(this.pageHeader);
    }

    async countProducts() {
        const products = await this.driver.findElements(this.productContainer);
        return products.length;
    }
}

module.exports = InventoryPage;