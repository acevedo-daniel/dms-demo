import { getServerTranslations } from "@/lib/i18n/server";

function PlaceholderRow({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid animate-pulse gap-3 py-4 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:items-center">
      <div className="h-4 w-12 rounded-sm bg-secondary/80" />
      <div className="space-y-2">
        <div className="h-4 w-32 rounded-sm bg-secondary/80" />
        <div className="h-3 w-44 rounded-sm bg-secondary/60" />
      </div>
      {compact ? null : (
        <div className="h-6 w-20 rounded-full bg-secondary/70" />
      )}
    </div>
  );
}

export default async function DashboardLoading() {
  const { t } = await getServerTranslations();

  return (
    <main
      aria-busy="true"
      aria-label={t.dashboard.loadingLabel}
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="animate-pulse border-b border-border/80 pb-8">
        <div className="h-3 w-32 rounded-sm bg-secondary/80" />
        <div className="mt-4 h-9 w-36 rounded-sm bg-secondary/80" />
        <div className="mt-3 h-4 w-52 rounded-sm bg-secondary/60" />
      </div>

      <div className="mt-6 grid animate-pulse grid-cols-1 divide-y divide-border/60 rounded-lg border border-border/80 bg-card/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[0, 1, 2].map((item) => (
          <div className="space-y-2 p-4 sm:p-5" key={item}>
            <div className="h-3 w-28 rounded-sm bg-secondary/80" />
            <div className="h-6 w-36 rounded-sm bg-secondary/80" />
            <div className="h-3 w-40 rounded-sm bg-secondary/60" />
          </div>
        ))}
      </div>

      <section className="pt-8">
        <div className="animate-pulse rounded-xl border border-border/80 bg-card/40 p-6 sm:p-7">
          <div className="h-3 w-20 rounded-sm bg-secondary/80" />
          <div className="mt-4 flex items-center gap-3">
            <div className="h-7 w-20 rounded-sm bg-secondary/80" />
            <div className="size-7 rounded-full bg-secondary/70" />
            <div className="h-6 w-36 rounded-sm bg-secondary/80" />
          </div>
          <div className="mt-3 h-4 w-48 rounded-sm bg-secondary/60" />
        </div>
      </section>

      <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(18rem,.8fr)]">
        <section>
          <div className="flex items-center justify-between border-b border-border/80 pb-4">
            <div className="h-5 w-32 rounded-sm bg-secondary/80" />
            <div className="h-5 w-16 rounded-full bg-secondary/70" />
          </div>
          <div className="mt-4 divide-y divide-border/60 border-y border-border/80">
            <PlaceholderRow />
            <PlaceholderRow />
            <PlaceholderRow />
          </div>
        </section>

        <section className="rounded-xl border border-border/80 bg-card/40 p-5 sm:p-6">
          <div className="border-b border-border/60 pb-3">
            <div className="h-3 w-24 rounded-sm bg-secondary/80" />
            <div className="mt-2 h-5 w-28 rounded-sm bg-secondary/80" />
          </div>
          <div className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="h-4 w-28 rounded-sm bg-secondary/80" />
              <div className="h-3 w-36 rounded-sm bg-secondary/60" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-32 rounded-sm bg-secondary/80" />
              <div className="h-3 w-40 rounded-sm bg-secondary/60" />
            </div>
          </div>
        </section>
      </div>

      <section className="mt-14 border-t border-border/80 pt-10">
        <div className="flex items-center justify-between">
          <div className="h-5 w-28 rounded-sm bg-secondary/80" />
          <div className="h-7 w-20 rounded-sm bg-secondary/70" />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-48 rounded-xl border border-border/80 bg-card/40" />
          <div className="h-48 rounded-xl border border-border/80 bg-card/40" />
          <div className="h-48 rounded-xl border border-border/80 bg-card/40" />
        </div>
      </section>
    </main>
  );
}
