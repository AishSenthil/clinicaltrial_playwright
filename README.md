# Clinical Trials Playwright Automation Framework

A Playwright-based automation framework developed to validate critical workflows on ClinicalTrials.gov using modern quality engineering practices.

The project demonstrates UI automation, API validation, accessibility testing, data-driven execution, export verification, and CI/CD integration through GitHub Actions.

---

## Project Objectives

This framework was built to:

- Automate key ClinicalTrials.gov user journeys
- Validate search and filtering functionality
- Verify study information accuracy
- Compare UI data against backend API responses
- Validate CSV export functionality
- Perform accessibility checks
- Demonstrate maintainable Playwright framework design

---

## Technology Stack

- Playwright
- JavaScript
- Node.js
- GitHub Actions
- Axe-Core Accessibility Testing

---

## Framework Design

```
Test Data (CSV)
        |
        v
   Test Specs
        |
        v
  Page Objects
        |
        v
 ClinicalTrials UI
        |
        +------------+
                     |
                     v
             ClinicalTrials API
```

---

## Folder Structure

```text
clinicaltrial_playwright
│
├── pages/
│   ├── search-page.js
│   └── study-details-page.js
│
├── tests/
│   ├── e2e/
│   ├── fixtures/
│   └── test-data/
│
├── playwright-report/
│
├── global-setup.js
├── playwright.config.js
└── README.md
```

---

## Key Features

### Data-Driven Testing

Search terms are maintained externally through CSV files and dynamically executed by the test suite.

### Page Object Model

Reusable page objects encapsulate page interactions and locator strategies.

### API + UI Validation

UI search results are validated against ClinicalTrials.gov API responses to ensure data consistency.

Example validations:

- Study ID verification
- Study title verification
- API response validation

<p align="center">
  <img src="docs/images/api_ui_validation.png" width="900">
</p>

### Accessibility Testing

Accessibility scans are executed using Axe-Core to identify common WCAG compliance issues.
<p align="center">
  <img src="docs/images/accessibility_failure.png" width="900">
</p>

### Export Validation

CSV export functionality is validated by verifying:

- Response status
- Content type
- Download metadata
- Exported record count

### GitHub Actions CI/CD

Automated execution is configured through GitHub Actions to support continuous testing.

<p align="center">
  <img src="docs/images/github_actions.png" width="900">
</p>

---

## Test Coverage

### Search Validation

- Search for clinical conditions
- Validate results are returned
- Verify search result counts

### Recruitment Status Filtering

- Apply recruiting filter
- Validate returned studies

### Study Details Validation

- Open study details
- Validate study identifiers
- Verify sponsor information

### Pagination Validation

- Navigate through result pages
- Verify page transitions

### API Validation

- Compare UI results with API responses
- Validate study title consistency
- Validate NCT identifiers

### Export Validation

- Export top results
- Validate generated CSV content

### Accessibility Validation

- Home page accessibility scan
- Search result page accessibility scan
- Study details page accessibility scan

---

## Sample Business Validation

Instead of validating only page rendering:

```javascript
expect(resultsVisible).toBeTruthy();
```

The framework validates actual business outcomes:

```javascript
expect(resultCount).toBeGreaterThan(0);

expect(apiStudy.protocolSection.identificationModule.nctId)
  .toBe(uiStudy.studyId);
```

---

## Running Tests

Install dependencies:

```bash
npm install
```

Run the standard suite (excluding accessibility scans):

```bash
npm test
```

Run the accessibility scans separately:

```bash
npm run test:accessibility
```

Run the complete suite, including accessibility scans:

```bash
npm run test:all
```

Execute in headed mode:

```bash
npm run test:headed
```

Open HTML report:

```bash
npx playwright show-report
```
<p align="center">
  <img src="docs/images/playwright_report1.png" width="900">
</p>

<p align="center">
  <img src="docs/images/playwright_report2.png" width="900">
</p>

<p align="center">
  <img src="docs/images/allure_report1.png" width="900">
</p>

<p align="center">
  <img src="docs/images/allure_report2.png" width="900">
</p>

---

## CI/CD

Tests are automatically executed through GitHub Actions.

Workflow includes:

- Dependency installation
- Playwright execution
- Test reporting
- Artifact generation

---

## Future Enhancements

- Negative test scenarios
- Test tagging (Smoke / Regression)
- Enhanced reporting dashboards
- Performance validation
- Visual regression testing

---

## Learning Outcomes

This project focuses on quality engineering principles beyond UI automation, including:

- Test architecture
- Data-driven execution
- API and UI consistency validation
- Accessibility testing
- CI/CD integration
- Maintainable Playwright framework design