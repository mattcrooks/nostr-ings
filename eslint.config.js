import js from '@eslint/js';
import { globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Base TypeScript + JavaScript recommendations via unified typescript-eslint helper
const tsConfigs = tseslint.configs.recommended;

export default [
  globalIgnores(['dist']),
  { ignores: ['.eslintrc.cjs'] },
  js.configs.recommended,
  ...tsConfigs,
  reactHooks.configs['recommended-latest'],
  reactRefresh.configs.vite,
  // Disable stylistic rules conflicting with Prettier
  eslintConfigPrettier,
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: globals.browser,
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      // react-hooks and react-refresh already provided by their configs
      import: importPlugin,
    },
    settings: {
      'import/resolver': {
        typescript: {
          project: ['./tsconfig.json'],
        },
      },
      // Map alias used in tsconfig (if any) for clarity. '@/*': ['./src/*'] is handled by resolver.
    },
    rules: {
      // place any project overrides here
      'react-refresh/only-export-components': 'off',
      // Import plugin rules
      // Allow Vite root-relative assets like /vite.svg
      'import/no-unresolved': [
        'error',
        {
          ignore: ['^/'],
        },
      ],
      'import/named': 'error',
      'import/namespace': 'error',
      'import/no-deprecated': 'warn',
      'import/no-mutable-exports': 'error',
      'import/first': 'error',
      'import/no-duplicates': 'error',
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'object',
            'type',
          ],
          pathGroups: [
            { pattern: 'react', group: 'external', position: 'before' },
            { pattern: '@/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['react'],
          alphabetize: { order: 'asc', caseInsensitive: true },
          'newlines-between': 'always',
        },
      ],
    },
  },
];
