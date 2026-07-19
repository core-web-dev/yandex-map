export default {
  extends: ['stylelint-config-standard-vue'],
  ignoreFiles: [
    '.nuxt/**',
    '.output/**',
    'coverage/**',
    'node_modules/**',
    'playwright-report/**',
    'test-results/**',
  ],
  reportDescriptionlessDisables: true,
  reportInvalidScopeDisables: true,
  reportNeedlessDisables: true,
  rules: {
    'color-hex-length': 'long',
    'custom-property-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',
    'declaration-no-important': true,
    'font-weight-notation': 'numeric',
    'keyframes-name-pattern': '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$',
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(?:(?:--|__|-)[a-z0-9]+)*$',
      {
        message: 'Use lowercase BEM-compatible class names.',
      },
    ],
    'selector-max-id': 0,
  },
};
