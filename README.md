# E-Commerce Automation Testing Framework

This is a test automation framework built with Playwright and TypeScript for testing the Rahul Shetty Academy e-commerce application. The framework uses Page Object Model (POM) design pattern to keep things organized and maintainable.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Scenarios](#test-scenarios)
- [Framework Architecture](#framework-architecture)
- [Reporting](#reporting)
- [Best Practices](#best-practices)
- [CI/CD Integration](#cicd-integration)
- [Contributing](#contributing)

## Features

The framework includes several useful features:

- Page Object Model architecture for easier maintenance
- TypeScript for type safety and better tooling support
- Custom test fixtures to manage test state
- API testing capabilities for login and order validation
- Parallel test execution to speed things up
- Automatic retries when tests fail
- Screenshots and videos captured on failures
- Support for multiple browsers (Chromium, Firefox, WebKit)
- Detailed HTML reports after test runs
- Test data stored in JSON files for easy updates
- Global setup and teardown hooks
- Ready for CI/CD integration

## Tech Stack

- Playwright v1.42.0 - Modern end-to-end testing framework
- TypeScript v5.3.3 - For better code quality and type safety
- Node.js - Runtime environment

## Project Structure

```
AssignmentPlaywrightAndTypescript/
├── src/
│   ├── data/
│   │   └── testData.json              # Test data configuration
│   ├── fixtures/
│   │   └── testFixtures.ts            # Custom Playwright fixtures
│   ├── pages/                         # Page Object Models
│   │   ├── BasePage.ts                # Base page with common methods
│   │   ├── LoginPage.ts               # Login page object
│   │   ├── ProductsPage.ts            # Products listing page object
│   │   ├── CartPage.ts                # Cart page object
│   │   ├── CheckoutPage.ts            # Checkout page object
│   │   └── OrderHistoryPage.ts        # Order history page object
│   ├── types/
│   │   └── index.ts                   # TypeScript type definitions
│   └── utils/
│       ├── apiHelper.ts               # API testing utilities
│       ├── constants.ts               # Application constants
│       └── helpers.ts                 # Common helper functions
├── tests/
│   ├── login.spec.ts                  # Login test scenarios
│   ├── e2e-purchase.spec.ts           # E2E purchase flow tests
│   ├── api.spec.ts                    # API testing scenarios
│   └── hooks.ts                       # Test hooks and extensions
├── global-setup.ts                    # Global setup configuration
├── global-teardown.ts                 # Global teardown configuration
├── playwright.config.ts               # Playwright configuration
├── tsconfig.json                      # TypeScript configuration
├── package.json                       # Project dependencies
├── .gitignore                         # Git ignore rules
├── .env.example                       # Environment variables template
└── README.md                          # Project documentation
```

## Prerequisites

Before you begin, make sure you have these installed:

- Node.js (version 18 or higher) - Download from nodejs.org
- npm (comes with Node.js) or yarn
- Git for version control

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AssignmentPlaywrightAndTypescript
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Verify installation**
   ```bash
   npx playwright --version
   ```

## Configuration

### Important: Test Credentials Required

Before running tests, you need to set up valid credentials. The test website requires user registration, so follow these steps:

1. **Register an account** at https://rahulshettyacademy.com/client
2. **Update credentials** in `src/data/testData.json`:
   ```json
   {
     "validUser": {
       "email": "your-registered-email@example.com",
       "password": "your-password"
     }
   }
   ```
3. **Verify setup** by running smoke tests:
   ```bash
   npm test tests/smoke.spec.ts
   ```

📖 **See [CREDENTIALS_SETUP.md](CREDENTIALS_SETUP.md) for detailed instructions**

See CREDENTIALS_SETUP.md for detailed instructions on how to register and configure your test account.

Update `src/data/testData.json` with your test credentials:

```json
{
  "validUser": {
    "email": "your-email@example.com",
    "password": "your-password"
  }
}
```

### Environment Variables (Optional)

Copy `.env.example` to `.env` and update as needed:

```bash
cp .env.example .env
```

### Playwright Configuration

The framework is configured in `playwright.config.ts`:
- **Base URL**: https://rahulshettyacademy.com/client
- **Retries**: 1 (configurable)
- **Workers**: 3 (parallel execution)
- **Browsers**: Chromium, Firefox, WebKit
- **Screenshots**: On failure
- **Videos**: On failure
- **Trace**: On failure

## 🎯 Running Tests

###n all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests for specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Run tests in parallel
```bash
npm run test:parallel
```

### Run specific test file
```bash
npx playwright test tests/login.spec.ts
```

### Run specific test by name
```bash
npx playwright test -g "TC-01"
```

### View test report
```bash
npm run report
```

## 🧪 Test Scenarios

###gin Tests (login.spec.ts)

| Test ID | Description |
|---------|-------------|
| TC-01 | Verify successful login with valid credentials |
| TC-02 | Verify login fails with invalid credentials |
| TC-03 | Verify login validation with empty credentials |
| TC-04 | Verify login fails with valid email but invalid password |

### E2E Purchase Tests (e2e-purchase.spec.ts)

| Test ID | Description |
|---------|-------------|
| TC-05 | Verify complete product purchase flow and order validation |
| TC-06 | Verify adding multiple products to cart |
| TC-07 | Verify product selection from different index positions |

### API Tests (api.spec.ts)

| Test ID | Description |
|---------|-------------|
| TC-08 | Verify login via API with valid credentials |
| TC-09 | Verify login via API fails with invalid credentials |
| TC-10 | Verify getting orders via API |
| TC-11 | Verify order existence via API after UI order creation |

## Framework Architecture

### Page Object Model (POM)

The framework implements the Page Object Model design pattern:

```
BasePage (Abstract)
    ├── LoginPage
    ├── ProductsPage
    ├── CartPage
    ├── CheckoutPage
    └── OrderHistoryPage
```

Benefits of this approach:
- Page objects can be reused across multiple tests
- When UI changes, you only need to update the page objects
- Tests are more readable and easier to understand
- Clear separation between test logic and page interactions

### Design Patterns Used

1. **Page Object Model (POM)**
   - Encapsulates page elements and actions
   - Reduces code duplication
   - Improves maintainability

2. **Test Fixtures**
   - Manages test state and dependencies
   - Provides isolated test environment
   - Handles setup and teardown automatically

3. **Data-Driven Testing**
   - Test data stored in JSON files
   - Easy to update without changing code
   - Supports multiple test scenarios

4. **Layered Architecture**
   - Pages Layer (POM)
   - Utils Layer (Helpers, API)
   - Tests Layer (Spec files)
   - Data Layer (JSON files)

### Key Components

#### BasePage
- Common methods for all page objects
- Element interaction methods (click, fill, getText)
- Wait utilities
- Visibility checks

#### Test Fixtures
- Custom Playwright fixtures for dependency injection
- Automatic page object initialization
- Test data loading
- State management

#### API Helper
- API testing utilities
- Token management
- Request/Response handling
- Order validation via API

#### Utilities
- Helper functions for common operations
- Screenshot capture
- Data reading from JSON
- Date formatting
- Random data generation

## Reporting

### HTML Report
After test execution, view the HTML report:
```bash
npm run report
```

The report includes:
- Test execution summary
- Pass/Fail status for each test
- Screenshots of failures
- Video recordings of failures
- Execution time
- Error stack traces

### JSON Report
Test results are also available in JSON format:
```
test-results/results.json
```

## Best Practices

### Code Quality
- TypeScript for type safety
- ESLint compatible structure
- Consistent naming conventions
- Comprehensive comments and documentation

### Test Design
- Independent tests - Each test can run standalone
- Clear test names - Descriptive test IDs and names
- Proper assertions - Meaningful expect statements
- Error handling - Try-catch blocks where needed
- Test data separation - Data stored in JSON files

### Playwright Best Practices
- Auto-waiting - Playwright waits automatically
- Locator strategies - Prefer user-facing locators
- Test isolation - Each test starts fresh
- Parallel execution - Tests run in parallel
- Retries - Automatic retries on failure

### Async/Await Handling
- All async operations use `await`
- Proper error handling with try-catch
- Network idle waits where needed
- Element visibility waits before interaction

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - uses: actions/setup-node@v3
      with:
        node-version: 18
        
    - name: Install dependencies
      run: npm ci
      
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
      
    - name: Run Playwright tests
      run: npm test
      
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Test Execution Strategy

### Sequential Execution
For debugging or CI environments with limited resources:
```bash
npx playwright test --workers=1
```

### Parallel Execution
For faster execution (default):
```bash
npx playwright test --workers=3
```

### Specific Test Suite
```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/e2e-purchase.spec.ts
npx playwright test tests/api.spec.ts
```

## Debugging

### Debug Mode
```bash
npm run test:debug
```

### Playwright Inspector
```bash
npx playwright test --debug
```

### VS Code Debugging
The project includes VS Code launch configuration for debugging tests.

## Future Enhancements

Some ideas for future improvements:
- Add visual regression testing
- Integrate with Allure reporting
- Add performance testing
- Implement custom reporters
- Add more API test scenarios
- Add accessibility testing
- Implement data-driven testing with CSV/Excel
- Add Docker support
- Add database validation

## License

This project is licensed under the ISC License.
