const strictCompilerOptions = {
  allowJs: false,
  allowUnreachableCode: false,
  allowUnusedLabels: false,
  erasableSyntaxOnly: true,
  exactOptionalPropertyTypes: true,
  forceConsistentCasingInFileNames: true,
  noEmit: true,
  noFallthroughCasesInSwitch: true,
  noImplicitOverride: true,
  noImplicitReturns: true,
  noPropertyAccessFromIndexSignature: true,
  noUncheckedIndexedAccess: true,
  noUncheckedSideEffectImports: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  skipLibCheck: true,
  useUnknownInCatchVariables: true,
  verbatimModuleSyntax: true,
};

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        {
          href: '/favicon.svg',
          rel: 'icon',
          type: 'image/svg+xml',
        },
      ],
      meta: [
        {
          content: '#f4f7fb',
          name: 'theme-color',
        },
      ],
    },
  },
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: {
    enabled: true,
  },
  eslint: {
    config: {
      autoInit: false,
      typescript: {
        strict: true,
        tsconfigPath: './tsconfig.json',
      },
    },
  },
  modules: ['@nuxt/eslint'],
  nitro: {
    typescript: {
      tsConfig: {
        compilerOptions: strictCompilerOptions,
      },
    },
  },
  typescript: {
    nodeTsConfig: {
      compilerOptions: strictCompilerOptions,
    },
    sharedTsConfig: {
      compilerOptions: strictCompilerOptions,
    },
    strict: true,
    tsConfig: {
      compilerOptions: strictCompilerOptions,
      vueCompilerOptions: {
        strictTemplates: true,
      },
    },
    typeCheck: 'build',
  },
});
