module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  collectCoverageFrom: [
    'js/**/*.js',
    '!js/**/*.test.js',
    '!coverage/**'
  ],
  testMatch: [
    '**/js/**/*.test.js'
  ],
  setupFilesAfterEnv: ['<rootDir>/test-setup.js']
};
