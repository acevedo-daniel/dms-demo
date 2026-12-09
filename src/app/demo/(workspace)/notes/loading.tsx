import { getServerTranslations } from "@/lib/i18n/server";

export default async function NotesLoading() {
  const { t } = await getServerTranslations();

  return (
    <main
      aria-busy="true"
      aria-label={t.notes.loadingLabel}
      className="mx-auto w-full max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 border-b border-border/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-3.5 w-44 rounded-sm bg-secondary" />
          <div className="mt-3 h-9 w-32 rounded-sm bg-secondary" />
          <div className="mt-2 h-4 w-96 max-w-full rounded-sm bg-secondary" />
        </div>
        <div className="h-10 w-44 rounded-sm bg-secondary" />
      </div>

      <div className="mt-8 max-w-xl space-y-2">
        <div className="flex items-center justify-between">
          <div className="h-3.5 w-28 rounded-sm bg-secondary" />
          <div className="h-3.5 w-16 rounded-sm bg-secondary" />
        </div>
        <div className="h-11 w-full rounded-md bg-secondary" />
      </div>

      <div className="mt-8">
        <div className="h-5 w-52 rounded-sm bg-secondary" />
        <div className="mt-3 divide-y divide-border/70 rounded-lg border border-border/80 bg-card/40 shadow-xs">
          {[0, 1, 2].map((item) => (
            <div className="flex gap-3.5 px-4 py-4 sm:px-6" key={item}>
              <div className="hidden size-10 shrink-0 rounded-full bg-secondary sm:block" />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="h-4 w-32 rounded-sm bg-secondary" />
                    <div className="h-3 w-48 rounded-sm bg-secondary" />
                  </div>
                  <div className="h-9 w-20 rounded-sm bg-secondary" />
                </div>
                <div className="h-4 w-full max-w-3xl rounded-sm bg-secondary" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
