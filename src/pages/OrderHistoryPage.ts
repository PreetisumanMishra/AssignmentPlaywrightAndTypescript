import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model for Order History Page
 */
export class OrderHistoryPage extends BasePage {
  // Locators
  private readonly ordersButton: Locator;
  private readonly orderTable: Locator;
  private readonly orderRows: Locator;
  private readonly orderIds: Locator;

  constructor(page: Page) {
    super(page);
    this.ordersButton = page.locator('button[routerlink*="myorders"]');
    this.orderTable = page.locator('table');
    this.orderRows = page.locator('tbody tr');
    this.orderIds = page.locator('th[scope="row"]');
  }

  /**
   * Navigate to order history page
   */
  async navigateToOrders(): Promise<void> {
    await this.clickElement(this.ordersButton);
    await this.waitForPageLoad();
  }

  /**
   * Get all order IDs from the table
   */
  async getAllOrderIds(): Promise<string[]> {
    await this.waitForElement(this.orderTable);
    const orderIds = await this.orderIds.allTextContents();
    return orderIds.map(id => id.trim());
  }

  /**
   * Verify if order ID exists in order history
   */
  async isOrderIdPresent(orderId: string): Promise<boolean> {
    await this.waitForElement(this.orderTable);
    const orderIds = await this.getAllOrderIds();
    return orderIds.includes(orderId);
  }

  /**
   * Get order details by order ID
   */
  async getOrderDetails(orderId: string): Promise<any> {
    await this.waitForElement(this.orderTable);
    const rows = await this.orderRows.all();
    
    for (const row of rows) {
      const rowOrderId = await row.locator('th').textContent();
      if (rowOrderId?.trim() === orderId) {
        // Try multiple approaches to get product name
        let productName = '';
        
        try {
          // Approach 1: td:nth-child(2)
          productName = await row.locator('td:nth-child(2)').textContent() || '';
        } catch (e) {
          // Try alternative selectors
        }
        
        if (!productName || productName.trim().length === 0) {
          try {
            // Approach 2: First td element
            productName = await row.locator('td').first().textContent() || '';
          } catch (e) {
            console.log('Could not extract product name from order history');
          }
        }
        
        const price = await row.locator('td:nth-child(3)').textContent();
        const status = await row.locator('td:nth-child(4)').textContent();
        
        return {
          orderId: rowOrderId?.trim(),
          productName: productName?.trim() || '',
          price: price?.trim(),
          status: status?.trim()
        };
      }
    }
    return null;
  }

  /**
   * View order details by clicking on order ID
   */
  async viewOrderDetails(orderId: string): Promise<void> {
    await this.waitForElement(this.orderTable);
    const rows = await this.orderRows.all();
    
    for (const row of rows) {
      const rowOrderId = await row.locator('th').textContent();
      if (rowOrderId?.trim() === orderId) {
        await row.locator('button:has-text("View")').click();
        await this.waitForPageLoad();
        break;
      }
    }
  }
}
