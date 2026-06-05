# Contributing to Advance Playwright Framework

Thank you for contributing to the Advance Playwright Framework! Please follow these guidelines when adding new test cases.

## Test Case Rules & Guidelines

### 1. File Naming Convention
- Use descriptive names in `camelCase`
- Format: `<feature>.spec.ts`
- Example: `loginFlow.spec.ts`, `cartCheckout.spec.ts`

### 2. Folder Organization
Test cases should be placed in appropriate folders under `src/tests/`:
```
src/tests/
├── e2e/           (End-to-End tests)
├── unit/          (Unit tests)
├── integration/   (Integration tests)
└── smoke/         (Smoke tests)
```

### 3. Test Structure Template
```typescript
import { test, expect } from '@playwright/test';
import { PageName } from '@pages/PageName';
import { testData } from '@testdata/testdata';

test.describe('Feature Name', () => {
  test('Test Case Description', async ({ page }) => {
    // Arrange - Setup test data and prerequisites
    
    // Act - Perform the action being tested
    
    // Assert - Verify the expected outcome
  });
});
```

### 4. Import Guidelines
- Always use path aliases defined in `tsconfig.json`
- ✅ Correct: `import { LoginPage } from '@pages/LoginPage'`
- ❌ Incorrect: `import { LoginPage } from '../../../pages/LoginPage'`

### 5. Test Data Management
- Store all test data in `src/testdata/` folder
- Use descriptive file names: `users.ts`, `credentials.ts`, `products.ts`
- Never hardcode test data in test files

Example:
```typescript
// src/testdata/users.ts
export const testUsers = {
  validUser: { email: 'user@test.com', password: 'password123' },
  invalidUser: { email: 'invalid@test.com', password: 'wrong' }
};
```

### 6. Page Object Model (POM)
- Create page objects for each page in `src/pages/`
- File naming: `PageName.ts` (PascalCase)
- All selectors and interactions must be encapsulated in page objects

Example:
```typescript
// src/pages/LoginPage.ts
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(public page: Page) {}
  
  async login(email: string, password: string) {
    await this.page.fill('[data-testid="email"]', email);
    await this.page.fill('[data-testid="password"]', password);
    await this.page.click('[data-testid="login-btn"]');
  }
}
```

### 7. Logging
- Use Winston logger for all logging
- Import: `import logger from '@utils/logger'`
- Log important test steps and failures

```typescript
logger.info('Test started');
logger.error('Test failed');
logger.debug('Debug information');
```

### 8. Assertions
- Use Playwright's built-in assertions
- Make assertions clear and specific
- Avoid generic assertions

✅ Good:
```typescript
await expect(page.locator('.success-message')).toContainText('Login successful');
```

❌ Poor:
```typescript
expect(true).toBeTruthy();
```

### 9. Configuration Updates
If your test requires configuration changes:
- Update `playwright.config.ts` for new projects/browsers
- Update `tsconfig.json` for new path aliases
- Update `.env` for environment variables

### 10. Test Execution
- Test locally with all configured browsers before submitting
- Run: `npm run test` (all tests)
- Run: `npm run test:ui` (UI mode for debugging)
- Run: `npm run test:chromium` (specific browser)

---

## Pull Request Checklist

Before submitting a pull request, ensure:

- [ ] Test file follows naming convention (`camelCase.spec.ts`)
- [ ] Test is placed in appropriate folder (e2e, unit, integration, smoke)
- [ ] All imports use path aliases
- [ ] Page objects created/updated for tested pages
- [ ] Test data properly organized in `src/testdata/`
- [ ] Winston logger used appropriately
- [ ] Assertions are clear and specific
- [ ] No hardcoded values or credentials
- [ ] Test runs successfully with `npm run test`
- [ ] Test passes on all configured browsers (Chromium, Firefox, WebKit)
- [ ] Entry added to `rules/TEST_CASE_LOG.md`
- [ ] Proper error handling implemented

---

## Test Case Logging

When adding a new test case, **must** update `rules/TEST_CASE_LOG.md` with the following format:

```markdown
### [YYYY-MM-DD] - Test Case Name
- **File Path**: `src/tests/folder/testName.spec.ts`
- **Feature**: Feature Name
- **Type**: E2E / Unit / Integration / Smoke
- **Status**: ✓ Pass / ✗ Fail / ⏳ Pending
- **Browsers Tested**: Chromium / Firefox / WebKit / All
- **Created By**: Your Name
- **Notes**: Any additional information
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Path aliases not resolving | Verify `tsconfig.json` paths are correct |
| Selectors not found | Update selectors in page objects |
| Test timeout | Increase timeout in `playwright.config.ts` |
| Logger not working | Ensure import from `@utils/logger` |
| Test data loading fails | Verify file path in `src/testdata/` |

---

## Questions?

Refer to the detailed guidelines in `rules/TEST_CASE_GUIDELINES.md` or contact the QA lead.

---

**Happy Testing! 🎭**
