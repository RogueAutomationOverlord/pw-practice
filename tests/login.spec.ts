import { test, expect } from '../fixtures';

test.use({ storageState: { cookies: [], origins: [] } });   // empty cookies = logged out

test('valid user lands on the products page', async ({ loginPage, page }) => {
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('wrong password shows an error', async ({ loginPage }) => {
  await loginPage.login('standard_user', 'wrong');

  await expect(loginPage.error).toContainText('do not match');
});