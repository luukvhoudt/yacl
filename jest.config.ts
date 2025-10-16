import type { Config } from 'jest';

const config: Config = {
  moduleFileExtensions: ['ts', 'js', 'html', 'json', 'mjs'],
  preset: 'jest-preset-angular',
  projects: [
    '<rootDir>/projects/file/jest.config.ts'
  ],
  setupFilesAfterEnv: [
    '<rootDir>/setup-jest.ts'
  ],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/'
  ],
  testRegex: '.spec.ts$',
  transformIgnorePatterns: [
    'node_modules/(?!.*\\.mjs$|@angular|rxjs)'
  ]
};

export default config;
