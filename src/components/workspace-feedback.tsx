"use client";

import { CheckCircle2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

const workspaceFeedbackEvent = "dms:workspace-feedback";

export function announceWorkspaceFeedback(message: string) {
  window.dispatchEvent(
    new CustomEvent<string>(workspaceFeedbackEvent, { detail: message }),
  );
}

export function WorkspaceFeedback() {
  const { t } = useI18n();
  const [message, setMessage] = useState("");
  const timeoutId = useRef<number | undefined>(undefined);

  useEffect(() => {
    function showFeedback(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") {
        return;
      }

      if (timeoutId.current) {
        window.clearTimeout(timeoutId.current);
      }

      setMessage(event.detail);
      timeoutId.current = window.setTimeout(() => setMessage(""), 5000);
    }

    window.addEventListener(workspaceFeedbackEvent, showFeedback);

    return () => {
      window.removeEventListener(workspaceFeedbackEvent, showFeedback);
      if (timeoutId.current) {
        window.clearTimeout(timeoutId.current);
      }
    };
  }, []);

  if (!message) {
    return null;
  }

  return (
    <div
      aria-atomic="true"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex max-w-md items-center gap-3 rounded-lg border border-border bg-popover py-2 pr-2 pl-3 text-sm shadow-raised animate-in fade-in-0 slide-in-from-bottom-3 duration-[var(--motion-base)] sm:right-6 sm:bottom-6"
      onFocus={() => {
        if (timeoutId.current) {
          window.clearTimeout(timeoutId.current);
          timeoutId.current = undefined;
        }
      }}
      onMouseEnter={() => {
        if (timeoutId.current) {
          window.clearTimeout(timeoutId.current);
          timeoutId.current = undefined;
        }
      }}
      role="status"
    >
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-secondary">
        <CheckCircle2 aria-hidden className="size-3.5 text-accent" />
      </div>
      <p className="flex-1 pr-1 text-sm font-semibold text-foreground">
        {message}
      </p>
      <Button
        aria-label={t.workspaceFeedback.dismissLabel}
        className="size-7 rounded-full text-muted-foreground hover:text-foreground"
        onClick={() => setMessage("")}
        size="auto"
        type="button"
        variant="ghost"
      >
        <X aria-hidden className="size-3.5" />
      </Button>
    </div>
  );
}
