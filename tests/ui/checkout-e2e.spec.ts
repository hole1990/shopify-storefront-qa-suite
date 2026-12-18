import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CatalogPage } from '../../pages/CatalogPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('End-to-End Storefront Checkout Flow', { tag: ['@e2e', '@critical'] }, () => {
  test('completes full multi-item purchase and verifies tax + total math', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const catalogPage = new CatalogPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login and add two products to cart
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await catalogPage.addProductToCartByName('Sauce Labs Backpack');
    await catalogPage.addProductToCartByName('Sauce Labs Bike Light');
    await expect(catalogPage.cartBadge).toHaveText('2');

    // 2. Open cart and proceed to checkout
    await catalogPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    await cartPage.proceedToCheckout();

    // 3. Enter shipping details and verify order summary math
    await checkoutPage.fillShippingDetails('Vishal', 'Hole', '412308');
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    const { subtotal, tax, total } = await checkoutPage.getOrderSummaryTotals();
    const expectedTotal = Number((subtotal + tax).toFixed(2));
    expect(total).toBe(expectedTotal);

    // 4. Complete order and verify confirmation banner
    await checkoutPage.completeOrder();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});