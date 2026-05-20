const { expect } = require('@playwright/test');
exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#user-name');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    async goToLoginPage(url) {
        try {
            await this.page.goto(url);
            await this.usernameInput.waitFor({ state: 'visible' });
        } catch (error) {
            console.error('Error navigating to login page:', error.message);
            throw error;
        }
    }

    async login(username, password) {
        try {
            console.log(`Logging in with username: ${username} and password: ${password}`);
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
        } catch (error) {
            console.error('Error logging in:', error.message);
            throw error;
        }
    }

    async verifyLoginSuccess() {
        try {
            await expect(this.page).toHaveURL(/inventory.html/);
            await expect(this.page.locator('.title')).toHaveText('Products');
            console.log('Login successful, navigated to inventory page.');
        } catch (error) {
            console.error('Error verifying login success:', error.message);
            throw error;
        }
    }
}