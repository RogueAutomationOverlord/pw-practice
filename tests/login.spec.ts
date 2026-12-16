import { test, expect } from '../fixtures';

test.use({ storageState: { cookies: [], origins: [] } });   // start logged out

test('valid user lands on the products page', async ({ loginPage, validUser, page }) => {
  await loginPage.login(validUser.user, validUser.pass);

  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByTestId('title')).toHaveText('Products');
});

test('wrong password shows an error', async ({ loginPage, validUser }) => {
  await loginPage.login(validUser.user, 'wrong');

  await expect(loginPage.error).toContainText('do not match');
});

test.describe('locked-out user', () => {
  test.use({ validUser: { user: 'locked_out_user', pass: 'secret_sauce' } });

  test('sees the locked-out error', async ({ loginPage, validUser }) => {
    await loginPage.login(validUser.user, validUser.pass);
    await expect(loginPage.error).toContainText('locked out');
  });
});