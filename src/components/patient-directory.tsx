"use client";

import Link from "next/link";
import { ChevronRight, Search, UserPlus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  PatientFormPanel,
  type EditablePatient,
} from "@/components/patient-form-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDemoShortDate, formatDemoTime } from "@/lib/demo/format";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n";
import type { PatientDirectoryItem } from "@/lib/patients";
import { cn } from "@/lib/utils";

type PatientDirectoryProps = {
  initialCreate?: boolean;
  initialPatients: PatientDirectoryItem[];
};
type StatusFilter = "all" | "upcoming" | "unscheduled";

function patientName(
  patient: Pick<PatientDirectoryItem, "firstName" | "lastName">,
) {
  return `${patient.firstName} ${patient.lastName}`;
}

function patientInitials(
  patient: Pick<PatientDirectoryItem, "firstName" | "lastName">,
) {
  return `${patient.firstName[0] ?? ""}${patient.lastName[0] ?? ""}`.toUpperCase();
}

function toDirectoryItem(patient: EditablePatient): PatientDirectoryItem {
  return { ...patient, nextAppointment: null };
}

function appointmentSummary(
  nextAppointment: NonNullable<PatientDirectoryItem["nextAppointment"]>,
  locale: "es" | "en",
) {
  const startsAt = new Date(nextAppointment.startsAt);
  return `${formatDemoShortDate(startsAt, locale)} · ${formatDemoTime(startsAt, locale)}`;
}

/** Shared by the column header and the rows so that they align. */
const directoryColumns =
  "grid flex-1 gap-3 sm:grid-cols-[minmax(14rem,1.3fr)_minmax(9rem,0.9fr)_minmax(10rem,1fr)] sm:items-center sm:gap-6";

export function PatientDirectory({
  initialCreate = false,
  initialPatients,
}: PatientDirectoryProps) {
  const { locale, t } = useI18n();
  const [patients, setPatients] = useState(initialPatients);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [resultAnnouncement, setResultAnnouncement] = useState("");
  const pendingFocusPatientId = useRef<string | null>(null);
  const previousResultCount = useRef(initialPatients.length);

  const upcomingCount = useMemo(
    () => patients.filter((patient) => Boolean(patient.nextAppointment)).length,
    [patients],
  );

  const unscheduledCount = patients.length - upcomingCount;

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      if (statusFilter === "upcoming" && !patient.nextAppointment) {
        return false;
      }
      if (statusFilter === "unscheduled" && patient.nextAppointment) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return `${patient.firstName} ${patient.lastName} ${patient.identifier}`
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [normalizedQuery, patients, statusFilter]);

  useEffect(() => {
    const nextCount = filteredPatients.length;

    if (previousResultCount.current === nextCount) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setResultAnnouncement(t.patients.directory.resultCount(nextCount));
      previousResultCount.current = nextCount;
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [filteredPatients.length, t]);

  useEffect(() => {
    const patientId = pendingFocusPatientId.current;

    if (!patientId) {
      return;
    }

    document.getElementById(`patient-${patientId}`)?.focus();
    pendingFocusPatientId.current = null;
  }, [patients]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        const target = event.target;
        if (
          target instanceof HTMLInputElement ||
          target instanceof HTMLSelectElement ||
          target instanceof HTMLTextAreaElement
        ) {
          return;
        }

        event.preventDefault();
        document.getElementById("patient-directory-search")?.focus();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function handlePatientCreated(patient: EditablePatient) {
    pendingFocusPatientId.current = patient.id;
    setPatients((current) => [toDirectoryItem(patient), ...current]);
    setQuery("");
    setStatusFilter("all");
  }

  return (
    <div>
      {/* Editorial Header */}
      <header className="flex flex-col gap-6 border-b border-border/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-accent">
              {t.patients.directory.heading}
            </span>
            <span aria-hidden className="text-muted-foreground/40">
              ·
            </span>
            <span>Atelier Dental</span>
          </div>
          <h1
            className="mt-3 text-3xl font-semibold tracking-title text-foreground sm:text-4xl"
            id="patient-directory-title"
            tabIndex={-1}
          >
            {t.patients.heading}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {t.patients.directory.description}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <PatientFormPanel
            defaultOpen={initialCreate}
            onSaved={handlePatientCreated}
            trigger={
              <Button className="h-10 px-4 font-semibold shadow-xs">
                <UserPlus aria-hidden className="size-4" />
                {t.patients.addPatient}
              </Button>
            }
          />
        </div>
      </header>

      {/* Search & Segmented Filtering Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl flex-1">
          <div className="flex items-center justify-between gap-2">
            <label
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              htmlFor="patient-directory-search"
            >
              {t.patients.directory.searchLabel}
            </label>
            <span
              className="text-xs text-muted-foreground"
              id="patient-directory-result-count"
            >
              {t.patients.directory.resultCount(filteredPatients.length)}
            </span>
          </div>
          <div className="relative mt-2">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-describedby="patient-directory-result-count"
              className="rounded-md pr-12 pl-10"
              id="patient-directory-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.patients.searchPlaceholder}
              value={query}
            />
            <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-1.5">
              {query ? (
                <Button
                  aria-label={t.patients.directory.clearSearchLabel}
                  className="size-7 rounded-full text-muted-foreground hover:text-foreground"
                  onClick={() => setQuery("")}
                  size="icon"
                  type="button"
                  variant="ghost"
                >
                  <X aria-hidden className="size-3.5" />
                </Button>
              ) : (
                <kbd className="hidden items-center gap-0.5 rounded-sm border border-border/70 bg-secondary/80 px-1.5 py-0.5 font-mono text-xs font-semibold text-muted-foreground sm:inline-flex">
                  /
                </kbd>
              )}
            </div>
          </div>
          <p aria-atomic="true" aria-live="polite" className="sr-only">
            {resultAnnouncement}
          </p>
        </div>

        {/* Status Filter Segmented Controls */}
        <div
          aria-label={t.patients.directory.filterLabel}
          className="inline-flex items-center rounded-full border border-border/80 bg-surface/80 p-1 shadow-xs backdrop-blur-xs self-start lg:self-end"
          role="group"
        >
          <Button
            aria-pressed={statusFilter === "all"}
            className="px-3 py-1"
            onClick={() => setStatusFilter("all")}
            size="auto"
            type="button"
            variant="segment"
          >
            <span>{t.patients.filterAll}</span>
            <span className="text-muted-foreground">({patients.length})</span>
          </Button>
          <Button
            aria-pressed={statusFilter === "upcoming"}
            className="px-3 py-1"
            onClick={() => setStatusFilter("upcoming")}
            size="auto"
            type="button"
            variant="segment"
          >
            <span>{t.patients.filterScheduled}</span>
            <span className="text-muted-foreground">({upcomingCount})</span>
          </Button>
          <Button
            aria-pressed={statusFilter === "unscheduled"}
            className="px-3 py-1"
            onClick={() => setStatusFilter("unscheduled")}
            size="auto"
            type="button"
            variant="segment"
          >
            <span>{t.patients.filterNoUpcoming}</span>
            <span className="text-muted-foreground">({unscheduledCount})</span>
          </Button>
        </div>
      </div>

      {/* Patient Directory List */}
      {filteredPatients.length ? (
        <div className="mt-6 rounded-lg border border-border/80 bg-card/40 shadow-xs">
          <div
            aria-hidden
            className="hidden items-center gap-4 rounded-t-lg border-b border-border/80 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:flex"
          >
            <div className={directoryColumns}>
              <span>{t.patients.directory.patientLabel}</span>
              <span>{t.patients.directory.nextVisitLabel}</span>
              <span>{t.patients.directory.treatmentLabel}</span>
            </div>
            <span className="size-4 shrink-0" />
          </div>
          <ol className="divide-y divide-border/70">
            {filteredPatients.map((patient, index) => {
              const { nextAppointment } = patient;
              const localizedTreatment = nextAppointment?.treatmentName
                ? getLocalizedTreatment(
                    { name: nextAppointment.treatmentName },
                    locale,
                  )
                : null;

              return (
                <li key={patient.id}>
                  <Link
                    aria-label={t.patients.directory.viewRecordLabel(
                      patientName(patient),
                    )}
                    className={cn(
                      "group flex items-center justify-between gap-4 px-4 py-4 transition-colors duration-[var(--motion-fast)] hover:bg-secondary sm:px-6",
                      index === 0 && "rounded-t-lg sm:rounded-t-none",
                      index === filteredPatients.length - 1 && "rounded-b-lg",
                    )}
                    href={`/demo/patients/${patient.id}`}
                    id={`patient-${patient.id}`}
                  >
                    <div className={directoryColumns}>
                      {/* Patient identity */}
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div
                          aria-hidden
                          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-semibold text-foreground"
                        >
                          {patientInitials(patient)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-base font-semibold text-foreground">
                              {patientName(patient)}
                            </p>
                            <span className="shrink-0 rounded-sm border border-border bg-secondary px-1.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                              {patient.identifier}
                            </span>
                          </div>
                          {patient.email || patient.phone ? (
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {patient.email ?? patient.phone}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Next scheduled care */}
                      <div className="pl-13.5 sm:pl-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:sr-only">
                          {t.patients.directory.nextVisitLabel}
                        </p>
                        {nextAppointment ? (
                          <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium tabular-nums text-foreground sm:mt-0">
                            <span
                              aria-hidden
                              className="size-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span className="truncate">
                              {appointmentSummary(nextAppointment, locale)}
                            </span>
                          </p>
                        ) : (
                          <p className="mt-0.5 truncate text-sm text-foreground-tertiary sm:mt-0">
                            {t.patients.directory.noUpcoming}
                          </p>
                        )}
                      </div>

                      {/* Associated treatment */}
                      {nextAppointment ? (
                        <div className="pl-13.5 sm:pl-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:sr-only">
                            {t.patients.directory.treatmentLabel}
                          </p>
                          <p className="mt-0.5 truncate text-sm text-muted-foreground sm:mt-0">
                            {localizedTreatment?.name ??
                              nextAppointment.treatmentName}
                          </p>
                        </div>
                      ) : (
                        <span aria-hidden className="hidden sm:block" />
                      )}
                    </div>

                    <ChevronRight
                      aria-hidden
                      className="size-4 shrink-0 text-foreground-tertiary transition-transform duration-[var(--motion-fast)] group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ) : query ? (
        <section
          aria-labelledby="no-patient-results-title"
          className="mt-6 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h2
            className="text-base font-semibold text-foreground"
            id="no-patient-results-title"
          >
            {t.patients.emptySearch}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.patients.emptyDesc}
          </p>
          <Button
            className="mt-4 font-semibold shadow-xs"
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
            }}
            variant="outline"
          >
            {t.patients.directory.resetSearch}
          </Button>
        </section>
      ) : (
        <section
          aria-labelledby="no-patients-title"
          className="mt-6 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h2
            className="text-base font-semibold text-foreground"
            id="no-patients-title"
          >
            {t.patients.directory.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.patients.directory.emptyDesc}
          </p>
        </section>
      )}
    </div>
  );
}
