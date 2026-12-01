# Clinical Trials Playwright Automation Framework

A Playwright-based automation framework developed to validate critical workflows on ClinicalTrials.gov using modern quality engineering practices.

## Highlights

- UI Automation
- API + UI Validation
- Accessibility Testing (Axe-Core)
- CSV Export Validation
- GitHub Actions CI/CD
- Playwright Reporting
- Allure Reporting
- Page Object Model
- Data-Driven Testing

---

## Technology Stack

- Playwright
- JavaScript
- Node.js
- GitHub Actions
- Axe-Core
- Allure

---

## Framework Architecture

```text
CSV Test Data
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
      v
ClinicalTrials API
```

---

## Key Features

### API + UI Validation

Validates that study information displayed in the UI matches backend API responses.

- Study ID verification
- Study Title verification
- Business-level data validation

<p align="center">
  <img src="docs/images/api-ui_validation.png" width="900">
</p>

---

### Accessibility Testing

Accessibility scans are executed using Axe-Core to identify WCAG compliance issues.

- Color contrast validation
- Accessible label validation
- Alternative text checks
- Interactive element validation

<p align="center">
  <img src="docs/images/accessibility_failure.png" width="900">
</p>

---

### GitHub Actions CI/CD

Automated execution and reporting pipeline.

- Automated Playwright execution
- Report publishing
- Artifact generation

<p align="center">
  <img src="docs/images/github_actions.png" width="900">
</p>

---

### Playwright Reporting

Detailed execution reports with screenshots and diagnostics.

<p align="center">
  <img src="docs/images/playwright_report1.png" width="900">
</p>

<p align="center">
  <img src="docs/images/playwright_report2.png" width="900">
</p>

---

### Allure Reporting

Advanced execution analytics and reporting dashboard.

<p align="center">
  <img src="docs/images/allure_report1.png" width="900">
</p>

<p align="center">
  <img src="docs/images/allure_report2.png" width="900">
</p>

---

## Test Coverage

### Functional Validation

- Search workflows
- Recruitment filtering
- Study detail verification
- Pagination validation

### API Validation

- UI vs API consistency checks
- NCT Identifier validation
- Study title validation

### Accessibility Validation

- Homepage scan
- Search results scan
- Study details scan

### Export Validation

- CSV download validation
- File metadata verification

---

## Running Tests

```bash
npm install

npm test

npm run test:accessibility

npm run test:headed

npx playwright show-report
```

---

## CI/CD

The test suite executes automatically through GitHub Actions and publishes execution reports.

---

## Future Enhancements

- Smoke/Regression tagging
- Negative testing scenarios
- Visual regression testing
- Performance validation

---

## Learning Outcomes

This project demonstrates:

- Test architecture
- API and UI consistency validation
- Accessibility testing
- CI/CD integration
- Data-driven execution
- Maintainable Playwright framework design
