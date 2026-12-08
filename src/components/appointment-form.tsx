"use client";

import Link from "next/link";
import { AlertCircle, Check, CheckCircle2, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  StudioDatePicker,
  StudioTimePicker,
} from "@/components/ui/datetime-picker";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect as Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n";
import type {
  ScheduleAppointment,
  SchedulePatient,
  ScheduleTreatment,
} from "@/lib/schedule-data";

export type AppointmentFormState = {
  date: string;
  durationMinutes: string;
  note: string;
  patientId: string;
  operatory: string;
  time: string;
  treatmentId: string;
};

export type AppointmentFormProps = {
  appointment?: ScheduleAppointment;
  dateTimeError: string | null;
  durationError: string | null;
  error: string | null;
  formId: string;
  isEditing: boolean;
  isPending: boolean;
  isStatusPending: boolean;
  onRequestClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onUpdateStatus: (
    status: "CONFIRMED" | "ARRIVED" | "COMPLETED" | "CANCELLED",
  ) => void;
  onValueChange: (field: keyof AppointmentFormState, value: string) => void;
  patients: SchedulePatient[];
  treatments: ScheduleTreatment[];
  values: AppointmentFormState;
};

export function AppointmentForm({
  appointment,
  dateTimeError,
  durationError,
  error,
  formId,
  isEditing,
  isPending,
  isStatusPending,
  onRequestClose,
  onSubmit,
  onUpdateStatus,
  onValueChange,
  patients,
  treatments,
  values,
}: AppointmentFormProps) {
  const { locale, t } = useI18n();
  const canManageStatus =
    appointment?.status === "SCHEDULED" ||
    appointment?.status === "CONFIRMED" ||
    appointment?.status === "ARRIVED";

  const patientError =
    error?.toLowerCase().includes("patient") ||
    error?.toLowerCase().includes("paciente")
      ? error
      : null;
  const treatmentError =
    error?.toLowerCase().includes("treatment") ||
    error?.toLowerCase().includes("tratamiento")
      ? error
      : null;
  const generalError =
    error &&
    !dateTimeError &&
    !durationError &&
    !patientError &&
    !treatmentError
      ? error
      : null;

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      id={formId}
      noValidate
      onSubmit={onSubmit}
    >
      <div className="space-y-5 overflow-y-auto px-6 py-6">
        {isEditing && appointment && canManageStatus ? (
          <div className="flex flex-wrap items-center gap-2 border-b border-border/80 pb-5">
            {appointment.status === "SCHEDULED" ? (
              <Button
                className="h-8 gap-1.5 text-xs font-semibold"
                disabled={isStatusPending}
                onClick={() => onUpdateStatus("CONFIRMED")}
                size="sm"
                type="button"
                variant="outline"
              >
                <Check aria-hidden className="size-3.5 text-accent" />
                {t.schedule.appointmentForm.confirm}
              </Button>
            ) : null}
            {appointment.status === "CONFIRMED" ? (
              <Button
                className="h-8 gap-1.5 text-xs font-semibold"
                disabled={isStatusPending}
                onClick={() => onUpdateStatus("ARRIVED")}
                size="sm"
                type="button"
                variant="outline"
              >
                <Check aria-hidden className="size-3.5 text-cyan-600" />
                {t.schedule.appointmentForm.markArrived}
              </Button>
            ) : null}
            <Button
              className="h-8 gap-1.5 text-xs font-semibold"
              disabled={isStatusPending}
              onClick={() => onUpdateStatus("COMPLETED")}
              size="sm"
              type="button"
              variant="outline"
            >
              <CheckCircle2
                aria-hidden
                className="size-3.5 text-foreground/70"
              />
              {t.schedule.appointmentForm.complete}
            </Button>
            <Button asChild className="h-8 text-xs" size="sm" variant="ghost">
              <Link href={`/demo/patients/${appointment.patientId}`}>
                {t.schedule.appointmentForm.viewRecord}
              </Link>
            </Button>
          </div>
        ) : null}

        {/* Patient Selection Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${formId}-patient`} id={`${formId}-patient-label`}>
              {t.schedule.form.patient}
            </Label>
            {patientError ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive animate-in fade-in-0 duration-150">
                <AlertCircle aria-hidden className="size-3 shrink-0" />
                {t.schedule.appointmentForm.required}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t.schedule.appointmentForm.patientHint}
              </span>
            )}
          </div>
          <Select
            aria-describedby={
              patientError ? `${formId}-patient-error` : undefined
            }
            aria-invalid={Boolean(patientError)}
            autoFocus
            aria-labelledby={`${formId}-patient-label`}
            id={`${formId}-patient`}
            onChange={(event) => onValueChange("patientId", event.target.value)}
            required
            value={values.patientId}
          >
            <option value="">{t.schedule.form.selectPatient}</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.name} · {patient.identifier}
              </option>
            ))}
          </Select>
          {patientError ? (
            <p
              className="flex items-center gap-1.5 text-xs font-medium text-destructive animate-in fade-in-0 slide-in-from-top-0.5"
              id={`${formId}-patient-error`}
              role="alert"
            >
              <AlertCircle aria-hidden className="size-3.5 shrink-0" />
              {patientError}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor={`${formId}-operatory`}
            id={`${formId}-operatory-label`}
          >
            {t.schedule.form.operatory}
          </Label>
          <Select
            aria-labelledby={`${formId}-operatory-label`}
            id={`${formId}-operatory`}
            onChange={(event) => onValueChange("operatory", event.target.value)}
            value={values.operatory}
          >
            <option value="1">{t.schedule.appointmentForm.operatory1}</option>
            <option value="2">{t.schedule.appointmentForm.operatory2}</option>
          </Select>
        </div>

        {/* Treatment Protocol Selection Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label
              htmlFor={`${formId}-treatment`}
              id={`${formId}-treatment-label`}
            >
              {t.schedule.form.treatment}
            </Label>
            {treatmentError ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive animate-in fade-in-0 duration-150">
                <AlertCircle aria-hidden className="size-3 shrink-0" />
                {t.schedule.appointmentForm.required}
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t.schedule.appointmentForm.treatmentHint}
              </span>
            )}
          </div>
          <Select
            aria-describedby={
              treatmentError ? `${formId}-treatment-error` : undefined
            }
            aria-invalid={Boolean(treatmentError)}
            aria-labelledby={`${formId}-treatment-label`}
            id={`${formId}-treatment`}
            onChange={(event) => {
              const treatment = treatments.find(
                (item) => item.id === event.target.value,
              );
              onValueChange("treatmentId", event.target.value);
              if (treatment) {
                onValueChange(
                  "durationMinutes",
                  String(treatment.defaultDurationMinutes),
                );
              }
            }}
            required
            value={values.treatmentId}
          >
            <option value="">{t.schedule.form.selectTreatment}</option>
            {treatments.map((treatment) => {
              const localized = getLocalizedTreatment(treatment, locale);
              return (
                <option key={treatment.id} value={treatment.id}>
                  {localized.name} · {treatment.defaultDurationMinutes} min
                </option>
              );
            })}
          </Select>
          {treatmentError ? (
            <p
              className="flex items-center gap-1.5 text-xs font-medium text-destructive animate-in fade-in-0 slide-in-from-top-0.5"
              id={`${formId}-treatment-error`}
              role="alert"
            >
              <AlertCircle aria-hidden className="size-3.5 shrink-0" />
              {treatmentError}
            </p>
          ) : null}
        </div>

        {/* Studio Date & Time Inputs */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`${formId}-date`}>{t.schedule.form.date}</Label>
              {dateTimeError &&
              (dateTimeError.toLowerCase().includes("date") ||
                dateTimeError.toLowerCase().includes("fecha") ||
                dateTimeError.toLowerCase().includes("lunes") ||
                dateTimeError.toLowerCase().includes("monday")) ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive animate-in fade-in-0 duration-150">
                  <AlertCircle aria-hidden className="size-3 shrink-0" />
                  {dateTimeError.toLowerCase().includes("monday") ||
                  dateTimeError.toLowerCase().includes("lunes")
                    ? t.schedule.appointmentForm.weekdaysOnly
                    : t.schedule.appointmentForm.required}
                </span>
              ) : null}
            </div>
            <StudioDatePicker
              aria-describedby={
                dateTimeError ? `${formId}-date-time-error` : undefined
              }
              aria-invalid={Boolean(dateTimeError)}
              id={`${formId}-date`}
              name="date"
              onChange={(value) => onValueChange("date", value)}
              required
              value={values.date}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`${formId}-time`}>{t.schedule.form.time}</Label>
              {dateTimeError &&
              (dateTimeError.toLowerCase().includes("time") ||
                dateTimeError.toLowerCase().includes("hora") ||
                dateTimeError.toLowerCase().includes("slot")) ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive animate-in fade-in-0 duration-150">
                  <AlertCircle aria-hidden className="size-3 shrink-0" />
                  {t.schedule.appointmentForm.required}
                </span>
              ) : null}
            </div>
            <StudioTimePicker
              aria-describedby={
                dateTimeError ? `${formId}-date-time-error` : undefined
              }
              aria-invalid={Boolean(dateTimeError)}
              id={`${formId}-time`}
              name="time"
              onChange={(value) => onValueChange("time", value)}
              required
              value={values.time}
            />
          </div>
        </div>
        {dateTimeError ? (
          <p
            className="flex items-center gap-1.5 text-xs font-medium text-destructive animate-in fade-in-0 slide-in-from-top-0.5"
            id={`${formId}-date-time-error`}
            role="alert"
          >
            <AlertCircle aria-hidden className="size-3.5 shrink-0" />
            <span>{dateTimeError}</span>
            {error?.toLowerCase().includes("superpone") ||
            error?.toLowerCase().includes("overlaps") ? (
              <Button
                className="ml-2 text-xs font-medium underline"
                onClick={onRequestClose}
                size="auto"
                type="button"
                variant="link"
              >
                {t.schedule.appointmentForm.backToSchedule}
              </Button>
            ) : null}
          </p>
        ) : null}

        {/* Duration Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${formId}-duration`}>
              {t.schedule.form.durationMinutes}
            </Label>
            {durationError ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive animate-in fade-in-0 duration-150">
                <AlertCircle aria-hidden className="size-3 shrink-0" />
                15–180 min
              </span>
            ) : (
              <span className="text-xs font-medium text-muted-foreground tabular-nums">
                {values.durationMinutes} min
              </span>
            )}
          </div>
          <Input
            aria-describedby={
              durationError ? `${formId}-duration-error` : undefined
            }
            aria-invalid={Boolean(durationError)}
            className="font-mono text-sm tracking-wide"
            id={`${formId}-duration`}
            max="180"
            min="15"
            onChange={(event) =>
              onValueChange("durationMinutes", event.target.value)
            }
            required
            step="15"
            type="number"
            value={values.durationMinutes}
          />
          <div className="inline-flex flex-wrap items-center gap-0.5 rounded-full border border-border/80 bg-surface p-1 shadow-xs">
            {[15, 30, 45, 60, 90].map((mins) => (
              <Button
                aria-pressed={values.durationMinutes === String(mins)}
                className="px-3 py-1 font-mono"
                key={mins}
                onClick={() => onValueChange("durationMinutes", String(mins))}
                size="auto"
                type="button"
                variant="segment"
              >
                {mins}m
              </Button>
            ))}
          </div>
          {durationError ? (
            <p
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
              id={`${formId}-duration-error`}
              role="alert"
            >
              <AlertCircle aria-hidden className="size-3.5 shrink-0" />
              {durationError}
            </p>
          ) : null}
          <p className="text-xs text-muted-foreground">
            {t.schedule.appointmentForm.durationHint}
          </p>
        </div>

        {/* Operational Note Field */}
        <div className="space-y-2">
          <Label htmlFor={`${formId}-note`}>
            {t.schedule.form.coordinationNote}
          </Label>
          <Textarea
            id={`${formId}-note`}
            onChange={(event) => onValueChange("note", event.target.value)}
            placeholder={t.schedule.form.coordinationNotePlaceholder}
            value={values.note}
          />
        </div>

        {generalError ? (
          <div
            className="flex items-center gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3.5 text-xs font-medium text-destructive"
            role="alert"
          >
            <AlertCircle aria-hidden className="size-4 shrink-0" />
            <span>{generalError}</span>
          </div>
        ) : null}

        {isEditing && appointment && canManageStatus ? (
          <div className="border-t border-border pt-5">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  className="text-destructive hover:text-destructive"
                  disabled={isStatusPending}
                  type="button"
                  variant="ghost"
                >
                  <Trash2 aria-hidden className="size-4" />
                  {t.schedule.form.cancelAppointment}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-full border border-border/80 bg-secondary/80 text-foreground/80">
                      <Trash2
                        aria-hidden
                        className="size-4 text-foreground/80"
                      />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {t.schedule.form.cancelAppointment}
                    </span>
                  </div>
                  <AlertDialogTitle>
                    {t.schedule.form.confirmCancelTitle}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {t.schedule.form.confirmCancelDesc}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel autoFocus>
                    {t.schedule.form.continueEditing}
                  </AlertDialogCancel>
                  <AlertDialogAction
                    className="dms-pressable rounded-full border border-destructive/20 bg-destructive px-4 text-xs font-semibold text-destructive-foreground shadow-xs transition-all hover:bg-destructive/90 active:scale-[0.98]"
                    disabled={isStatusPending}
                    onClick={() => onUpdateStatus("CANCELLED")}
                  >
                    {t.schedule.form.confirmCancelAction}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ) : null}
      </div>
      <DialogFooter className="mt-auto border-t border-border px-6 py-4 sm:justify-between">
        <Button onClick={onRequestClose} type="button" variant="ghost">
          {t.schedule.appointmentForm.close}
        </Button>
        <Button disabled={isPending || isStatusPending} type="submit">
          {isPending
            ? isEditing
              ? t.schedule.form.saving
              : t.schedule.form.creating
            : isEditing
              ? t.schedule.form.submitEdit
              : t.schedule.form.submitCreate}
        </Button>
      </DialogFooter>
    </form>
  );
}
