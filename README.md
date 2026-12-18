# Shopify Storefront QA Automation Suite (Playwright + TypeScript)

![Playwright Tests](https://github.com/hole1990/shopify-storefront-qa-suite/actions/workflows/playwright.yml/badge.svg)

End-to-end UI, REST API, network mocking, multi-currency tax logic, and automated WCAG 2.2 accessibility test suite built with **Playwright**, **TypeScript**, **`@axe-core/playwright`**, and **GitHub Actions CI/CD**.

## Architecture & Highlights
- **Page Object Model (`pages/`)**: Modular `LoginPage`, `CatalogPage`, `CartPage`, and `CheckoutPage` classes using `readonly Locator` and resilient role-based / `data-test` selectors.
- **Auth State Reuse (`tests/auth.setup.ts`)**: Logs in once via a Playwright `setup` project, persists session state to `playwright/.auth/user.json`, and reuses it across specs (`tests/ui/authenticated-catalog.spec.ts`) to cut redundant UI login overhead.
- **REST API & Network Mocking (`tests/api/`)**:
  - Live `GET`/`POST`/404 contract validation using Playwright's `request` fixture (`products-api.spec.ts`).
  - Browser-level request interception with `page.route()` to simulate out-of-stock payloads and HTTP `500` server failures (`network-mocking.spec.ts`).
  - Parameterized multi-currency & regional tax validation (`currency-tax.spec.ts`).
- **Accessibility (`tests/a11y/`)**: Automated WCAG 2.2 Level A/AA scans via `@axe-core/playwright` with raw JSON violation reports attached directly to the HTML report.
- **Failure Diagnostics (`playwright.config.ts`)**: Automatic CI retries (`retries: 2`), `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, and `trace: 'on-first-retry'` for Trace Viewer debugging.
- **CI/CD Pipeline (`.github/workflows/playwright.yml`)**: Automated cross-browser runs on push/PR, manual `workflow_dispatch` tag selector (`all`, `@smoke`, `@api`, `@a11y`, `@e2e`), concurrency cancellation, and 14-day artifact retention.

## Project Structure
```text
├── .github/workflows/playwright.yml   # CI/CD pipeline with tag dispatch & artifacts
├── pages/                             # Page Object Model classes
├── tests/
│   ├── a11y/                          # WCAG 2.2 automated scans (@axe-core/playwright)
│   ├── api/                           # REST API contract, mocking & tax logic specs
│   ├── ui/                            # Smoke, authenticated catalog & E2E checkout specs
│   └── auth.setup.ts                  # Shared storageState login setup
├── utils/testData.ts                  # Strongly typed storefront product & market data
├── playwright.config.ts               # Browser matrix, retries, traces & setup deps
└── README.md