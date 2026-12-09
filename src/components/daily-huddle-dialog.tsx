"use client";

import { Printer, UsersRound } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AppointmentStatusBadge } from "@/components/appointment-status-badge";
import { formatDemoTime } from "@/lib/demo/format";
import { useI18n } from "@/components/i18n-provider";
import { getDictionary, type Dictionary } from "@/lib/i18n";
import { getLocalizedClinicalAlert } from "@/lib/i18n/demo-content";
import { getLocalizedTreatment } from "@/lib/i18n/treatment-labels";

type HuddleAppointment = {
  id: string;
  patientId: string;
  patientName: string;
  startsAt: string;
  treatmentName: string;
  status: "SCHEDULED" | "CONFIRMED" | "ARRIVED" | "COMPLETED" | "CANCELLED";
  operatory: number;
  clinicalAlert: string | null;
};

export function DailyHuddleDialog({
  appointments,
}: {
  appointments: HuddleAppointment[];
}) {
  const { locale, t } = useI18n();
  const morning = appointments.filter(
    (item) => new Date(item.startsAt).getUTCHours() < 15,
  );
  const afternoon = appointments.filter((item) => !morning.includes(item));
  const alertCount = appointments.filter((item) => item.clinicalAlert).length;
  const print = () => {
    const printWindow = window.open("", "daily-huddle-print");

    if (!printWindow) return;

    printWindow.opener = null;
    printWindow.document.open();
    printWindow.document.write(
      getDailyHuddlePrintDocument({
        appointments,
        copy: t.dashboard.huddleDocument,
        locale,
      }),
    );
    printWindow.document.close();

    window.setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }, 0);
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            className="h-10 px-4 font-semibold shadow-xs"
            variant="outline"
          >
            <Printer aria-hidden className="size-4" />
            {t.dashboard.huddleDialog.trigger}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[min(90vh,48rem)] overflow-y-auto p-0 sm:max-w-3xl">
          <div className="space-y-6 p-6 sm:p-8">
            <DialogHeader className="pr-10 text-left">
              <DialogTitle className="text-2xl">
                {t.dashboard.huddleDialog.title}
              </DialogTitle>
              <DialogDescription>
                {t.dashboard.huddleDialog.subtitle}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-sm border p-3">
                <p className="text-xs text-muted-foreground">
                  {t.dashboard.huddleDialog.appointments}
                </p>
                <p className="mt-1 text-2xl font-semibold">
                  {appointments.length}
                </p>
              </div>
              <div className="rounded-sm border p-3">
                <p className="text-xs text-muted-foreground">
                  {t.dashboard.huddleDialog.arrived}
                </p>
                <p className="mt-1 text-2xl font-semibold">
                  {
                    appointments.filter((item) => item.status === "ARRIVED")
                      .length
                  }
                </p>
              </div>
              <div className="rounded-sm border p-3">
                <p className="text-xs text-muted-foreground">
                  {t.dashboard.huddleDialog.alerts}
                </p>
                <p className="mt-1 text-2xl font-semibold">{alertCount}</p>
              </div>
            </div>
            {alertCount ? (
              <div className="rounded-sm border border-destructive/30 bg-destructive/5 p-4 text-sm">
                <strong>{t.dashboard.huddleDialog.clinicalAlerts}</strong>
                <ul className="mt-2 list-disc pl-5">
                  {appointments
                    .filter((item) => item.clinicalAlert)
                    .map((item) => (
                      <li key={item.id}>
                        {item.patientName}:{" "}
                        {getLocalizedClinicalAlert(
                          item.patientId,
                          item.clinicalAlert ?? "",
                          locale,
                        )}
                      </li>
                    ))}
                </ul>
              </div>
            ) : null}
            <HuddleTable
              items={morning}
              label={t.dashboard.huddleDialog.morning}
              locale={locale}
            />
            <HuddleTable
              items={afternoon}
              label={t.dashboard.huddleDialog.afternoon}
              locale={locale}
            />
            <div className="flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
              <UsersRound aria-hidden className="size-4" />{" "}
              {t.dashboard.huddleDialog.footer}
            </div>
            <div className="flex justify-end gap-2 print:hidden">
              <Button onClick={print}>
                <Printer aria-hidden className="size-4" />{" "}
                {t.dashboard.huddleDialog.print}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function getDailyHuddlePrintDocument({
  appointments,
  copy,
  locale,
}: {
  appointments: HuddleAppointment[];
  copy: Dictionary["dashboard"]["huddleDocument"];
  locale: "es" | "en";
}) {
  const morning = appointments.filter(
    (item) => new Date(item.startsAt).getUTCHours() < 15,
  );
  const afternoon = appointments.filter((item) => !morning.includes(item));
  const alertAppointments = appointments.filter((item) => item.clinicalAlert);

  const table = (items: HuddleAppointment[], label: string) => `
    <section>
      <h2>${escapeHtml(label)}</h2>
      <table>
        <thead>
          <tr>
            <th>${escapeHtml(copy.time)}</th>
            <th>${escapeHtml(copy.patient)}</th>
            <th>${escapeHtml(copy.treatment)}</th>
            <th>${escapeHtml(copy.operatory)}</th>
            <th>${escapeHtml(copy.status)}</th>
          </tr>
        </thead>
        <tbody>
          ${
            items.length
              ? items
                  .map(
                    (item) => `
                      <tr>
                        <td>${escapeHtml(formatDemoTime(new Date(item.startsAt), locale))}</td>
                        <td><strong>${escapeHtml(item.patientName)}</strong></td>
                        <td>${escapeHtml(getLocalizedTreatment({ name: item.treatmentName }, locale).name)}</td>
                        <td>${escapeHtml(`${copy.operatory} ${item.operatory}`)}</td>
                        <td>${escapeHtml(getLocalizedStatus(item.status, locale))}</td>
                      </tr>
                    `,
                  )
                  .join("")
              : `<tr><td class="empty" colspan="5">${escapeHtml(copy.noAppointments)}</td></tr>`
          }
        </tbody>
      </table>
    </section>
  `;

  return `<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(copy.title)}</title>
        <style>
          @page { margin: 14mm; }
          * { box-sizing: border-box; }
          html, body { margin: 0; padding: 0; background: #fff; color: #171717; }
          body { font-family: Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.45; }
          main { max-width: 100%; overflow: visible; }
          header { border-bottom: 1px solid #d4d4d4; margin-bottom: 18pt; padding-bottom: 12pt; }
          h1 { font-size: 20pt; line-height: 1.15; margin: 0; }
          h2 { color: #525252; font-size: 9pt; letter-spacing: .08em; margin: 18pt 0 6pt; text-transform: uppercase; }
          p { margin: 0; }
          .subtitle, .footer { color: #525252; }
          .subtitle { margin-top: 4pt; }
          .summary { display: table; table-layout: fixed; border-collapse: separate; border-spacing: 8pt 0; margin: 0 -8pt; width: calc(100% + 16pt); }
          .metric { border: 1px solid #d4d4d4; border-radius: 6pt; display: table-cell; padding: 10pt; width: 33.333%; }
          .metric-label { color: #525252; font-size: 8pt; }
          .metric-value { font-size: 18pt; font-weight: 700; line-height: 1.1; margin-top: 4pt; }
          .alert { background: #fff7f7; border: 1px solid #f0b8b8; border-radius: 6pt; margin-top: 14pt; padding: 10pt; }
          .alert strong { display: block; }
          .alert ul { margin: 6pt 0 0; padding-left: 16pt; }
          section { break-inside: auto; overflow: visible; }
          table { border-collapse: collapse; table-layout: fixed; width: 100%; }
          th, td { border: 1px solid #d4d4d4; overflow-wrap: anywhere; padding: 7pt; text-align: left; vertical-align: top; }
          th { background: #f5f5f5; color: #525252; font-size: 8pt; font-weight: 600; }
          th:nth-child(1), td:nth-child(1) { width: 12%; }
          th:nth-child(2), td:nth-child(2) { width: 25%; }
          th:nth-child(3), td:nth-child(3) { width: 29%; }
          th:nth-child(4), td:nth-child(4) { width: 15%; }
          th:nth-child(5), td:nth-child(5) { width: 19%; }
          thead { display: table-header-group; }
          tr { break-inside: avoid; page-break-inside: avoid; }
          .empty { color: #525252; text-align: center; }
          .footer { border-top: 1px solid #d4d4d4; margin-top: 18pt; padding-top: 10pt; }
        </style>
      </head>
      <body>
        <main>
          <header>
            <h1>${escapeHtml(copy.title)}</h1>
            <p class="subtitle">${escapeHtml(copy.subtitle)}</p>
          </header>
          <div class="summary">
            <div class="metric"><p class="metric-label">${escapeHtml(copy.appointments)}</p><p class="metric-value">${appointments.length}</p></div>
            <div class="metric"><p class="metric-label">${escapeHtml(copy.arrived)}</p><p class="metric-value">${appointments.filter((item) => item.status === "ARRIVED").length}</p></div>
            <div class="metric"><p class="metric-label">${escapeHtml(copy.alerts)}</p><p class="metric-value">${alertAppointments.length}</p></div>
          </div>
          ${
            alertAppointments.length
              ? `<aside class="alert"><strong>${escapeHtml(copy.clinicalAlerts)}</strong><ul>${alertAppointments
                  .map(
                    (item) =>
                      `<li><strong>${escapeHtml(item.patientName)}:</strong> ${escapeHtml(getLocalizedClinicalAlert(item.patientId, item.clinicalAlert ?? "", locale))}</li>`,
                  )
                  .join("")}</ul></aside>`
              : ""
          }
          ${table(morning, copy.morning)}
          ${table(afternoon, copy.afternoon)}
          <p class="footer">${escapeHtml(copy.footer)}</p>
        </main>
      </body>
    </html>`;
}

function getLocalizedStatus(
  status: HuddleAppointment["status"],
  locale: "es" | "en",
) {
  return getDictionary(locale).common.statuses[
    status.toLowerCase() as Lowercase<HuddleAppointment["status"]>
  ];
}

function escapeHtml(value: string | number) {
  return String(value).replace(/[&<>"]|'/g, (character) => {
    const entities: Record<string, string> = {
      '"': "&quot;",
      "&": "&amp;",
      "'": "&#039;",
      "<": "&lt;",
      ">": "&gt;",
    };

    return entities[character];
  });
}

function HuddleTable({
  items,
  label,
  locale,
}: {
  items: HuddleAppointment[];
  label: string;
  locale: "es" | "en";
}) {
  const { t } = useI18n();

  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </h3>
      <div className="overflow-hidden rounded-sm border">
        <ul className="divide-y sm:hidden">
          {items.length ? (
            items.map((item) => (
              <li
                className="flex items-start justify-between gap-3 px-3 py-2.5"
                key={item.id}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    <span className="font-mono">
                      {formatDemoTime(new Date(item.startsAt), locale)}
                    </span>{" "}
                    · {item.patientName}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {
                      getLocalizedTreatment(
                        { name: item.treatmentName },
                        locale,
                      ).name
                    }{" "}
                    <span className="whitespace-nowrap">
                      ·{" "}
                      {t.dashboard.huddleDialog.operatoryLabel(item.operatory)}
                    </span>
                  </p>
                </div>
                <AppointmentStatusBadge
                  className="shrink-0"
                  status={item.status}
                />
              </li>
            ))
          ) : (
            <li className="px-3 py-4 text-sm text-muted-foreground">
              {t.dashboard.huddleDialog.noAppointments}
            </li>
          )}
        </ul>
        <table className="hidden w-full table-fixed text-left text-sm sm:table">
          <thead className="bg-muted/50 text-xs text-muted-foreground">
            <tr>
              <th className="w-20 px-3 py-2">
                {t.dashboard.huddleDialog.time}
              </th>
              <th className="w-1/5 px-3 py-2">
                {t.dashboard.huddleDialog.patient}
              </th>
              <th className="px-3 py-2">
                {t.dashboard.huddleDialog.treatment}
              </th>
              <th className="w-28 px-3 py-2">
                {t.dashboard.huddleDialog.operatory}
              </th>
              <th className="w-32 px-3 py-2">
                {t.dashboard.huddleDialog.status}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.length ? (
              items.map((item) => (
                <tr key={item.id}>
                  <td className="whitespace-nowrap px-3 py-2 font-mono">
                    {formatDemoTime(new Date(item.startsAt), locale)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-medium">
                    {item.patientName}
                  </td>
                  <td className="px-3 py-2">
                    {
                      getLocalizedTreatment(
                        { name: item.treatmentName },
                        locale,
                      ).name
                    }
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {t.dashboard.huddleDialog.operatoryLabel(item.operatory)}
                  </td>
                  <td className="px-3 py-2">
                    <AppointmentStatusBadge status={item.status} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-3 py-4 text-muted-foreground" colSpan={5}>
                  {t.dashboard.huddleDialog.noAppointments}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
