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
type OverlayOpener = (page: Page, t: Dictionary) => Promise<Locator>;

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
  "appointment-details": async (page, t) => {
    await page.goto("/demo/schedule");
    await page
      .getByRole("button", { name: patternOf(t.schedule.openAppointmentAria) })
      .filter({ visible: true })
      .first()
      .click();

    return page.getByRole("dialog", {
      name: t.schedule.contextPanel.detailsLabel,
    });
  },
  "appointment-form": async (page, t) => {
    await page.goto("/demo/schedule");
    await page
      .getByRole("button", { name: t.schedule.createAppointment, exact: true })
      .filter({ visible: true })
      .first()
      .click();

    return page.getByRole("dialog", { name: t.schedule.contextTitleCreate });
  },
  "archive-patient": async (page, t) => {
    await page.goto(`/demo/patients/${sofiaMendezId}`);
    await page
      .getByRole("button", { name: t.patients.record.archivePatient })
      .filter({ visible: true })
      .first()
      .click();

    return visibleDialog(page, "alertdialog");
  },
  "command-menu": async (page, t) => {
    await page.goto("/demo/dashboard");
    await page.keyboard.press("Control+K");

    return page.getByRole("dialog", {
      name: t.commandMenu.dialog.searchLabel,
    });
  },
  "daily-huddle": async (page, t) => {
    await page.goto("/demo/dashboard");
    await page
      .getByRole("button", { name: t.dashboard.huddleAction })
      .filter({ visible: true })
      .first()
      .click();

    return page.getByRole("dialog", {
      name: t.dashboard.huddleDialog.title,
    });
  },
  "navigation-sheet": async (page, t) => {
    await page.goto("/demo/dashboard");
    await page.getByRole("button", { name: t.nav.openNav }).click();

    return visibleDialog(page, "dialog");
  },
  "note-composer": async (page, t) => {
    await page.goto("/demo/notes");
    await page
      .getByRole("button", { name: t.notes.newNote })
      .filter({ visible: true })
      .first()
      .click();

    return visibleDialog(page, "dialog");
  },
  "patient-form": async (page, t) => {
    await page.goto("/demo/patients");
    await page
      .getByRole("button", { name: t.patients.addPatient })
      .filter({ visible: true })
      .first()
      .click();

    return page.getByRole("dialog", { name: t.patients.form.titleNew });
  },
  "reset-demo": async (page, t) => {
    await page.goto("/demo/dashboard");
    const demoMenu = page.getByRole("button", {
      name: t.controls.demoMenu.openLabel,
    });

    // Below the desktop breakpoint the demo controls live in the navigation sheet.
    if (await demoMenu.isVisible()) {
      await demoMenu.click();
    } else {
      await page.getByRole("button", { name: t.nav.openNav }).click();
    }

    await page
      .getByRole("button", { name: t.controls.resetButton })
      .filter({ visible: true })
      .first()
      .click();

    return visibleDialog(page, "alertdialog");
  },
};

/** Opens an overlay from its route in a signed-in workspace and returns it. */
export async function openOverlay(
  page: Page,
  overlay: OverlayName,
  locale: Locale,
) {
  const dialog = await openers[overlay](page, getDictionary(locale));
  await expect(dialog).toBeVisible();

  return dialog;
}
