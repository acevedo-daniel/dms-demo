import { getServerTranslations } from "@/lib/i18n/server";

export default async function TreatmentsLoading() {
  const { t } = await getServerTranslations();

  return (
    <main
      aria-busy="true"
      aria-label={t.treatments.loadingLabel}
      className="mx-auto w-full max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="border-b border-border/70 pb-8">
        <div className="h-3.5 w-48 rounded-sm bg-secondary" />
        <div className="mt-3 h-9 w-44 rounded-sm bg-secondary" />
        <div className="mt-2 h-4 w-96 max-w-full rounded-sm bg-secondary" />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-2 sm:max-w-xl">
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-32 rounded-sm bg-secondary" />
            <div className="h-3.5 w-20 rounded-sm bg-secondary" />
          </div>
          <div className="h-11 w-full rounded-md bg-secondary" />
        </div>
        <div className="space-y-2 sm:w-72">
          <div className="h-3.5 w-24 rounded-sm bg-secondary" />
          <div className="h-11 w-full rounded-sm bg-secondary" />
        </div>
      </div>

      <div className="mt-8 space-y-8">
        {[2, 1, 1].map((rows, group) => (
          <div key={group}>
            <div className="h-5 w-40 rounded-sm bg-secondary" />
            <div className="mt-3 divide-y divide-border/70 rounded-lg border border-border/80 bg-card/40 shadow-xs">
              {Array.from({ length: rows }, (_, item) => (
                <div
                  className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  key={item}
                >
                  <div className="space-y-2">
                    <div className="h-5 w-48 rounded-sm bg-secondary" />
                    <div className="h-4 w-96 max-w-full rounded-sm bg-secondary" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-4 w-14 rounded-sm bg-secondary" />
                    <div className="h-9 w-24 rounded-sm bg-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
