# Contributing

Thank you for improving Yandex Map. The project starts with strict quality gates so that correctness
does not become a migration project later.

## Development workflow

1. Use Node.js and pnpm versions declared in `package.json`.
2. Create a focused branch from the latest `main`.
3. Keep changes cohesive and avoid unrelated formatting or dependency churn.
4. Add regression coverage for observable behavior changes.
5. Run `pnpm verify`; run `pnpm verify:full` for browser-visible or runtime assembly changes.
6. Open a pull request using the repository template.

Use Conventional Commit subjects such as `feat: add map adapter contract` or
`fix: preserve filter ordering`. Keep commits reviewable and explain non-obvious architectural
decisions in the body.

## Engineering rules

- Do not use `any`, non-null assertions, unsafe casts, blanket suppressions, or silent fallbacks.
- Validate untrusted input at the system boundary and model domain states explicitly.
- Keep domain modules independent of Vue, Nuxt, DOM, transport, and Yandex SDK types.
- Use `<script setup lang="ts">` and type-based Vue macros.
- Do not add runtime dependencies without evidence that their value exceeds bundle, security, and
  maintenance costs.
- Do not put large datasets into deep reactive structures without measurement.
- Keep filtering deterministic and non-mutating. Define ordering and cancellation semantics.
- Treat warnings, skipped tests, focused tests, and stale lint suppressions as failures.

## Dependency changes

Dependencies are pinned exactly. Update the manifest and lockfile together, review install scripts
and license changes, and run:

```bash
pnpm install
pnpm audit:prod
pnpm verify
```

The project quarantines packages published less than 24 hours ago and permits lifecycle scripts only
for packages explicitly approved in `pnpm-workspace.yaml`. Do not weaken either policy to make an
installation pass.

## Reporting vulnerabilities

Do not disclose security issues in a pull request or public issue. Follow [SECURITY.md](SECURITY.md).
