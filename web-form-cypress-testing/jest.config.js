module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.js$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'json'],
  roots: ['<rootDir>/js'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
};
