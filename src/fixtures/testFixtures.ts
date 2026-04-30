import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';
import { Utils } from '../utils/helpers';
import { TestData } from '../types';

/**
 * Custom test fixtures for managing test state and page objects
 */
type TestFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  orderHistoryPage: OrderHistoryPage;
  testData: TestData;
};

/**
 * Extend base test with custom fixtures
 */
export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  orderHistoryPage: async ({ page }, use) => {
    const orderHistoryPage = new OrderHistoryPage(page);
    await use(orderHistoryPage);
  },

  testData: async ({}, use) => {
    const data = Utils.readJsonFile<TestData>('./src/data/testData.json');
    
    // Override with environment variables if available
    const credentials = Utils.getTestCredentials();
    data.validUser.email = credentials.email;
    data.validUser.password = credentials.password;
    
    await use(data);
  },
});

export { expect } from '@playwright/test';
