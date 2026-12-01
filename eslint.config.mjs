import baseConfig from '@lifeloop/config/eslint/base';

export default [
  ...baseConfig,
  {
    ignores: ['apps/**', 'packages/**'],
  },
];
