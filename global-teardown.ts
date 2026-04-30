import { FullConfig } from '@playwright/test';

/**
 * Global teardown - runs once after all tests
 */
async function globalTeardown(config: FullConfig) {
  console.log('🧹 Starting global teardown...');
  
  // You can add any cleanup logic here
  // For example: cleaning up test data, closing connections, etc.
  
  console.log('✅ Global teardown completed successfully');
}

export default globalTeardown;
