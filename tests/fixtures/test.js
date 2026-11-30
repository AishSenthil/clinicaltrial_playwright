const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  step: async ({ page }, use, testInfo) => {
    let stepNumber = 0;

    await use(async (title, callback) => {
      return base.step(title, async () => {
        try {
          return await callback();
        } finally {
          stepNumber += 1;
          const safeTitle =
            title
              .replace(/[^a-z0-9]+/gi, '-')
              .replace(/^-|-$/g, '')
              .toLowerCase()
              .slice(0, 60) || 'step';
          const screenshotPath = testInfo.outputPath(
            'step-screenshots',
            `${String(stepNumber).padStart(3, '0')}-${safeTitle}.png`,
          );

          await page.screenshot({ path: screenshotPath, fullPage: true });
          await testInfo.attach(title, {
            path: screenshotPath,
            contentType: 'image/png',
          });
        }
      });
    });
  },
});

module.exports = { expect, test };
