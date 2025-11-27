import type { Config } from 'jest';

const config: Config = {
  moduleDirectories: ['node_modules'],

  moduleFileExtensions: [
    'js',
    'mjs',
    'cjs',
    'jsx',
    'ts',
    'mts',
    'cts',
    'tsx',
    'json',
    'node',
  ],

  clearMocks: true,
  coveragePathIgnorePatterns: ['\\\\node_modules\\\\'],

  rootDir: '../../',

  modulePaths: ['<rootDir>src'],

  testMatch: ['<rootDir>src/**/*(*.)@(spec|test).[tj]s?(x)'],

  setupFilesAfterEnv: ['<rootDir>config/jest/setupTests.ts'],

  moduleNameMapper: {
    // '\\.s?css$': 'identity-obj-proxy',
    '\\.s?css$': '<rootDir>/config/jest/styleMock.ts',
    '\\.svg$': '<rootDir>/config/jest/svgMock.ts',
  },

  testEnvironment: 'jsdom',
};

export default config;
