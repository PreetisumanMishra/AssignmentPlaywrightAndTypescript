# Test Credentials Setup

## Important Note

Before running the tests, you need valid user credentials from the Rahul Shetty Academy e-commerce website. The placeholder credentials in `testData.json` won't work for actual testing.

## Setup Instructions

### Option 1: Use Environment Variables (Recommended for Security)

**For Local Development:**

1. **Create a `.env` file** in the project root (copy from `.env.example`):
   ```powershell
   Copy-Item .env.example .env
   ```

2. **Update the `.env` file** with your credentials:
   ```bash
   TEST_USER_EMAIL=your-registered-email@example.com
   TEST_USER_PASSWORD=your-password
   ```

3. **The `.env` file is gitignored** - your credentials won't be committed

**For GitHub Actions:**

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add these secrets:
   - Name: `TEST_USER_EMAIL`, Value: your email
   - Name: `TEST_USER_PASSWORD`, Value: your password

The tests will automatically use these credentials when running in GitHub Actions.

### Option 2: Update testData.json Directly

⚠️ **Not recommended for production** - Only for private repositories

1. **Update test credentials** in `src/data/testData.json`:
   ```json
   {
     "validUser": {
       "email": "your-registered-email@example.com",
       "password": "your-password"
     }
   }
   ```

### Register a New Account

If you don't have an account yet:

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

4. **Save your credentials** using Option 1 or Option 2 above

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

### Best Practices ✅
- **Use environment variables** (`.env` file for local, GitHub Secrets for CI/CD)
- Use a dedicated test account, not your personal account
- Never commit `.env` file with real credentials (already in `.gitignore`)
- For GitHub Actions, always use repository secrets

### Credential Priority
The framework checks credentials in this order:
1. Environment variables (`TEST_USER_EMAIL`, `TEST_USER_PASSWORD`)
2. Alternative env vars (`TEST_EMAIL`, `TEST_PASSWORD`)
3. Fallback to `testData.json`

### For Demo/Learning Purposes
- You can commit test credentials to your **private** repository in `testData.json`
- Still recommended to use environment variables

### For Production Use
- **ALWAYS** use environment variables or secrets
- **NEVER** commit credentials to version control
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
