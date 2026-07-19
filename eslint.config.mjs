import vitest from '@vitest/eslint-plugin';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import oxlint from 'eslint-plugin-oxlint';
import playwright from 'eslint-plugin-playwright';
import vueAccessibility from 'eslint-plugin-vuejs-accessibility';

import withNuxt from './.nuxt/eslint.config.mjs';

const productFiles = ['app/**/*.{ts,vue}', 'server/**/*.ts', 'shared/**/*.ts'];
const testFiles = ['tests/nuxt/**/*.spec.ts'];
const endToEndFiles = ['tests/e2e/**/*.spec.ts'];

export default withNuxt(
  {
    name: 'project/linter-options',
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
  },
  ...vueAccessibility.configs['flat/recommended'].map((config) =>
    Object.assign({}, config, { files: ['app/**/*.vue'] }),
  ),
  {
    name: 'project/javascript-and-typescript',
    files: ['**/*.{js,mjs,ts,vue}'],
    rules: {
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always'],
      'no-console': 'error',
      'no-warning-comments': [
        'error',
        {
          location: 'anywhere',
          terms: ['fixme', 'todo', 'xxx'],
        },
      ],
      'prefer-object-has-own': 'error',
    },
  },
  {
    name: 'project/typed-product-code',
    files: productFiles,
    rules: {
      '@typescript-eslint/consistent-type-exports': [
        'error',
        {
          fixMixedExportsWithInlineTypeSpecifier: true,
        },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-deprecated': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/require-array-sort-compare': 'error',
      '@typescript-eslint/return-await': ['error', 'always'],
      '@typescript-eslint/strict-boolean-expressions': [
        'error',
        {
          allowAny: false,
          allowNullableBoolean: false,
          allowNullableEnum: false,
          allowNullableNumber: false,
          allowNullableObject: false,
          allowNullableString: false,
          allowNumber: false,
          allowString: false,
        },
      ],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  {
    name: 'project/vue',
    files: ['app/**/*.vue'],
    rules: {
      'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/html-button-has-type': 'error',
      'vue/no-boolean-default': 'error',
      'vue/no-mutating-props': 'error',
      'vue/no-required-prop-with-default': 'error',
      'vue/no-undef-properties': 'error',
      'vue/no-unused-emit-declarations': 'error',
      'vue/no-useless-v-bind': 'error',
      'vue/no-v-html': 'error',
      'vue/one-component-per-file': 'error',
      'vue/prefer-define-options': 'error',
      'vue/prefer-separate-static-class': 'error',
      'vue/require-typed-ref': 'error',
    },
  },
  {
    ...vitest.configs.env,
    name: 'project/vitest-environment',
    files: testFiles,
  },
  {
    ...vitest.configs.recommended,
    name: 'project/vitest-rules',
    files: testFiles,
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/expect-expect': 'error',
      'vitest/no-disabled-tests': 'error',
      'vitest/no-focused-tests': 'error',
    },
  },
  {
    ...playwright.configs['flat/recommended'],
    name: 'project/playwright',
    files: endToEndFiles,
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-skipped-test': 'error',
      'playwright/no-wait-for-timeout': 'error',
    },
  },
  eslintConfigPrettier,
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
);
