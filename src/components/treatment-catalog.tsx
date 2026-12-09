"use client";

import Link from "next/link";
import { CalendarPlus, Clock3, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect as Select } from "@/components/ui/select";
import { useI18n } from "@/components/i18n-provider";
import { getLocalizedTreatment } from "@/lib/i18n/treatment-labels";
import type { TreatmentCatalogItem } from "@/lib/treatments";
import { cn } from "@/lib/utils";

type TreatmentCatalogProps = {
  initialTreatmentId?: string;
  treatments: TreatmentCatalogItem[];
};

type TreatmentGroup = {
  category: string;
  treatments: TreatmentCatalogItem[];
};

export function TreatmentCatalog({
  initialTreatmentId,
  treatments,
}: TreatmentCatalogProps) {
  const { locale, t } = useI18n();

  const localizedTreatments = useMemo(() => {
    return treatments.map((treatment) =>
      getLocalizedTreatment(treatment, locale),
    );
  }, [treatments, locale]);

  const selectedTreatmentId = localizedTreatments.some(
    (treatment) => treatment.id === initialTreatmentId,
  )
    ? initialTreatmentId
    : undefined;

  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const groups = useMemo(() => {
    const grouped = new Map<string, TreatmentCatalogItem[]>();

    for (const treatment of localizedTreatments) {
      grouped.set(treatment.category, [
        ...(grouped.get(treatment.category) ?? []),
        treatment,
      ]);
    }

    return [...grouped.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([category, catalogTreatments]) => ({
        category,
        treatments: catalogTreatments,
      }));
  }, [localizedTreatments]);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const displayedGroups = useMemo(() => {
    const baseGroups = selectedCategory
      ? groups.filter((group) => group.category === selectedCategory)
      : groups;

    if (!normalizedSearch) {
      return baseGroups;
    }

    return baseGroups
      .map((group) => ({
        category: group.category,
        treatments: group.treatments.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedSearch) ||
            item.description.toLowerCase().includes(normalizedSearch) ||
            item.category.toLowerCase().includes(normalizedSearch),
        ),
      }))
      .filter((group) => group.treatments.length > 0);
  }, [groups, normalizedSearch, selectedCategory]);

  const totalFilteredTreatments = useMemo(
    () =>
      displayedGroups.reduce(
        (accumulator, group) => accumulator + group.treatments.length,
        0,
      ),
    [displayedGroups],
  );

  useEffect(() => {
    if (!selectedTreatmentId) {
      return;
    }

    const target = document.getElementById(`treatment-${selectedTreatmentId}`);

    if (!target) {
      return;
    }

    window.requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [selectedTreatmentId]);

  if (!treatments.length) {
    return (
      <section className="mt-8 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs">
        <p className="font-semibold text-foreground">
          {t.treatments.catalog.emptyReferences}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t.treatments.catalog.loadError}
        </p>
      </section>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
        <div className="min-w-0 flex-1 sm:max-w-xl">
          <div className="flex items-center justify-between gap-2">
            <label
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              htmlFor="treatment-catalog-search"
            >
              {t.treatments.catalog.searchLabel}
            </label>
            <span
              className="text-xs text-muted-foreground"
              id="treatment-catalog-result-count"
            >
              {t.treatments.catalog.resultCount(totalFilteredTreatments)}
            </span>
          </div>
          <div className="relative mt-2">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-describedby="treatment-catalog-result-count"
              className="rounded-md pr-12 pl-10"
              id="treatment-catalog-search"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.treatments.searchPlaceholder}
              value={searchQuery}
            />
            {searchQuery ? (
              <Button
                aria-label={t.treatments.catalog.clearSearchLabel}
                className="absolute top-1/2 right-3 size-7 -translate-y-1/2 rounded-full text-muted-foreground hover:text-foreground"
                onClick={() => setSearchQuery("")}
                size="icon"
                type="button"
                variant="ghost"
              >
                <X aria-hidden className="size-3.5" />
              </Button>
            ) : null}
          </div>
        </div>

        <div className="sm:w-72">
          <Label
            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            htmlFor="treatment-catalog-specialty"
            id="treatment-catalog-specialty-label"
          >
            {t.treatments.catalog.specialtyLabel}
          </Label>
          <div className="mt-2">
            <Select
              aria-labelledby="treatment-catalog-specialty-label"
              id="treatment-catalog-specialty"
              onChange={(event) => setSelectedCategory(event.target.value)}
              value={selectedCategory}
            >
              <option value="">
                {t.treatments.allCategories} ({localizedTreatments.length})
              </option>
              {groups.map((group) => (
                <option key={group.category} value={group.category}>
                  {group.category} ({group.treatments.length})
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {displayedGroups.length ? (
        <div className="mt-8 space-y-8">
          {displayedGroups.map((group) => (
            <TreatmentCatalogGroup
              group={group}
              key={group.category}
              scheduleLabel={t.treatments.scheduleAction}
              selectedTreatmentId={selectedTreatmentId}
            />
          ))}
        </div>
      ) : (
        <section
          aria-labelledby="no-treatment-results-title"
          className="mt-8 rounded-lg border border-border/80 bg-card/40 py-12 text-center shadow-xs"
        >
          <h2
            className="text-base font-semibold text-foreground"
            id="no-treatment-results-title"
          >
            {t.treatments.emptyTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.treatments.emptyDesc}
          </p>
          <Button
            className="mt-4"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("");
            }}
            variant="outline"
          >
            {t.treatments.catalog.resetFilters}
          </Button>
        </section>
      )}
    </div>
  );
}

function TreatmentCatalogGroup({
  group,
  scheduleLabel,
  selectedTreatmentId,
}: {
  group: TreatmentGroup;
  scheduleLabel: string;
  selectedTreatmentId?: string;
}) {
  const { t } = useI18n();
  const headingId = `treatment-category-${group.category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;

  return (
    <section aria-labelledby={headingId}>
      <h2
        className="text-base font-semibold tracking-tight text-foreground"
        id={headingId}
      >
        {group.category}
      </h2>

      <ol className="mt-3 divide-y divide-border/70 overflow-hidden rounded-lg border border-border/80 bg-card/40 shadow-xs">
        {group.treatments.map((treatment) => {
          const selected = selectedTreatmentId === treatment.id;

          return (
            <li
              className={cn(
                "flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6",
                selected && "bg-secondary",
              )}
              id={`treatment-${treatment.id}`}
              key={treatment.id}
              tabIndex={selected ? -1 : undefined}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {treatment.name}
                  </h3>
                  {selected ? (
                    <Badge variant="outline">
                      {t.treatments.catalog.selected}
                    </Badge>
                  ) : null}
                </div>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {treatment.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <p className="inline-flex items-center gap-1.5 text-sm tabular-nums text-muted-foreground">
                  <Clock3 aria-hidden className="size-3.5" />
                  {treatment.defaultDurationMinutes} {t.treatments.minutes}
                </p>
                <Button asChild size="sm" variant="outline">
                  <Link
                    aria-label={`${scheduleLabel} ${treatment.name}`}
                    href={`/demo/schedule?create=1&treatment=${treatment.id}`}
                  >
                    <CalendarPlus aria-hidden className="size-4" />
                    {scheduleLabel}
                  </Link>
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
