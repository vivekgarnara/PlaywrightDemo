const { expect } = require('@playwright/test');
exports.CartPage = class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('#checkout');
    }

    async verifyNumberOfItemsInCart(expectedCount) {
        try {
            const actualCount = await this.cartItems.count();
            console.log(`Expected: ${expectedCount}, Actual: ${actualCount}`);
            await expect(this.cartItems).toHaveCount(expectedCount);
        } catch (error) {
            console.error('Error verifying number of items in cart:', error.message);
            throw error;
        }
    }

    async proceedToCheckout() {
        try {
            await this.checkoutButton.click();
        } catch (error) {
            console.error('Error proceeding to checkout:', error.message);
            throw error;
        }
    }
}