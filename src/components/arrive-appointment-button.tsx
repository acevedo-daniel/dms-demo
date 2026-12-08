"use client";

import { UserCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { announceWorkspaceFeedback } from "@/components/workspace-feedback";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n-provider";

export function ArriveAppointmentButton({
  appointmentId,
  patientName,
  size = "sm",
}: {
  appointmentId: string;
  patientName: string;
  size?: "sm" | "default";
}) {
  const router = useRouter();
  const { t } = useI18n();
  const [pending, setPending] = useState(false);

  async function markArrived() {
    setPending(true);
    try {
      const response = await fetch(`/api/demo/appointments/${appointmentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "ARRIVED" }),
      });
      if (!response.ok) {
        throw new Error(t.schedule.arriveButton.error);
      }
      announceWorkspaceFeedback(
        t.schedule.arriveButton.arrivedNotice(patientName),
      );
      router.refresh();
    } catch {
      announceWorkspaceFeedback(t.schedule.arriveButton.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <Button
      aria-label={t.schedule.arriveButton.markLabel(patientName)}
      className={cn("gap-1.5 font-semibold", size === "sm" && "text-xs")}
      disabled={pending}
      onClick={markArrived}
      size={size}
      variant="outline"
    >
      <UserCheck aria-hidden className="size-3.5 text-info" />
      {pending
        ? t.schedule.arriveButton.updating
        : t.schedule.arriveButton.arrived}
    </Button>
  );
}
