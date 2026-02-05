const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const users = require('../testdata/users');

test.describe('Login E2E Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC-01 Login success (Positive)', async () => {
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(loginPage.page.locator(loginPage.successMsg)).toBeVisible();
    await expect(loginPage.page.locator(loginPage.errorMsg)).toBeHidden();
  });

  test('TC-02 Login fail - invalid credential (Negative)', async () => {
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await expect(loginPage.page.locator(loginPage.errorMsg)).toBeVisible();
    await expect(loginPage.page.locator(loginPage.successMsg)).toBeHidden();
  });
});
