import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { InventoryPage } from '../Pages/InventoryPage';

type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },

    // This fixture asks for another fixture: loginPage.
    inventoryPage: async ({ page }, use) => {
        await page.goto('/inventory.html');   // already logged in, thanks to storageState
        await use(new InventoryPage(page));
    },
});

export { expect };  