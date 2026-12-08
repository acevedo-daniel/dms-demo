import { expect, test, type Locator, type Page } from "@playwright/test";
import { getDictionary } from "@/lib/i18n";
import {
  openOverlay,
  openOverlayFromKeyboard,
  type OverlayName,
} from "../support/overlays";
import { signInToDemo } from "../support/workspace";

const t = getDictionary("es");

test.use({ viewport: { height: 900, width: 1280 } });

test.beforeEach(async ({ page }) => {
  await signInToDemo(page, "es");
});

/** Counts the elements inside an overlay that Tab can reach. */
function countTabbable(overlay: Locator) {
  return overlay.evaluate((root) => {
    const candidates = root.querySelectorAll<HTMLElement>(
      'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]',
    );

    return Array.from(candidates).filter(
      (element) =>
        element.tabIndex >= 0 &&
        !element.matches(":disabled") &&
        !element.closest("[inert]") &&
        element.getClientRects().length > 0 &&
        getComputedStyle(element).visibility !== "hidden",
    ).length;
  });
}

async function expectFocusInside(overlay: Locator) {
  await expect
    .poll(() =>
      overlay.evaluate((root) => root.contains(document.activeElement)),
    )
    .toBe(true);
}

/**
 * Presses Tab, then Shift+Tab, one more time than the overlay has tabbable
 * elements, and checks that focus never leaves it.
 */
async function expectFocusTrapped(page: Page, overlay: Locator) {
  const presses = (await countTabbable(overlay)) + 1;

  for (const key of ["Tab", "Shift+Tab"]) {
    for (let press = 0; press < presses; press += 1) {
      await page.keyboard.press(key);
      await expectFocusInside(overlay);
    }
  }
}

const triggeredOverlays: OverlayName[] = [
  "daily-huddle",
  "appointment-form",
  "appointment-details",
  "archive-patient",
  "note-composer",
  "reset-demo",
];

for (const name of triggeredOverlays) {
  test(`${name} opens from the keyboard, traps focus, closes on Escape, and restores focus`, async ({
    page,
  }) => {
    const { overlay, trigger } = await openOverlayFromKeyboard(
      page,
      name,
      "es",
    );

    await expectFocusInside(overlay);
    await expectFocusTrapped(page, overlay);

    await page.keyboard.press("Escape");
    await expect(overlay).toBeHidden();
    await expect(trigger!).toBeFocused();
  });
}

test("command menu opens with Control+K, traps focus, and restores focus to the element focused before", async ({
  page,
}) => {
  await page.goto("/demo/dashboard");
  const todayLink = page.getByRole("link", { name: t.nav.today }).first();
  await todayLink.focus();

  await page.keyboard.press("Control+K");
  const menu = page.getByRole("dialog", {
    name: t.commandMenu.dialog.searchLabel,
  });
  await expect(menu).toBeVisible();
  await expect(
    menu.getByRole("textbox", { name: t.commandMenu.dialog.inputLabel }),
  ).toBeFocused();
  await expectFocusTrapped(page, menu);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(todayLink).toBeFocused();
});

test("command menu opens from its compact trigger on small screens and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ height: 844, width: 375 });
  await page.goto("/demo/dashboard");

  const trigger = page
    .getByRole("button", {
      name: t.commandMenu.dialog.openLabel("Ctrl K"),
    })
    .filter({ visible: true });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const menu = page.getByRole("dialog", {
    name: t.commandMenu.dialog.searchLabel,
  });
  await expect(menu).toBeVisible();
  await expectFocusInside(menu);
  await expectFocusTrapped(page, menu);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the treatment select opens, moves, and selects from the keyboard", async ({
  page,
}) => {
  const form = await openOverlay(page, "appointment-form", "es");
  const trigger = form.getByRole("combobox", {
    name: t.schedule.form.treatment,
  });
  const listbox = page.getByRole("listbox");

  for (const key of ["Enter", " ", "ArrowDown"]) {
    await trigger.focus();
    await page.keyboard.press(key);
    await expect(listbox).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(listbox).toBeHidden();
    await expect(form).toBeVisible();
    await expect(trigger).toBeFocused();
  }

  await page.keyboard.press("Enter");
  await expect(listbox).toBeVisible();
  const focusedOption = page.getByRole("option").and(page.locator(":focus"));
  await expect(focusedOption).toHaveCount(1);
  const firstOption = await focusedOption.textContent();

  await page.keyboard.press("ArrowDown");
  await expect(focusedOption).not.toHaveText(firstOption ?? "");
  const chosenOption = (await focusedOption.textContent()) ?? "";

  await page.keyboard.press("Enter");
  await expect(listbox).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveText(chosenOption);
});

test("the appointment date and time can be set with the keyboard only", async ({
  page,
}) => {
  const form = await openOverlay(page, "appointment-form", "es");
  const date = form.getByLabel(t.schedule.form.date);
  const time = form.getByLabel(t.schedule.form.time);

  await date.focus();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.type("2026-05-13");
  await page.keyboard.press("Tab");
  await expect(time).toBeFocused();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.type("10:30");

  await expect(date).toHaveValue("2026-05-13");
  await expect(time).toHaveValue("10:30");
});

const forms: OverlayName[] = [
  "patient-form",
  "appointment-form",
  "note-composer",
];

for (const name of forms) {
  test(`${name} moves focus to the first invalid field on a keyboard submit`, async ({
    page,
  }) => {
    const { overlay } = await openOverlayFromKeyboard(page, name, "es");
    const submit = overlay.locator('button[type="submit"]');

    await submit.focus();
    await page.keyboard.press("Enter");

    const focused = page.locator(":focus");
    await expect(focused).toHaveAttribute("aria-invalid", "true");

    const isFirstInvalid = await overlay.evaluate(
      (root) =>
        root.querySelector(
          '[aria-invalid="true"]:not([aria-hidden="true"])',
        ) === document.activeElement,
    );
    expect(isFirstInvalid).toBe(true);

    const describedBy = await focused.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    for (const id of describedBy!.split(/\s+/)) {
      const description = page.locator(`[id="${id}"]`);
      await expect(description).toBeVisible();
      await expect(description).not.toHaveText("");
    }
  });
}
