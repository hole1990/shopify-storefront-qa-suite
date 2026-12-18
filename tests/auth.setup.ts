import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate as standard storefront user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // Wait until login succeeds and catalog loads
  await expect(page).toHaveURL(/inventory\.html/);

  // Save cookies and localStorage for reuse across specs
  await page.context().storageState({ path: authFile });
});