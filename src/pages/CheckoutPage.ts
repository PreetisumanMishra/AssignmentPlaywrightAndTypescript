import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Utils } from '../utils/helpers';

/**
 * Page Object Model for Checkout Page
 */
export class CheckoutPage extends BasePage {
  // Locators
  private readonly countryInput: Locator;
  private readonly countryDropdown: Locator;
  private readonly placeOrderButton: Locator;
  private readonly orderConfirmationMessage: Locator;
  private readonly orderIdElement: Locator;

  constructor(page: Page) {
    super(page);
    this.countryInput = page.locator('[placeholder="Select Country"]');
    this.countryDropdown = page.locator('.ta-results');
    this.placeOrderButton = page.locator('.action__submit');
    this.orderConfirmationMessage = page.locator('.hero-primary');
    this.orderIdElement = page.locator('.em-spacer-1 .ng-star-inserted');
  }

  /**
   * Select country from dropdown
   */
  async selectCountry(countryCode: string): Promise<void> {
    await this.fillText(this.countryInput, countryCode);
    await this.waitForElement(this.countryDropdown);
    
    const countryOptions = this.page.locator('.ta-item');
    const count = await countryOptions.count();
    
    for (let i = 0; i < count; i++) {
      const text = await countryOptions.nth(i).textContent();
      if (text?.trim().toLowerCase().includes(countryCode.toLowerCase())) {
        await countryOptions.nth(i).click();
        break;
      }
    }
  }

  /**
   * Place order
   */
  async placeOrder(): Promise<void> {
    await this.clickElement(this.placeOrderButton);
    await this.waitForPageLoad();
  }

  /**
   * Get order confirmation message
   */
  async getConfirmationMessage(): Promise<string> {
    await this.waitForElement(this.orderConfirmationMessage);
    return await this.getText(this.orderConfirmationMessage);
  }

  /**
   * Get order ID from confirmation page
   */
  async getOrderId(): Promise<string> {
    await this.waitForElement(this.orderIdElement);
    const orderText = await this.getText(this.orderIdElement);
    // Extract the order ID from the text
    const orderId = orderText.split('|')[1]?.trim() || '';
    return orderId;
  }

  /**
   * Complete checkout process
   */
  async completeCheckout(countryCode: string): Promise<string> {
    await this.selectCountry(countryCode);
    await this.placeOrder();
    return await this.getOrderId();
  }
}
