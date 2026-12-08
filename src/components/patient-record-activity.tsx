"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import { AppointmentStatusBadge } from "@/components/appointment-status-badge";
import { formatDemoDate, formatDemoTime } from "@/lib/demo/format";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n/treatment-labels";
import { getLocalizedPatientNote } from "@/lib/i18n/demo-content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type ActivityItem =
  | {
      id: string;
      kind: "appointment";
      startsAt: string;
      status: "SCHEDULED" | "CONFIRMED" | "ARRIVED" | "COMPLETED" | "CANCELLED";
      treatmentId: string;
      treatmentName: string;
    }
  | {
      body: string;
      createdAt: string;
      id: string;
      kind: "note";
      treatmentId: string | null;
      treatmentName: string | null;
    };

type ActivityFilter = "all" | "appointments" | "notes";

type PatientRecordActivityProps = {
  items: ActivityItem[];
};

function itemDate(item: ActivityItem) {
  return new Date(item.kind === "appointment" ? item.startsAt : item.createdAt);
}

export function PatientRecordActivity({ items }: PatientRecordActivityProps) {
  const { locale, t } = useI18n();
  const [filter, setFilter] = useState<ActivityFilter>("all");

  const appointmentsCount = useMemo(
    () => items.filter((item) => item.kind === "appointment").length,
    [items],
  );

  const notesCount = useMemo(
    () => items.filter((item) => item.kind === "note").length,
    [items],
  );

  const filters: Array<{
    count: number;
    label: string;
    value: ActivityFilter;
  }> = [
    { count: items.length, label: t.patients.record.tabAll, value: "all" },
    {
      count: appointmentsCount,
      label: t.patients.record.tabAppointments,
      value: "appointments",
    },
    { count: notesCount, label: t.patients.record.tabNotes, value: "notes" },
  ];

  const visibleItems = useMemo(
    () =>
      items.filter((item) => filter === "all" || `${item.kind}s` === filter),
    [filter, items],
  );

  return (
    <section aria-labelledby="activity-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.patients.activity.heading}
          </p>
          <h2
            className="mt-1 text-2xl font-semibold tracking-tight text-foreground"
            id="activity-title"
          >
            {t.patients.record.activityTitle}
          </h2>
        </div>

        {/* Filter Pills with explicit aria-label for E2E testing */}
        <div
          aria-label={t.patients.activity.filterLabel}
          className="inline-flex items-center rounded-full border border-border/80 bg-surface/80 p-1 shadow-xs backdrop-blur-xs"
          role="group"
        >
          {filters.map((option) => (
            <Button
              aria-label={option.label}
              aria-pressed={filter === option.value}
              className="px-3 py-1"
              key={option.value}
              onClick={() => setFilter(option.value)}
              size="auto"
              type="button"
              variant="segment"
            >
              <span>{option.label}</span>
              <span aria-hidden="true" className="text-muted-foreground">
                ({option.count})
              </span>
            </Button>
          ))}
        </div>
      </div>

      {visibleItems.length ? (
        <ol className="mt-6 space-y-3">
          {visibleItems.map((item) => {
            const date = itemDate(item);
            const localizedTreatment = item.treatmentName
              ? getLocalizedTreatment(
                  {
                    id: item.treatmentId ?? undefined,
                    name: item.treatmentName,
                  },
                  locale,
                )
              : null;

            return (
              <li
                className="rounded-lg border border-border/80 bg-card/40 p-4 shadow-xs sm:p-5"
                key={`${item.kind}-${item.id}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        item.kind === "appointment"
                          ? "bg-foreground/50"
                          : "bg-warning",
                      )}
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.kind === "appointment"
                          ? t.patients.activity.visitLabel
                          : t.patients.activity.noteLabel}
                      </p>
                      <time
                        className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"
                        dateTime={date.toISOString()}
                      >
                        <Clock
                          aria-hidden
                          className="size-3 shrink-0 text-foreground-tertiary"
                        />
                        {formatDemoDate(date, locale)} ·{" "}
                        {formatDemoTime(date, locale)}
                      </time>
                    </div>
                  </div>

                  {item.kind === "appointment" ? (
                    <AppointmentStatusBadge status={item.status} />
                  ) : localizedTreatment && item.treatmentId ? (
                    <Link
                      className="rounded-sm border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-foreground transition-colors hover:border-input"
                      href={`/demo/treatments?treatment=${item.treatmentId}`}
                    >
                      {localizedTreatment.name}
                    </Link>
                  ) : null}
                </div>

                {item.kind === "appointment" ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pl-4.5 text-sm">
                    <p>
                      <span className="text-muted-foreground">
                        {t.patients.activity.treatmentLabel}
                      </span>{" "}
                      <span className="font-medium text-foreground">
                        {localizedTreatment?.name ?? item.treatmentName}
                      </span>
                    </p>
                    <Link
                      className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
                      href={`/demo/treatments?treatment=${item.treatmentId}`}
                    >
                      {t.patients.activity.viewTreatment}
                      <ArrowRight aria-hidden className="size-3.5" />
                    </Link>
                  </div>
                ) : (
                  <p className="mt-3 whitespace-pre-wrap pl-4.5 text-sm leading-relaxed text-foreground">
                    {getLocalizedPatientNote(item.id, item.body, locale)}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <section
          aria-labelledby="no-activity-title"
          className="mt-6 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h3
            className="text-base font-semibold text-foreground"
            id="no-activity-title"
          >
            {t.patients.activity.emptyTitle(filter)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.patients.record.emptyActivity}
          </p>
        </section>
      )}
    </section>
  );
}
