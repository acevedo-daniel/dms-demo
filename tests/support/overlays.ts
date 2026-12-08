import { expect, type Locator, type Page } from "@playwright/test";
import { getDictionary, type Locale } from "@/lib/i18n";

export const alexQuinnId = "30000000-0000-4000-8000-000000000001";

/** A seeded patient without active appointments, so the record offers archiving. */
const sofiaMendezId = "30000000-0000-4000-8000-000000000013";

export const overlayNames = [
  "command-menu",
  "daily-huddle",
  "appointment-form",
  "appointment-details",
  "patient-form",
  "archive-patient",
  "note-composer",
  "reset-demo",
  "navigation-sheet",
] as const;

export type OverlayName = (typeof overlayNames)[number];

type Dictionary = ReturnType<typeof getDictionary>;
/** Activates a trigger: a click, or Enter on the focused trigger. */
type Activate = (trigger: Locator) => Promise<void>;
type OverlayOpener = (
  page: Page,
  t: Dictionary,
  activate: Activate,
) => Promise<Locator>;

function visibleDialog(page: Page, role: "alertdialog" | "dialog") {
  return page.getByRole(role).filter({ visible: true }).last();
}

/** Builds a matcher for a formatted label whose interpolated values vary. */
function patternOf(format: (...values: string[]) => string) {
  const marker = "\u0000";
  const parts = format(marker, marker, marker)
    .split(marker)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  return new RegExp(`^${parts.join(".+")}$`);
}

const openers: Record<OverlayName, OverlayOpener> = {
  "appointment-details": async (page, t, activate) => {
    await page.goto("/demo/schedule");
    await activate(
      page
        .getByRole("button", {
          name: patternOf(t.schedule.openAppointmentAria),
        })
        .filter({ visible: true })
        .first(),
    );

    return page.getByRole("dialog", {
      name: t.schedule.contextPanel.detailsLabel,
    });
  },
  "appointment-form": async (page, t, activate) => {
    await page.goto("/demo/schedule");
    await activate(
      page
        .getByRole("button", {
          name: t.schedule.createAppointment,
          exact: true,
        })
        .filter({ visible: true })
        .first(),
    );

    return page.getByRole("dialog", { name: t.schedule.contextTitleCreate });
  },
  "archive-patient": async (page, t, activate) => {
    await page.goto(`/demo/patients/${sofiaMendezId}`);
    await activate(
      page
        .getByRole("button", { name: t.patients.record.archivePatient })
        .filter({ visible: true })
        .first(),
    );

    return visibleDialog(page, "alertdialog");
  },
  "command-menu": async (page, t) => {
    await page.goto("/demo/dashboard");
    await page.keyboard.press("Control+K");

    return page.getByRole("dialog", {
      name: t.commandMenu.dialog.searchLabel,
    });
  },
  "daily-huddle": async (page, t, activate) => {
    await page.goto("/demo/dashboard");
    await activate(
      page
        .getByRole("button", { name: t.dashboard.huddleAction })
        .filter({ visible: true })
        .first(),
    );

    return page.getByRole("dialog", {
      name: t.dashboard.huddleDialog.title,
    });
  },
  "navigation-sheet": async (page, t, activate) => {
    await page.goto("/demo/dashboard");
    await activate(page.getByRole("button", { name: t.nav.openNav }));

    return visibleDialog(page, "dialog");
  },
  "note-composer": async (page, t, activate) => {
    await page.goto("/demo/notes");
    await activate(
      page
        .getByRole("button", { name: t.notes.newNote })
        .filter({ visible: true })
        .first(),
    );

    return visibleDialog(page, "dialog");
  },
  "patient-form": async (page, t, activate) => {
    await page.goto("/demo/patients");
    await activate(
      page
        .getByRole("button", { name: t.patients.addPatient })
        .filter({ visible: true })
        .first(),
    );

    return page.getByRole("dialog", { name: t.patients.form.titleNew });
  },
  "reset-demo": async (page, t, activate) => {
    await page.goto("/demo/dashboard");
    const demoMenu = page.getByRole("button", {
      name: t.controls.demoMenu.openLabel,
    });

    // Below the desktop breakpoint the demo controls live in the navigation sheet.
    if (await demoMenu.isVisible()) {
      await activate(demoMenu);
    } else {
      await activate(page.getByRole("button", { name: t.nav.openNav }));
    }

    await activate(
      page
        .getByRole("button", { name: t.controls.resetButton })
        .filter({ visible: true })
        .first(),
    );

    return visibleDialog(page, "alertdialog");
  },
};

/** Opens an overlay from its route in a signed-in workspace and returns it. */
export async function openOverlay(
  page: Page,
  overlay: OverlayName,
  locale: Locale,
) {
  const dialog = await openers[overlay](
    page,
    getDictionary(locale),
    (trigger) => trigger.click(),
  );
  await expect(dialog).toBeVisible();

  return dialog;
}

/**
 * Opens an overlay by pressing Enter on each focused trigger and returns it
 * with the last trigger, which should regain focus when the overlay closes.
 * The command menu opens with its shortcut and returns no trigger.
 */
export async function openOverlayFromKeyboard(
  page: Page,
  overlay: OverlayName,
  locale: Locale,
) {
  let trigger: Locator | null = null;
  const dialog = await openers[overlay](
    page,
    getDictionary(locale),
    async (locator) => {
      await locator.focus();
      await page.keyboard.press("Enter");
      trigger = locator;
    },
  );
  await expect(dialog).toBeVisible();

  return { overlay: dialog, trigger: trigger as Locator | null };
}
