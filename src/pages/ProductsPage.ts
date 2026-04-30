import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for Products/Dashboard Page
 */
export class ProductsPage extends BasePage {
  // Locators
  private readonly products: Locator;
  private readonly productCards: Locator;
  private readonly cartButton: Locator;
  private readonly addToCartButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.products = page.locator('.card-body');
    this.productCards = page.locator('.card-body');
    this.cartButton = page.locator('[routerlink*="cart"]');
    this.addToCartButtons = page.locator('.card-body button:has-text("Add To Cart")');
  }

  /**
   * Get all products on the page
   */
  async getAllProducts(): Promise<Locator[]> {
    await this.waitForElement(this.products.first());
    return await this.products.all();
  }

  /**
   * Add a specific product to cart by name
   */
  async addProductToCart(productName: string): Promise<void> {
    const products = await this.getAllProducts();
    
    for (const product of products) {
      const productTitle = await product.locator('b').textContent();
      if (productTitle?.trim() === productName) {
        await product.locator('button:has-text("Add To Cart")').click();
        // Wait for the product to be added
        await this.page.waitForLoadState('networkidle');
        break;
      }
    }
  }

  /**
   * Navigate to cart
   */
  async goToCart(): Promise<void> {
    await this.clickElement(this.cartButton);
    await this.waitForPageLoad();
  }

  /**
   * Check if product exists by name
   */
  async isProductDisplayed(productName: string): Promise<boolean> {
    const products = await this.getAllProducts();
    
    for (const product of products) {
      const productTitle = await product.locator('b').textContent();
      if (productTitle?.trim() === productName) {
        return true;
      }
    }
    return false;
  }
}
