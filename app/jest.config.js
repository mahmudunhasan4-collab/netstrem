module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src/__tests__'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.(ts|tsx)$': 'babel-jest'
  },
  setupFilesAfterEnv: ['@testing-library/jest-dom/extend-expect'],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/tests/',
    '/playwright/',
    '/app/tests/',
    '/tests/playwright/',
    '/app/tests/playwright/'
  ],
  testMatch: [
    '**/src/__tests__/**/*.(test|spec).(ts|tsx|js|jsx)'
  ],
};
