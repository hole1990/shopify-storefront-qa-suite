import { type Locator, type Page } from '@playwright/test';

export class CatalogPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly inventoryItems: Locator;
  readonly itemPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText('Products');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async sortBy(optionValue: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(optionValue);
  }

  async addProductToCartByName(productName: string) {
    const productCard = this.inventoryItems.filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getFirstAndLastPrices(): Promise<{ first: number; last: number }> {
    const firstText = await this.itemPrices.first().innerText();
    const lastText = await this.itemPrices.last().innerText();
    return {
      first: Number(firstText.replace('$', '')),
      last: Number(lastText.replace('$', '')),
    };
  }
}