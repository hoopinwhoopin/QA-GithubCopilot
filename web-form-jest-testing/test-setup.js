// Test setup file for Jest
// This file runs before each test file

// Mock DOM methods that might not be available in jsdom
global.alert = jest.fn();
global.confirm = jest.fn();

// Setup console spies to capture console.log, console.error, etc.
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
};

// Clean up after each test
afterEach(() => {
  // Clear all mocks
  jest.clearAllMocks();
  
  // Reset DOM to clean state
  document.body.innerHTML = '';
  document.head.innerHTML = '';
});
