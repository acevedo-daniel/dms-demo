# DMS: Testing

> Verification strategy, test layers, and release quality gates for DMS.

## Strategy

DMS uses four complementary layers of automated verification:

1. **Unit tests** verify domain rules, schedule calculations, and contract validation schemas without external I/O or network dependencies.
2. **Integration tests** verify real PostgreSQL queries, relational integrity, constraints, transactions, and migration consistency against an isolated Docker container.
3. **End-to-end tests** verify full user interactions in Chromium via Playwright, covering the unauthenticated public entry, server-side demo provisioning, and workspace flows.
4. **Accessibility, responsive, and localization audits** run through Playwright using AxeBuilder (WCAG 2.2 AA), a multi-breakpoint viewport matrix, and dynamic language toggling.

## Test layers

| Layer         | Purpose                                                                                                                    | Tool and location                                  |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Unit          | Domain logic, calendar calculations, and contract schemas.                                                                 | Vitest (`src/**/*.test.ts`)                        |
| Integration   | PostgreSQL queries, foreign keys, constraints, fresh migrations, deterministic seeding, and demo reset.                    | Vitest + Docker (`tests/integration/`)             |
| E2E           | Public entry, demo access, workspace workflows, and recovery states.                                                       | Playwright (`tests/e2e/demo-workspace.spec.ts`)    |
| Accessibility | WCAG 2.2 AA checks on every primary route in both schemes and languages, and on every dialog, menu, and drawer.            | AxeBuilder (`tests/e2e/accessibility.spec.ts`)     |
| Keyboard      | Overlay focus trapping, Escape, and focus return; keyboard select, date, and time entry; focus on the first invalid field. | Playwright (`tests/e2e/keyboard.spec.ts`)          |
| Responsive    | Layout stability across mobile (390px, 430px) and desktop (1280px, 1440px) widths.                                         | Playwright (`tests/e2e/responsive-matrix.spec.ts`) |
| Localization  | Spanish default language persistence and dynamic English toggle.                                                           | Playwright (`tests/e2e/i18n-toggle.spec.ts`)       |

## Test data and dependencies

Integration tests run against the isolated PostgreSQL container defined in `compose.test.yaml`. It operates independently from the local development database to prevent test fixtures or teardown steps from disturbing local state.

```bash
# Start isolated PostgreSQL test database
pnpm db:test:up

# Apply integration migrations and run the test suite
pnpm test:integration

# Stop the test database
pnpm db:test:down
```

The test environment uses the exact same deterministic dataset as the application seed, ensuring that dates, statuses, IDs, and assertions remain stable.

## Run tests

```bash
# Fast checks: formatting, linting, types, and unit tests
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test

# Database-backed integration tests
pnpm db:test:up
pnpm test:integration
pnpm db:test:down

# Browser-driven end-to-end and accessibility checks
pnpm exec playwright install --with-deps chromium
pnpm test:e2e

# Production build verification
pnpm build
```

## End-to-end verification

### Public product surfaces (`tests/e2e/public-product-surfaces.spec.ts`)

Proves that the public landing page renders finished workspace proof and engineering signals, `/demo/access` frames the no-account entry point, transient `/api/demo/access` failures show a recoverable error, and authenticated sessions redirect to `/demo/dashboard`.

### Demo workspace (`tests/e2e/demo-workspace.spec.ts`)

Proves server-provisioned demo sessions, Today dashboard orientation and Daily Huddle printing, creating, editing, and archiving patients and appointments, adding clinical notes, treatment context pre-filling, error and discard confirmations, sign-out protection, and full workspace reset.

### Accessibility (`tests/e2e/accessibility.spec.ts`)

Proves zero automated WCAG 2.2 AA violations via `@axe-core/playwright` (tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, with no excluded elements or disabled rules). One test per route, language (Spanish and English), and color scheme (light and dark) covers `/`, `/demo/access`, the not-found page, and every workspace view: Today, Schedule, Patients, a patient record, Treatments, and Notes. One test per overlay and color scheme, in Spanish, scans the page with each dialog, menu, and drawer open: the command menu, daily huddle, appointment form, appointment details, patient form, archive confirmation, note composer, reset confirmation, and the navigation sheet at 375px. The file also proves keyboard focus trapping and restoration in patient and discard dialogs, visible focus indicators under `prefers-reduced-motion: reduce`, focus transfer when dismissing the quick-start guide, and mobile navigation sheet behavior.

### Keyboard (`tests/e2e/keyboard.spec.ts`)

Proves that every overlay works from the keyboard alone, in Spanish at 1280px. The daily huddle, appointment form, appointment details, archive confirmation, note composer, and reset confirmation open with Enter on their focused trigger; the command menu opens with Control+K at 1280px and with Enter on its compact trigger at 375px. Each overlay receives focus, keeps it through one more Tab and Shift+Tab than it has tabbable elements, closes on Escape, and returns focus to its trigger, or for Control+K to the element focused before the shortcut. The appointment form's treatment select opens with Enter, Space, and ArrowDown, moves with ArrowDown, and selects with Enter, returning focus to its trigger with the new value; its date and time are typed without a pointer. A keyboard submit of the empty patient form, appointment form, and note composer moves focus to the first invalid field, which carries `aria-invalid="true"` and an `aria-describedby` pointing at visible error text. The patient dialog and navigation sheet keep their keyboard checks in `tests/e2e/accessibility.spec.ts`.

### Responsive matrix (`tests/e2e/responsive-matrix.spec.ts`)

Proves zero horizontal overflow across mobile, tablet, and desktop viewports (`375px` to `1920px`) on all public and workspace routes, responsive daily-vs-weekly schedule and card-based patient directory layouts, and modal vs. side-panel appointment inspector behavior.

### Localization (`tests/e2e/i18n-toggle.spec.ts`)

Proves Spanish defaults (including `<html lang="es">` and localized SEO metadata), live switching between Spanish and English, and cookie-backed locale persistence across page reloads and workspace navigation.

## Reliability

- **Single-worker execution:** Playwright runs sequentially (`workers: 1` in `playwright.config.ts`) against an isolated production server (`next build` into `.next-e2e`, then `next start` on port `3100`, `reuseExistingServer: false`) backed by the test PostgreSQL database, with `forbidOnly` enabled in CI.
- **Retries and traces:** E2E tests run with `0` retries locally and `2` retries in CI, capturing Playwright traces with `trace: "on-first-retry"`. Unit and integration suites do not retry.
- **Flaky test reporting:** In CI, Playwright writes `playwright-report/results.json`; the `E2E` job emits a `::warning` annotation and step-summary entry for any test with `status == "flaky"`, and uploads `playwright-report/` and `test-results/` for 7 days.

## CI and quality gates

GitHub Actions (`.github/workflows/ci.yml`) runs on pull requests targeting `main` and via `workflow_dispatch` using Node.js 24 and pnpm 12:

| Job        | Purpose                                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Quality    | Guards against unfilled template placeholders and runs `pnpm format:check`, `pnpm lint`, `pnpm knip`, and `pnpm typecheck`.        |
| Tests      | Starts a `postgres:18-alpine` service container and runs `pnpm test` and `pnpm test:integration`.                                  |
| E2E        | Starts a `postgres:18-alpine` service container, installs Chromium, runs `pnpm test:e2e`, reports flaky tests, and uploads output. |
| Production | Runs `pnpm build` to verify the Next.js production bundle.                                                                         |
| CI Gate    | Aggregates `Quality`, `Tests`, `E2E`, and `Production` (`if: always()`) and passes only when every upstream job succeeds.          |

The `main` branch ruleset requires only `CI Gate` to pass on an up-to-date branch before merging. Run `pnpm db:test:up && pnpm verify` to reproduce every `CI Gate` check locally.

## Related documentation

- [README.md](../README.md): project overview, live demo link, and local setup.
- [PROJECT.md](PROJECT.md): product scope, domain rules, and business constraints.
- [ARCHITECTURE.md](ARCHITECTURE.md): system topology, component boundaries, and invariants.
- [DEVELOPMENT.md](DEVELOPMENT.md): local setup, environment configuration, and database workflow.
