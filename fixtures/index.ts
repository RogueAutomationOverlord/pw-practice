import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

type MyFixtures = { loginPage: LoginPage };

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        console.log('1. SETUP: building LoginPage and opening the site');
        const loginPage = new LoginPage(page);
        await loginPage.goto();

        await use(loginPage);

        console.log('3. CLEANUP: test is over');
    },
});

export { expect };