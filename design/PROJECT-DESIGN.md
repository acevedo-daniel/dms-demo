---
status: approved
---

# Project Design

The visual direction, design tokens, and voice that DMS ships. Each rule below can be checked in a screenshot or in the code it names.

## Brief

- Product: DMS, a workspace for running the day at a dental practice. It brings appointments, patient records, treatment context, and clinical notes together for the fictional practice Atelier Dental. Two kinds of surface matter: the public pages (`/`, `/demo/access`) that introduce the product, and the workspace (`/demo/dashboard`, `/demo/schedule`, `/demo/patients`, `/demo/patients/[id]`, `/demo/treatments`, `/demo/notes`) where the clinic day is coordinated.
- Audience and context: front-desk staff and dentists who coordinate the clinic day throughout working hours. They use desktops at reception and in the operatory, and tablets or phones away from the desk. Visitors to the public pages are evaluating the product.
- Expression: Branded product (E1) for the workspace; product marketing (E2) for the public pages.
- Density: Standard workspace (D2) with a 15px body; the schedule board is operational (D3).
- Must feel: calm (warm near-neutral surfaces, one deep teal accent); precise (tabular times, exact durations, hairline borders); trustworthy (every status carries a text label, and medical alerts are stated in words).
- Must not feel: loud (no saturated fills outside status tones and the primary action); cluttered (one primary action per header); cold or hospital-like (no pure grays, no pure black canvas).
- Signature move: an editorial page header. An accent eyebrow (`text-xs font-semibold uppercase tracking-wider text-accent`), a `·` separator, and the practice name sit above an `h1` set in the display face at `text-3xl font-semibold tracking-title sm:text-4xl`. A hairline (`border-b border-border/80 pb-8`) closes the header. It opens the dashboard, schedule, patients, treatments, and notes views.
- Color schemes: Light and dark; follows the system preference until the user picks one with the workspace toggle, stored in `dms-theme`.

## Voice

Language selects copy; locale formats dates, numbers, and currency; register sets tone, pronouns, and regionalisms. Never infer register, pronouns, slang, or regional voice from locale.

- Language and BCP 47 locale: Spanish (`es`, the default) and English (`en`), chosen in the header and stored in the `dms-locale` cookie. Formatting tags come from `src/lib/i18n/locale-tags.ts`: `es-AR` and `en-GB` for the workspace, `en-US` for English dates on the schedule board, and `es_AR` and `en_US` for Open Graph.
- Register: professional and plain. Labels, statuses, and confirmations are impersonal: "Se perderán las modificaciones no guardadas del turno." and "No se pudo guardar el turno." in Spanish; "Unsaved changes to this appointment will be lost." and "Could not save appointment." in English. When Spanish copy addresses the user, it uses neutral Spanish with tú imperatives and never voseo: "Explora una jornada clínica completa y ordenada." and "Intenta con otro término de búsqueda o selecciona otra especialidad." (not "Explorá" or "Intentá"). English uses imperatives without pronouns ("Try again.", "Select a patient from the directory.").
- Regional voice: neutral Spanish without voseo or slang. Clinic terms: "turno" for appointment and "Sillón" for operatory ("Sillón 1", "Todos los sillones"). English uses neutral clinical wording ("Operatory 1", "Patient record").
- Terminology: in Spanish, "turno" (not "cita"), "Sillón" (not "box" or "consultorio"), "ficha" for the patient record ("Ficha del paciente · …"), "nota clínica", "Informe diario", "Restablecer clínica". In English, "appointment", "Operatory", "Patient record", "clinical note", "Lead Dentist". The status set is "Programado, Confirmado, En recepción, Completado, Cancelado" / "Scheduled, Confirmed, Arrived, Completed, Cancelled".
- Microcopy: actions are verbs in sentence case ("Guardar", "Nuevo turno", "Descartar cambios" / "Save", "Schedule appointment", "Discard changes"). Errors state what failed and offer a retry ("No se pudo abrir el espacio de demostración. Inténtalo de nuevo." / "Could not open demo workspace. Try again."). Empty states state the fact ("No hay turnos programados para hoy." / "Ningún paciente coincide con esta búsqueda.").

## Visual rules

- Typography roles: Plus Jakarta Sans (`--font-display`) sets every `h1`–`h6`, with a base tracking of `-0.022em`. Inter (`--font-sans`) sets the body at 15px with a 1.5 line height and `-0.011em` tracking. Geist Mono (`font-mono`) sets codes, identifiers, and environment chips. Tables, `.tabular-nums`, and `[data-slot="time"]` use tabular figures. No text is set below 12px (`text-xs`), and display tracking and leading come from the `tracking-display`, `tracking-title`, and `leading-display` tokens. The scale is in the type table below.
- Accent usage: `accent` (deep teal) marks eyebrows, the active navigation underline, focus (`--ring` and `--focus-ring-color`), text selection (`accent-soft` / `accent-soft-foreground`), and confirmed status: the status dot `bg-accent` and the schedule block rule `border-l-accent`. Primary actions use `primary` (near-black in light, near-white in dark), not the accent. Status tones stay on statuses: `info` for arrived, `foreground/30` for scheduled, and `destructive` for cancellations and errors.
- Contrast: every text and status tone (`foreground`, `foreground-secondary`, `foreground-tertiary`, `accent`, `success`, `warning`, `danger`, `info`, and their `-foreground` pairs) reaches 4.5:1 on `canvas`, `surface`, `surface-subtle`, `surface-raised`, and its own soft fill, in both schemes. Filled actions pair `primary`, `accent`, and `destructive` with their `-foreground` token, never `text-white`. Input and outline-button boundaries use `--input` (`--border-input`, 3:1 against the surfaces); `--border` and `--border-strong` are decorative dividers. The focus outline is solid `--accent`. Muted text never takes an opacity modifier: secondary text uses `muted-foreground` or `foreground-tertiary`, and `muted-foreground/40` is kept for `aria-hidden` `·` separators.
- Shape character: controls, inputs, buttons, and loading placeholders use `rounded-sm` (`--radius-sm`, 0.5rem). Inner panels, inline error alerts, schedule appointment blocks, search fields, command menu items, and select menus use `rounded-md` (`--radius-md`, 0.875rem). Cards, the schedule grid, and dialogs use `rounded-lg` (`--radius-lg`, 1.25rem). Page-level modules, alert dialogs, and marketing figures use `rounded-xl` (`--radius-xl`, 1.75rem). The radius tokens live in the `@theme` block, so Tailwind's `rounded-sm|md|lg|xl` resolve to them. `rounded-full` is reserved for status badges, chips, segmented controls, avatars, and dots.
- Depth: static surfaces have a border and `shadow-xs`, or no shadow. Buttons with a raised look use `.dms-raised-action`: `shadow-xs` at rest and `shadow-hover` on hover. Inputs use `.dms-field` (`shadow-xs`). Floating cards and the integrated schedule panel use `shadow-raised`. `Dialog` and the schedule sheet use `shadow-dialog`. The two marketing figures use `shadow-showcase`.
- Controls: every interactive control renders through `src/components/ui`; ESLint rejects raw `button`, `input`, `select`, `textarea`, and `dialog` elsewhere. `Button` has the variants `default` (primary action), `destructive`, `outline`, `secondary`, `ghost`, `link`, `segment`, and `surface`, and the sizes `default`, `sm`, `lg`, `icon`, and `auto` (no fixed height or padding). `segment` is a pill toggle inside a group container (`rounded-full border border-border/80 bg-surface p-1 shadow-xs`): muted text at rest and `bg-secondary font-semibold text-foreground shadow-2xs` when `aria-pressed` or `aria-checked` is true. A container marked `group/segments` with `data-segment-tone="surface"`, such as the language switch, uses `bg-surface` (`bg-surface-raised` in dark) for the active segment instead. `aria-current="date"` adds an inset `ring-border`. `surface` is a full-area clickable region (`rounded-md`, transparent, `hover:bg-secondary`, no border); `aria-pressed` adds `ring-2 ring-primary ring-offset-2`. Schedule appointment blocks take their card look and status rule (`border-l-info`, `border-l-accent`, `border-l-foreground/30`) from the single `appointmentBlockTone` map in `src/components/schedule-board.tsx`.
- Motion character: `--motion-fast` (120ms) for hover and press, `--motion-base` (180ms) for overlays, `--motion-slow` (240ms) for panels. Easing is `--ease-standard` for state changes and `--ease-emphasized` for overlay entry. `.dms-pressable` lifts by `translateY(-1px)` on hover and presses to `scale(0.98)`. Dialogs fade and zoom from `0.98`. Under `prefers-reduced-motion: reduce`, animation and transition durations fall to 0.01ms.
- Icon family and stroke: `lucide-react` at its default 2px stroke. Buttons render icons at `size-4`, inline metadata at `size-3.5`, and badges at `size-3`. Icons next to a text label are `aria-hidden`.
- Imagery: only the public pages carry images. Each is a real capture of the demo workspace inside a framed `figure` with a caption strip: `docs/screenshots/schedule.webp` at `aspect-[16/10]` on `/` and `docs/screenshots/today.webp` at `aspect-[4/3]` on `/demo/access`. Both use `rounded-lg`, `object-cover`, and `object-left-top`. The workspace has no imagery: patients appear as initials avatars.

## Token registry

Implemented in: `src/app/globals.css`

Change this registry and that file in the same commit. When they disagree, this registry wins and the code is corrected.

```css
:root {
  color-scheme: light;

  /* Canonical DMS runtime tokens */
  --canvas: #f8f8f6;
  --surface: #ffffff;
  --surface-subtle: #f4f4f1;
  --surface-raised: #ffffff;
  --foreground: #171715;
  --foreground-secondary: #4d4d49;
  --foreground-tertiary: #70706a;
  --foreground-inverse: #ffffff;
  --border-subtle: #f0efe9;
  --border: #e7e6e1;
  --border-strong: #cbc9c2;
  --border-input: #908c7d;
  --primary: #171715;
  --primary-foreground: #ffffff;
  --accent: #1a564d;
  --accent-foreground: #ffffff;
  --accent-soft: #eef5f2;
  --accent-soft-foreground: #14423b;
  --success: #216b47;
  --success-soft: #eff7f2;
  --success-foreground: #174f34;
  --warning: #8f5817;
  --warning-soft: #fbf5ed;
  --warning-foreground: #683d0c;
  --danger: #a23328;
  --danger-soft: #fcf2f0;
  --danger-foreground: #7d2218;
  --destructive: var(--danger);
  --destructive-soft: var(--danger-soft);
  --destructive-foreground: #ffffff;
  --info: #2a5789;
  --info-soft: #f1f5fa;
  --info-foreground: #1d3f66;

  /* Typography */
  --font-sans:
    var(--font-inter), -apple-system, BlinkMacSystemFont, "SF Pro Text",
    "Segoe UI", Roboto, sans-serif;
  --font-display:
    var(--font-plus-jakarta-sans), -apple-system, BlinkMacSystemFont,
    "SF Pro Display", "Segoe UI", Roboto, sans-serif;
  --font-mono:
    var(--font-geist-mono), "SFMono-Regular", Menlo, Monaco, Consolas, monospace;

  /* Controls */
  --control-sm: 2.25rem;
  --control-md: 2.75rem;
  --control-lg: 3rem;
  --touch-target-min: 2.75rem;

  /* Layout */
  --header-height: 4rem;
  --content-max: 84rem;
  --reading-max: 46rem;
  --schedule-workspace-max: 100rem;
  --schedule-grid-min: 64rem;
  --context-panel-width: 22rem;
  --gutter-wide: 2rem;
  --gutter-medium: 1.5rem;
  --gutter-compact: 1rem;

  /* Elevation */
  --shadow-xs: 0 1px 2px 0 rgb(23 23 21 / 0.05);
  --shadow-sm:
    0 1px 3px 0 rgb(23 23 21 / 0.08), 0 1px 2px -1px rgb(23 23 21 / 0.08);
  --shadow-hover: 0 4px 12px -2px rgb(23 23 21 / 0.08);
  --shadow-raised: 0 12px 30px rgb(23 23 21 / 0.08);
  --shadow-dialog: 0 20px 56px rgb(23 23 21 / 0.14);
  --shadow-showcase: 0 32px 80px -16px rgb(23 23 21 / 0.14);

  /* Focus */
  --focus-ring-width: 0.1875rem;
  --focus-ring-offset: 0.125rem;
  --focus-ring-color: var(--accent);

  /* Motion */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.16, 1, 0.3, 1);
  --motion-fast: 120ms;
  --motion-base: 180ms;
  --motion-slow: 240ms;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4.5rem;
  --space-9: 6rem;

  /* Semantic aliases consumed by Tailwind primitives */
  --background: var(--canvas);
  --card: var(--surface);
  --card-foreground: var(--foreground);
  --popover: var(--surface-raised);
  --popover-foreground: var(--foreground);
  --secondary: var(--surface-subtle);
  --secondary-foreground: var(--foreground);
  --muted: var(--surface-subtle);
  --muted-foreground: var(--foreground-secondary);
  --input: var(--border-input);
  --ring: var(--accent);
}
```

```css
.dark {
  color-scheme: dark;

  /* Canonical DMS runtime tokens - Dark Mode */
  --canvas: #121210;
  --surface: #181816;
  --surface-subtle: #20201d;
  --surface-raised: #252521;
  --foreground: #f4f4f1;
  --foreground-secondary: #a0a099;
  --foreground-tertiary: #989892;
  --foreground-inverse: #141412;
  --border-subtle: #20201d;
  --border: #2d2d29;
  --border-strong: #3f3f39;
  --border-input: #707065;
  --primary: #f4f4f1;
  --primary-foreground: #171715;
  --accent: #4da697;
  --accent-foreground: #09211d;
  --accent-soft: #162623;
  --accent-soft-foreground: #85c7bd;
  --success: #47a97b;
  --success-soft: #13261c;
  --success-foreground: #7ec7a1;
  --warning: #c68c36;
  --warning-soft: #251a0d;
  --warning-foreground: #dcb274;
  --danger: #d2827b;
  --danger-soft: #271412;
  --danger-foreground: #df867e;
  --destructive: var(--danger);
  --destructive-soft: var(--danger-soft);
  --destructive-foreground: #1f0b09;
  --info: #7a9bc1;
  --info-soft: #131c28;
  --info-foreground: #91b3db;

  --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.4);
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.5), 0 1px 2px -1px rgb(0 0 0 / 0.5);
  --shadow-hover: 0 4px 14px -2px rgb(0 0 0 / 0.5);
  --shadow-raised: 0 12px 32px rgb(0 0 0 / 0.6);
  --shadow-dialog: 0 20px 56px rgb(0 0 0 / 0.7);
  --shadow-showcase: 0 32px 80px -16px rgb(0 0 0 / 0.6);

  /* Semantic aliases consumed by Tailwind primitives */
  --background: var(--canvas);
  --card: var(--surface);
  --card-foreground: var(--foreground);
  --popover: var(--surface-raised);
  --popover-foreground: var(--foreground);
  --secondary: var(--surface-subtle);
  --secondary-foreground: var(--foreground);
  --muted: var(--surface-subtle);
  --muted-foreground: var(--foreground-secondary);
  --input: var(--border-input);
  --ring: var(--accent);
}
```

```css
@theme {
  /* Geometry */
  --radius-sm: 0.5rem;
  --radius-md: 0.875rem;
  --radius-lg: 1.25rem;
  --radius-xl: 1.75rem;

  /* Display typography */
  --tracking-display: -0.045em;
  --tracking-title: -0.035em;
  --leading-display: 1.05;
}
```

| Role                    | Size / line height                                     | Weight | Tracking                        | Class                                                                                |
| ----------------------- | ------------------------------------------------------ | ------ | ------------------------------- | ------------------------------------------------------------------------------------ |
| Hero display (`/`)      | 48px / 1, 60px / 1.05 from `sm`, 72px / 1.05 from `lg` | 600    | -0.045em (`--tracking-display`) | `text-5xl font-semibold tracking-display sm:text-6xl sm:leading-display lg:text-7xl` |
| Access display          | 36px / 1.11, 48px / 1.05 from `sm`                     | 600    | -0.045em (`--tracking-display`) | `text-4xl font-semibold tracking-display sm:text-5xl sm:leading-display`             |
| Marketing section title | 30px / 1.2, 36px / 1.11 from `sm`, 48px / 1 from `lg`  | 600    | -0.035em (`--tracking-title`)   | `text-3xl font-semibold tracking-title sm:text-4xl lg:text-5xl`                      |
| Page title              | 30px / 1.2, 36px / 1.11 from `sm`                      | 600    | -0.035em (`--tracking-title`)   | `text-3xl font-semibold tracking-title sm:text-4xl`                                  |
| Alert dialog title      | 20px / 1.4                                             | 600    | -0.035em (`--tracking-title`)   | `text-xl font-semibold tracking-title`                                               |
| Section title           | 20px / 1.4                                             | 600    | -0.022em                        | `text-xl font-semibold`                                                              |
| Card title              | 16px / 1.5                                             | 600    | -0.022em                        | `text-base font-semibold`                                                            |
| Body                    | 15px / 1.5                                             | 400    | -0.011em                        | `body` base style                                                                    |
| Dense row and control   | 14px / 1.43                                            | 500    | -0.011em                        | `text-sm font-medium`                                                                |
| Label and metadata      | 12px / 1.33                                            | 500    | -0.011em                        | `text-xs font-medium`                                                                |
| Eyebrow                 | 12px / 1.33, uppercase                                 | 600    | 0.05em                          | `text-xs font-semibold uppercase tracking-wider`                                     |

| Font role | Family and fallback                                                                                             | Weights                 | Token / class                     |
| --------- | --------------------------------------------------------------------------------------------------------------- | ----------------------- | --------------------------------- |
| UI        | Inter, then `-apple-system`, `BlinkMacSystemFont`, "SF Pro Text", "Segoe UI", Roboto, sans-serif                | Variable; 400, 500, 600 | `--font-sans` / `font-sans`       |
| Heading   | Plus Jakarta Sans, then `-apple-system`, `BlinkMacSystemFont`, "SF Pro Display", "Segoe UI", Roboto, sans-serif | Variable; 600           | `--font-display` / `font-display` |
| Mono      | Geist Mono, then "SFMono-Regular", Menlo, Monaco, Consolas, monospace                                           | Variable; 400, 500, 600 | `--font-mono` / `font-mono`       |

All three load through `next/font/google` in `src/app/layout.tsx` with `display: "swap"`.

## Breakpoints and layout modes

DMS uses the Tailwind defaults: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px. It adds one deliberate override: the schedule inspector docks as a side panel at `(min-width: 1600px)` (`useIntegratedContextPanel` in `src/components/schedule-board.tsx`).

| Mode    | Width             | Layout                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compact | < 768px           | The workspace header shows a menu button that opens the navigation sheet (`lg:hidden`). The schedule shows a single-day agenda with a day switcher (`md:hidden`), and the inspector opens as a full-width, full-height sheet. Content is one column inside `px-4` gutters. Workspace studio controls appear from `sm` (`hidden sm:inline-flex`).                                                                                                                                          |
| Medium  | 768px to < 1024px | The navigation sheet stays. The schedule shows the five-day week grid (`hidden md:block`, minimum width `62rem`, scrolls horizontally), and the inspector opens as a right-side sheet `md:w-[32rem]`. Gutters are `sm:px-6`.                                                                                                                                                                                                                                                              |
| Wide    | >= 1024px         | Navigation is inline in the header, with the active item marked by an accent underline. Gutters are `lg:px-8`. The header is capped at `max-w-[var(--content-max)]` (84rem) and workspace pages at `max-w-7xl`. The schedule is capped at `max-w-[var(--schedule-workspace-max)]` (100rem). From `xl`, the dashboard splits into `xl:grid-cols-[minmax(0,1.6fr)_minmax(18rem,.8fr)]`. From 1600px, the schedule inspector docks beside the grid in a `22rem` column with `shadow-raised`. |
