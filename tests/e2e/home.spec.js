const { expect, test } = require('../fixtures/test');

test('homepage responds successfully', async ({ page, step }) => {
  let response;

  await step('Open the homepage', async () => {
    response = await page.goto('/');
  });

  await step('Check the homepage response', async () => {
    expect(response, 'The homepage should return a response').toBeTruthy();
    expect(response && response.ok(), 'The homepage should return a successful status').toBe(true);
  });
});
