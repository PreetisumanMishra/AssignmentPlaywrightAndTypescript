# Contributing to Playwright E-Commerce Automation Framework

Thank you for your interest in contributing to this project! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment details (OS, Node version, etc.)

### Suggesting Enhancements

For feature requests or enhancements:
- Describe the feature clearly
- Explain why it would be useful
- Provide examples if possible

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/playwright-automation.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments where needed
   - Update documentation

4. **Test your changes**
   ```bash
   npm test
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Create a Pull Request**
   - Provide clear description
   - Reference related issues
   - Ensure all checks pass

## 📋 Coding Guidelines

### TypeScript Style

- Use TypeScript strict mode
- Define types for function parameters and return values
- Use meaningful variable names
- Avoid `any` type unless absolutely necessary

### Page Objects

- Keep page objects focused and single-responsibility
- Private locators, public methods
- No assertions in page objects
- Return values for test validation

### Tests

- Clear test names with test IDs (TC-01, TC-02, etc.)
- Use `test.step()` for clarity
- One assertion per test when possible
- Independent and isolated tests

### Commits

Follow conventional commit messages:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `test:` - Adding/updating tests
- `refactor:` - Code refactoring
- `chore:` - Maintenance tasks

## 🧪 Testing Guidelines

### Before Submitting PR

1. Run all tests: `npm test`
2. Ensure no linting errors
3. Update documentation if needed
4. Add tests for new features
5. Verify existing tests pass

### Writing Tests

- Use existing fixtures
- Follow POM pattern
- Clear and descriptive test names
- Handle async operations properly
- Add meaningful assertions

## 📝 Documentation

- Update README.md for new features
- Add JSDoc comments to functions
- Update FRAMEWORK_ARCHITECTURE.md for architectural changes
- Keep documentation in sync with code

## 🔍 Code Review Process

All submissions require review:
1. Automated checks must pass
2. Code review by maintainer
3. Address review comments
4. Approval before merge

## Questions?

Feel free to create an issue for:
- Questions about the framework
- Help with implementation
- Clarification on guidelines
- Feature discussions

## 📜 License

By contributing, you agree that your contributions will be licensed under the same license as the project (ISC).

---

Thank you for contributing! 🎉
