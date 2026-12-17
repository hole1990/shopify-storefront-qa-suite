import { test, expect } from '@playwright/test';
import {
  STOREFRONT_PRODUCTS,
  INTERNATIONAL_MARKETS,
  calculateTotalWithTax,
} from '../../utils/testData';

test.describe('Multi-Currency & Regional Tax Calculation Logic', () => {
  test('filters only in-stock products for active storefront catalog', () => {
    const availableProducts = STOREFRONT_PRODUCTS.filter((item) => item.inStock);

    expect(availableProducts).toHaveLength(2);
    expect(availableProducts.map((item) => item.sku)).toEqual([
      'SN-BOOK-101',
      'SN-SUB-202',
    ]);
  });

  for (const market of INTERNATIONAL_MARKETS) {
    test(`calculates accurate regional tax total for ${market.countryCode} (${market.currency})`, () => {
      const book = STOREFRONT_PRODUCTS[0]; // $100.00 base price
      const finalTotal = calculateTotalWithTax(book.basePriceUsd, market);

      const expectedTotal = Number(
        (book.basePriceUsd * market.conversionRate * (1 + market.vatRate)).toFixed(2)
      );

      expect(finalTotal).toBe(expectedTotal);
      expect(finalTotal).toBeGreaterThan(0);
    });
  }
});