import { test, expect } from '../fixtures/test';

test('home page lists the 4 products', async ({ shop }) => {
  await expect(shop.page.getByRole('heading', { name: 'Mini Shop' })).toBeVisible();
  await expect(shop.productCards).toHaveCount(4);
});