import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for Cart Page
 */
export class CartPage extends BasePage {
  // Locators
  private readonly cartProducts: Locator;
  private readonly checkoutButton: Locator;
  private readonly productNames: Locator;

  constructor(page: Page) {
    super(page);
    this.cartProducts = page.locator('.cartSection');
    this.checkoutButton = page.locator('text=Checkout');
    this.productNames = page.locator('.cartSection h3');
  }

  /**
   * Get all products in cart
   */
  async getCartProducts(): Promise<string[]> {
    await this.waitForElement(this.cartProducts.first());
    const products = await this.productNames.allTextContents();
    return products;
  }

  /**
   * Verify if product is in cart
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const products = await this.getCartProducts();
    return products.some(product => product.trim() === productName);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    // Wait for checkout button to be visible and enabled
    await this.checkoutButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.page.waitForTimeout(1000); // Small wait for page stability
    await this.clickElement(this.checkoutButton);
    await this.waitForPageLoad();
  }
}
