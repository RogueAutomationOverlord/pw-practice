import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { InventoryPage } from '../Pages/InventoryPage';

type User = { user: string; pass: string };

type MyFixtures = {
    validUser: User;
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    consoleLog: void;
};
type MyWorkerFixtures = {
    runId: string;
};


export const test = base.extend<MyFixtures, MyWorkerFixtures>({
    // OPTION: a default value that a test can override with test.use()
    validUser: [{ user: 'standard_user', pass: 'secret_sauce' }, { option: true }],

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },

    // Starts already logged in, from the storageState saved by auth.setup.ts
    inventoryPage: async ({ page }, use) => {
        await page.goto('/inventory.html');
        await use(new InventoryPage(page));
    },

    // AUTO: runs for every test, never asked for
    consoleLog: [async ({ page }, use, testInfo) => {
        const errors: string[] = [];
        page.on('console', (msg) => {
            if (msg.type() === 'error') errors.push(msg.text());
        });
        await use();
        if (errors.length) {
            await testInfo.attach('browser-console-errors', { body: errors.join('\n') });
        }
    }, { auto: true }],

    // WORKER scope: built once per worker process, shared by its tests
    runId: [async ({ }, use, workerInfo) => {
        await use(`run-${Date.now()}-worker${workerInfo.workerIndex}`);
    }, { scope: 'worker' }],
});

export { expect };