import { test, expect } from '@playwright/test';

const API_URL = 'https://dummyjson.com/products/1';

test.describe('Network Interception & API Mocking', () => {
  test('mocks a product API response to simulate an out-of-stock storefront item', async ({ page }) => {
    // Intercept browser requests matching the product endpoint and return a mocked JSON payload
    await page.route(API_URL, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 1,
          title: 'Mocked Limited Edition Hardcover',
          price: 89.99,
          stock: 0,
          availabilityStatus: 'Out of Stock',
        }),
      });
    });

    // Trigger the request from the browser context so page.route() intercepts it
    await page.goto('about:blank');
    const result = await page.evaluate(async (url) => {
      const res = await fetch(url);
      return { status: res.status, data: await res.json() };
    }, API_URL);

    expect(result.status).toBe(200);
    expect(result.data.title).toBe('Mocked Limited Edition Hardcover');
    expect(result.data.stock).toBe(0);
    expect(result.data.availabilityStatus).toBe('Out of Stock');
  });

  test('simulates an HTTP 500 backend failure without touching the live server', async ({ page }) => {
    await page.route(API_URL, async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          error: 'Internal Server Error',
          message: 'Inventory service temporarily unavailable',
        }),
      });
    });

    await page.goto('about:blank');
    const result = await page.evaluate(async (url) => {
      const res = await fetch(url);
      return { status: res.status, data: await res.json() };
    }, API_URL);

    expect(result.status).toBe(500);
    expect(result.data.message).toContain('temporarily unavailable');
  });
});