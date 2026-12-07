import { test, expect } from '../fixtures/test';

test('user can complete checkout', async ({ shop }) => {
  await shop.addToCart('Canvas Backpack');
  await shop.addToCart('Steel Water Bottle');
  await shop.checkout();

  await expect(shop.confirmation).toContainText(/Order #\d+ confirmed/);
  await expect(shop.confirmation).toContainText('Total paid: $53.00');
  await expect(shop.cartCount).toHaveText('0');
  await expect(shop.emptyCartMessage).toBeVisible();
});