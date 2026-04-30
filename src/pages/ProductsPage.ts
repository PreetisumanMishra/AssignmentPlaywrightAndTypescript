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
        
        // Wait for toast notification to appear and disappear
        try {
          const toast = this.page.locator('#toast-container');
          await toast.waitFor({ state: 'visible', timeout: 5000 });
          await toast.waitFor({ state: 'hidden', timeout: 5000 });
        } catch (error) {
          // If toast doesn't appear, just wait a bit
          await this.page.waitForTimeout(2000);
        }
        
        await this.page.waitForLoadState('networkidle');
        break;
      }
    }
  }

  /**
   * Navigate to cart
   */
  async goToCart(): Promise<void> {
    await this.cartButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.clickElement(this.cartButton);
    await this.page.waitForURL(/.*cart/, { timeout: 15000 });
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
