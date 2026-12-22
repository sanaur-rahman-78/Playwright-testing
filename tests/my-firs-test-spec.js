const { test, expect } = require('@playwright/test');

test('My first test', async ({ page }) => {
  await page.goto('https://facebook.com')
  await expect(page).toHaveTitle('Facebook');


})
