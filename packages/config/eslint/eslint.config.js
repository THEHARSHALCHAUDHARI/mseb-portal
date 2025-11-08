import js from '@eslint/js';
import { configs as tsConfigs } from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import turboConfig from 'eslint-config-turbo';

export default [
  js.configs.recommended,
  ...tsConfigs.recommended,
  ...turboConfig,
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
];