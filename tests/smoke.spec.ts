import { test, expect } from '../src/fixtures/testFixtures';

/**
 * Smoke Tests - Quick verification that the framework is working
 * These tests verify basic functionality without requiring valid credentials
 */
test.describe('Smoke Tests', () => {
  
  /**
   * Test: Verify application is accessible
   */
  test('TC-S1: Verify application homepage loads successfully', async ({ page }) => {
    await test.step('Navigate to application', async () => {
      await page.goto('https://rahulshettyacademy.com/client');
      
      // Verify page loaded
      expect(page.url()).toContain('rahulshettyacademy.com/client');
    });
  });

  /**
   * Test: Verify login page elements are visible
   */
  test('TC-S2: Verify login page elements are present', async ({ page }) => {
    await test.step('Navigate to login page', async () => {
      await page.goto('https://rahulshettyacademy.com/client');
    });

    await test.step('Verify login form elements', async () => {
      // Check if email input is visible
      const emailInput = page.locator('#userEmail');
      await expect(emailInput).toBeVisible({ timeout: 15000 });
      
      // Check if password input is visible
      const passwordInput = page.locator('#userPassword');
      await expect(passwordInput).toBeVisible();
      
      // Check if login button is visible
      const loginButton = page.locator('#login');
      await expect(loginButton).toBeVisible();
      
      console.log('✅ All login page elements are visible');
    });
  });

  /**
   * Test: Verify Page Object Model is working
   */
  test('TC-S3: Verify Page Object Model initialization', async ({ loginPage }) => {
    await test.step('Initialize LoginPage', async () => {
      expect(loginPage).toBeDefined();
      console.log('✅ LoginPage POM initialized successfully');
    });
  });

  /**
   * Test: Verify test data loading
   */
  test('TC-S4: Verify test data is loaded correctly', async ({ testData }) => {
    await test.step('Check test data structure', async () => {
      expect(testData).toBeDefined();
      expect(testData.validUser).toBeDefined();
      expect(testData.validUser.email).toBeTruthy();
      expect(testData.invalidUser).toBeDefined();
      expect(testData.products).toBeDefined();
      expect(testData.checkout).toBeDefined();
      
      console.log('✅ Test data loaded successfully');
    });
  });
});
