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
    const copy = t.treatments.loadError;

    return (
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
        <section
          aria-labelledby="treatments-error-title"
          className="max-w-lg border-y border-border py-10"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h1
            className="mt-3 text-3xl font-semibold tracking-title"
            id="treatments-error-title"
          >
            {copy.title}
          </h1>
          <p className="mt-3 leading-7 text-muted-foreground">
            {copy.description}
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href="/demo/treatments">{copy.retry}</Link>
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <header className="border-b border-border/70 pb-8">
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
      </header>

      {/* Catalog & Filter View */}
      <TreatmentCatalog
        initialTreatmentId={parameters.treatment}
        treatments={treatments}
      />
    </main>
  );
}
