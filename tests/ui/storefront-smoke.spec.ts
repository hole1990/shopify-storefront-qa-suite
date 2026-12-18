import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { CatalogPage } from '../../pages/CatalogPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Storefront UI Smoke Tests (POM)', { tag: '@smoke' }, () => {
  let loginPage: LoginPage;
  let catalogPage: CatalogPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    catalogPage = new CatalogPage(page);
    cartPage = new CartPage(page);
    await loginPage.goto();
  });

  test('logs in as standard user and loads product catalog', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(catalogPage.heading).toBeVisible();
    await expect(catalogPage.inventoryItems).toHaveCount(6);
  });

  test('sorts catalog products by price from low to high', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await catalogPage.sortBy('lohi');

    const { first, last } = await catalogPage.getFirstAndLastPrices();
    expect(first).toBeLessThan(last);
    expect(first).toBe(7.99);
  });

  test('adds product to cart and verifies item in cart page', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await catalogPage.addProductToCartByName('Sauce Labs Backpack');

    await expect(catalogPage.cartBadge).toHaveText('1');
    await catalogPage.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems.first()).toContainText('Sauce Labs Backpack');
  });

  test('displays error banner for locked-out storefront user', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText(
      'Sorry, this user has been locked out.'
    );
  });
});