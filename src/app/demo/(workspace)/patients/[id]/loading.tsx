import { getServerTranslations } from "@/lib/i18n/server";

export default async function PatientLoading() {
  const { t } = await getServerTranslations();

  return (
    <main
      aria-busy="true"
      aria-label={t.patients.record.loadingLabel}
      className="mx-auto w-full max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-9 w-28 rounded-sm bg-secondary" />

      <div className="mt-4 border-b border-border/70 pb-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="h-3.5 w-44 rounded-sm bg-secondary" />
            <div className="mt-4 flex items-center gap-4">
              <div className="size-12 shrink-0 rounded-full bg-secondary sm:size-14" />
              <div className="space-y-2">
                <div className="h-9 w-56 max-w-full rounded-sm bg-secondary" />
                <div className="h-4 w-48 max-w-full rounded-sm bg-secondary" />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <div className="h-10 w-36 rounded-sm bg-secondary" />
            <div className="h-10 w-24 rounded-sm bg-secondary" />
            <div className="h-10 w-32 rounded-sm bg-secondary" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-border/60 rounded-lg border border-border/80 bg-card/40 shadow-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[0, 1, 2].map((item) => (
            <div className="space-y-2 p-4 sm:p-5" key={item}>
              <div className="h-3 w-28 rounded-sm bg-secondary" />
              <div className="h-4 w-40 rounded-sm bg-secondary" />
              <div className="h-3 w-48 max-w-full rounded-sm bg-secondary" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 border-b border-border/70 py-8 md:grid-cols-2">
        <div className="h-44 rounded-lg border border-border/80 bg-card/40 shadow-xs" />
        <div className="h-44 rounded-lg border border-border/80 bg-card/40 shadow-xs" />
      </div>

      <div className="mt-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="h-3 w-32 rounded-sm bg-secondary" />
            <div className="h-7 w-56 rounded-sm bg-secondary" />
          </div>
          <div className="h-9 w-64 rounded-full bg-secondary" />
        </div>

        <div className="space-y-3">
          {[0, 1, 2].map((item) => (
            <div
              className="h-24 rounded-lg border border-border/80 bg-card/40 shadow-xs"
              key={item}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
