# Project engineering instructions

## Current baseline

- Nuxt 4 SSR, Vue 3, TypeScript 6, Node 24, and pnpm 11.
- Oxfmt is the only formatter. Do not add Prettier or formatter-owned ESLint rules.
- Run Oxlint first; keep ESLint for typed TypeScript, Nuxt, Vue templates, tests, and accessibility.
- No Yandex SDK or product runtime libraries are installed yet. Do not add them without a concrete
  task and reviewed contract.

## Required working method

1. Read the affected source, callers, contracts, tests, and configuration before editing.
2. Reproduce bugs or obtain decisive evidence before fixing them.
3. Fix root causes with the smallest complete, coherent change.
4. Preserve unrelated changes and avoid generated or lockfile churn unless required.
5. Add observable regression coverage when behavior changes.
6. Review the final diff and report current verification evidence.

## Architecture rules

- Keep domain geospatial/filtering code pure and vendor-independent.
- Keep Yandex types and instances inside a future client-only adapter.
- Validate untrusted data at network, URL, storage, environment, and worker boundaries.
- Model domain states with discriminated unions and exhaustive handling.
- Do not use `any`, non-null assertions, unsafe casts, swallowed errors, blanket suppressions, magic
  values, duplicated logic, or silent fallbacks.
- Do not place large arrays in deep reactive state by default. Measure before optimizing and document
  the data shape used by the benchmark.
- Worker protocols must be typed, versioned, cancellable, bounded, and safe against stale responses.

## Vue and TypeScript rules

- Use `<script setup lang="ts">` and type-based `defineProps`/`defineEmits`.
- Keep components focused on presentation and orchestration; move pure logic out of components.
- Preserve SSR safety: browser globals and map APIs belong behind client-only boundaries.
- Use semantic HTML, keyboard-operable controls, visible focus, and accessible names.
- Treat strict compiler and lint errors as design feedback; do not weaken the gate.

## Validation contract

- Focused source change: relevant tests, `pnpm lint`, and `pnpm typecheck`.
- Non-browser complete gate: `pnpm verify`.
- Browser-visible, dependency, build, SSR, or runtime assembly change: `pnpm verify:full`.
- Dependency change: also run `pnpm audit:prod` and inspect lifecycle scripts and license changes.
- Always run `git diff --check` before handoff.

Never claim success without reporting exactly what passed, failed, or was not run.
