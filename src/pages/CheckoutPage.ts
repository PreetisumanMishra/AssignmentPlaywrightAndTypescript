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
    console.log(`Attempting to select country with code: ${countryCode}`);
    
    // Wait for input to be visible and interactable
    await this.countryInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.page.waitForTimeout(500); // Small stability wait
    
    // Clear and type country code slowly
    await this.countryInput.click();
    await this.countryInput.clear();
    await this.page.waitForTimeout(300);
    
    // Type character by character to ensure dropdown appears
    for (const char of countryCode) {
      await this.countryInput.type(char, { delay: 100 });
    }
    
    await this.page.waitForTimeout(1000); // Wait for dropdown to populate
    
    // Check if dropdown appeared
    const isDropdownVisible = await this.countryDropdown.isVisible().catch(() => false);
    
    if (isDropdownVisible) {
      console.log('Country dropdown is visible, selecting from list');
      const countryOptions = this.page.locator('.ta-item');
      await countryOptions.first().waitFor({ state: 'visible', timeout: 5000 });
      
      const count = await countryOptions.count();
      console.log(`Found ${count} country options`);
      
      for (let i = 0; i < count; i++) {
        const text = await countryOptions.nth(i).textContent();
        console.log(`Option ${i}: ${text}`);
        if (text?.trim().toLowerCase().includes(countryCode.toLowerCase())) {
          await countryOptions.nth(i).click();
          console.log(`Selected country option: ${text}`);
          await this.page.waitForTimeout(500);
          return;
        }
      }
      
      // If no exact match, click first option
      console.log('No exact match, clicking first option');
      await countryOptions.first().click();
    } else {
      console.log('Country dropdown not visible, checking if country is pre-filled or trying button approach');
      
      // Check if there's a country select button or if we can proceed
      const currentValue = await this.countryInput.inputValue();
      console.log(`Current input value: ${currentValue}`);
      
      if (!currentValue || currentValue.length === 0) {
        // Try pressing arrow down and enter
        await this.countryInput.press('ArrowDown');
        await this.page.waitForTimeout(500);
        await this.countryInput.press('Enter');
        console.log('Pressed ArrowDown and Enter as fallback');
      }
    }
    
    await this.page.waitForTimeout(1000); // Wait for selection to register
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
    // Wait for order confirmation page to load
    await this.page.waitForLoadState('networkidle');
    await this.orderConfirmationMessage.waitFor({ state: 'visible', timeout: 20000 });
    
    // Try multiple approaches to get order ID
    try {
      // Approach 1: Try the original locator
      await this.orderIdElement.waitFor({ state: 'visible', timeout: 5000 });
      const orderText = await this.getText(this.orderIdElement);
      const orderId = orderText.split('|')[1]?.trim();
      if (orderId && orderId.length > 0) {
        return orderId;
      }
    } catch (e) {
      console.log('Approach 1 failed, trying alternative...');
    }
    
    // Approach 2: Get from page text content
    try {
      const pageText = await this.page.textContent('body');
      const match = pageText?.match(/([a-f0-9]{24})/);
      if (match && match[1]) {
        console.log('Order ID extracted via regex:', match[1]);
        return match[1];
      }
    } catch (e) {
      console.log('Approach 2 failed');
    }
    
    // Approach 3: Try label after text
    try {
      const labelText = await this.page.locator('label.ng-star-inserted').textContent();
      const orderId = labelText?.split('|')[1]?.trim();
      if (orderId && orderId.length > 0) {
        return orderId;
      }
    } catch (e) {
      console.log('Approach 3 failed');
    }
    
    throw new Error('Could not extract order ID from confirmation page');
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
