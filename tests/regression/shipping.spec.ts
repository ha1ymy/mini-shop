import { test, expect } from '../fixtures/test';

test.describe('shipping rule: free at $50.00 or more', () => {
  test('a $49.00 cart still pays $5.00 shipping', async ({ shop }) => {
    await shop.addToCart('Desk Lamp');

    await expect(shop.subtotal).toHaveText('$49.00');
    await expect(shop.shipping).toHaveText('$5.00');
    await expect(shop.total).toHaveText('$54.00');
  });

  test('a $53.00 cart ships free', async ({ shop }) => {
    await shop.addToCart('Canvas Backpack');
    await shop.addToCart('Steel Water Bottle');

    await expect(shop.subtotal).toHaveText('$53.00');
    await expect(shop.shipping).toHaveText('$0.00');
    await expect(shop.total).toHaveText('$53.00');
  });
});