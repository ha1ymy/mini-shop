import { test as base, expect } from '@playwright/test';
import { ShopPage } from '../pages/ShopPage';

export const test = base.extend<{ shop: ShopPage }>({
  shop: async ({ page }, use) => {
    const shop = new ShopPage(page);
    await shop.goto();
    await use(shop);
  },
});

export { expect };