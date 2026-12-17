# Shopify Storefront QA Automation Suite (Playwright + TypeScript)

![Playwright Tests](https://github.com/hole1990/shopify-storefront-qa-suite/actions/workflows/playwright.yml/badge.svg)

End-to-end UI, REST API, multi-currency tax logic, and automated WCAG 2.2 accessibility test suite built with **Playwright**, **TypeScript**, **`@axe-core/playwright`**, and **GitHub Actions CI/CD**.

## Test Coverage
- **UI Smoke & E2E Checkout (`tests/ui/`)**: Login, catalog sorting, cart flows, and full multi-item checkout with subtotal + tax reconciliation using Page Object Model classes (`pages/`).
- **REST API & Data Logic (`tests/api/`)**: HTTP status/contract validation (`GET`/`POST`/404 handling) and parameterized regional VAT/currency calculations (`utils/testData.ts`).
- **Accessibility (`tests/a11y/`)**: Automated WCAG 2.2 A/AA scans via `@axe-core/playwright` with JSON violation reports attached directly to the Playwright HTML report.

## Tech Stack
- **Framework:** Playwright Test (TypeScript)
- **Architecture:** Page Object Model (`readonly Locator`)
- **Accessibility:** `@axe-core/playwright` (aligned with DHS Trusted Tester™ practices)
- **CI/CD:** GitHub Actions (automated cloud runs on every push to `main`)

## Run Locally
```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report