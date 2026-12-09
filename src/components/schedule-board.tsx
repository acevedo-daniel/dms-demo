"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarPlus, ChevronLeft, ChevronRight, Clock3 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ScheduleContextPanel,
  type ScheduleMutationResult,
} from "@/components/schedule-context-panel";
import { AppointmentStatusBadge } from "@/components/appointment-status-badge";
import { Button } from "@/components/ui/button";
import { announceWorkspaceFeedback } from "@/components/workspace-feedback";
import { cn } from "@/lib/utils";
import { formatDemoDate, formatDemoTime } from "@/lib/demo/format";
import { useI18n } from "@/components/i18n-provider";
import {
  getLocalizedTreatment,
  getScheduleIntlLocale,
  type Dictionary,
} from "@/lib/i18n";
import {
  addPracticeDays,
  practiceDateInputValue,
  practiceTimeInputValue,
  scheduleSlotStart,
  scheduleSlotsPerDay,
  scheduleStartHour,
  scheduleWeekDays,
  scheduleWeekKey,
  scheduleWeekStart,
} from "@/lib/demo/schedule";
import { getDemoClock } from "@/lib/demo/constants";
import type {
  ScheduleAppointment,
  SchedulePatient,
  ScheduleTreatment,
} from "@/lib/schedule-data";

type ScheduleBoardProps = {
  appointments: ScheduleAppointment[];
  initialAppointmentId?: string;
  initialCreate?: boolean;
  initialPatientId?: string;
  initialOperatory?: "ALL" | "1" | "2";
  initialTreatmentId?: string;
  patients: SchedulePatient[];
  treatments: ScheduleTreatment[];
  weekStart: string;
};

type ContextState =
  | { appointment: ScheduleAppointment; kind: "appointment" }
  | {
      durationMinutes: number;
      kind: "create";
      patientId?: string;
      startsAt?: string;
      treatmentId?: string;
      operatory?: number;
    };

type StatusFilter = "ALL" | "CONFIRMED" | "SCHEDULED" | "ARRIVED";
type OperatoryFilter = "ALL" | "1" | "2";

const appointmentBlockSurface =
  "dms-raised-action border border-border/90 bg-card text-foreground shadow-xs hover:border-foreground/30 hover:bg-card hover:shadow-sm dark:bg-surface-raised/70 dark:hover:bg-surface-raised";

const appointmentBlockTone = {
  ARRIVED: `${appointmentBlockSurface} border-l-info`,
  CONFIRMED: `${appointmentBlockSurface} border-l-accent`,
  OTHER: `${appointmentBlockSurface} border-l-foreground/30`,
} as const;

function appointmentTone(status: string) {
  return status === "ARRIVED" || status === "CONFIRMED"
    ? appointmentBlockTone[status]
    : appointmentBlockTone.OTHER;
}

function formatDay(date: Date, locale: "es" | "en") {
  return new Intl.DateTimeFormat(getScheduleIntlLocale(locale), {
    day: "numeric",
    month: "short",
    timeZone: "America/Argentina/Buenos_Aires",
    weekday: "short",
  })
    .format(date)
    .replace(/,/g, "")
    .replaceAll(".", "");
}

function dayLabel(date: Date, locale: "es" | "en" = "es") {
  return formatDay(date, locale).toLowerCase();
}

/** Column header label in the locale's own casing, e.g. "Mar 12 may" or "Tue May 12". */
function dayHeading(date: Date, locale: "es" | "en") {
  const label = formatDay(date, locale);

  return label.charAt(0).toUpperCase() + label.slice(1);
}

/**
 * Week range such as "11–15 de mayo de 2026" or "May 11 – 15, 2026". Node and
 * browsers disagree on the space characters around the dash, so spaces are
 * normalized to keep server and client markup identical.
 */
function weekRange(days: Date[], locale: "es" | "en") {
  return new Intl.DateTimeFormat(getScheduleIntlLocale(locale), {
    day: "numeric",
    month: "long",
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
  })
    .formatRange(days[0], days[4])
    .replace(/\s/g, " ");
}

function appointmentEnd(appointment: ScheduleAppointment) {
  return new Date(
    new Date(appointment.startsAt).getTime() +
      appointment.durationMinutes * 60 * 1000,
  );
}

function slotIndex(startsAt: string) {
  const [hours, minutes] = practiceTimeInputValue(new Date(startsAt))
    .split(":")
    .map(Number);
  return (hours - scheduleStartHour) * 2 + minutes / 30;
}

function appointmentName(
  appointment: ScheduleAppointment,
  locale: "es" | "en" = "es",
) {
  const treatment = getLocalizedTreatment(
    { id: appointment.treatmentId, name: appointment.treatmentName },
    locale,
  );
  return `${appointment.patientName} · ${treatment.name}`;
}

function appointmentStatusLabel(
  appointment: ScheduleAppointment,
  t: Dictionary,
) {
  if (appointment.status === "ARRIVED") {
    return t.schedule.board.arrived;
  }
  return appointment.status === "CONFIRMED"
    ? t.schedule.board.confirmed
    : t.schedule.board.scheduled;
}

function initialContext({
  appointments,
  initialAppointmentId,
  initialCreate,
  initialPatientId,
  initialOperatory,
  initialTreatmentId,
  treatments,
}: Pick<
  ScheduleBoardProps,
  | "appointments"
  | "initialAppointmentId"
  | "initialCreate"
  | "initialPatientId"
  | "initialOperatory"
  | "initialTreatmentId"
  | "treatments"
>): ContextState | null {
  const appointment = appointments.find(
    (item) => item.id === initialAppointmentId,
  );

  if (appointment) {
    return { appointment, kind: "appointment" };
  }

  if (initialCreate) {
    const treatment = treatments.find((item) => item.id === initialTreatmentId);

    return {
      durationMinutes:
        treatment?.defaultDurationMinutes ??
        treatments[0]?.defaultDurationMinutes ??
        30,
      kind: "create",
      patientId: initialPatientId,
      operatory:
        initialOperatory && initialOperatory !== "ALL"
          ? Number(initialOperatory)
          : undefined,
      treatmentId: treatment?.id,
    };
  }

  return null;
}

function useIntegratedContextPanel() {
  const [isIntegrated, setIsIntegrated] = useState(false);

  useEffect(() => {
    // Falls back to overlay if effective container is < 1480px (UI-SPEC line 862).
    const query = window.matchMedia("(min-width: 1600px)");
    const sync = () => setIsIntegrated(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return isIntegrated;
}

export function ScheduleBoard({
  appointments,
  initialAppointmentId,
  initialCreate = false,
  initialPatientId,
  initialOperatory,
  initialTreatmentId,
  patients,
  treatments,
  weekStart,
}: ScheduleBoardProps) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const days = useMemo(
    () => scheduleWeekDays(new Date(weekStart)),
    [weekStart],
  );
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [operatoryFilter, setOperatoryFilter] = useState<OperatoryFilter>(
    initialOperatory ?? "ALL",
  );
  const [mobileDayIndex, setMobileDayIndex] = useState(() => {
    const demoDate = practiceDateInputValue(getDemoClock());
    const index = days.findIndex(
      (day) => practiceDateInputValue(day) === demoDate,
    );
    return index >= 0 ? index : 0;
  });
  const [context, setContext] = useState<ContextState | null>(() =>
    initialContext({
      appointments,
      initialAppointmentId,
      initialCreate,
      initialPatientId,
      initialOperatory,
      initialTreatmentId,
      treatments,
    }),
  );
  const returnFocusTarget = useRef<HTMLElement | null>(null);
  const isIntegrated = useIntegratedContextPanel();
  const filteredAppointments = appointments.filter(
    (appointment) =>
      (filter === "ALL" || appointment.status === filter) &&
      (operatoryFilter === "ALL" ||
        String(appointment.operatory) === operatoryFilter),
  );
  const appointmentsByDay = new Map<string, ScheduleAppointment[]>();

  for (const appointment of filteredAppointments) {
    const key = practiceDateInputValue(new Date(appointment.startsAt));
    const current = appointmentsByDay.get(key) ?? [];
    current.push(appointment);
    appointmentsByDay.set(key, current);
  }

  const previousWeek = scheduleWeekKey(addPracticeDays(days[0], -7));
  const nextWeek = scheduleWeekKey(addPracticeDays(days[0], 7));
  const operatoryQuery =
    operatoryFilter === "ALL" ? "" : `&operatory=${operatoryFilter}`;
  const selectedMobileDay = days[mobileDayIndex];
  const selectedMobileAppointments =
    appointmentsByDay.get(practiceDateInputValue(selectedMobileDay)) ?? [];
  const draft = context?.kind === "create" ? context : null;
  const selectedAppointmentId =
    context?.kind === "appointment" ? context.appointment.id : undefined;
  const demoDayKey = practiceDateInputValue(getDemoClock());
  const demoMarkerSlot = slotIndex(getDemoClock().toISOString());
  const hasVisibleDemoMarker =
    demoMarkerSlot >= 0 && demoMarkerSlot <= scheduleSlotsPerDay;

  function rememberFocusTarget(target?: HTMLElement) {
    returnFocusTarget.current =
      target ?? document.getElementById("schedule-title");
  }

  const writeContextHistory = useCallback(
    (nextContext: ContextState) => {
      const parameters = new URLSearchParams({
        week: scheduleWeekKey(days[0]),
      });

      if (nextContext.kind === "appointment") {
        parameters.set("appointment", nextContext.appointment.id);
      } else {
        parameters.set("create", "1");
        if (nextContext.patientId) {
          parameters.set("patient", nextContext.patientId);
        }
        if (nextContext.treatmentId) {
          parameters.set("treatment", nextContext.treatmentId);
        }
        if (nextContext.operatory) {
          parameters.set("operatory", String(nextContext.operatory));
        }
      }
      if (operatoryFilter !== "ALL") {
        parameters.set("operatory", operatoryFilter);
      }

      window.history.pushState(null, "", `/demo/schedule?${parameters}`);
    },
    [days, operatoryFilter],
  );

  const openCreate = useCallback(
    (startsAt?: string, trigger?: HTMLElement) => {
      rememberFocusTarget(trigger);
      const treatment = treatments.find(
        (item) => item.id === initialTreatmentId,
      );
      const nextContext: ContextState = {
        durationMinutes:
          treatment?.defaultDurationMinutes ??
          treatments[0]?.defaultDurationMinutes ??
          30,
        kind: "create",
        patientId: initialPatientId,
        startsAt,
        treatmentId: initialTreatmentId,
        operatory:
          initialOperatory && initialOperatory !== "ALL"
            ? Number(initialOperatory)
            : undefined,
      };
      setContext(nextContext);
      writeContextHistory(nextContext);
    },
    [
      initialOperatory,
      initialPatientId,
      initialTreatmentId,
      treatments,
      writeContextHistory,
    ],
  );

  function openAppointment(
    appointment: ScheduleAppointment,
    trigger: HTMLElement,
  ) {
    rememberFocusTarget(trigger);
    const nextContext: ContextState = { appointment, kind: "appointment" };
    setContext(nextContext);
    writeContextHistory(nextContext);
  }

  function restoreFocus() {
    window.requestAnimationFrame(() => {
      if (returnFocusTarget.current?.isConnected) {
        returnFocusTarget.current.focus();
        return;
      }

      document.getElementById("schedule-title")?.focus();
    });
  }

  const closeContext = useCallback(() => {
    setContext(null);
    router.replace(`/demo/schedule?week=${scheduleWeekKey(days[0])}`, {
      scroll: false,
    });
    restoreFocus();
  }, [days, router]);

  function handleSaved(result: ScheduleMutationResult) {
    const resultingWeek = scheduleWeekKey(
      scheduleWeekStart(new Date(result.startsAt)),
    );
    setContext(null);
    announceWorkspaceFeedback(result.message);
    router.replace(`/demo/schedule?week=${resultingWeek}`, { scroll: false });
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.defaultPrevented ||
        (target instanceof Element &&
          target.closest(
            '[role="dialog"], [role="alertdialog"], [role="listbox"], [role="menu"]',
          )) ||
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLButtonElement
      ) {
        return;
      }

      if (event.key === "Escape" && context) {
        event.preventDefault();
        closeContext();
        return;
      }

      if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        openCreate();
        return;
      }

      if (event.key.toLowerCase() === "t") {
        event.preventDefault();
        router.push("/demo/schedule");
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (window.innerWidth < 768) {
          setMobileDayIndex((index) => {
            const adjustment = event.key === "ArrowLeft" ? -1 : 1;
            return Math.min(Math.max(index + adjustment, 0), days.length - 1);
          });
          return;
        }

        router.push(
          `/demo/schedule?week=${event.key === "ArrowLeft" ? previousWeek : nextWeek}`,
        );
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [
    closeContext,
    context,
    days.length,
    nextWeek,
    openCreate,
    previousWeek,
    router,
  ]);

  function renderContext(presentation: "integrated" | "overlay") {
    if (!context) {
      return null;
    }

    return (
      <ScheduleContextPanel
        appointment={
          context.kind === "appointment" ? context.appointment : undefined
        }
        initialPatientId={
          context.kind === "create" ? context.patientId : undefined
        }
        initialTreatmentId={
          context.kind === "create" ? context.treatmentId : undefined
        }
        initialStartsAt={
          context.kind === "create" ? context.startsAt : undefined
        }
        key={
          context.kind === "appointment"
            ? context.appointment.id
            : `${context.startsAt ?? "new"}:${context.treatmentId ?? ""}`
        }
        onDurationChange={(durationMinutes) => {
          if (context.kind === "create" && Number.isFinite(durationMinutes)) {
            setContext({ ...context, durationMinutes });
          }
        }}
        onOpenChange={(open) => !open && closeContext()}
        onSaved={handleSaved}
        open
        patients={patients}
        presentation={presentation}
        treatments={treatments}
      />
    );
  }

  return (
    <div>
      <header className="flex flex-col gap-6 border-b border-border/80 pb-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold uppercase tracking-wider text-accent">
                {t.schedule.board.eyebrow}
              </span>
              <span aria-hidden className="text-muted-foreground/40">
                ·
              </span>
              <span>Atelier Dental</span>
            </div>
            <h1
              className="mt-3 text-3xl font-semibold tracking-title sm:text-4xl text-foreground"
              id="schedule-title"
              tabIndex={-1}
            >
              {t.schedule.heading}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-medium text-foreground">
                {weekRange(days, locale)}
              </span>
              <span
                aria-hidden
                className="hidden text-muted-foreground/40 sm:inline"
              >
                ·
              </span>
              <span>{t.schedule.board.hours}</span>
            </p>
          </div>
          <Button
            className="hidden md:inline-flex h-10 px-4 font-semibold shadow-xs"
            onClick={(event) => openCreate(undefined, event.currentTarget)}
          >
            <CalendarPlus aria-hidden className="size-4" />
            {t.schedule.createAppointment}
          </Button>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label={t.schedule.board.weekLabel}
            className="inline-flex items-center self-start rounded-full border border-border/80 bg-surface p-1 shadow-xs backdrop-blur-xs sm:self-auto"
          >
            <Button
              asChild
              aria-label={t.schedule.prevWeekAria}
              className="size-8 rounded-full hover:bg-secondary"
              size="icon"
              variant="ghost"
            >
              <Link
                href={`/demo/schedule?week=${previousWeek}${operatoryQuery}`}
              >
                <ChevronLeft aria-hidden className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              className="h-8 rounded-full px-3.5 text-xs font-semibold hover:bg-secondary"
              size="sm"
              variant="ghost"
            >
              <Link
                href={`/demo/schedule${operatoryFilter === "ALL" ? "" : `?operatory=${operatoryFilter}`}`}
              >
                {t.schedule.board.today}
              </Link>
            </Button>
            <Button
              asChild
              aria-label={t.schedule.nextWeekAria}
              className="size-8 rounded-full hover:bg-secondary"
              size="icon"
              variant="ghost"
            >
              <Link href={`/demo/schedule?week=${nextWeek}${operatoryQuery}`}>
                <ChevronRight aria-hidden className="size-4" />
              </Link>
            </Button>
          </nav>
          <div className="flex max-w-full flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.schedule.board.filter}
            </span>
            <div
              aria-label={t.schedule.filterStatusAria}
              className="grid w-full grid-cols-2 gap-0.5 rounded-lg border border-border/80 bg-surface p-1 shadow-xs sm:inline-flex sm:w-auto sm:items-center sm:gap-0 sm:rounded-full"
              role="radiogroup"
            >
              {(
                [
                  { label: t.schedule.filterAll, value: "ALL" },
                  { label: t.schedule.filterConfirmed, value: "CONFIRMED" },
                  { label: t.schedule.filterArrived, value: "ARRIVED" },
                  { label: t.schedule.filterScheduled, value: "SCHEDULED" },
                ] as const
              ).map((tab) => (
                <Button
                  aria-checked={filter === tab.value}
                  className="px-3 py-1 whitespace-nowrap"
                  key={tab.value}
                  onClick={() => setFilter(tab.value)}
                  role="radio"
                  size="auto"
                  type="button"
                  variant="segment"
                >
                  {tab.label}
                </Button>
              ))}
            </div>
            <div
              aria-label={t.schedule.filterOperatoryAria}
              className="flex w-full items-center gap-0.5 rounded-lg border border-border/80 bg-surface p-1 shadow-xs sm:inline-flex sm:w-auto sm:gap-0 sm:rounded-full"
              role="radiogroup"
            >
              {(["ALL", "1", "2"] as const).map((value) => (
                <Button
                  aria-checked={operatoryFilter === value}
                  className="grow px-3 py-1 whitespace-nowrap sm:grow-0"
                  key={value}
                  onClick={() => setOperatoryFilter(value)}
                  role="radio"
                  size="auto"
                  type="button"
                  variant="segment"
                >
                  {value === "ALL"
                    ? t.schedule.filterOperatoryAll
                    : value === "1"
                      ? t.schedule.filterOperatory1
                      : t.schedule.filterOperatory2}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "mt-8",
          context &&
            isIntegrated &&
            "grid grid-cols-[minmax(0,1fr)_22rem] gap-5",
        )}
      >
        <section
          aria-label={t.schedule.weekScheduleAria}
          className="hidden md:block"
        >
          <div
            aria-label={t.schedule.weekScrollAria}
            className="overflow-x-auto rounded-lg border border-border/80 bg-surface pb-2 shadow-xs focus-visible:outline-none"
            role="region"
            tabIndex={0}
          >
            <div className="min-w-[62rem]">
              <div className="sticky top-0 z-20 grid grid-cols-[4.5rem_repeat(5,minmax(10.5rem,1fr))] border-b border-border/80 bg-surface/95 backdrop-blur-sm">
                <div className="sticky left-0 z-30 border-r border-border/80 bg-surface/95 px-3 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.schedule.board.time}
                </div>
                {days.map((day) => {
                  const dayKey = practiceDateInputValue(day);
                  const isDemoDay = dayKey === demoDayKey;
                  const dayApptCount = (appointmentsByDay.get(dayKey) ?? [])
                    .length;
                  return (
                    <div
                      className={cn(
                        "border-r border-border/80 px-4 py-3.5 text-sm transition-colors last:border-r-0",
                        isDemoDay && "bg-primary/5 border-b-2 border-b-primary",
                      )}
                      key={day.toISOString()}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-semibold tracking-tight",
                            isDemoDay ? "text-primary" : "text-foreground",
                          )}
                        >
                          {dayHeading(day, locale)}
                        </span>
                        {isDemoDay ? (
                          <span className="rounded-full border border-border/80 bg-foreground/5 px-2 py-0.5 font-mono text-xs font-medium tracking-wide text-foreground/80">
                            {t.schedule.todayBadge}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                        {dayApptCount}{" "}
                        {dayApptCount === 1
                          ? t.schedule.board.visitSingular
                          : t.schedule.board.visitPlural}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-[4.5rem_repeat(5,minmax(10.5rem,1fr))]">
                <div className="sticky left-0 z-10 border-r border-border/80 bg-surface/95 backdrop-blur-xs">
                  {Array.from({ length: scheduleSlotsPerDay }, (_, index) => (
                    <div
                      className={cn(
                        "h-12 border-b border-border/50 bg-surface px-3 pt-1.5 font-mono text-xs text-foreground-tertiary",
                        index % 2 === 0
                          ? "border-b-border/70"
                          : "border-b-border/30",
                      )}
                      key={index}
                    >
                      {String(
                        scheduleStartHour + Math.floor(index / 2),
                      ).padStart(2, "0")}
                      :{index % 2 ? "30" : "00"}
                    </div>
                  ))}
                </div>
                {days.map((day) => {
                  const dayKey = practiceDateInputValue(day);
                  const dayAppointments = appointmentsByDay.get(dayKey) ?? [];
                  const isDemoDay = dayKey === demoDayKey;
                  const coveredSlots = new Set<number>();

                  for (const appointment of dayAppointments) {
                    const firstSlot = slotIndex(appointment.startsAt);
                    const slotCount = Math.ceil(
                      appointment.durationMinutes / 30,
                    );

                    for (let offset = 0; offset < slotCount; offset += 1) {
                      coveredSlots.add(firstSlot + offset);
                    }
                  }

                  return (
                    <div
                      className={cn(
                        "relative border-r border-border/80 last:border-r-0",
                        isDemoDay && "bg-primary/5",
                      )}
                      key={dayKey}
                    >
                      {Array.from(
                        { length: scheduleSlotsPerDay },
                        (_, index) => {
                          const startsAt = scheduleSlotStart(
                            day,
                            index,
                          ).toISOString();
                          const slotBorder =
                            index % 2 === 0
                              ? "border-b border-border/60"
                              : "border-b border-border/30";

                          if (coveredSlots.has(index)) {
                            return (
                              <div
                                aria-hidden="true"
                                className={cn("block h-12 w-full", slotBorder)}
                                key={startsAt}
                              />
                            );
                          }

                          return (
                            <div
                              className={cn("block h-12 w-full", slotBorder)}
                              key={startsAt}
                            >
                              <Button
                                aria-label={t.schedule.bookSlotAria(
                                  dayLabel(day, locale),
                                  formatDemoTime(new Date(startsAt), locale),
                                )}
                                className="group/slot relative block size-full text-left focus-visible:z-20"
                                onClick={(event) =>
                                  openCreate(startsAt, event.currentTarget)
                                }
                                size="auto"
                                type="button"
                                variant="surface"
                              >
                                <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-150 group-hover/slot:opacity-100">
                                  <span className="rounded-full border border-border/80 bg-surface px-2 py-0.5 font-mono text-xs font-medium text-foreground/80 shadow-2xs">
                                    {t.schedule.board.book}
                                  </span>
                                </span>
                              </Button>
                            </div>
                          );
                        },
                      )}
                      {isDemoDay && hasVisibleDemoMarker ? (
                        <div
                          className="pointer-events-none absolute z-20 h-px w-full bg-foreground/30"
                          style={{ top: `${demoMarkerSlot * 3}rem` }}
                        >
                          <span className="absolute -top-2.5 left-1.5 rounded-full border border-border bg-foreground px-2 py-0.5 text-xs font-medium tracking-wide text-background shadow-xs">
                            {t.schedule.nowIndicator(
                              formatDemoTime(getDemoClock(), locale),
                            )}
                          </span>
                        </div>
                      ) : null}
                      {draft &&
                      draft.startsAt &&
                      practiceDateInputValue(new Date(draft.startsAt)) ===
                        dayKey ? (
                        <div
                          aria-label={t.schedule.draftAria(
                            formatDemoTime(new Date(draft.startsAt), locale),
                            draft.durationMinutes,
                          )}
                          className="pointer-events-none absolute right-1.5 left-1.5 z-10 overflow-hidden rounded-md border-2 border-dashed border-accent/60 bg-accent-soft/40 px-2.5 py-2 text-left shadow-xs transition-[height] duration-[var(--motion-base)] ease-[var(--ease-emphasized)] backdrop-blur-xs"
                          role="status"
                          style={{
                            height: `${(draft.durationMinutes / 30) * 3}rem`,
                            top: `${slotIndex(draft.startsAt) * 3}rem`,
                          }}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="block truncate text-xs font-semibold text-foreground/90">
                              {t.schedule.draftLabel}
                            </span>
                            <span className="rounded-sm border border-border/70 bg-secondary/80 px-1.5 py-0.5 font-mono text-xs font-medium text-muted-foreground shrink-0">
                              {draft.durationMinutes} min
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {dayAppointments.map((appointment) => {
                        const isCompact = appointment.durationMinutes <= 30;
                        const isSelected =
                          appointment.id === selectedAppointmentId;
                        const isConfirmed = appointment.status === "CONFIRMED";
                        const isArrived = appointment.status === "ARRIVED";
                        const treatment = getLocalizedTreatment(
                          {
                            id: appointment.treatmentId,
                            name: appointment.treatmentName,
                          },
                          locale,
                        );

                        return (
                          <Button
                            aria-label={t.schedule.openAppointmentAria(
                              appointmentStatusLabel(
                                appointment,
                                t,
                              ).toLowerCase(),
                              appointmentName(appointment, locale),
                              formatDemoTime(
                                new Date(appointment.startsAt),
                                locale,
                              ),
                            )}
                            aria-pressed={isSelected}
                            className={cn(
                              "group absolute right-1.5 left-1.5 z-10 block overflow-hidden border-l-[3.5px] text-left font-normal",
                              appointmentTone(appointment.status),
                              isCompact ? "px-2 py-1" : "px-2.5 py-1.5",
                            )}
                            key={appointment.id}
                            onClick={(event) =>
                              openAppointment(appointment, event.currentTarget)
                            }
                            style={{
                              height: `${(appointment.durationMinutes / 30) * 3}rem`,
                              top: `${slotIndex(appointment.startsAt) * 3}rem`,
                            }}
                            size="auto"
                            type="button"
                            variant="surface"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="shrink-0 text-xs font-semibold tabular-nums tracking-tight">
                                {formatDemoTime(
                                  new Date(appointment.startsAt),
                                  locale,
                                )}
                              </span>
                              <span className="flex min-w-0 items-center gap-1.5">
                                <span
                                  className={cn(
                                    "flex min-w-0 items-center gap-1 text-xs font-medium",
                                    isArrived
                                      ? "text-info font-semibold"
                                      : isConfirmed
                                        ? "text-accent font-semibold"
                                        : "text-muted-foreground",
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={cn(
                                      "size-1 shrink-0 rounded-full",
                                      isArrived
                                        ? "bg-info"
                                        : isConfirmed
                                          ? "bg-accent"
                                          : "bg-muted-foreground/60",
                                    )}
                                  />
                                  <span className="truncate">
                                    {appointmentStatusLabel(appointment, t)}
                                  </span>
                                </span>
                                <span className="hidden shrink-0 rounded-sm border border-border/60 bg-secondary/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground tabular-nums xl:inline">
                                  {appointment.durationMinutes}m
                                </span>
                              </span>
                            </div>
                            <span className="mt-0.5 block truncate text-xs font-semibold leading-tight text-foreground">
                              {appointment.patientName}
                            </span>
                            {!isCompact ? (
                              <span className="mt-0.5 block truncate text-xs text-muted-foreground leading-tight">
                                {treatment.name}
                              </span>
                            ) : null}
                          </Button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        {context && isIntegrated ? renderContext("integrated") : null}
      </div>

      <section aria-label={t.schedule.dayAgendaAria} className="mt-8 md:hidden">
        <div className="rounded-lg border border-border/80 bg-card p-3 shadow-xs">
          <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
            <Button
              aria-label={t.schedule.prevDayAria}
              className="size-8 rounded-full"
              disabled={mobileDayIndex === 0}
              onClick={() => setMobileDayIndex((index) => index - 1)}
              size="icon"
              variant="ghost"
            >
              <ChevronLeft aria-hidden className="size-4" />
            </Button>
            <p
              aria-live="polite"
              className="text-sm font-semibold text-foreground"
            >
              {formatDemoDate(selectedMobileDay, locale)}
            </p>
            <Button
              aria-label={t.schedule.nextDayAria}
              className="size-8 rounded-full"
              disabled={mobileDayIndex === days.length - 1}
              onClick={() => setMobileDayIndex((index) => index + 1)}
              size="icon"
              variant="ghost"
            >
              <ChevronRight aria-hidden className="size-4" />
            </Button>
          </div>

          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {days.map((day, idx) => {
              const isSelected = idx === mobileDayIndex;
              const isDemoDay = practiceDateInputValue(day) === demoDayKey;
              const shortNames = t.schedule.board.weekdaysShort;
              const shortName = shortNames[idx];
              const dateNum = day.getDate();
              return (
                <Button
                  aria-current={isDemoDay ? "date" : undefined}
                  aria-pressed={isSelected}
                  className="h-auto flex-col gap-0.5 py-2"
                  key={day.toISOString()}
                  onClick={() => setMobileDayIndex(idx)}
                  size="auto"
                  type="button"
                  variant="segment"
                >
                  <span className="text-xs font-medium uppercase tracking-wider">
                    {shortName}
                  </span>
                  <span className="text-sm font-semibold">{dateNum}</span>
                </Button>
              );
            })}
          </div>
        </div>

        <ol className="mt-4 divide-y divide-border/60 border-y border-border/80">
          {Array.from({ length: scheduleSlotsPerDay }, (_, index) => {
            const startsAt = scheduleSlotStart(selectedMobileDay, index);
            const slotAppointments = selectedMobileAppointments.filter(
              (appointment) => slotIndex(appointment.startsAt) === index,
            );
            const isDraft = draft?.startsAt === startsAt.toISOString();
            return (
              <li
                className="flex min-h-16 items-center gap-4 py-2.5"
                key={startsAt.toISOString()}
              >
                <time className="w-12 shrink-0 font-mono text-xs font-medium text-muted-foreground">
                  {formatDemoTime(startsAt, locale)}
                </time>
                {isDraft ? (
                  <div
                    aria-live="polite"
                    className="flex-1 rounded-md border-2 border-dashed border-accent/60 bg-accent-soft/40 px-3 py-2 text-sm text-foreground/90"
                    role="status"
                  >
                    {t.schedule.draftStatus(draft.durationMinutes)}
                  </div>
                ) : slotAppointments.length ? (
                  slotAppointments.map((appointment) => {
                    const treatment = getLocalizedTreatment(
                      {
                        id: appointment.treatmentId,
                        name: appointment.treatmentName,
                      },
                      locale,
                    );
                    return (
                      <Button
                        aria-label={t.schedule.openAppointmentAria(
                          appointmentStatusLabel(appointment, t).toLowerCase(),
                          appointmentName(appointment, locale),
                          formatDemoTime(
                            new Date(appointment.startsAt),
                            locale,
                          ),
                        )}
                        aria-pressed={appointment.id === selectedAppointmentId}
                        className={cn(
                          "block min-w-0 flex-1 border-l-4 px-3 py-2 text-left font-normal",
                          appointmentTone(appointment.status),
                        )}
                        key={appointment.id}
                        onClick={(event) =>
                          openAppointment(appointment, event.currentTarget)
                        }
                        size="auto"
                        type="button"
                        variant="surface"
                      >
                        <p className="truncate text-sm font-semibold text-foreground">
                          {appointment.patientName}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {treatment.name} ·{" "}
                          {formatDemoTime(appointmentEnd(appointment), locale)}
                        </p>
                        <div className="mt-2">
                          <AppointmentStatusBadge
                            locale={locale}
                            status={appointment.status}
                          />
                        </div>
                      </Button>
                    );
                  })
                ) : (
                  <Button
                    className="justify-start text-muted-foreground text-xs hover:text-foreground"
                    onClick={(event) =>
                      openCreate(startsAt.toISOString(), event.currentTarget)
                    }
                    size="sm"
                    variant="ghost"
                  >
                    <CalendarPlus aria-hidden className="size-3.5" />
                    {t.schedule.createAppointment}
                  </Button>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {!filteredAppointments.length ? (
        <section className="mt-8 border-y border-border py-12 text-center">
          <Clock3
            aria-hidden
            className="mx-auto size-5 text-muted-foreground"
          />
          <p className="mt-3 font-medium">{t.schedule.emptyFiltered}</p>
          {filter !== "ALL" ? (
            <Button
              className="mt-4"
              onClick={() => setFilter("ALL")}
              variant="outline"
            >
              {t.schedule.clearFilter}
            </Button>
          ) : (
            <Button
              className="mt-4"
              onClick={(event) => openCreate(undefined, event.currentTarget)}
            >
              <CalendarPlus aria-hidden className="size-4" />
              {t.schedule.createAppointment}
            </Button>
          )}
        </section>
      ) : null}

      {context && !isIntegrated ? renderContext("overlay") : null}
    </div>
  );
}
