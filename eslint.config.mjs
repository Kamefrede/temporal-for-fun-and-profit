/**
 * Module dependencies.
 */

import eslint from '@eslint/js';
import uphold from 'eslint-config-uphold';
import importPlugin from 'eslint-plugin-import';
import svelte from 'eslint-plugin-svelte';
import { globalIgnores } from 'eslint/config';
import globals from "globals";
import svelteParser from "svelte-eslint-parser";
import tseslint from 'typescript-eslint';
import svelteConfig from './svelte.config.js';



/**
 * `ESLint` configuration.
 */

export default tseslint.config([
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...tseslint.configs.strict,
  ...tseslint.configs.stylistic,
  ...svelte.configs["flat/recommended"],
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: { ...globals.node, ...globals.browser },
      parser: svelteParser,
      parserOptions: {
        parser: tseslint.parser,
        project: './tsconfig.app.json',
        projectService: true,
        extraFileExtensions: ['.svelte'],
        svelteConfig
      },
    },
  },
  {
    extends: [uphold, importPlugin.flatConfigs.recommended, importPlugin.flatConfigs.typescript],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.node.json',
        sourceType: 'module',
        tsconfigRootDir: './',
      }
    },
    files: ["api/**/*.ts"],
    name: 'uphold-config',
    rules: {
      "import/extensions": ["error", "always"],
      "no-loop-func": "off",
      "require-await": "off",
      '@stylistic/arrow-parens': ['error', 'as-needed'],
      '@stylistic/block-spacing': ['error', 'always'],
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/comma-dangle': ['error', 'never'],
      '@stylistic/eol-last': 'error',
      '@stylistic/keyword-spacing': ['error', { after: true, before: true }],
      '@stylistic/lines-around-comment': [
        'error',
        { allowBlockStart: true, allowObjectStart: true, beforeBlockComment: true, beforeLineComment: true }
      ],
      '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
      '@stylistic/member-delimiter-style': [
        'error',
        { multiline: { delimiter: 'semi', requireLast: true }, singleline: { delimiter: 'semi', requireLast: false } }
      ],
      '@stylistic/no-extra-semi': 'error',
      '@stylistic/no-mixed-spaces-and-tabs': 'error',
      '@stylistic/no-multiple-empty-lines': 'error',
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', next: 'return', prev: '*' },
        { blankLine: 'always', next: '*', prev: ['block', 'block-like', 'const', 'let', 'for', 'var'] },
        { blankLine: 'always', next: ['block', 'block-like', 'const', 'let', 'for', 'var'], prev: '*' },
        { blankLine: 'any', next: ['const', 'let', 'var'], prev: ['const', 'let', 'var'] },
        { blankLine: 'always', next: '*', prev: 'return' },
        { blankLine: 'always', next: 'export', prev: '*' },
        { blankLine: 'any', next: 'export', prev: 'export' },
        { blankLine: 'always', next: '*', prev: 'import' },
        { blankLine: 'any', next: 'import', prev: 'import' },
        { blankLine: 'always', next: 'function', prev: '*' },
        { blankLine: 'always', next: '*', prev: 'function' },
        { blankLine: 'always', next: 'throw', prev: '*' }
      ],
      '@stylistic/quotes': ['error', 'single', { allowTemplateLiterals: false, avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/space-before-function-paren': [
        'error',
        { anonymous: 'always', asyncArrow: 'always', named: 'never' }
      ],
      '@stylistic/space-in-parens': ['error', 'never'],
      '@stylistic/type-annotation-spacing': 'error',
      'new-cap': 'off',
      'no-inner-declarations': 'error',
      'no-unused-vars': 'off'
    }
  },
  {
    rules: {
      "@typescript-eslint/no-non-null-assertion": "off",
    },
  },
  globalIgnores(['eslint.config.mjs', 'svelte.config.js', 'vite.config.ts'])
]);
