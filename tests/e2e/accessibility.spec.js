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

  if (violations.length > 0) {
    const separator = '='.repeat(44);
    console.error(`Accessibility scan result: FAIL (${violations.length} violation(s))`);

    for (const [index, violation] of violations.entries()) {
      const nodeDetails = violation.nodes.flatMap((node, nodeIndex) => [
        `Node #${nodeIndex + 1}`,
        `${'Target'.padEnd(19)}: ${node.target.join(', ')}`,
        `${'Failure summary'.padEnd(19)}:`,
        ...(node.failureSummary || 'No failure summary provided')
          .split('\n')
          .map((line) => `  ${line}`),
        `${'HTML'.padEnd(19)}: ${node.html}`,
        '',
      ]);

      console.error(
        [
          separator,
          `Accessibility Violation #${index + 1}`,
          separator,
          `${'Impact'.padEnd(19)}: ${violation.impact}`,
          `${'Rule ID'.padEnd(19)}: ${violation.id}`,
          `${'Issue'.padEnd(19)}: ${violation.help}`,
          `${'Description'.padEnd(19)}: ${violation.description}`,
          `${'Help'.padEnd(19)}: ${violation.helpUrl}`,
          `${'Affected nodes'.padEnd(19)}: ${violation.nodes.length}`,
          '',
          ...nodeDetails,
          `${'Validation Result'.padEnd(19)}: FAIL`,
          separator,
        ].join('\n'),
      );
    }
  }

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
