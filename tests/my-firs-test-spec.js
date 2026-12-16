const { test, expect } = require('@playwright/test');

test('My first test', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Google/);
});

// npm test -- tests/my-firs-test-spec.js