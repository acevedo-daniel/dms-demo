import type { Metadata } from "next";
import Link from "next/link";
import { NotesIndex } from "@/components/notes-index";
import { Button } from "@/components/ui/button";
import { getServerTranslations } from "@/lib/i18n/server";
import { getNoteComposerOptions, getPatientNotes } from "@/lib/notes";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerTranslations();

  return {
    title: t.notes.metaTitle,
    description: t.notes.metaDescription,
  };
}

async function loadNotes() {
  try {
    return await Promise.all([getPatientNotes(), getNoteComposerOptions()]);
  } catch {
    return null;
  }
}

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ create?: string }>;
}) {
  const [{ t }, parameters, data] = await Promise.all([
    getServerTranslations(),
    searchParams,
    loadNotes(),
  ]);

  if (!data) {
    const copy = t.notes.loadError;

    return (
      <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
        <section
          aria-labelledby="notes-error-title"
          className="max-w-lg border-y border-border py-10"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h1
            className="mt-3 text-3xl font-semibold tracking-title"
            id="notes-error-title"
          >
            {copy.title}
          </h1>
          <p className="mt-3 leading-7 text-muted-foreground">
            {copy.description}
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href="/demo/notes">{copy.retry}</Link>
          </Button>
        </section>
      </main>
    );
  }

  const [notes, options] = data;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <NotesIndex
        initialCreate={parameters.create === "1"}
        notes={notes}
        patients={options.patients}
        treatments={options.treatments}
      />
    </main>
  );
}
