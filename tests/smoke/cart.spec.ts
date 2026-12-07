import { test, expect } from '../fixtures/test';

test('adding a product updates the cart and totals', async ({ shop }) => {
  await shop.addToCart('Canvas Backpack');

  await expect(shop.cartCount).toHaveText('1');
  await expect(shop.cartItems).toContainText('Canvas Backpack');
  await expect(shop.subtotal).toHaveText('$35.00');
  await expect(shop.shipping).toHaveText('$5.00');
  await expect(shop.total).toHaveText('$40.00');
});