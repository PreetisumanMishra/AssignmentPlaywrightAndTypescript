import { APIRequestContext, request } from '@playwright/test';
import { Constants } from './constants';

/**
 * API Helper class for handling API requests
 */
export class ApiHelper {
  private apiContext!: APIRequestContext;
  private token: string = '';

  /**
   * Initialize API context
   */
  async init(): Promise<void> {
    this.apiContext = await request.newContext({
      baseURL: Constants.API_BASE_URL,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
  }

  /**
   * Login via API and get token
   */
  async loginViaAPI(email: string, password: string): Promise<string> {
    const response = await this.apiContext.post(Constants.API_LOGIN, {
      data: {
        userEmail: email,
        userPassword: password
      }
    });

    if (response.ok()) {
      const responseBody = await response.json();
      this.token = responseBody.token;
      return this.token;
    } else {
      throw new Error(`Login failed with status: ${response.status()}`);
    }
  }

  /**
   * Create order via API
   */
  async createOrderViaAPI(productId: string): Promise<string> {
    if (!this.token) {
      throw new Error('Token not available. Please login first.');
    }

    const response = await this.apiContext.post(Constants.API_CREATE_ORDER, {
      data: {
        orders: [
          {
            country: 'India',
            productOrderedId: productId
          }
        ]
      },
      headers: {
        'Authorization': this.token,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok()) {
      const responseBody = await response.json();
      return responseBody.orders[0];
    } else {
      throw new Error(`Order creation failed with status: ${response.status()}`);
    }
  }

  /**
   * Get all orders via API
   */
  async getOrdersViaAPI(): Promise<any[]> {
    if (!this.token) {
      throw new Error('Token not available. Please login first.');
    }

    const response = await this.apiContext.get(Constants.API_GET_ORDERS, {
      headers: {
        'Authorization': this.token
      }
    });

    if (response.ok()) {
      const responseBody = await response.json();
      return responseBody.data;
    } else {
      throw new Error(`Get orders failed with status: ${response.status()}`);
    }
  }

  /**
   * Verify order exists via API
   */
  async verifyOrderExistsViaAPI(orderId: string): Promise<boolean> {
    const orders = await this.getOrdersViaAPI();
    return orders.some(order => order._id === orderId);
  }

  /**
   * Dispose API context
   */
  async dispose(): Promise<void> {
    await this.apiContext.dispose();
  }
}
