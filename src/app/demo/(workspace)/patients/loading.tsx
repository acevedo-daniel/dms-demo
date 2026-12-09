import { getServerTranslations } from "@/lib/i18n/server";

export default async function PatientsLoading() {
  const { t } = await getServerTranslations();

  return (
    <main
      aria-busy="true"
      aria-label={t.patients.loadingLabel}
      className="mx-auto w-full max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-6 border-b border-border/70 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-3.5 w-44 rounded-sm bg-secondary" />
          <div className="mt-3 h-9 w-36 rounded-sm bg-secondary" />
          <div className="mt-2 h-4 w-80 max-w-full rounded-sm bg-secondary" />
        </div>
        <div className="h-10 w-36 rounded-sm bg-secondary" />
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-28 rounded-sm bg-secondary" />
            <div className="h-3.5 w-16 rounded-sm bg-secondary" />
          </div>
          <div className="h-11 w-full rounded-md bg-secondary" />
        </div>
        <div className="h-9 w-80 max-w-full rounded-full bg-secondary" />
      </div>

      <div className="mt-6 rounded-lg border border-border/80 bg-card/40 shadow-xs">
        <div className="hidden border-b border-border/80 px-6 py-3 sm:block">
          <div className="h-3.5 w-48 rounded-sm bg-secondary" />
        </div>
        <div className="divide-y divide-border/70">
          {[0, 1, 2, 3, 4].map((item) => (
            <div
              className="flex items-center gap-4 px-4 py-4 sm:px-6"
              key={item}
            >
              <div className="flex flex-1 items-center gap-3.5">
                <div className="size-10 shrink-0 rounded-full bg-secondary" />
                <div className="space-y-2">
                  <div className="h-4 w-36 rounded-sm bg-secondary" />
                  <div className="h-3 w-24 rounded-sm bg-secondary" />
                </div>
              </div>
              <div className="hidden h-4 w-32 rounded-sm bg-secondary sm:block" />
              <div className="hidden h-4 w-36 rounded-sm bg-secondary sm:block" />
              <div className="size-4 rounded-sm bg-secondary" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
