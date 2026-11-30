# clinicaltrial_playwright

Playwright automation for clinical trial workflows, using JavaScript.

## Project structure

```text
.
|-- pages/             # Search and study-details page objects
|-- tests/
|   |-- e2e/            # Homepage and search end-to-end tests
|   |-- fixtures/       # Shared Playwright fixtures
|   `-- test-data/      # Test input data
`-- playwright.config.js
```

## Getting started

Install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

Run the suite against the configured ClinicalTrials.gov base URL:

```powershell
npm test
```

The tests in `tests/e2e/` cover the homepage and ClinicalTrials.gov search
workflow. Search actions and study detail assertions are organized in page
objects under `pages/`. Import `test` from `tests/fixtures/test.js` and wrap
each test action in `step('Step name', async () => { ... })` to save a full-page
screenshot after the step. Screenshots are written to the test's `test-results`
output folder, including when a step fails.

Useful commands: `npm run test:ui`, `npm run test:headed`, and
`npm run test:report`.

## Allure reports

The test run writes Allure result data to `allure-results/` alongside the
Playwright HTML report. Run the tests and open an interactive Allure report:

```powershell
npm test
npm run test:allure
```

To generate a static report in `allure-report/` instead, run
`npm run report:allure`, then open it with `npx allure open allure-report`.
