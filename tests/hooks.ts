import { test as base, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

/**
 * Custom test hooks for screenshots and recordings on failure
 */
export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    // Before test
    await use(page);
    
    // After test - capture screenshot on failure
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = path.join(
        testInfo.outputDir,
        `failure-${testInfo.title.replace(/\s+/g, '-')}.png`
      );
      await page.screenshot({ path: screenshotPath, fullPage: true });
      testInfo.attachments.push({
        name: 'failure-screenshot',
        path: screenshotPath,
        contentType: 'image/png'
      });
    }
  }
});

export { expect };
