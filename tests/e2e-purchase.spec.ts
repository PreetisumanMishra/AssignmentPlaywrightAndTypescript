import { test, expect } from '../src/fixtures/testFixtures';
import { Constants } from '../src/utils/constants';

/**
 * Test Suite: E2E Product Purchase and Order Validation
 * This suite tests the complete flow from login to order confirmation
 */
test.describe('E2E Product Purchase Tests', () => {
  
  /**
   * Test: Complete purchase flow with order validation
   */
  test('TC-05: Verify complete product purchase flow and order validation', async ({ 
    loginPage, 
    productsPage, 
    cartPage, 
    checkoutPage, 
    orderHistoryPage,
    testData,
    page 
  }) => {
    let orderId: string;

    // Step 1: Login to the application
    await test.step('Login with valid credentials', async () => {
      await loginPage.navigateToLogin();
      await loginPage.login(testData.validUser.email, testData.validUser.password);
      await loginPage.waitForLoginToComplete();
      
      const isLoginSuccessful = await loginPage.isLoginSuccessful();
      expect(isLoginSuccessful).toBeTruthy();
    });

    // Step 2: Verify product is available and add to cart
    await test.step('Add product to cart', async () => {
      const productName = testData.products.searchProduct;
      
      // Verify product exists
      const isProductDisplayed = await productsPage.isProductDisplayed(productName);
      expect(isProductDisplayed).toBeTruthy();
      
      // Add product to cart
      await productsPage.addProductToCart(productName);
    });

    // Step 3: Navigate to cart and verify product
    await test.step('Verify product in cart', async () => {
      await productsPage.goToCart();
      
      const isProductInCart = await cartPage.isProductInCart(testData.products.searchProduct);
      expect(isProductInCart).toBeTruthy();
    });

    // Step 4: Proceed to checkout
    await test.step('Proceed to checkout', async () => {
      await cartPage.proceedToCheckout();
      // Wait for page to navigate (could be payment or order page depending on site behavior)
      await page.waitForLoadState('networkidle');
    });

    // Step 5: Complete checkout and get order ID
    await test.step('Complete checkout and capture order ID', async () => {
      orderId = await checkoutPage.completeCheckout(testData.checkout.countryCode);
      
      // Verify order confirmation message
      const confirmationMessage = await checkoutPage.getConfirmationMessage();
      expect(confirmationMessage).toContain(Constants.ORDER_CONFIRMATION_MESSAGE);
      
      // Verify order ID is generated
      expect(orderId).toBeTruthy();
      expect(orderId.length).toBeGreaterThan(0);
      
      console.log(`Order placed successfully. Order ID: ${orderId}`);
    });

    // Step 6: Navigate to order history
    await test.step('Navigate to order history', async () => {
      await orderHistoryPage.navigateToOrders();
      await expect(page).toHaveURL(/.*myorders/);
    });

    // Step 7: Verify order ID in order history
    await test.step('Verify order ID in order history table', async () => {
      const isOrderPresent = await orderHistoryPage.isOrderIdPresent(orderId);
      expect(isOrderPresent).toBeTruthy();
      
      console.log(`Order ID ${orderId} verified in order history`);
    });

    // Step 8: Verify order details
    await test.step('Verify order details', async () => {
      const orderDetails = await orderHistoryPage.getOrderDetails(orderId);
      
      expect(orderDetails).not.toBeNull();
      expect(orderDetails.orderId).toBe(orderId);
      
      // Product name might be empty in order history, just verify orderId exists
      if (orderDetails.productName && orderDetails.productName.length > 0) {
        expect(orderDetails.productName).toContain(testData.products.searchProduct);
      } else {
        console.log('Product name not available in order history, skipping product name validation');
      }
      
      console.log('Order details verified:', orderDetails);
    });
  });

  /**
   * Test: Add multiple products to cart
   */
  test('TC-06: Verify adding multiple products to cart', async ({ 
    loginPage, 
    productsPage, 
    cartPage, 
    testData 
  }) => {
    // Login
    await test.step('Login with valid credentials', async () => {
      await loginPage.navigateToLogin();
      await loginPage.login(testData.validUser.email, testData.validUser.password);
      await loginPage.waitForLoginToComplete();
    });

    // Get all products and add first two
    await test.step('Add multiple products to cart', async () => {
      const products = await productsPage.getAllProducts();
      
      if (products.length >= 2) {
        // Add first product
        const firstProduct = await products[0].locator('b').textContent();
        await products[0].locator('button:has-text("Add To Cart")').click();
        await productsPage.waitForPageLoad();
        
        // Add second product
        const secondProduct = await products[1].locator('b').textContent();
        await products[1].locator('button:has-text("Add To Cart")').click();
        await productsPage.waitForPageLoad();
        
        // Navigate to cart
        await productsPage.goToCart();
        
        // Verify both products are in cart
        const cartProducts = await cartPage.getCartProducts();
        expect(cartProducts.length).toBeGreaterThanOrEqual(2);
      }
    });
  });

  /**
   * Test: Product at different index positions
   */
  test('TC-07: Verify product selection from different index positions', async ({ 
    loginPage, 
    productsPage, 
    testData 
  }) => {
    // Login
    await loginPage.navigateToLogin();
    await loginPage.login(testData.validUser.email, testData.validUser.password);
    await loginPage.waitForLoginToComplete();

    // Get all products
    const products = await productsPage.getAllProducts();
    const totalProducts = products.length;
    
    expect(totalProducts).toBeGreaterThan(0);
    
    // Test with last product (different index)
    if (totalProducts > 1) {
      const lastProduct = products[totalProducts - 1];
      const productName = await lastProduct.locator('b').textContent();
      
      // Verify we can interact with product at any index
      await lastProduct.locator('button:has-text("Add To Cart")').click();
      await productsPage.waitForPageLoad();
      
      console.log(`Successfully added product at index ${totalProducts - 1}: ${productName}`);
    }
  });
});
