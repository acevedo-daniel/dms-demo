"use client";

import Link from "next/link";
import { FilePenLine, Pencil, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  NoteComposerPanel,
  type SavedPatientNote,
} from "@/components/note-composer-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDemoDate, formatDemoTime } from "@/lib/demo/format";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n/treatment-labels";
import { getLocalizedPatientNote } from "@/lib/i18n/demo-content";
import type {
  NoteComposerPatient,
  NoteComposerTreatment,
  PatientNoteItem,
} from "@/lib/notes";

type NotesIndexProps = {
  initialCreate?: boolean;
  notes: PatientNoteItem[];
  patients: NoteComposerPatient[];
  treatments: NoteComposerTreatment[];
};

function patientInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

type NoteGroup = {
  id: string;
  label: string;
  notes: PatientNoteItem[];
};

export function NotesIndex({
  initialCreate = false,
  notes,
  patients,
  treatments,
}: NotesIndexProps) {
  const { locale, t } = useI18n();
  const [displayNotes, setDisplayNotes] = useState(notes);
  const [query, setQuery] = useState("");
  const [resultAnnouncement, setResultAnnouncement] = useState("");
  const pendingFocusNoteId = useRef<string | null>(null);
  const previousResultCount = useRef(notes.length);

  const localizedTreatments = useMemo(() => {
    return treatments.map((treatment) =>
      getLocalizedTreatment(treatment, locale),
    );
  }, [treatments, locale]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredNotes = useMemo(() => {
    if (!normalizedQuery) {
      return displayNotes;
    }

    return displayNotes.filter((note) =>
      `${note.patientName} ${note.treatmentName ?? ""} ${getLocalizedPatientNote(note.id, note.body, locale)}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [displayNotes, locale, normalizedQuery]);

  const noteGroups = useMemo(() => {
    return filteredNotes.reduce<NoteGroup[]>((groups, note) => {
      const label = formatDemoDate(new Date(note.createdAt), locale);
      const currentGroup = groups.at(-1);

      if (currentGroup?.label === label) {
        currentGroup.notes.push(note);
        return groups;
      }

      groups.push({
        id: `notes-date-${note.createdAt.slice(0, 10)}`,
        label,
        notes: [note],
      });
      return groups;
    }, []);
  }, [filteredNotes, locale]);

  useEffect(() => {
    if (pendingFocusNoteId.current) {
      const noteElement = document.getElementById(
        `note-${pendingFocusNoteId.current}`,
      );
      if (noteElement) {
        noteElement.focus();
        noteElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      pendingFocusNoteId.current = null;
    }
  }, [displayNotes]);

  useEffect(() => {
    if (filteredNotes.length !== previousResultCount.current) {
      const label = `${filteredNotes.length} ${
        filteredNotes.length === 1
          ? t.notes.index.noteFound
          : t.notes.index.notesFound
      }`;
      setResultAnnouncement(label);
      previousResultCount.current = filteredNotes.length;
    }
  }, [filteredNotes.length, t]);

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
        document.getElementById("notes-search")?.focus();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function handleSaved(savedNote: SavedPatientNote) {
    const patient = patients.find(
      (candidate) => candidate.id === savedNote.patientId,
    );
    const treatment = localizedTreatments.find(
      (candidate) => candidate.id === savedNote.treatmentId,
    );

    const isNewNote = !displayNotes.some((note) => note.id === savedNote.id);

    setDisplayNotes((current) => [
      {
        ...savedNote,
        patientName: patient?.name ?? t.notes.index.patientFallback,
        treatmentName: treatment?.name ?? null,
      },
      ...current.filter((note) => note.id !== savedNote.id),
    ]);
    if (isNewNote) {
      pendingFocusNoteId.current = savedNote.id;
    }
  }

  function resultLabel(count: number) {
    return `${count} ${count === 1 ? t.notes.index.noteSingular : t.notes.index.notePlural}`;
  }

  return (
    <div>
      <header className="flex flex-col gap-6 border-b border-border/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-accent">
              {t.notes.handoverLedger}
            </span>
            <span aria-hidden className="text-muted-foreground/40">
              ·
            </span>
            <span>Atelier Dental</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-title text-foreground sm:text-4xl">
            {t.notes.heading}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {t.notes.subheading}
          </p>
        </div>
        <NoteComposerPanel
          defaultOpen={initialCreate}
          onSaved={handleSaved}
          patients={patients}
          treatments={localizedTreatments}
          trigger={
            <Button className="h-10 px-4 font-semibold shadow-xs">
              <FilePenLine aria-hidden className="size-4" />
              {t.notes.newNote}
            </Button>
          }
        />
      </header>

      <div className="mt-8 max-w-xl">
        <div className="flex items-center justify-between gap-2">
          <label
            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            htmlFor="notes-search"
          >
            {t.notes.index.searchLabel}
          </label>
          <span
            className="text-xs text-muted-foreground"
            id="notes-result-count"
          >
            {resultLabel(filteredNotes.length)}
          </span>
        </div>
        <div className="relative mt-2">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-describedby="notes-result-count"
            className="rounded-md pr-12 pl-10"
            id="notes-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.notes.searchPlaceholder}
            value={query}
          />
          <div className="absolute top-1/2 right-3 flex -translate-y-1/2 items-center gap-1.5">
            {query ? (
              <Button
                aria-label={t.notes.index.clearSearchLabel}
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

      {filteredNotes.length ? (
        <div className="mt-8 space-y-8">
          {noteGroups.map((group) => (
            <section aria-labelledby={group.id} key={group.id}>
              <h2
                className="text-base font-semibold tracking-tight text-foreground"
                id={group.id}
              >
                {group.label}
              </h2>

              <ol className="mt-3 divide-y divide-border/70 rounded-lg border border-border/80 bg-card/40 shadow-xs">
                {group.notes.map((note) => {
                  const localizedTreatment = note.treatmentName
                    ? getLocalizedTreatment(
                        {
                          id: note.treatmentId ?? undefined,
                          name: note.treatmentName,
                        },
                        locale,
                      )
                    : null;

                  return (
                    <li
                      className="flex gap-3.5 px-4 py-4 first:rounded-t-lg last:rounded-b-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6"
                      id={`note-${note.id}`}
                      key={note.id}
                      tabIndex={-1}
                    >
                      <div
                        aria-hidden
                        className="hidden size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-semibold text-foreground sm:flex"
                      >
                        {patientInitials(note.patientName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              aria-label={t.notes.index.viewRecordLabel(
                                note.patientName,
                              )}
                              className="text-base font-semibold text-foreground underline-offset-4 hover:underline"
                              href={`/demo/patients/${note.patientId}`}
                            >
                              {note.patientName}
                            </Link>
                            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
                              <time
                                className="tabular-nums"
                                dateTime={note.createdAt}
                              >
                                {formatDemoTime(
                                  new Date(note.createdAt),
                                  locale,
                                )}
                              </time>
                              {localizedTreatment && note.treatmentId ? (
                                <>
                                  <span
                                    aria-hidden
                                    className="text-muted-foreground/40"
                                  >
                                    ·
                                  </span>
                                  <Link
                                    className="underline-offset-4 hover:text-foreground hover:underline"
                                    href={`/demo/treatments?treatment=${note.treatmentId}`}
                                  >
                                    {localizedTreatment.name}
                                  </Link>
                                </>
                              ) : null}
                            </p>
                          </div>
                          <NoteComposerPanel
                            note={note}
                            onSaved={handleSaved}
                            patients={patients}
                            treatments={localizedTreatments}
                            trigger={
                              <Button
                                aria-label={t.notes.index.editNoteLabel(
                                  note.patientName,
                                )}
                                className="shrink-0 text-muted-foreground hover:text-foreground"
                                size="sm"
                                variant="ghost"
                              >
                                <Pencil aria-hidden className="size-4" />
                                {t.notes.index.edit}
                              </Button>
                            }
                          />
                        </div>
                        <p className="mt-2 max-w-3xl text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                          {getLocalizedPatientNote(note.id, note.body, locale)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      ) : query ? (
        <section
          aria-labelledby="no-note-results-title"
          className="mt-8 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h2
            className="text-base font-semibold text-foreground"
            id="no-note-results-title"
          >
            {t.notes.index.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.notes.index.emptyDesc}
          </p>
          <Button
            className="mt-4"
            onClick={() => setQuery("")}
            variant="outline"
          >
            {t.notes.index.clearSearch}
          </Button>
        </section>
      ) : (
        <section
          aria-labelledby="no-notes-title"
          className="mt-8 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h2
            className="text-base font-semibold text-foreground"
            id="no-notes-title"
          >
            {t.notes.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.notes.emptyDesc}
          </p>
        </section>
      )}
    </div>
  );
}
