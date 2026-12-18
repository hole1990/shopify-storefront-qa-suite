import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://dummyjson.com';

test.describe('Storefront Products REST API Validation', { tag: '@api' }, () => {
  test('GET /products returns HTTP 200 and valid product contract', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products?limit=5`);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.products).toHaveLength(5);
    expect(body.total).toBeGreaterThan(0);

    // Validate key contract fields on the first product without brittle full-object matching
    expect(body.products[0]).toMatchObject({
      id: expect.any(Number),
      title: expect.any(String),
      price: expect.any(Number),
      stock: expect.any(Number),
    });
  });

  test('GET /products/99999 returns HTTP 404 for non-existent SKU', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products/99999`);

    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toContain('not found');
  });

  test('POST /products/add creates a simulated storefront product payload', async ({ request }) => {
    const newProduct = {
      title: 'Computational Physics Hardcover',
      price: 129.99,
      category: 'books',
    };

    const response = await request.post(`${API_BASE_URL}/products/add`, {
      data: newProduct,
    });

    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created).toMatchObject({
      id: expect.any(Number),
      title: newProduct.title,
      price: newProduct.price,
      category: newProduct.category,
    });
  });
});