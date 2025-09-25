module.exports = {
  testEnvironment: 'jsdom',
  roots: [
    '<rootDir>/app/src/__tests__',
    '<rootDir>/tests',
    '<rootDir>/app/tests',
    '<rootDir>/tests/playwright',
    '<rootDir>/app/tests/playwright'
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.(ts|tsx)$': 'babel-jest'
  },
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/tests/',
    '/playwright/',
    '/app/tests/',
    '/tests/playwright/',
    '/app/tests/playwright/'
  ],
  testMatch: [
    '**/app/src/__tests__/**/*.(test|spec).(ts|tsx|js|jsx)'
  ],
};
