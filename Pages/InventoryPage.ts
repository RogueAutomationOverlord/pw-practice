import { test, expect } from '../fixtures';
import { InventoryPage } from '../Pages/InventoryPage';

test('adding a product updates the cart badge', async ({ loginPage, page }) => {
  const inventory = new InventoryPage(page);

  await loginPage.login('standard_user', 'secret_sauce');
  await inventory.addToCart('Sauce Labs Backpack');

  await expect(inventory.cartBadge).toHaveText('1');
});