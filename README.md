# Yandex Map

A production-grade Nuxt foundation for working with Yandex Maps, high-volume geospatial data, and
complex filtering.

The repository is intentionally in the foundation stage. It does **not** include the Yandex Maps
SDK, a state manager, a networking client, spatial indexes, worker helpers, or UI frameworks yet.
Those dependencies will be selected only after real domain and performance contracts exist.

## Baseline

- Nuxt 4 with Vue 3 and server-side rendering
- TypeScript 6 with strict compiler and Vue template checks
- Oxfmt as the only formatter
- Oxlint for fast static analysis
- ESLint for typed TypeScript, Nuxt, Vue template, and accessibility rules
- Stylelint for CSS and Vue style blocks
- Vitest with Vue Test Utils and enforced authored-source coverage
- Playwright across Chromium, Firefox, and WebKit with automated accessibility checks
- GitHub Actions, CodeQL, dependency review, and Dependabot
- Exact dependency versions, a committed lockfile, release-age quarantine, and an explicit native
  build-script allow-list

## Requirements

- Node.js `24.18.0`
- pnpm `11.15.0` through Corepack

```bash
corepack enable
pnpm install
pnpm exec playwright install
```

Start the development server at `http://127.0.0.1:3000`:

```bash
pnpm dev
```

## Quality commands

| Command              | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| `pnpm format`        | Format supported project files with Oxfmt                 |
| `pnpm format:check`  | Verify formatting without changing files                  |
| `pnpm lint`          | Run Oxlint, ESLint, and Stylelint with zero-warning gates |
| `pnpm typecheck`     | Type-check Nuxt/Vue source and tooling/E2E code           |
| `pnpm test`          | Run component tests                                       |
| `pnpm test:coverage` | Run tests with 100% authored-source coverage thresholds   |
| `pnpm test:e2e`      | Build and test the production app in all browser engines  |
| `pnpm audit:prod`    | Fail on high or critical production dependency advisories |
| `pnpm verify`        | Run the complete non-browser CI gate and production build |
| `pnpm verify:full`   | Run `verify` plus cross-browser E2E tests                 |

## Architecture direction

The implementation will follow ports-and-adapters boundaries rather than exposing Yandex SDK
types throughout the application:

- pure geospatial and filtering domain code must not depend on Vue, Nuxt, the DOM, networking, or a
  map vendor;
- Vue features orchestrate domain use cases but do not own vendor integration details;
- Yandex Maps will be introduced behind a narrow client-only adapter;
- worker protocols will be typed, versioned, cancellable, and resilient to out-of-order responses;
- large datasets must not be placed in deep reactive state by default;
- performance decisions require representative benchmarks, not intuition.

See [docs/architecture.md](docs/architecture.md) for the full boundary and data-volume rules.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Report vulnerabilities using
the private process in [SECURITY.md](SECURITY.md), never through a public issue.

## Repository status and licensing

The placeholder route is intentionally blocked in `robots.txt` until the real public experience and
indexing policy are defined.

The source is currently marked `UNLICENSED`. Public repository visibility does not grant permission
to copy, redistribute, or create derivative works. An open-source license requires an explicit owner
decision and has not been assumed during project initialization.
