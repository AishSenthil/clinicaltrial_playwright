const AxeBuilder = require('@axe-core/playwright').default;
const { expect, test } = require('../fixtures/test');
const { SearchPage } = require('../../pages/search-page');

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function expectNoAccessibilityViolations(page) {
  const { violations } = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  const summary = violations.map((violation) => {
    const targets = violation.nodes.flatMap((node) => node.target);
    return `[${violation.impact}] ${violation.id}: ${violation.help} (${targets.join(', ')})`;
  });

  expect(summary, summary.join('\n') || 'No WCAG accessibility violations found').toEqual([]);
}

test('homepage meets WCAG accessibility rules', async ({ page }) => {
  const response = await page.goto('/');
  expect(response && response.ok(), 'Homepage should load successfully').toBe(true);

  await expectNoAccessibilityViolations(page);
});

test('search results page meets WCAG accessibility rules', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.searchFor('diabetes');

  await expectNoAccessibilityViolations(page);
});
