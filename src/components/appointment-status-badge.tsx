"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n-provider";
import { getDictionary, type Locale } from "@/lib/i18n";

type AppointmentStatus =
  "SCHEDULED" | "CONFIRMED" | "ARRIVED" | "COMPLETED" | "CANCELLED";

const dotClasses: Record<AppointmentStatus, string> = {
  SCHEDULED: "bg-muted-foreground/60",
  CONFIRMED: "bg-accent",
  ARRIVED: "bg-info",
  COMPLETED: "bg-foreground/70",
  CANCELLED: "bg-destructive/70",
};

export function AppointmentStatusBadge({
  className,
  status,
  locale: propLocale,
}: {
  className?: string;
  status: AppointmentStatus;
  locale?: Locale;
}) {
  const contextLocale = useLocale();
  const activeLocale = propLocale || contextLocale || "es";
  const label =
    getDictionary(activeLocale).common.statuses[
      status.toLowerCase() as Lowercase<AppointmentStatus>
    ];
  const dotClass = dotClasses[status];

  return (
    <Badge
      className={cn(
        "gap-1.5 border-border/80 bg-secondary/40 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 shadow-2xs backdrop-blur-xs transition-colors hover:bg-secondary/60",
        className,
      )}
      variant="outline"
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", dotClass)}
      />
      <span>{label}</span>
    </Badge>
  );
}
