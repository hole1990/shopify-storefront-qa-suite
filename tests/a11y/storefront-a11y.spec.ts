import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { LoginPage } from '../../pages/LoginPage';
import { CatalogPage } from '../../pages/CatalogPage';

test.describe('Storefront WCAG 2.2 A/AA Accessibility Scans', { tag: '@a11y' }, () => {
  test('login page scan attaches violations report and checks critical WCAG rules', async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    // Attach full JSON report to Playwright HTML report for QA/leadership review
    await testInfo.attach('login-a11y-report.json', {
      body: JSON.stringify(accessibilityScanResults.violations, null, 2),
      contentType: 'application/json',
    });

    // Fail only if critical or serious violations exist (demo sites often have minor landmark warnings)
    const blockingViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    expect(blockingViolations).toEqual([]);
  });

  test('catalog page after login has no critical or serious WCAG violations', async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    const catalogPage = new CatalogPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(catalogPage.heading).toBeVisible();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    await testInfo.attach('catalog-a11y-report.json', {
      body: JSON.stringify(accessibilityScanResults.violations, null, 2),
      contentType: 'application/json',
    });

    const blockingViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );

    expect(blockingViolations).toEqual([]);
  });
});