const js = require('@eslint/js');
const cypress = require('eslint-plugin-cypress');
const globals = require('globals');

module.exports = [
  {
    ignores: [
      'node_modules/',
      'cypress/downloads/',
      'cypress/screenshots/',
      'cypress/videos/'
    ]
  },
  js.configs.recommended,
  {
    files: ['*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.node
      }
    }
  },
  {
    files: ['cypress/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...cypress.environments.globals.globals
      }
    },
    plugins: {
      cypress
    },
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'cypress/no-unnecessary-waiting': 'error',
      'cypress/assertion-before-screenshot': 'warn',
      'cypress/no-force': 'warn'
    }
  }
];
