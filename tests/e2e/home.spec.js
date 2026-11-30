const { expect, test } = require('@playwright/test');

test('homepage responds successfully', async ({ page }) => {
  const response = await page.goto('/');

  expect(response, 'The homepage should return a response').toBeTruthy();
  expect(response && response.ok(), 'The homepage should return a successful status').toBe(true);
});
