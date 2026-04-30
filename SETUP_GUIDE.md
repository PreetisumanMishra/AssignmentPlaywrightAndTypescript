# Quick Test Setup Guide

## ⚡ Quick Start (3 Steps)

### Step 1: Register Test Account
1. Visit: https://rahulshettyacademy.com/client
2. Click "Register" at bottom of login form
3. Fill in the form and register

### Step 2: Set Up Credentials Locally
```powershell
# Copy the example env file
Copy-Item .env.example .env

# Edit .env file and add your credentials:
# TEST_USER_EMAIL=your-email@example.com
# TEST_USER_PASSWORD=your-password
```

### Step 3: Run Tests
```powershell
# Install dependencies (first time only)
npm install
npx playwright install

# Run tests
npm test

# Or run specific tests
npm run test:login    # Just login tests
npm test tests/smoke.spec.ts  # Smoke tests only
```

## 🔐 For GitHub Actions

1. Go to: Your Repo → **Settings** → **Secrets and variables** → **Actions**
2. Add these secrets:
   - `TEST_USER_EMAIL` = your test email
   - `TEST_USER_PASSWORD` = your test password
3. Push code - GitHub Actions will run automatically

## ✅ Verify Setup

Run smoke tests to verify everything is configured:
```powershell
npm test tests/smoke.spec.ts
```

All 4 smoke tests should pass if setup is correct.

## 📚 More Details

See [CREDENTIALS_SETUP.md](CREDENTIALS_SETUP.md) for complete documentation.
