"use client";

import { RefreshCw } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

type WorkspaceErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function WorkspaceError({ retry }: WorkspaceErrorProps) {
  const { t } = useI18n();
  const copy = t.workspaceShell.error;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
      <section
        aria-labelledby="workspace-error-title"
        className="max-w-lg border-y border-border py-10"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Atelier Dental
        </p>
        <h1
          className="mt-3 text-3xl font-semibold tracking-title"
          id="workspace-error-title"
        >
          {copy.title}
        </h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          {copy.description}
        </p>
        <Button className="mt-6" onClick={retry} variant="outline">
          <RefreshCw aria-hidden className="size-4" />
          {copy.retry}
        </Button>
      </section>
    </main>
  );
}
