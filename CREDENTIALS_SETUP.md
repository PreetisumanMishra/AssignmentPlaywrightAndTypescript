# Test Credentials Setup

## Important Note

Before running the tests, you need valid user credentials from the Rahul Shetty Academy e-commerce website. The placeholder credentials in `testData.json` won't work for actual testing.

## Setup Instructions

### Option 1: Register a New Account (Recommended)

1. **Visit the registration page**:
   ```
   https://rahulshettyacademy.com/client
   ```

2. **Click "Register" link** at the bottom of the login form

3. **Fill in the registration form**:
   - First Name: Your name
   - Last Name: Your last name
   - Email: Use a valid email (you'll need this for tests)
   - Mobile Number: Any 10-digit number
   - Occupation: Select any option
   - Gender: Select your gender
   - Password: Choose a strong password
   - Confirm Password: Same as above
   - Check "I am 18 years or older"
   - Click "Register"

4. **Update test credentials** in `src/data/testData.json`:
   ```json
   {
     "validUser": {
       "email": "your-registered-email@example.com",
       "password": "your-password"
     }
   }
   ```

### Option 2: Use Existing Account

If you already have an account:

1. Update `src/data/testData.json` with your credentials:
   ```json
   {
     "validUser": {
       "email": "your-existing-email@example.com",
       "password": "your-existing-password"
     }
   }
   ```

## Verify Your Setup

After updating credentials, run the smoke tests to verify:

```powershell
npm test tests/smoke.spec.ts
```

All 4 smoke tests should pass:
- TC-S1: Application homepage loads
- TC-S2: Login page elements are present
- TC-S3: Page Object Model initialization
- TC-S4: Test data loading

## Run the Full Test Suite

Once smoke tests pass, run the complete test suite:

```powershell
# Run all tests
npm test

# Or run specific test suites
npm run test:login      # Login tests
npm run test:e2e        # E2E purchase tests
npm run test:api        # API tests
```

## Security Notes

### For Demo/Learning Purposes
- You can commit test credentials to your **private** repository
- Use a dedicated test account, not your personal account

### For Production Use
- **NEVER** commit real credentials to version control
- Use environment variables:
  ```powershell
  $env:TEST_USER_EMAIL = "your-email@example.com"
  $env:TEST_USER_PASSWORD = "your-password"
  ```
- Update code to read from environment variables
- Use secret management tools (Azure Key Vault, AWS Secrets Manager, etc.)

## Troubleshooting

### "Incorrect email or password" error
- **Solution**: Verify your credentials are correct
- Try logging in manually on the website first
- Make sure you registered successfully

### Timeout errors
- **Solution**: Check your internet connection
- Verify the website is accessible: https://rahulshettyacademy.com/client
- Try increasing timeout in `playwright.config.ts`

### Tests pass but purchase fails
- **Solution**: You might need to place at least one order manually first
- Some accounts may have restrictions

## Need Help?

- Check the website is working: https://rahulshettyacademy.com/client
- Review the [README.md](../README.md) for complete documentation
- Run smoke tests first to isolate issues

---

**Remember**: Always use valid, registered credentials for the tests to work properly!
