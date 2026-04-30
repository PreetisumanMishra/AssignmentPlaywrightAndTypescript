/**
 * Constants used throughout the test framework
 */
export class Constants {
  // Base URL
  static readonly BASE_URL = 'https://rahulshettyacademy.com/client';

  // Timeouts
  static readonly DEFAULT_TIMEOUT = 15000;
  static readonly LONG_TIMEOUT = 30000;
  static readonly SHORT_TIMEOUT = 5000;

  // Messages
  static readonly SUCCESS_LOGIN_MESSAGE = 'Login Successfully';
  static readonly INVALID_LOGIN_MESSAGE = 'Incorrect email or password.';
  static readonly ORDER_CONFIRMATION_MESSAGE = 'Thankyou for the order.';

  // API Endpoints
  static readonly API_BASE_URL = 'https://rahulshettyacademy.com/api/ecom';
  static readonly API_LOGIN = '/auth/login';
  static readonly API_CREATE_ORDER = '/order/create-order';
  static readonly API_GET_ORDERS = '/order/get-orders-for-customer';
}
