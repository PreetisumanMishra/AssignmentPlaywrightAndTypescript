import { chromium, FullConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Global setup - runs once before all tests
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global setup...');
  
  // You can add any global setup logic here
  // For example: database seeding, API setup, etc.
  
  const { baseURL } = config.projects[0].use;
  console.log(`Base URL: ${baseURL}`);
  
  // Verify the application is accessible
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    await page.goto(baseURL || 'https://rahulshettyacademy.com/client', {
      timeout: 30000
    });
    console.log('✅ Application is accessible');
  } catch (error) {
    console.error('❌ Application is not accessible:', error);
    throw error;
  } finally {
    await browser.close();
  }
  
  console.log('✅ Global setup completed successfully');
}

export default globalSetup;
