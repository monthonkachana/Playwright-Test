const { test, expect } = require('@playwright/test');

test('open', async ({ page }) => {
  await page.goto('http://localhost:3000/login.html');

});
