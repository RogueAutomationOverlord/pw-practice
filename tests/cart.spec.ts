import { test, expect } from '../fixtures';

test('adding a product updates the cart badge', async ({ inventoryPage }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await expect(inventoryPage.cartBadge).toHaveText('1');
});