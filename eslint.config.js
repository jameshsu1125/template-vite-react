import tsPlugin from '@typescript-eslint/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import noTimers from './eslint-rules/no-timers.js';

const localPlugin = { rules: { 'no-timers': noTimers } };

export default [
  { ignores: ['dist', 'node_modules', '.netlify', 'public'] },
  ...tsPlugin.configs['flat/recommended'],
  reactHooks.configs.flat['recommended-latest'],
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { local: localPlugin },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'local/no-timers': ['error', { names: ['setTimeout'] }],
    },
  },
];
