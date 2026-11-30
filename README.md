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
objects under `pages/`. Search test terms are loaded from
`tests/test-data/search-terms.csv`; add one term per row under the `searchTerm`
header to generate UI search, pagination, API comparison, and CSV export tests
for additional searches. Each API comparison verifies the first 10 results'
NCT IDs and titles against the ClinicalTrials.gov study API. The export test
checks the CSV download response for the top 10 results. Import `test` from
`tests/fixtures/test.js` and wrap each test action in
`step('Step name', async () => { ... })` to save a full-page screenshot after
the step. Screenshots are written to the test's `test-results` output folder,
including when a step fails.

Useful commands: `npm run test:ui`, `npm run test:headed`, and
`npm run test:report`.

Accessibility checks use axe-core on the homepage and search results page:

```powershell
npx playwright test tests/e2e/accessibility.spec.js
```

The checks cover WCAG 2.0 A/AA, WCAG 2.1 A/AA, and WCAG 2.2 AA rules.

## Allure reports

Each Playwright run clears `allure-results/` first so the Allure report only
contains results from the latest run. Run the tests and open an interactive
Allure report:

```powershell
npm test
npm run test:allure
```

To generate a static report in `allure-report/` instead, run
`npm run report:allure`, then open it with `npx allure open allure-report`.
On pushes and manually dispatched runs, the GitHub Actions workflow publishes
the generated report to GitHub Pages and adds a direct link to the run summary.
Pull request runs keep the report as a downloadable artifact. Enable GitHub
Pages with GitHub Actions as the build and deployment source in the repository
settings.
