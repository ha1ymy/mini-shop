import { expect, type Locator, type Page } from '@playwright/test';

export class ShopPage {
  readonly productCards: Locator;
  readonly cartCount: Locator;
  readonly cartItems: Locator;
  readonly subtotal: Locator;
  readonly shipping: Locator;
  readonly total: Locator;
  readonly checkoutButton: Locator;
  readonly confirmation: Locator;
  readonly emptyCartMessage: Locator;

  constructor(readonly page: Page) {
    this.productCards = page.getByTestId('product-card');
    this.cartCount = page.getByTestId('cart-count');
    this.cartItems = page.getByTestId('cart-item');
    this.subtotal = page.getByTestId('subtotal');
    this.shipping = page.getByTestId('shipping');
    this.total = page.getByTestId('total');
    this.checkoutButton = page.getByTestId('checkout-button');
    this.confirmation = page.getByTestId('order-confirmation');
    this.emptyCartMessage = page.getByTestId('empty-cart');
  }

  async goto() {
    await this.page.goto('/');
    // wait until the app has loaded the products, instead of sleeping
    await expect(this.productCards.first()).toBeVisible();
  }

  async addToCart(productName: string) {
    await this.page.getByRole('button', { name: `Add ${productName} to cart` }).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}