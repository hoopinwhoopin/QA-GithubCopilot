# Testing Documentation

This document explains the comprehensive testing setup for the web-form-app project.

## Testing Framework

The project uses **Jest** as the testing framework with **jsdom** for DOM simulation. This allows us to test browser-specific JavaScript code in a Node.js environment.

## Test Structure

The testing suite is organized into three main categories:

### 1. Unit Tests (`js/validate.test.js`)
- **Purpose**: Test the validation logic in isolation
- **Coverage**: Tests all validation scenarios for username and email fields
- **Key Test Cases**:
  - Empty field validation
  - Minimum length requirements
  - Email format validation
  - Whitespace handling
  - Edge cases and error conditions

### 2. Integration Tests (`js/scripts.test.js`)
- **Purpose**: Test the form submission handling and DOM interactions
- **Coverage**: Tests how the validation integrates with the form submission flow
- **Key Test Cases**:
  - Form submission prevention
  - Error message display
  - Success message display
  - Message clearing logic
  - Multiple submission scenarios

### 3. End-to-End Tests (`js/form.e2e.test.js`)
- **Purpose**: Test the complete user workflow with real HTML/CSS
- **Coverage**: Tests the entire application as a user would experience it
- **Key Test Cases**:
  - Complete form submission flows
  - HTML structure validation
  - CSS loading verification
  - Multiple submission workflows
  - Form element attributes

## Test Configuration

### Jest Configuration (`jest.config.js`)
- **Test Environment**: jsdom (simulates browser environment)
- **Coverage Reporting**: Text, LCOV, and HTML formats
- **Test Pattern**: Matches `*.test.js` files in the `js/` directory
- **Setup File**: `test-setup.js` for global test configuration

### Test Setup (`test-setup.js`)
- Mocks browser-specific globals (alert, confirm)
- Sets up console spies for testing
- Provides cleanup between tests

## Available Test Commands

```bash
# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests with detailed output
npm run test:verbose

# Run specific test suites
npm run test:unit        # Only validation tests
npm run test:integration # Only form handling tests  
npm run test:e2e        # Only end-to-end tests
```

## Coverage Goals

The test suite aims for comprehensive coverage:

- **Unit Tests**: 100% coverage of validation logic
- **Integration Tests**: Complete coverage of DOM interactions
- **E2E Tests**: Full user workflow coverage

## Test Data and Scenarios

### Valid Test Data
- Username: "testuser", "validuser", "abc" (minimum length)
- Email: "test@example.com", "user@mail.example.com"

### Invalid Test Data
- Username: "", " ", "a", "ab" (empty/too short)
- Email: "", "invalid", "test@", "@example.com", "test@example" (various invalid formats)

### Edge Cases
- Whitespace trimming
- Missing DOM elements  
- Null values
- Multiple error scenarios
- Repeated form submissions

## Mocking Strategy

- **DOM Elements**: Created using jsdom for realistic testing
- **Browser APIs**: Mocked using Jest's mocking capabilities
- **Form Submission**: Prevented and spied upon to test without actual submission
- **Validation Function**: Mocked in integration tests to test different scenarios

## Best Practices Implemented

1. **Test Isolation**: Each test is independent and cleans up after itself
2. **Descriptive Names**: Test names clearly describe what is being tested
3. **Arrange-Act-Assert**: Tests follow the AAA pattern
4. **Edge Case Coverage**: Tests handle boundary conditions and error states
5. **Realistic Simulation**: E2E tests use actual HTML/CSS files
6. **Continuous Integration Ready**: Tests are designed to run in CI/CD environments

## Running Tests

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Tests**:
   ```bash
   npm test
   ```

3. **View Coverage Report**:
   ```bash
   npm run test:coverage
   open coverage/lcov-report/index.html
   ```

## Troubleshooting

### Common Issues

1. **DOM Not Available**: Ensure jsdom is properly configured
2. **Module Not Found**: Check that all files are in correct locations
3. **Tests Hanging**: Ensure proper cleanup in `afterEach` hooks
4. **Coverage Issues**: Verify file paths in Jest configuration

### Debug Tips

- Use `console.log` in tests (mocked by default)
- Run tests with `--verbose` flag for detailed output
- Use `--watch` mode for rapid iteration during development
