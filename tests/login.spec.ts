import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('valid user lands on the products page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('title')).toHaveText('Products');
});
test('wrong password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong');

    await expect(loginPage.error).toContainText('do not match');
});