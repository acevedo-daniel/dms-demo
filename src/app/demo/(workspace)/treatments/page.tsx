import type { Metadata } from "next";
import Link from "next/link";
import { TreatmentCatalog } from "@/components/treatment-catalog";
import { Button } from "@/components/ui/button";
import { getServerTranslations } from "@/lib/i18n/server";
import { getTreatmentCatalog } from "@/lib/treatments";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerTranslations();

  return {
    title: t.treatments.metaTitle,
    description: t.treatments.metaDescription,
  };
}

async function loadTreatmentCatalog() {
  try {
    return await getTreatmentCatalog();
  } catch {
    return null;
  }
}

type TreatmentsPageProps = {
  searchParams: Promise<{ treatment?: string }>;
};

export default async function TreatmentsPage({
  searchParams,
}: TreatmentsPageProps) {
  const [{ t }, treatments, parameters] = await Promise.all([
    getServerTranslations(),
    loadTreatmentCatalog(),
    searchParams,
  ]);

  if (!treatments) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
        <section
          aria-labelledby="treatments-error-title"
          className="max-w-lg rounded-lg border border-border/80 bg-card/40 p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-accent">
              {t.treatments.loadError.eyebrow}
            </span>
            <span aria-hidden className="text-muted-foreground/40">
              ·
            </span>
            <span>Atelier Dental</span>
          </div>
          <h1
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground"
            id="treatments-error-title"
          >
            {t.treatments.loadError.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t.treatments.loadError.description}
          </p>
          <Button asChild className="mt-6 font-semibold" variant="outline">
            <Link href="/demo/treatments">{t.treatments.loadError.retry}</Link>
          </Button>
        </section>
      </main>
    );
  }

  const uniqueCategories = [
    ...new Set(treatments.map((treatment) => treatment.category)),
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <header className="flex flex-col gap-6 border-b border-border/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold uppercase tracking-wider text-accent">
              {t.treatments.header.eyebrow}
            </span>
            <span aria-hidden className="text-muted-foreground/40">
              ·
            </span>
            <span>Atelier Dental</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-title text-foreground sm:text-4xl">
            {t.treatments.heading}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {t.treatments.subheading}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-full border border-border/70 bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {treatments.length}
            </span>{" "}
            {t.treatments.header.protocolsLabel}
          </div>
          <div className="rounded-full border border-border/70 bg-secondary/60 px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">
              {uniqueCategories.length}
            </span>{" "}
            {t.treatments.header.specialtiesLabel}
          </div>
        </div>
      </header>

      {/* Clinical Standards Ledger */}
      <section
        aria-label={t.treatments.standardsTitle}
        className="mt-6 grid grid-cols-1 divide-y divide-border/60 rounded-lg border border-border/80 bg-card/40 shadow-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.treatments.summary.formularyLabel}
          </p>
          <p className="mt-1 font-display text-xl font-semibold tracking-tight text-foreground">
            {treatments.length} {t.treatments.summary.standardProtocols}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.treatments.summary.specialtiesCount(uniqueCategories.length)}
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.treatments.summary.chairTimeLabel}
          </p>
          <p className="mt-1 font-display text-xl font-semibold tracking-tight text-foreground">
            {t.treatments.standardsLedger.standardDuration}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.treatments.summary.chairTimeDesc}
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.treatments.summary.schedulingLabel}
          </p>
          <p className="mt-1 font-display text-xl font-semibold tracking-tight text-foreground">
            {t.treatments.summary.schedulingValue}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t.treatments.summary.schedulingDesc}
          </p>
        </div>
      </section>

      {/* Catalog & Filter View */}
      <TreatmentCatalog
        initialTreatmentId={parameters.treatment}
        treatments={treatments}
      />
    </main>
  );
}
