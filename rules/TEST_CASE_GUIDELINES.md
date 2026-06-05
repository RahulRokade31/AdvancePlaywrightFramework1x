# Test Case Guidelines & Rules

## Overview
This document outlines the rules and guidelines for adding new test cases to the Advance Playwright Framework.

---

## Rules for Adding New Test Cases

### 1. **File Naming Convention**
- Use descriptive names in `camelCase`
- Format: `<feature>.spec.ts`
- Example: `loginFlow.spec.ts`, `cartCheckout.spec.ts`

### 2. **Folder Organization**
```
src/tests/
├── e2e/           (End-to-End tests)
├── unit/          (Unit tests)
├── integration/   (Integration tests)
└── smoke/         (Smoke tests)
```

### 3. **Test Structure**
```typescript
import { test, expect } from '@playwright/test';
import { PageName } from '@pages/PageName';
import { testData } from '@testdata/testdata';

test.describe('Feature Name', () => {
  test('Test Case Description', async ({ page }) => {
    // Arrange
    // Act
    // Assert
  });
});
```

### 4. **Imports**
- Always use path aliases from `tsconfig.json`
- Example: `import { LoginPage } from '@pages/LoginPage'`
- Never use relative paths like `../../../`

### 5. **Test Data**
- Store all test data in `src/testdata/` folder
- Use proper naming: `users.ts`, `credentials.ts`, `products.ts`
- Example:
  ```typescript
  export const testUsers = {
    validUser: { email: 'user@test.com', password: 'password123' },
    invalidUser: { email: 'invalid@test.com', password: 'wrong' }
  };
  ```

### 6. **Page Object Model (POM)**
- Create page objects for each page in `src/pages/`
- File naming: `PageName.ts`
- All selectors and interactions should be in page objects
- Example:
  ```typescript
  export class LoginPage {
    constructor(public page: Page) {}
    
    async login(email: string, password: string) {
      // Implementation
    }
  }
  ```

### 7. **Fixtures**
- Use Playwright fixtures in `src/fixtures/` for setup/teardown
- Example:
  ```typescript
  export const test = base.extend({
    loginPage: async ({ page }, use) => {
      const loginPage = new LoginPage(page);
      await use(loginPage);
    }
  });
  ```

### 8. **Logging**
- Use Winston logger for all logging
- Import: `import logger from '@utils/logger'`
- Examples:
  ```typescript
  logger.info('Test started');
  logger.error('Test failed');
  logger.debug('Debug info');
  ```

### 9. **Assertions**
- Use Playwright's built-in assertions
- Make assertions clear and specific
- Example: `await expect(page.locator('.success-message')).toBeVisible();`

### 10. **Configuration**
- Update `playwright.config.ts` if adding new projects/browsers
- Update `tsconfig.json` if adding new path aliases
- Update `.env` for environment variables

---

## Test Case Addition Checklist

When adding a new test case, ensure:

- [ ] Test file follows naming convention
- [ ] Test is in appropriate folder (`e2e`, `unit`, `integration`, `smoke`)
- [ ] All imports use path aliases
- [ ] Page objects are created/updated
- [ ] Test data is properly organized
- [ ] Logger is used appropriately
- [ ] Assertions are clear and specific
- [ ] Test runs successfully locally
- [ ] Test passes with all configured browsers
- [ ] No hardcoded values (use test data)
- [ ] Proper error handling

---

## Test Execution Commands

```bash
# Run all tests
npm run test

# Run with UI
npm run test:ui

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run E2E tests
npm run test:e2e

# Run with debug
npm run test:debug

# Generate reports
npm run test:report
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Path aliases not working | Ensure `tsconfig.json` paths are correct |
| Selectors not found | Update selectors in page objects |
| Test timeout | Increase timeout in `playwright.config.ts` or check selector stability |
| Logger not working | Import from `@utils/logger` |
| Test data not loading | Verify file path in `src/testdata/` |

---

## Recent Test Cases Added

| Date | Test Case | Feature | Status |
|------|-----------|---------|--------|
| YYYY-MM-DD | test name | feature | ✓ Pass |
| YYYY-MM-DD | test name | feature | ✓ Pass |

---

## Contact & Support

For questions or clarifications about test case guidelines, refer to the project documentation or contact the QA lead.
