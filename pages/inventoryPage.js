const { expect } = require('@playwright/test');
exports.InventoryPage = class InventoryPage {
    constructor(page) {
        this.page = page;
        this.productTitle = page.locator('.title');
        this.sortDropdown = page.locator('.product_sort_container');
        this.productPrices = page.locator('.inventory_item_price');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async sortByLowToHigh() {
        try {
            await this.sortDropdown.selectOption('lohi');
        } catch (error) {
            console.error('Error selecting sort option:', error.message);
            throw error;
        }
    }

    async verifyPricesSortedLowToHigh() {
        try {
            const pricesText = await this.productPrices.allTextContents();

            const prices = pricesText.map(price => parseFloat(price.replace('$', '')));
            console.log("Actual Prices:", prices);

            const sortedPrices = [...prices].sort((a, b) => a - b);
            console.log("Expected Sorted:", sortedPrices);

            await expect(prices).toEqual(sortedPrices);
        } catch (error) {
            console.error('Error verifying sorted prices:', error.message);
            throw error;
        }
    }

    async addFirstNProductsToCart(count) {
        try {
            const totalItems = await this.inventoryItems.count();

            for (let i = 0; i < Math.min(count, totalItems); i++) {
                const item = this.inventoryItems.nth(i);
                const addButton = item.getByRole('button', { name: 'Add to cart' });
                await addButton.click();
                await item.getByRole('button', { name: 'Remove' }).waitFor();
            }
        } catch (error) {
            console.error('Error adding products to cart:', error.message);
            throw error;
        }
    }

    async openCart() {
        try {
            await this.cartIcon.click();
        } catch (error) {
            console.error('Error opening cart:', error.message);
            throw error;
        }
    }
}
