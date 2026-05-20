const { test } = require('@playwright/test')
const { LoginPage } = require('../pages/loginPage')
const { InventoryPage } = require('../pages/inventoryPage')
const { CartPage } = require('../pages/cartPage')
const { CheckoutPage } = require('../pages/checkoutPage')
const { getExcelData } = require('../utils/excelUtils')
const allure = require("allure-js-commons");
const path = require('path');

const excelData = getExcelData(path.join(__dirname, '../test-data/testData.xlsx'), 'DemoData');
const testData = excelData[0];

test.describe('demo test', () => {
    test('check out flow test', async ({ page }) => {

        // Add metadata to report
        await allure.epic("Source Demo");
        await allure.feature("Checkout Flow");
        await allure.description("The test verifies the checkout flow of the SauceDemo application, including login, product sorting, adding items to cart, and completing the checkout process.");
        await allure.owner("vivek garnara");

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        const addNumberOfProducts = 3;

        try {
            // Login
            await allure.step('Login to SauceDemo', async () => {
                await loginPage.goToLoginPage(testData.URL.trim());
                await loginPage.login(testData.Username.trim(), testData.Password.trim());
                await loginPage.verifyLoginSuccess();
            });

            // Sort products and verify
            await allure.step('Sort products from Low to High and verify sorting', async () => {
                await inventoryPage.sortByLowToHigh();
                await inventoryPage.verifyPricesSortedLowToHigh();
            });

            // Add products to cart and open cart
            await allure.step('Add products to cart and open cart', async () => {
                await inventoryPage.addFirstNProductsToCart(addNumberOfProducts);
                await inventoryPage.openCart();
            });

            // Verify cart contents and proceed to checkout
            await allure.step('Verify correct number of products in cart and checkout', async () => {
                await cartPage.verifyNumberOfItemsInCart(addNumberOfProducts);
                await cartPage.proceedToCheckout();
            });

            // Fill checkout information and finish checkout
            await allure.step('Fill checkout information and finish checkout', async () => {
                await checkoutPage.fillCheckoutInformation(testData.Firstname.trim(), testData.Lastname.trim(), testData.Postalcode.toString().trim());
                await checkoutPage.continueToOverview();
                await checkoutPage.verifyNumberOfItems(addNumberOfProducts);
                await checkoutPage.verifyItemTotal();
                await checkoutPage.finishCheckout(testData.SuccessText.trim());
            });

            await allure.step("Finish Checkout", async () => {
                await page.screenshot({ path: "finish-checkout.png", fullPage: true });
            });

        } catch (error) {
            console.error('Test failed:', error.message);
            await page.screenshot({ path: 'error-screenshot.png', fullPage: true });
            throw error;
        }

    })
})