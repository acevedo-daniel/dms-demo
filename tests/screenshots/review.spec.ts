import path from "node:path";
import { test, type Browser, type Page } from "@playwright/test";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  alexQuinnId,
  openOverlay,
  overlayNames,
  type OverlayName,
} from "../support/overlays";
import {
  newWorkspaceContext,
  signInToDemo,
  waitForStablePage,
  type ColorScheme,
} from "../support/workspace";

const reviewDirectory = process.env.REVIEW_SCREENSHOT_DIR;

if (!reviewDirectory) {
  throw new Error(
    "Set REVIEW_SCREENSHOT_DIR to the folder that receives review screenshots.",
  );
}

const outputRoot = path.resolve(reviewDirectory);

const viewports = [
  { height: 844, width: 390 },
  { height: 1024, width: 768 },
  { height: 900, width: 1440 },
] as const;
const schemes: ColorScheme[] = ["light", "dark"];
const locales: Locale[] = ["es", "en"];

interface RouteView {
  prepare?: (page: Page, locale: Locale) => Promise<void>;
  route: string;
  signedIn: boolean;
}

const routeViews: Record<string, RouteView> = {
  home: { route: "/", signedIn: false },
  "demo-access": { route: "/demo/access", signedIn: false },
  "not-found": { route: "/this-route-does-not-exist", signedIn: false },
  dashboard: { route: "/demo/dashboard", signedIn: true },
  schedule: { route: "/demo/schedule", signedIn: true },
  patients: { route: "/demo/patients", signedIn: true },
  "patients-no-results": {
    prepare: async (page, locale) => {
      const t = getDictionary(locale);
      await page.getByLabel(t.patients.directory.searchLabel).fill("zzzz");
      await page.getByText(t.patients.emptySearch).waitFor();
    },
    route: "/demo/patients",
    signedIn: true,
  },
  "patient-record": {
    route: `/demo/patients/${alexQuinnId}`,
    signedIn: true,
  },
  treatments: { route: "/demo/treatments", signedIn: true },
  notes: { route: "/demo/notes", signedIn: true },
};

/** The navigation sheet only exists below the desktop breakpoint. */
const overlayWidths: Partial<Record<OverlayName, readonly number[]>> = {
  "navigation-sheet": [390, 768],
};

/**
 * Captures one view at every width, scheme, and locale, each in a fresh
 * context so that no session, theme, or demo data leaks between captures.
 */
async function captureEveryCombination(
  browser: Browser,
  baseURL: string,
  view: string,
  render: (page: Page, locale: Locale) => Promise<void>,
  { fullPage, widths }: { fullPage: boolean; widths?: readonly number[] },
) {
  for (const viewport of viewports) {
    if (widths && !widths.includes(viewport.width)) {
      continue;
    }

    for (const scheme of schemes) {
      for (const locale of locales) {
        const context = await newWorkspaceContext(browser, {
          baseURL,
          locale,
          scheme,
          viewport,
        });

        try {
          const page = await context.newPage();

          await render(page, locale);
          await waitForStablePage(page);
          await page.screenshot({
            animations: "disabled",
            caret: "hide",
            fullPage,
            path: path.join(
              outputRoot,
              view,
              `${viewport.width}-${scheme}-${locale}.png`,
            ),
          });
        } finally {
          await context.close();
        }
      }
    }
  }
}

for (const [view, definition] of Object.entries(routeViews)) {
  test(view, async ({ baseURL, browser }) => {
    await captureEveryCombination(
      browser,
      baseURL!,
      view,
      async (page, locale) => {
        if (definition.signedIn) {
          await signInToDemo(page, locale);
        }

        await page.goto(definition.route);
        await definition.prepare?.(page, locale);
      },
      { fullPage: true },
    );
  });
}

for (const overlay of overlayNames) {
  test(overlay, async ({ baseURL, browser }) => {
    await captureEveryCombination(
      browser,
      baseURL!,
      overlay,
      async (page, locale) => {
        await signInToDemo(page, locale);
        await openOverlay(page, overlay, locale);
      },
      { fullPage: false, widths: overlayWidths[overlay] },
    );
  });
}
