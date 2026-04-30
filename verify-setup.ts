/**
 * Setup Verification Script
 * This script verifies that the framework is set up correctly
 */

import { chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

async function verifySetup() {
  console.log('🔍 Verifying Playwright E-Commerce Framework Setup...\n');

  let allChecksPass = true;

  // Check 1: Node version
  console.log('✓ Checking Node.js version...');
  const nodeVersion = process.version;
  console.log(`  Node.js version: ${nodeVersion}`);
  if (parseInt(nodeVersion.slice(1)) < 18) {
    console.log('  ⚠️  Warning: Node.js 18 or higher is recommended');
    allChecksPass = false;
  } else {
    console.log('  ✅ Node.js version is compatible\n');
  }

  // Check 2: Required files exist
  console.log('✓ Checking required files...');
  const requiredFiles = [
    'package.json',
    'tsconfig.json',
    'playwright.config.ts',
    'src/data/testData.json',
    'src/fixtures/testFixtures.ts',
    'src/pages/BasePage.ts',
    'src/pages/LoginPage.ts',
    'tests/login.spec.ts',
    'tests/e2e-purchase.spec.ts',
  ];

  for (const file of requiredFiles) {
    const filePath = path.resolve(file);
    if (fs.existsSync(filePath)) {
      console.log(`  ✅ ${file}`);
    } else {
      console.log(`  ❌ ${file} - NOT FOUND`);
      allChecksPass = false;
    }
  }
  console.log();

  // Check 3: Dependencies installed
  console.log('✓ Checking dependencies...');
  const nodeModulesPath = path.resolve('node_modules');
  if (fs.existsSync(nodeModulesPath)) {
    console.log('  ✅ node_modules exists');
    
    // Check for Playwright
    const playwrightPath = path.resolve('node_modules/@playwright/test');
    if (fs.existsSync(playwrightPath)) {
      console.log('  ✅ @playwright/test is installed');
    } else {
      console.log('  ❌ @playwright/test is NOT installed');
      console.log('     Run: npm install');
      allChecksPass = false;
    }
  } else {
    console.log('  ❌ node_modules NOT found');
    console.log('     Run: npm install');
    allChecksPass = false;
  }
  console.log();

  // Check 4: Test data validity
  console.log('✓ Checking test data...');
  try {
    const testDataPath = path.resolve('src/data/testData.json');
    const testData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));
    
    if (testData.validUser && testData.validUser.email && testData.validUser.password) {
      console.log('  ✅ Test data is valid');
    } else {
      console.log('  ⚠️  Test data may be incomplete');
    }
  } catch (error) {
    console.log('  ❌ Test data is invalid or missing');
    allChecksPass = false;
  }
  console.log();

  // Check 5: Playwright browsers
  console.log('✓ Checking Playwright browsers...');
  try {
    const browser = await chromium.launch({ headless: true });
    await browser.close();
    console.log('  ✅ Playwright browsers are installed\n');
  } catch (error) {
    console.log('  ❌ Playwright browsers are NOT installed');
    console.log('     Run: npx playwright install');
    allChecksPass = false;
  }

  // Check 6: TypeScript compilation
  console.log('✓ Checking TypeScript configuration...');
  const tsconfigPath = path.resolve('tsconfig.json');
  if (fs.existsSync(tsconfigPath)) {
    try {
      JSON.parse(fs.readFileSync(tsconfigPath, 'utf-8'));
      console.log('  ✅ TypeScript configuration is valid\n');
    } catch (error) {
      console.log('  ❌ TypeScript configuration is invalid');
      allChecksPass = false;
    }
  }

  // Final summary
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  if (allChecksPass) {
    console.log('✅ All checks passed! Framework is ready to use.');
    console.log('\nNext steps:');
    console.log('  1. Update test credentials in src/data/testData.json');
    console.log('  2. Run tests: npm test');
    console.log('  3. View report: npm run report');
  } else {
    console.log('❌ Some checks failed. Please fix the issues above.');
    console.log('\nCommon fixes:');
    console.log('  • Run: npm install');
    console.log('  • Run: npx playwright install');
    console.log('  • Verify all required files exist');
  }
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

// Run verification
verifySetup().catch((error) => {
  console.error('❌ Verification failed:', error);
  process.exit(1);
});
