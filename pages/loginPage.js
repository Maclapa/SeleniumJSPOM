const BasePage = require('./basePage');

class LoginPage extends BasePage {
    constructor(driver) {
        super(driver); // Call BasePage constructor
        this.usernameField = { id: 'user-name' }; // Locator for username input
        this.passwordField = { id: 'password' };  // Locator for password input
        this.loginButton = { id: 'login-button' }; // Locator for login button
        this.errorMessage = { css: '.error-message-container' }; // Error message container
    }

    async enterUsername(username) {
        await this.typeText(this.usernameField, username);
    }

    async enterPassword(password) {
        await this.typeText(this.passwordField, password);
    }

    async clickLogin() {
        await this.clickElement(this.loginButton);
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    async getErrorMessage() {
        return await this.getText(this.errorMessage);
    }
}

module.exports = LoginPage;