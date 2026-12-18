import { test, expect } from '@playwright/test';
import { CatalogPage } from '../../pages/CatalogPage';

// Reuse saved authenticated state instead of logging in via UI
test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Authenticated Catalog Flows (Reused storageState)', { tag: '@smoke' }, () => {
  test('opens catalog directly without repeating UI login', async ({ page }) => {
    const catalogPage = new CatalogPage(page);

    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(catalogPage.heading).toBeVisible();
    await expect(catalogPage.inventoryItems).toHaveCount(6);
  });
});