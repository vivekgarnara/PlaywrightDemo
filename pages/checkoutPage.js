const { expect } = require('@playwright/test');
exports.CheckoutPage = class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');

        this.cartItems = page.locator('.cart_item');
        this.itemPrices = page.locator('.inventory_item_price');
        this.itemTotalLabel = page.locator('.summary_subtotal_label');

        this.finishButton = page.locator('#finish');
        this.completeHeader = page.locator('.complete-header');
    }

    async fillCheckoutInformation(firstName, lastName, postalCode) {
        try {
            await this.firstNameInput.fill(firstName);
            await this.lastNameInput.fill(lastName);
            await this.postalCodeInput.fill(postalCode);
        } catch (error) {
            console.error('Error filling checkout information:', error.message);
            throw error;
        }
    }

    async continueToOverview() {
        try {
            await this.continueButton.click();
            await expect(this.page).toHaveURL(/checkout-step-two.html/);
        } catch (error) {
            console.error('Error continuing to overview:', error.message);
            throw error;
        }
    }

    async verifyNumberOfItems(expectedCount) {
        try {
            await expect(this.cartItems).toHaveCount(expectedCount);
        } catch (error) {
            console.error('Error verifying number of items:', error.message);
            throw error;
        }
    }

    async verifyItemTotal() {
        try {
            const priceTexts = await this.itemPrices.allTextContents();
            const prices = priceTexts.map(price => parseFloat(price.replace('$', '')));
            const calculatedTotal = prices.reduce((sum, price) => sum + price, 0);
            console.log("Calculated Total:", calculatedTotal);

            const totalText = await this.itemTotalLabel.textContent();
            const displayedTotal = parseFloat(totalText.replace('Item total: $', ''));
            console.log("Displayed Total:", displayedTotal);

            await expect(calculatedTotal).toBeCloseTo(displayedTotal, 2);
        } catch (error) {
            console.error('Error verifying item total:', error.message);
            throw error;
        }
    }

    async finishCheckout(successText) {
        try {
            await this.finishButton.click();
            await expect(this.completeHeader).toHaveText(successText);
        } catch (error) {
            console.error('Error finishing checkout:', error.message);
            throw error;
        }
    }
}