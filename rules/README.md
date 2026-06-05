# Rules Folder Documentation

## Overview
The `rules` folder contains guidelines, standards, and logs for maintaining the Advance Playwright Framework.

## Files

### 1. **TEST_CASE_GUIDELINES.md**
   - Complete rules and guidelines for adding new test cases
   - Test structure templates
   - File naming conventions
   - Page Object Model best practices
   - Assertion guidelines
   - Common issues & solutions

### 2. **TEST_CASE_LOG.md**
   - Log entry for every new test case added
   - Tracks date, feature, type, status, and browser coverage
   - Use this to maintain a history of test development

## How to Use

### Adding a New Test Case
1. Create your test file following guidelines in `TEST_CASE_GUIDELINES.md`
2. Ensure all rules are followed (checklist provided)
3. Update `TEST_CASE_LOG.md` with an entry for your new test case

### Format for Log Entry
```markdown
### [YYYY-MM-DD] - Test Case Name
- **File Path**: `path/to/test.spec.ts`
- **Feature**: Feature Name
- **Type**: E2E / Unit / Integration / Smoke
- **Status**: ✓ Pass / ✗ Fail / ⏳ Pending
- **Browsers Tested**: Chromium / Firefox / WebKit / All
- **Created By**: Your Name
- **Notes**: Additional information
```

## Quick Checklist
Before committing a new test case:
- [ ] Follows naming convention
- [ ] Uses path aliases
- [ ] Has proper page objects
- [ ] Test data organized
- [ ] Logger implemented
- [ ] Runs on all browsers
- [ ] Entry added to TEST_CASE_LOG.md
- [ ] Guidelines reviewed

## Key Rules Summary
1. **Naming**: Use `camelCase` for file names (e.g., `loginFlow.spec.ts`)
2. **Structure**: Use `test.describe()` blocks and follow Arrange-Act-Assert pattern
3. **Imports**: Always use path aliases like `@pages`, `@utils`, `@testdata`
4. **Data**: Store all test data in `src/testdata/`
5. **POM**: Create page objects for each page in `src/pages/`
6. **Logging**: Use Winston logger from `@utils/logger`
7. **Assertions**: Use Playwright's built-in assertions
8. **Organization**: Place tests in appropriate subfolder (e2e, unit, integration, smoke)

---

For detailed information, refer to `TEST_CASE_GUIDELINES.md`
