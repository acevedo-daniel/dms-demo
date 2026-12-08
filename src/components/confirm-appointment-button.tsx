"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { announceWorkspaceFeedback } from "@/components/workspace-feedback";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n-provider";

type ConfirmAppointmentButtonProps = {
  appointmentId: string;
  className?: string;
  patientName: string;
  size?: "default" | "sm" | "lg" | "icon";
  variant?:
    "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
};

export function ConfirmAppointmentButton({
  appointmentId,
  className,
  patientName,
  size = "sm",
  variant = "outline",
}: ConfirmAppointmentButtonProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function confirmAppointment() {
    setError(null);
    setIsPending(true);

    try {
      const response = await fetch(`/api/demo/appointments/${appointmentId}`, {
        body: JSON.stringify({ status: "CONFIRMED" }),
        headers: { "Content-Type": "application/json" },
        method: "PATCH",
      });
      const payload = (await response.json()) as {
        error?: { message?: string };
      };

      if (!response.ok) {
        throw new Error(
          payload.error?.message ?? t.schedule.confirmButton.error,
        );
      }

      announceWorkspaceFeedback(t.schedule.confirmButton.confirmed);
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : t.schedule.confirmButton.error,
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className={cn("inline-flex flex-col items-start gap-1", className)}>
      <Button
        aria-label={t.schedule.confirmButton.confirmLabel(patientName)}
        disabled={isPending}
        onClick={confirmAppointment}
        size={size}
        variant={variant}
      >
        <Check
          aria-hidden
          className={cn(
            "size-3.5",
            variant === "default" ? "text-primary-foreground" : "text-accent",
          )}
        />
        {isPending
          ? t.schedule.confirmButton.confirming
          : t.schedule.confirmButton.confirm}
      </Button>
      {error ? (
        <p className="max-w-48 text-left text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
