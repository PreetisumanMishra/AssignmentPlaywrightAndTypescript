import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';

/**
 * Utility class for common helper functions
 */
export class Utils {
  /**
   * Read JSON file and return parsed data
   */
  static readJsonFile<T>(filePath: string): T {
    const fullPath = path.resolve(filePath);
    const fileContent = fs.readFileSync(fullPath, 'utf-8');
    return JSON.parse(fileContent) as T;
  }

  /**
   * Get test credentials with environment variable support
   * Priority: Environment variables > testData.json
   */
  static getTestCredentials(): { email: string; password: string } {
    const email = process.env.TEST_USER_EMAIL || process.env.TEST_EMAIL;
    const password = process.env.TEST_USER_PASSWORD || process.env.TEST_PASSWORD;

    if (email && password) {
      return { email, password };
    }

    // Fallback to testData.json
    const testData = Utils.readJsonFile<any>('./src/data/testData.json');
    return {
      email: testData.validUser.email,
      password: testData.validUser.password
    };
  }

  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    return `testuser_${timestamp}@example.com`;
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }

  /**
   * Format date to string
   */
  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  /**
   * Take screenshot with custom name
   */
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const screenshotDir = path.resolve('./screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    const timestamp = Date.now();
    await page.screenshot({ 
      path: `${screenshotDir}/${name}_${timestamp}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for a specified time
   */
  static async wait(milliseconds: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Extract order ID from text
   */
  static extractOrderId(text: string): string {
    const match = text.match(/\b[a-f0-9]{24}\b/i);
    return match ? match[0] : '';
  }
}
