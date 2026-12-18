# DMS

[![CI](https://github.com/acevedo-daniel/dms-demo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/acevedo-daniel/dms-demo/actions/workflows/ci.yml)

> A demo workspace for coordinating the daily operations of a dental practice.

DMS brings appointments, patient records, treatment context, and operational notes into one workspace. The public demo runs on Atelier Dental, a fictional practice that shows how these workflows fit together during a working day. Every practice, patient, and clinical note in this repository is fictional.

**[Explore the live demo](https://dms-showcase.vercel.app)**

## Project status

DMS is complete. The repository is kept as a finished reference project: it is no longer developed and does not accept issues, pull requests, or feature requests. The live demo stays online. To report a security vulnerability, follow the [security policy](.github/SECURITY.md).

## Screenshots

### Public introduction

![DMS public introduction to the dental practice workspace](docs/screenshots/public-home.webp)

### Enter and orient

| Demo access                                                                                             | Today dashboard                                                                                                                       |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| ![DMS demo access screen for the fictional Atelier Dental workspace](docs/screenshots/demo-access.webp) | ![DMS Today dashboard with the next appointment, the day's schedule, and patients awaiting confirmation](docs/screenshots/today.webp) |

### Core workflows

| Weekly schedule                                                                   | Patient record                                                                                              |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![DMS weekly schedule for the fictional practice](docs/screenshots/schedule.webp) | ![DMS patient record with appointment activity and treatment context](docs/screenshots/patient-record.webp) |

## Key capabilities

- **Schedule coordination:** Book, reschedule, confirm, complete, or cancel appointments, with conflicts checked across the entire practice, including appointments in different operatories.
- **Reception and clinical flow:** Record patient arrivals, filter the schedule by chair, navigate with Command-K / Control-K, and print a Daily Huddle briefing.
- **Connected patient records:** Patient profiles with medical alerts, timing preferences, contact details, and a chronological visit history.
- **Treatment context and notes:** Reference treatment protocols with baseline durations and record short clinical notes.
- **Demo access without sign-up:** Enter a practice session provisioned on the server and reset it to its baseline at any time.

## Engineering highlights

- **Domain rules stay close to persistence.** The service checks practice ownership and archive safety. A PostgreSQL exclusion constraint prevents overlapping scheduled or confirmed appointments within a practice.
- **Deterministic clock and baseline dataset.** A fixed reference time (Tuesday, May 12, 2026) and a reproducible seed guarantee that screenshots, walkthroughs, and automated tests always reflect a consistent state.
- **Demo authentication on the server.** Better Auth provisions isolated server-side demo sessions, securing workspace routes without exposing credentials in the client.
- **Layered quality checks.** Vitest covers domain logic and isolated PostgreSQL integration; Playwright validates full browser workflows alongside automated WCAG 2.1 AA accessibility audits via AxeBuilder.

## Architecture

```text
Browser -> Next.js App Router -> Better Auth + Zod validation boundary
        -> Domain services (src/lib) -> Drizzle ORM -> PostgreSQL
```

DMS is structured as a modular monolith: React Server Components compose focused domain services, while Drizzle ORM manages typed SQL queries and declarative schema migrations.

## Technology stack

- **Application:** Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.
- **UI primitives:** Radix UI and Lucide React.
- **Data & identity:** PostgreSQL, Drizzle ORM, Drizzle Kit, and Better Auth.
- **Testing & quality:** Vitest, Playwright, @axe-core/playwright, Prettier, and ESLint.
- **Runtime & tooling:** Node.js 24, pnpm 12.26.0, Docker Compose, and GitHub Actions.

## Repository structure

| Path                   | Responsibility                                                                  |
| ---------------------- | ------------------------------------------------------------------------------- |
| `src/app`              | App Router pages, route handlers, metadata, and workspace views.                |
| `src/components`       | Product UI, accessible primitives, and client interactions.                     |
| `src/lib`              | Domain services, validation contracts, authentication, and demo helpers.        |
| `src/db` and `drizzle` | Relational schema, deterministic seed data, and versioned SQL migrations.       |
| `tests`                | Unit, PostgreSQL integration, end-to-end, responsive, and accessibility suites. |
| `docs`                 | Product, architecture, development, and testing documentation.                  |

## Local development

Prerequisites: Node.js 24, pnpm 12.26.0, and Docker Desktop (or equivalent Docker runtime).

```bash
# Clone the repository and configure environment variables
git clone https://github.com/acevedo-daniel/dms-demo.git
cd dms-demo
cp .env.example .env

# Install dependencies
pnpm install

# Start local PostgreSQL container
docker compose up -d

# Apply migrations and load deterministic sample data
pnpm db:reset

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) and select **Explore demo**. The demo environment is fictional and can be restored at any point.

## Quality

```bash
pnpm db:test:up
pnpm verify
```

Pull requests targeting `main` must pass the `CI Gate` check before merging.

## Documentation

- [Project scope](docs/PROJECT.md): product scope, domain rules, and business constraints.
- [Architecture](docs/ARCHITECTURE.md): system topology, component boundaries, and invariants.
- [Development](docs/DEVELOPMENT.md): local environment, database workflow, and command reference.
- [Testing](docs/TESTING.md): test layers, fixture isolation, and CI verification pipeline.
- [Design](design/PROJECT-DESIGN.md): visual direction, design tokens, and voice.
- [Security policy](.github/SECURITY.md): private vulnerability reporting and demo-data safety guidelines.

## License

[MIT](LICENSE)
