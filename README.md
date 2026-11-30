# clinicaltrial_playwright

Playwright automation for clinical trial workflows, using JavaScript.

## Project structure

```text
.
|-- pages/             # Page objects for application screens
|-- tests/
|   |-- e2e/            # End-to-end test specifications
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

The starter test in `tests/e2e/home.spec.js` checks that the homepage responds
with a successful HTTP status. Add clinical-trial workflow specifications under
`tests/e2e/`, shared fixtures under `tests/fixtures/`, and page objects under
`pages/`. Import `test` from `tests/fixtures/test.js` and wrap each test action
in `step('Step name', async () => { ... })` to save a full-page screenshot after
the step. Screenshots are written to the test's `test-results` output folder,
including when a step fails.

Useful commands: `npm run test:ui`, `npm run test:headed`, and
`npm run test:report`.
