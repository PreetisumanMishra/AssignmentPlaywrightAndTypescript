# Quick Start Guide

This guide will help you get the framework up and running quickly.

## Prerequisites

Make sure you have these installed:
- Node.js version 18 or higher
- npm or yarn package manager
- Git for version control
- At least 2GB of free disk space

## Setup Steps

### Step 1: Clone or Navigate to Project
```bash
cd AssignmentPlaywrightAndTypescript
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install Playwright Browsers
```bash
npx playwright install
```

### Step 4: Verify Setup (Optional)
```bash
npm run verify
```

### Step 5: Update Test Credentials

Edit `src/data/testData.json` with valid credentials:
```json
{
  "validUser": {
    "email": "your-test-email@example.com",
    "password": "your-password"
  }
}
```

### Step 6: Run Tests
```bash
npm test
```

## Running Specific Tests

### Login Tests Only
```bash
npm run test:login
```

### E2E Purchase Tests Only
```bash
npm run test:e2e
```

### API Tests Only
```bash
npm run test:api
```

## Viewing Results

### HTML Report
```bash
npm run report
```

### During Test Execution
```bash
npm run test:ui
```

## Common Issues and Solutions

### Issue: "Browsers not installed"
**Solution:**
```bash
npx playwright install --with-deps
```

### Issue: "Module not found"
**Solution:**
```bash
npm install
```

### Issue: "Test fails with timeout"
**Solution:**
- Check your internet connection
- Verify the website is accessible
- Increase timeout in `playwright.config.ts`

### Issue: "Invalid credentials"
**Solution:**
- Update `src/data/testData.json` with valid credentials
- Or register a new account on the test website

## Understanding Test Results

When tests pass, you'll see:
```
  ✓ TC-01: Verify successful login with valid credentials (2s)
```

When tests fail, you'll see:
```
  ✗ TC-01: Verify successful login with valid credentials (2s)
```

For failed tests, check the HTML report for screenshots, review error messages, and watch the recorded video.

## Next Steps

1. **Explore the Code**
   - Check `src/pages/` for Page Objects
   - Review `tests/` for test examples
   - Read `FRAMEWORK_ARCHITECTURE.md` for details

2. **Run in Different Modes**
   ```bash
   npm run test:headed      # See browser
   npm run test:debug       # Debug mode
   npm run test:parallel    # Parallel execution
   ```

3. **Try Different Browsers**
   ```bash
   npm run test:chrome
   npm run test:firefox
   npm run test:webkit
   ```

4. **Customize Tests**
   - Add new tests in `tests/` folder
   - Follow existing patterns
   - Use Page Objects from `src/pages/`

## Documentation

- [README.md](README.md) - Complete documentation
- [FRAMEWORK_ARCHITECTURE.md](FRAMEWORK_ARCHITECTURE.md) - Architecture details
- [CONTRIBUTING.md](CONTRIBUTING.md) - How to contribute

## Tips

### Run Tests Faster
```bash
npm run test:parallel
```

### Debug a Specific Test
```bash
npx playwright test tests/login.spec.ts --debug
```

### See Test Execution in Browser
```bash
npm run test:headed
```

### Generate and Keep Videos
Update `playwright.config.ts`:
```typescript
video: 'on',  // Always record
```

## Need Help?

- Check [README.md](README.md) for detailed documentation
- Review test examples in `tests/` folder
- Check Playwright documentation: https://playwright.dev

## Quick Command Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm test` | Run all tests |
| `npm run test:headed` | Run with visible browser |
| `npm run test:debug` | Debug tests |
| `npm run test:ui` | UI mode |
| `npm run report` | View HTML report |
| `npm run verify` | Verify setup |


