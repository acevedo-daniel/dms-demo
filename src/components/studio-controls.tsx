"use client";

import { useSyncExternalStore, useState } from "react";
import { Globe, Moon, Sun } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { getDictionary } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StudioControlsProps {
  className?: string;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export function StudioControls({ className }: StudioControlsProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const { locale, setLocale, t } = useI18n();
  const spanishActive = locale === "es";
  const englishActive = locale === "en";
  const [notice, setNotice] = useState<string | null>(null);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("dms-theme", nextTheme);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectLocale = (selectedLocale: "en" | "es") => {
    if (selectedLocale === locale) return;
    setLocale(selectedLocale);
    setNotice(getDictionary(selectedLocale).controls.studio.languageActivated);
    setTimeout(() => setNotice(null), 2500);
  };

  return (
    <div className={cn("relative inline-flex items-center", className)}>
      {/* Studio Capsule */}
      <div className="flex h-8 items-center gap-1 rounded-full border border-border/80 bg-surface/90 p-0.5 shadow-2xs backdrop-blur-xs transition-colors">
        {/* Language Segmented Switch */}
        <div
          aria-label={t.controls.studio.languageGroup}
          className="group/segments flex items-center rounded-full bg-secondary/50 p-0.5"
          data-segment-tone="surface"
          role="group"
        >
          <Button
            aria-label={t.controls.studio.spanish}
            aria-pressed={spanishActive}
            className="px-2.5 py-0.5"
            data-testid="locale-es"
            onClick={() => handleSelectLocale("es")}
            size="auto"
            type="button"
            variant="segment"
          >
            ES
          </Button>
          <Button
            aria-label={t.controls.studio.english}
            aria-pressed={englishActive}
            className="px-2.5 py-0.5"
            data-testid="locale-en"
            onClick={() => handleSelectLocale("en")}
            size="auto"
            type="button"
            variant="segment"
          >
            EN
          </Button>
        </div>

        <span aria-hidden="true" className="h-3.5 w-px bg-border/80" />

        {/* Dark Mode Toggle */}
        <Button
          aria-label={
            theme === "light"
              ? t.controls.studio.switchToDark
              : t.controls.studio.switchToLight
          }
          className="size-7 rounded-full text-muted-foreground hover:text-foreground"
          onClick={toggleTheme}
          size="auto"
          variant="ghost"
          title={
            theme === "light"
              ? t.controls.studio.activateDark
              : t.controls.studio.activateLight
          }
          type="button"
        >
          {theme === "light" ? (
            <Moon aria-hidden="true" className="size-3.5" />
          ) : (
            <Sun aria-hidden="true" className="size-3.5" />
          )}
        </Button>
      </div>

      {/* Ephemeral Feedback Pill */}
      {notice && (
        <div
          aria-live="polite"
          className="absolute -bottom-9 right-0 z-50 whitespace-nowrap rounded-full border border-border/80 bg-surface px-3 py-1 text-xs font-medium text-foreground shadow-sm animate-in fade-in slide-in-from-top-1"
        >
          <span className="flex items-center gap-1.5">
            <Globe
              aria-hidden="true"
              className="size-3 text-muted-foreground"
            />
            {notice}
          </span>
        </div>
      )}
    </div>
  );
}
