# Architecture baseline

## Goals

The application will render and interact with large geospatial datasets, apply complex filters, and
eventually integrate Yandex Maps. The foundation keeps those concerns separable so vendor APIs,
rendering, data access, and filtering can evolve independently.

## Dependency direction

Future source should follow these conceptual layers. Create directories only when real code appears.

```text
shared/domain/          Pure geospatial types, predicates, filtering, and ordering
app/features/           Vue use cases and user-facing orchestration
app/adapters/maps/      Client-only map vendor adapters
app/adapters/data/      Transport and persistence adapters
app/workers/            Worker entry points and protocol adapters
server/                 Trusted server boundaries and external API adapters
```

Allowed dependency direction:

```text
Vue features -> domain <- map/data/worker adapters
```

The domain must not import Vue, Nuxt, DOM APIs, network clients, worker globals, or Yandex types.
Adapters translate external data into owned domain contracts. Vendor objects must not escape an
adapter boundary.

## Data-volume invariants

- Keep bulk datasets outside deep Vue reactivity. Prefer immutable snapshots and narrow reactive
  metadata; introduce `shallowRef` or `markRaw` only where measurements justify them.
- Filtering and ordering functions must be deterministic, non-mutating, and independently testable.
- Define stable identifiers and tie-break ordering before exposing sorted results.
- Bound concurrency and memory growth. Avoid N+1 requests and per-item async work on large sets.
- Move CPU-heavy parsing, indexing, and filtering off the main thread when representative profiling
  shows user-visible contention.
- Worker messages require a versioned discriminated union, request identifiers, cancellation, and
  stale-response rejection.
- Prefer incremental updates and transferable data where measurement shows material benefit.
- Add spatial indexes only after benchmarks establish query shapes and crossover points.

## Boundary validation

Static TypeScript types are not runtime validation. External responses, URL state, storage, worker
messages, and environment variables are untrusted. Validate them once at the boundary and expose
trusted domain values internally. A validation library should be selected only when real schemas and
bundle/runtime constraints are known.

## Map integration rule

The Yandex Maps SDK will be loaded only on the client and owned by a map adapter. Application
features should depend on capabilities such as viewport changes, feature selection, and rendered
object updates—not SDK classes. SSR must produce useful, stable markup without accessing browser or
map globals.

## Verification strategy

- Component tests cover accessible Vue behavior in a Nuxt runtime.
- Pure domain modules receive fast unit tests, including empty, invalid, duplicate, and large inputs.
- Playwright covers the production build in Chromium, Firefox, and WebKit.
- Worker tests cover cancellation, out-of-order responses, and protocol version mismatches.
- Performance changes require a repeatable representative benchmark with before/after evidence.
