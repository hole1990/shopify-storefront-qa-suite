import { test, expect } from '@playwright/test';

const STOREFRONT_URL = 'https://www.saucedemo.com';

test.describe('Storefront UI Smoke Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(STOREFRONT_URL);
  });

  test('logs in as standard user and loads product catalog', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();

    const inventoryItems = page.locator('[data-test="inventory-item"]');
    await expect(inventoryItems).toHaveCount(6);
  });

  test('sorts catalog products by price from low to high', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const sortDropdown = page.locator('[data-test="product-sort-container"]');
    await sortDropdown.selectOption('lohi');

    const itemPrices = page.locator('[data-test="inventory-item-price"]');
    const firstPriceText = await itemPrices.first().innerText();
    const lastPriceText = await itemPrices.last().innerText();

    const firstPrice = Number(firstPriceText.replace('$', ''));
    const lastPrice = Number(lastPriceText.replace('$', ''));

    expect(firstPrice).toBeLessThan(lastPrice);
    expect(firstPrice).toBe(7.99);
  });

  test('displays error banner for locked-out storefront user', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorBanner = page.locator('[data-test="error"]');
    await expect(errorBanner).toBeVisible();
    await expect(errorBanner).toContainText('Sorry, this user has been locked out.');
  });
});