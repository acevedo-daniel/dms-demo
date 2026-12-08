"use client";

import {
  CalendarDays,
  CalendarPlus,
  ClipboardList,
  FilePlus2,
  NotebookPen,
  Search,
  UserRound,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

type CommandPatient = {
  id: string;
  identifier: string;
  firstName: string;
  lastName: string;
};
type CommandTreatment = { id: string; name: string; category: string };

type NavigableItem = {
  href: string;
  icon: React.ReactNode;
  id: string;
  label: string;
  meta?: string;
};

const emptySubscribe = () => () => {};

export function CommandMenu({
  patients,
  treatments,
}: {
  patients: CommandPatient[];
  treatments: CommandTreatment[];
}) {
  const router = useRouter();
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const isMac = useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof navigator !== "undefined" &&
      /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent),
    () => false,
  );
  const shortcutLabel = isMac ? "⌘K" : "Ctrl K";

  // The menu opens from a shortcut as well as its triggers, so it returns
  // focus to whatever was focused when it opened.
  const returnFocusRef = useRef<Element | null>(null);

  const openMenu = useCallback(() => {
    returnFocusRef.current = document.activeElement;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isK = event.key?.toLowerCase() === "k" || event.code === "KeyK";
      if ((event.metaKey || event.ctrlKey) && isK) {
        event.preventDefault();
        event.stopPropagation();
        if (open) {
          setOpen(false);
        } else {
          openMenu();
        }
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, openMenu]);

  const normalized = query.trim().toLowerCase();

  const matchingPatients = useMemo(
    () =>
      patients
        .filter((item) =>
          `${item.firstName} ${item.lastName} ${item.identifier}`
            .toLowerCase()
            .includes(normalized),
        )
        .slice(0, 5),
    [normalized, patients],
  );

  const matchingTreatments = useMemo(
    () =>
      treatments
        .map((item) => getLocalizedTreatment(item, locale))
        .filter((item) =>
          `${item.name} ${item.category}`.toLowerCase().includes(normalized),
        )
        .slice(0, 5),
    [locale, normalized, treatments],
  );

  const allEntries: NavigableItem[] = useMemo(() => {
    if (!normalized) {
      return [
        {
          href: "/demo/schedule?create=1",
          icon: <CalendarPlus aria-hidden className="size-4" />,
          id: "action-create-appointment",
          label: t.schedule.newAppointment,
          meta: t.nav.schedule,
        },
        {
          href: "/demo/dashboard",
          icon: <CalendarDays aria-hidden className="size-4" />,
          id: "action-today",
          label: t.commandMenu.items.todayLabel,
          meta: t.commandMenu.items.todayMeta,
        },
        {
          href: "/demo/schedule",
          icon: <CalendarDays aria-hidden className="size-4" />,
          id: "action-schedule",
          label: t.commandMenu.items.scheduleLabel,
          meta: t.commandMenu.items.scheduleMeta,
        },
        {
          href: "/demo/patients",
          icon: <UsersRound aria-hidden className="size-4" />,
          id: "action-patients",
          label: t.commandMenu.items.patientsLabel,
          meta: t.commandMenu.items.patientsMeta,
        },
        {
          href: "/demo/patients?create=1",
          icon: <FilePlus2 aria-hidden className="size-4" />,
          id: "action-add-patient",
          label: t.patients.addPatient,
          meta: t.commandMenu.items.registrationMeta,
        },
        {
          href: "/demo/notes?create=1",
          icon: <NotebookPen aria-hidden className="size-4" />,
          id: "action-log-note",
          label: t.notes.newNote,
          meta: t.commandMenu.items.evolutionMeta,
        },
      ];
    }

    const patientEntries: NavigableItem[] = matchingPatients.map((item) => ({
      href: `/demo/patients/${item.id}`,
      icon: <UserRound aria-hidden className="size-4" />,
      id: `patient-${item.id}`,
      label: `${item.firstName} ${item.lastName}`,
      meta: item.identifier,
    }));

    const treatmentEntries: NavigableItem[] = matchingTreatments.map(
      (item) => ({
        href: `/demo/treatments?treatment=${item.id}`,
        icon: <ClipboardList aria-hidden className="size-4" />,
        id: `treatment-${item.id}`,
        label: item.name,
        meta: item.category,
      }),
    );

    return [...patientEntries, ...treatmentEntries];
  }, [matchingPatients, matchingTreatments, normalized, t]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!allEntries.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % allEntries.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + allEntries.length) % allEntries.length,
      );
    } else if (event.key === "Enter") {
      const selected = allEntries[activeIndex];
      if (selected) {
        event.preventDefault();
        setOpen(false);
        router.push(selected.href);
      }
    }
  }

  return (
    <>
      {/* Mobile / Tablet Compact Search Trigger */}
      <div className="flex rounded-full border border-border/80 bg-background/70 shadow-2xs transition-colors hover:border-foreground/30 hover:bg-secondary/50 md:hidden">
        <Button
          aria-label={t.commandMenu.dialog.openLabel(shortcutLabel)}
          className="size-9"
          onClick={openMenu}
          size="auto"
          type="button"
          variant="segment"
        >
          <Search aria-hidden className="size-4" />
        </Button>
      </div>

      {/* Desktop / Laptop Command Capsule */}
      <div className="hidden rounded-full border border-border/80 bg-background/70 shadow-2xs transition-colors hover:border-foreground/30 hover:bg-secondary/40 md:flex">
        <Button
          aria-label={t.commandMenu.dialog.openLabel(shortcutLabel)}
          className="h-9 min-w-44 justify-between gap-3 px-3 text-left font-normal lg:min-w-56"
          onClick={openMenu}
          size="auto"
          type="button"
          variant="segment"
        >
          <span className="flex items-center gap-2">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <span>{t.commandMenu.dialog.searchLabel}</span>
          </span>
          <kbd className="rounded border border-border/80 bg-secondary/80 px-1.5 py-0.5 font-mono text-xs font-medium text-foreground/80">
            {shortcutLabel}
          </kbd>
        </Button>
      </div>

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogContent
          className="max-w-xl overflow-hidden p-0"
          onCloseAutoFocus={(event) => {
            const returnTarget = returnFocusRef.current;
            if (
              returnTarget instanceof HTMLElement &&
              returnTarget.isConnected
            ) {
              event.preventDefault();
              returnTarget.focus();
            }
          }}
        >
          <DialogHeader className="border-b border-border/80 px-5 py-4">
            <DialogTitle>{t.commandMenu.dialog.searchLabel}</DialogTitle>
            <DialogDescription>
              {t.commandMenu.dialog.description}
            </DialogDescription>
          </DialogHeader>
          <div className="p-4">
            <div className="relative">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                autoFocus
                aria-activedescendant={
                  allEntries[activeIndex]
                    ? `cmd-item-${activeIndex}`
                    : undefined
                }
                aria-autocomplete="list"
                aria-controls="cmd-listbox"
                aria-label={t.commandMenu.dialog.inputLabel}
                className="h-10 pl-9 pr-4 text-sm"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.commandMenu.dialog.inputPlaceholder}
                value={query}
              />
            </div>
            <div
              aria-label={t.commandMenu.dialog.resultsLabel}
              className="mt-3 max-h-80 space-y-1 overflow-y-auto"
              id="cmd-listbox"
              role="listbox"
            >
              {allEntries.map((entry, index) => (
                <CommandLink
                  href={entry.href}
                  icon={entry.icon}
                  id={`cmd-item-${index}`}
                  isActive={activeIndex === index}
                  key={entry.id}
                  label={entry.label}
                  meta={entry.meta}
                  onMouseEnter={() => setActiveIndex(index)}
                  onSelect={() => setOpen(false)}
                />
              ))}

              {normalized && !allEntries.length ? (
                <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                  {t.commandMenu.dialog.noResults}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border/80 bg-muted/20 px-4 py-2.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-border/80 bg-secondary/80 px-1 py-0.5 font-mono text-xs text-foreground/80">
                  ↑
                </kbd>
                <kbd className="rounded border border-border/80 bg-secondary/80 px-1 py-0.5 font-mono text-xs text-foreground/80">
                  ↓
                </kbd>
                <span>{t.commandMenu.dialog.navigateHint}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-border/80 bg-secondary/80 px-1.5 py-0.5 font-mono text-xs font-medium text-foreground/80">
                  ↵
                </kbd>
                <span>{t.commandMenu.dialog.selectHint}</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border/80 bg-secondary/80 px-1.5 py-0.5 font-mono text-xs font-medium text-foreground/80">
                esc
              </kbd>
              <span>{t.commandMenu.dialog.closeHint}</span>
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function CommandLink({
  href,
  icon,
  id,
  isActive,
  label,
  meta,
  onMouseEnter,
  onSelect,
}: {
  href: string;
  icon: React.ReactNode;
  id: string;
  isActive: boolean;
  label: string;
  meta?: string;
  onMouseEnter: () => void;
  onSelect: () => void;
}) {
  const itemRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isActive && itemRef.current) {
      itemRef.current.scrollIntoView({ block: "nearest" });
    }
  }, [isActive]);

  return (
    <Link
      aria-selected={isActive}
      className={cn(
        "group flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-100",
        isActive
          ? "bg-secondary font-medium text-foreground shadow-2xs"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
      )}
      href={href}
      id={id}
      onClick={onSelect}
      onMouseEnter={onMouseEnter}
      ref={itemRef}
      role="option"
    >
      <span
        className={cn(
          "shrink-0 transition-colors",
          isActive ? "text-accent" : "text-muted-foreground",
        )}
      >
        {icon}
      </span>
      <span className="truncate font-medium">{label}</span>
      {meta ? (
        <span
          className={cn(
            "ml-auto shrink-0 rounded px-1.5 py-0.5 font-mono text-xs transition-colors",
            isActive
              ? "border border-border/80 bg-background/80 font-medium text-foreground"
              : "bg-secondary/80 text-muted-foreground",
          )}
        >
          {meta}
        </span>
      ) : null}
    </Link>
  );
}
