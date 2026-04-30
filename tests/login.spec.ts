import { test, expect } from '../src/fixtures/testFixtures';
import { Constants } from '../src/utils/constants';

/**
 * Test Suite: Login Functionality
 * This suite tests the login functionality with valid and invalid credentials
 */
test.describe('Login Tests', () => {
  
  test.beforeEach(async ({ loginPage }) => {
    // Navigate to login page before each test
    await loginPage.navigateToLogin();
  });

  /**
   * Test: Successful login with valid credentials
   */
  test('TC-01: Verify successful login with valid credentials', async ({ 
    loginPage, 
    testData, 
    page 
  }) => {
    // Perform login
    await loginPage.login(testData.validUser.email, testData.validUser.password);
    
    // Wait for login to complete
    await loginPage.waitForLoginToComplete();
    
    // Verify successful login by checking URL
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBeTruthy();
    
    // Verify we're on the dashboard page
    await expect(page).toHaveURL(/.*dashboard/);
  });

  /**
   * Test: Login failure with invalid credentials
   */
  test('TC-02: Verify login fails with invalid credentials', async ({ 
    loginPage, 
    testData 
  }) => {
    // Attempt login with invalid credentials
    await loginPage.login(testData.invalidUser.email, testData.invalidUser.password);
    
    // Wait for error message
    await test.step('Verify error message is displayed', async () => {
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain(Constants.INVALID_LOGIN_MESSAGE);
    });
    
    // Verify we're still on the login page
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBeFalsy();
  });

  /**
   * Test: Login with empty credentials
   */
  test('TC-03: Verify login validation with empty credentials', async ({ 
    loginPage, 
    page 
  }) => {
    // Attempt login with empty credentials
    await loginPage.login('', '');
    
    // Verify we're still on the login page (no navigation occurred)
    const currentUrl = await page.url();
    expect(currentUrl).not.toContain('dashboard');
  });

  /**
   * Test: Login with valid email but invalid password
   */
  test('TC-04: Verify login fails with valid email but invalid password', async ({ 
    loginPage, 
    testData 
  }) => {
    // Attempt login with valid email but wrong password
    await loginPage.login(testData.validUser.email, 'WrongPassword123!');
    
    // Verify error message
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(Constants.INVALID_LOGIN_MESSAGE);
    
    // Verify login failed
    const isLoginSuccessful = await loginPage.isLoginSuccessful();
    expect(isLoginSuccessful).toBeFalsy();
  });
});
