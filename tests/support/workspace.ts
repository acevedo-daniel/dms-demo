import { expect, type Browser, type Page } from "@playwright/test";
import { getDictionary, LOCALE_COOKIE_NAME, type Locale } from "@/lib/i18n";

export type ColorScheme = "light" | "dark";

interface WorkspaceContextOptions {
  baseURL: string;
  deviceScaleFactor?: number;
  locale: Locale;
  scheme: ColorScheme;
  viewport: { height: number; width: number };
}

/**
 * Opens a fresh browser context that renders the given locale and follows the
 * emulated color scheme, because no theme choice is stored.
 */
export async function newWorkspaceContext(
  browser: Browser,
  {
    baseURL,
    deviceScaleFactor = 1,
    locale,
    scheme,
    viewport,
  }: WorkspaceContextOptions,
) {
  const context = await browser.newContext({
    baseURL,
    colorScheme: scheme,
    deviceScaleFactor,
    viewport,
  });

  await context.addCookies([
    { name: LOCALE_COOKIE_NAME, url: baseURL, value: locale },
  ]);
  await context.addInitScript((initialLocale) => {
    try {
      window.localStorage.setItem("dms-locale", initialLocale);
      window.localStorage.removeItem("dms-theme");
    } catch {
      // Storage can be unavailable on opaque origins such as about:blank.
    }
  }, locale);

  return context;
}

/** Signs into the demo workspace and restores the deterministic dataset. */
export async function signInToDemo(page: Page, locale: Locale) {
  const t = getDictionary(locale);

  await page.goto("/demo/access");
  await page.getByRole("button", { name: t.access.button.open }).click();
  await expect(page).toHaveURL(/\/demo\/dashboard$/);

  const response = await page.request.post("/api/demo/reset", { data: {} });
  expect(response.ok()).toBeTruthy();
}

/** Waits until the page has settled and its web fonts are ready. */
export async function waitForStablePage(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}
