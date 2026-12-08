import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Database,
  KeyRound,
  LockKeyhole,
  NotebookPen,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import scheduleScreenshot from "../../docs/screenshots/schedule.webp";
import { AppointmentStatusBadge } from "@/components/appointment-status-badge";
import { DmsLogo } from "@/components/dms-logo";
import { StudioControls } from "@/components/studio-controls";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getOpenGraphLocale } from "@/lib/i18n/locale-tags";
import { getServerTranslations } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getServerTranslations();

  return {
    title: { absolute: t.landing.metaTitle },
    description: t.landing.metaDescription,
    alternates: { canonical: "/" },
    openGraph: {
      description: t.landing.metaDescription,
      locale: getOpenGraphLocale(locale),
      siteName: "DMS",
      title: t.landing.metaTitle,
      type: "website",
      url: "/",
    },
  };
}

const engineeringSignalIcons = [
  CalendarDays,
  Database,
  ShieldCheck,
  LockKeyhole,
];

export default async function Home() {
  const { t } = await getServerTranslations();
  const landing = t.landing;

  return (
    <main className="min-h-screen bg-background">
      {/* Studio Navigation Header */}
      <header className="sticky top-0 z-20 border-b border-border/80 bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link
              className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
              href="/"
            >
              <DmsLogo className="size-8 sm:size-9" />
              <div>
                <span className="block text-sm font-semibold tracking-tight text-foreground leading-none">
                  DMS
                </span>
                <span className="mt-1 block text-[10px] font-medium uppercase tracking-wider text-muted-foreground leading-none">
                  Atelier Dental
                </span>
              </div>
            </Link>

            <nav
              aria-label={t.landing.header.sectionsNavLabel}
              className="hidden items-center gap-6 text-xs font-medium text-muted-foreground md:flex"
            >
              <a
                className="transition-colors hover:text-foreground"
                href="#workflow-title"
              >
                {landing.navWorkflow}
              </a>
              <a
                className="transition-colors hover:text-foreground"
                href="#engineering-signals-title"
              >
                {landing.navArchitecture}
              </a>
              <a
                className="transition-colors hover:text-foreground"
                href="#manifesto"
              >
                {landing.navPhilosophy}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <StudioControls />

            <span className="hidden items-center gap-2 rounded-full border border-border/80 bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground shadow-2xs md:inline-flex">
              <span className="font-semibold tracking-tight text-foreground">
                {t.landing.header.spaceLabel}
              </span>
              <span aria-hidden className="text-border">
                ·
              </span>
              <span>{t.landing.header.environmentLabel}</span>
            </span>
            <Button asChild size="sm">
              <Link href="/demo/access">{landing.enterDemo}</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        aria-labelledby="hero-title"
        className="relative mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8 lg:pt-28 lg:pb-36"
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
        >
          <div className="h-[32rem] w-[56rem] rounded-full bg-gradient-to-b from-primary/[0.05] to-transparent blur-3xl" />
        </div>

        {/* Hero Header Area: Centered, Prestigious, Airy */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-4 py-1.5 shadow-2xs backdrop-blur-xs ring-1 ring-black/[0.03]">
            <span className="size-2 rounded-full bg-accent ring-2 ring-accent/25" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Atelier Dental
            </span>
            <span aria-hidden className="text-border">
              /
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {t.landing.hero.operatoryLabel}
            </span>
            <span aria-hidden className="text-border">
              ·
            </span>
            <span className="text-[11px] font-medium text-muted-foreground hidden sm:inline">
              {t.landing.hero.weekRange}
            </span>
          </div>

          <h1
            className="mt-8 text-5xl font-semibold tracking-[-0.055em] text-foreground sm:text-6xl sm:leading-[1.05] lg:text-7xl"
            id="hero-title"
          >
            {landing.heroTitle}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-8">
            {landing.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Button
              asChild
              className="h-12 px-7 text-sm font-semibold shadow-xs"
              size="lg"
            >
              <Link href="/demo/access">
                {landing.openDemoCta}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck
                aria-hidden
                className="size-4 text-accent shrink-0"
              />
              <span className="font-medium">{t.landing.hero.accessNote}</span>
            </div>
          </div>
        </div>

        {/* The Dynamic Studio Stage Frame with Layered Floating Cards */}
        <div className="relative mx-auto mt-14 max-w-6xl sm:mt-18 lg:mt-20">
          {/* Main Stage Window Frame */}
          <figure className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border/90 bg-surface/90 shadow-[0_32px_80px_-16px_rgb(23_23_21_/_0.12)] ring-1 ring-black/[0.04]">
            {/* Precision macOS/Atelier Window Chrome */}
            <div className="flex items-center justify-between border-b border-border/70 bg-secondary/30 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="size-2.5 rounded-full border border-border bg-surface" />
                <span className="size-2.5 rounded-full border border-border bg-surface" />
                <span className="size-2.5 rounded-full border border-border bg-surface" />
                <div className="ml-2 flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground">
                    Atelier Dental
                  </span>
                  <span className="text-xs text-muted-foreground">
                    · {t.landing.hero.scheduleLabel}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 border border-border/70 text-[11px] font-medium">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {t.landing.hero.scheduleMeta}
                </span>
              </div>
            </div>

            {/* Embedded Live Preview Image */}
            <div className="relative p-2 sm:p-3 bg-secondary/10">
              <Image
                alt={t.landing.hero.screenshotAlt}
                className="aspect-[16/10] w-full rounded-[var(--radius-lg)] border border-border/80 object-cover object-left-top shadow-inner"
                priority
                sizes="(min-width: 1280px) 1152px, (min-width: 1024px) 90vw, 100vw"
                src={scheduleScreenshot}
              />
            </div>

            {/* Stage Footer Status Strip */}
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/60 bg-surface/90 px-4 py-3 text-xs text-muted-foreground sm:px-5">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <CalendarDays
                  aria-hidden
                  className="size-3.5 text-muted-foreground"
                />
                <span>{t.landing.hero.screenshotCaption}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">
                  {t.landing.hero.workspaceLabel}
                </span>
                <span className="hidden md:inline-flex rounded-full border border-border/70 bg-secondary/50 px-2.5 py-0.5 text-[10px] font-medium text-foreground/80">
                  {t.landing.hero.continuityLabel}
                </span>
              </div>
            </figcaption>
          </figure>

          {/* Floating Live Card: Up Next (Top Right) */}
          <div className="pointer-events-none hidden md:flex absolute -top-5 -right-3 lg:-right-5 z-10 items-center gap-3 rounded-[var(--radius-lg)] border border-border/80 bg-surface/95 p-3.5 shadow-raised backdrop-blur-md">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-semibold text-foreground/80">
              <span>ER</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">
                  Elena Rostova
                </span>
                <AppointmentStatusBadge status="CONFIRMED" />
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {t.landing.hero.appointmentSample}
              </p>
            </div>
          </div>

          {/* Floating Live Card: Shift Handover (Bottom Left) */}
          <div className="pointer-events-none hidden md:flex absolute -bottom-5 -left-3 lg:-left-5 z-10 items-center gap-3 rounded-[var(--radius-lg)] border border-border/80 bg-surface/95 p-3.5 shadow-raised backdrop-blur-md">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-semibold text-foreground/80">
              <NotebookPen aria-hidden className="size-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {t.landing.hero.handoverNoteLabel}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {t.landing.hero.handoverNoteTime}
                </span>
              </div>
              <p className="text-xs text-muted-foreground max-w-xs truncate">
                {t.landing.hero.handoverNoteBody}
              </p>
            </div>
          </div>
        </div>

        {/* Value Metrics Band Grounding Section 1 */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 border-t border-border/70 pt-10">
          <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/60 p-4 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              30m
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {t.landing.metrics.blocksLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t.landing.metrics.blocksDesc}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/60 p-4 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              0
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {t.landing.metrics.conflictsLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t.landing.metrics.conflictsDesc}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/60 p-4 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              100%
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {t.landing.metrics.contextLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t.landing.metrics.contextDesc}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/60 p-4 text-center">
            <p className="font-display text-2xl font-semibold text-foreground">
              {t.landing.metrics.rhythmValue}
            </p>
            <p className="mt-1 text-xs font-medium text-foreground">
              {t.landing.metrics.rhythmLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t.landing.metrics.rhythmDesc}
            </p>
          </div>
        </div>
      </section>

      {/* 1. The Clinical Day in Motion: 4-Pillar Bento Grid */}
      <section
        aria-labelledby="workflow-title"
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36 border-t border-border"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {landing.previewBadge}
          </p>
          <h2
            className="mt-3.5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl"
            id="workflow-title"
          >
            {landing.featuresHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {landing.featuresSubheading}
          </p>
        </div>

        {/* Expansive Bento Grid */}
        <div className="mt-14 sm:mt-18 grid gap-6 lg:grid-cols-12">
          {/* Bento Card 1: 5-Day Schedule Matrix */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-border/80 bg-gradient-to-br from-card via-card to-secondary/30 p-7 sm:p-9 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-sm lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground/75 shadow-2xs">
                  <CalendarDays aria-hidden className="size-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  01 · {t.landing.workflow.scheduleStep}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {landing.features.scheduleTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-xl">
                {landing.features.scheduleDesc}
              </p>
            </div>

            {/* Rich Visual Mockup Component */}
            <div className="mt-8 rounded-[var(--radius-lg)] border border-border/70 bg-surface/90 p-5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  <span className="text-xs font-semibold text-foreground">
                    {t.landing.workflow.scheduleOperatory}
                  </span>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {t.landing.workflow.scheduleDate}
                </span>
              </div>
              <div className="mt-4 rounded-[var(--radius-md)] border border-border/80 bg-secondary/30 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tabular-nums text-foreground">
                    09:30 – 10:15
                  </span>
                  <AppointmentStatusBadge status="CONFIRMED" />
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {t.landing.workflow.scheduleAppointment}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t.landing.workflow.scheduleDuration}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                <span>{t.landing.workflow.scheduleCoordination}</span>
                <span className="font-mono text-foreground font-medium">
                  {t.landing.workflow.scheduleResolution}
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 2: Living Patient Context */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-border/80 bg-gradient-to-br from-card via-card to-secondary/30 p-7 sm:p-9 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-sm lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground/75 shadow-2xs">
                  <UsersRound aria-hidden className="size-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  02 · {t.landing.workflow.patientsStep}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {landing.features.integrityTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {landing.features.integrityDesc}
              </p>
            </div>

            {/* Rich Visual Mockup Component */}
            <div className="mt-8 rounded-[var(--radius-lg)] border border-border/70 bg-surface/90 p-5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-xs font-semibold text-foreground/80"
                >
                  SR
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    Sofia Rossi
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {t.landing.workflow.patientsRecord}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-border/60">
                <Badge
                  className="gap-1.5 border-border/80 bg-secondary/50 text-xs font-medium text-foreground/80"
                  variant="outline"
                >
                  <span className="size-1.5 rounded-full bg-warning" />
                  {t.landing.workflow.patientsAllergy}
                </Badge>
                <Badge className="text-xs font-medium" variant="secondary">
                  {t.landing.workflow.patientsPreference}
                </Badge>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                <span>{t.landing.workflow.patientsTimeline}</span>
                <span className="text-foreground/80 font-medium">
                  {t.landing.workflow.patientsHistory}
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Clinical Treatment Catalog */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-border/80 bg-gradient-to-br from-card via-card to-secondary/30 p-7 sm:p-9 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-sm lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground/75 shadow-2xs">
                  <ClipboardList aria-hidden className="size-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  03 · {t.landing.workflow.protocolsStep}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {landing.features.accessibleTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {landing.features.accessibleDesc}
              </p>
            </div>

            {/* Rich Visual Mockup Component */}
            <div className="mt-8 rounded-[var(--radius-lg)] border border-border/70 bg-surface/90 p-5 shadow-xs backdrop-blur-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.landing.workflow.protocolsName}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t.landing.workflow.protocolsCategory}
                  </p>
                </div>
                <Badge
                  className="gap-1.5 text-xs font-medium tabular-nums shrink-0"
                  variant="outline"
                >
                  <Clock3
                    aria-hidden
                    className="size-3 text-muted-foreground"
                  />
                  45 min
                </Badge>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 text-xs font-medium text-muted-foreground flex items-center gap-1">
                <span>{t.landing.workflow.protocolsPreload}</span>
                <ArrowRight aria-hidden className="size-3 text-foreground/60" />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                <span>{t.landing.workflow.protocolsStandard}</span>
                <span className="font-mono text-foreground font-medium">
                  8 procedimientos catalogados
                </span>
              </div>
            </div>
          </div>

          {/* Bento Card 4: Shift-Handover Notes */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-border/80 bg-gradient-to-br from-card via-card to-secondary/30 p-7 sm:p-9 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:shadow-sm lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground/75 shadow-2xs">
                  <NotebookPen aria-hidden className="size-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  04 · {t.landing.workflow.handoverStep}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {landing.features.protectedTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-xl">
                {landing.features.protectedDesc}
              </p>
            </div>

            {/* Rich Visual Mockup Component */}
            <div className="mt-8 rounded-[var(--radius-lg)] border border-border/70 bg-surface/90 p-5 shadow-xs backdrop-blur-xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">
                  {t.landing.workflow.handoverPatient}
                </span>
                <time className="text-xs text-muted-foreground">
                  {t.landing.workflow.handoverTime}
                </time>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                {t.landing.workflow.handoverBody}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                <span className="text-[11px]">
                  {t.landing.workflow.handoverAuthor}
                </span>
                <span className="text-[11px] font-medium text-foreground/70 flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-foreground/40" />
                  {t.landing.workflow.handoverVerified}
                </span>
              </div>
            </div>
          </div>

          {/* Operational Continuity Rail (Spans all 12 columns) */}
          <div className="lg:col-span-12 rounded-[var(--radius-xl)] border border-border/70 bg-surface/60 p-6 sm:p-8 backdrop-blur-xs">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-5">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {t.landing.journey.title}
                </h3>
              </div>
              <span className="text-xs text-muted-foreground font-medium">
                {t.landing.journey.summary}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <span className="flex size-5 items-center justify-center rounded-full border border-border/70 bg-secondary/80 font-mono text-[10px] text-foreground/80">
                    1
                  </span>
                  <span>{t.landing.journey.receptionTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t.landing.journey.receptionDesc}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <span className="flex size-5 items-center justify-center rounded-full border border-border/70 bg-secondary/80 font-mono text-[10px] text-foreground/80">
                    2
                  </span>
                  <span>{t.landing.journey.operatoryTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t.landing.journey.operatoryDesc}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <span className="flex size-5 items-center justify-center rounded-full border border-border/70 bg-secondary/80 font-mono text-[10px] text-foreground/80">
                    3
                  </span>
                  <span>{t.landing.journey.protocolTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t.landing.journey.protocolDesc}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-border/60 bg-surface/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <span className="flex size-5 items-center justify-center rounded-full border border-border/70 bg-secondary/80 font-mono text-[10px] text-foreground/80">
                    4
                  </span>
                  <span>{t.landing.journey.handoverTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t.landing.journey.handoverDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Engineering Signals: Enterprise Reliability */}
      <section
        aria-labelledby="engineering-signals-title"
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36 border-t border-border"
      >
        <div className="flex flex-col gap-2 border-b border-border pb-6 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2
              className="text-xs font-semibold uppercase tracking-wider text-accent"
              id="engineering-signals-title"
            >
              {landing.architectureLabel}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {landing.architectureDescription}
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {landing.professionalStandards}
          </span>
        </div>

        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {landing.engineeringSignals.map(
            ({ badge, description, label, spec }, index) => {
              const Icon = engineeringSignalIcons[index];

              return (
                <li
                  className="group relative flex flex-col justify-between rounded-[var(--radius-xl)] border border-border/80 bg-surface/70 p-6 sm:p-7 shadow-xs transition-all duration-200 hover:border-foreground/20 hover:bg-surface/90"
                  key={label}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface shadow-xs">
                        <Icon
                          aria-hidden
                          className="size-5 text-foreground/80"
                        />
                      </div>
                      <Badge
                        className="border-border/80 bg-secondary/50 text-[11px] font-medium text-foreground/85"
                        variant="outline"
                      >
                        {badge}
                      </Badge>
                    </div>
                    <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                      {label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                      {description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border/60 pt-4">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {spec}
                    </span>
                  </div>
                </li>
              );
            },
          )}
        </ul>

        {/* Engineering Architecture Guarantee Strip */}
        <div className="mt-10 rounded-[var(--radius-lg)] border border-border/70 bg-surface/50 p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Next.js 16 App Router
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {t.landing.engineering.serverComponents}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">
                Tailwind CSS v4
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {t.landing.engineering.designTokens}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {t.landing.engineering.typescriptLabel}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {t.landing.engineering.schemaValidation}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">
                Playwright E2E Suite
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {t.landing.engineering.responsiveCoverage}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Domain Integrity Manifesto */}
      <section
        aria-label={`${landing.manifestoLabel} y ${landing.philosophyLabel}`}
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36 border-t border-border"
        id="manifesto"
      >
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface px-3.5 py-1 text-xs font-medium text-accent shadow-2xs">
            <span className="font-semibold">{landing.manifestoLabel}</span>
            <span aria-hidden className="text-border">
              ·
            </span>
            <span className="text-muted-foreground">
              {landing.philosophyLabel}
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
            {landing.manifestoTitle}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            {landing.manifestoDescription}
          </p>
        </div>

        {/* Centerpiece Quote Card */}
        <div className="mx-auto mt-12 max-w-4xl rounded-[var(--radius-xl)] border border-border/80 bg-surface/80 p-8 sm:p-14 shadow-xs">
          <blockquote className="text-xl font-medium tracking-[-0.03em] text-foreground sm:text-2xl sm:leading-relaxed text-center">
            {t.landing.manifesto.quote}
          </blockquote>
          <div className="mt-8 flex flex-col items-center justify-center border-t border-border/70 pt-6 text-center">
            <p className="text-sm font-semibold text-foreground">
              {t.landing.manifesto.authorName}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.landing.manifesto.authorRole}
            </p>
            <span className="mt-2 rounded-full bg-secondary/80 px-3 py-1 font-mono text-[10px] text-muted-foreground">
              {t.landing.manifesto.standard}
            </span>
          </div>
        </div>

        {/* 3 Core Practice Tenets */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3">
          <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface/60 p-6 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              01 · {t.landing.manifesto.ergonomicsLabel}
            </p>
            <h3 className="mt-2 text-base font-semibold text-foreground">
              {t.landing.manifesto.ergonomicsTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {t.landing.manifesto.ergonomicsDesc}
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface/60 p-6 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              02 · {t.landing.manifesto.rhythmLabel}
            </p>
            <h3 className="mt-2 text-base font-semibold text-foreground">
              {t.landing.manifesto.rhythmTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {t.landing.manifesto.rhythmDesc}
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface/60 p-6 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              03 · {t.landing.manifesto.reliabilityLabel}
            </p>
            <h3 className="mt-2 text-base font-semibold text-foreground">
              {t.landing.manifesto.reliabilityTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {t.landing.manifesto.reliabilityDesc}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Demo Invitation with Instant Session Pass */}
      <section
        aria-labelledby="demo-invitation-title"
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36 border-t border-border"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="max-w-xl lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {landing.demoLabel}
            </p>
            <h2
              className="mt-3.5 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"
              id="demo-invitation-title"
            >
              {landing.demoTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {landing.demoDescription}
            </p>

            {/* Sandbox Features Checklist */}
            <div className="mt-6 space-y-2.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  aria-hidden
                  className="size-4 text-accent shrink-0"
                />
                <span>{t.landing.demo.scheduleItem}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2
                  aria-hidden
                  className="size-4 text-accent shrink-0"
                />
                <span>{t.landing.demo.patientsItem}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2
                  aria-hidden
                  className="size-4 text-accent shrink-0"
                />
                <span>{t.landing.demo.treatmentsItem}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2
                  aria-hidden
                  className="size-4 text-accent shrink-0"
                />
                <span>{t.landing.demo.notesItem}</span>
              </div>
            </div>

            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/demo/access">
                  {landing.openDemoCta}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-3.5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <ShieldCheck
                aria-hidden
                className="size-3.5 text-accent shrink-0"
              />
              <span>{t.landing.demo.sessionSummary}</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <div className="rounded-[var(--radius-lg)] border border-border/90 bg-surface p-7 shadow-xs ring-1 ring-black/[0.04]">
              <div className="flex items-start justify-between border-b border-border/80 pb-5">
                <div className="flex items-center gap-3">
                  <DmsLogo className="size-7" />
                  <div>
                    <p className="text-xs font-semibold tracking-tight text-foreground">
                      ATELIER DENTAL
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {t.landing.demo.passTitle}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    className="gap-1 border-border/80 bg-secondary/60 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground/80"
                    variant="outline"
                  >
                    <ShieldCheck aria-hidden className="size-3 text-accent" />
                    {t.landing.demo.passVerified}
                  </Badge>
                  <p className="mt-1 font-mono text-[9px] tracking-widest text-muted-foreground/80">
                    REF · AT-2026-OP
                  </p>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-muted-foreground">
                    {t.landing.demo.passRoleLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {t.landing.demo.passRoleValue}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-muted-foreground">
                    {t.landing.demo.passIdentityLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {t.landing.demo.passIdentityValue}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-muted-foreground">
                    {t.landing.demo.passDateLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-foreground">
                    {t.landing.demo.passDateValue}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-muted-foreground">
                    {t.landing.demo.passPrivacyLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {t.landing.demo.passPrivacyValue}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-dashed border-border/80 pt-5">
                <Button asChild className="w-full shadow-2xs" variant="outline">
                  <Link href="/demo/access">
                    <KeyRound aria-hidden className="size-3.5" />
                    {landing.openDemoCta}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </Button>
                <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground/80">
                  {t.landing.demo.passFootnote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Multi-Column Footer */}
      <footer className="border-t border-border bg-surface/40 pt-16 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 pb-12 lg:grid-cols-12 lg:gap-12">
            {/* Column 1: Brand & Practice Statement */}
            <div className="lg:col-span-4">
              <Link className="flex h-8 items-center gap-2.5" href="/">
                <DmsLogo className="size-8 shrink-0" />
                <span className="text-base font-semibold tracking-tight text-foreground">
                  DMS · Atelier Dental
                </span>
              </Link>
              <p className="mt-3.5 max-w-sm text-xs leading-6 text-muted-foreground">
                {t.landing.footer.description}
              </p>
              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <ShieldCheck
                  aria-hidden
                  className="size-3.5 text-accent shrink-0"
                />
                <span>{t.landing.footer.privacyNote}</span>
              </div>
            </div>

            {/* Navigation Lists: 3 Balanced, Aligned Columns */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
              {/* Column 2: Surfaces */}
              <div>
                <p className="flex h-8 items-center text-xs font-semibold uppercase tracking-wider text-foreground">
                  {t.landing.footer.viewsHeading}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      className="transition-colors hover:text-foreground"
                      href="/demo/schedule"
                    >
                      {t.landing.footer.viewsSchedule}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition-colors hover:text-foreground"
                      href="/demo/dashboard"
                    >
                      {t.landing.footer.viewsToday}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition-colors hover:text-foreground"
                      href="/demo/patients"
                    >
                      {t.landing.footer.viewsPatients}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition-colors hover:text-foreground"
                      href="/demo/treatments"
                    >
                      {t.landing.footer.viewsTreatments}
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="transition-colors hover:text-foreground"
                      href="/demo/notes"
                    >
                      {t.landing.footer.viewsNotes}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Systems & Standards */}
              <div>
                <p className="flex h-8 items-center text-xs font-semibold uppercase tracking-wider text-foreground">
                  {t.landing.footer.standardsHeading}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs text-muted-foreground">
                  <li>{t.landing.footer.standardsServerRendered}</li>
                  <li>{t.landing.footer.standardsNoOverlap}</li>
                  <li>{t.landing.footer.standardsFeedback}</li>
                  <li>{t.landing.footer.standardsIsolatedSessions}</li>
                  <li>{t.landing.footer.standardsAccessibility}</li>
                </ul>
              </div>

              {/* Column 4: Direct Access */}
              <div>
                <p className="flex h-8 items-center text-xs font-semibold uppercase tracking-wider text-foreground">
                  {t.landing.footer.evaluationHeading}
                </p>
                <ul className="mt-3.5 space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-accent"
                      href="/demo/access"
                    >
                      {landing.openDemoCta}
                      <ArrowRight aria-hidden className="size-3" />
                    </Link>
                  </li>
                  <li>{t.landing.footer.evaluationNoSignUp}</li>
                  <li>{t.landing.footer.evaluationReset}</li>
                  <li>{t.landing.footer.evaluationNoRealData}</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom copyright bar */}
          <div className="flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>{t.landing.footer.copyright}</p>
            <div className="flex items-center gap-4 text-[11px] font-mono sm:gap-6">
              <span>{t.landing.footer.engineeringLabel}</span>
              <span aria-hidden className="text-border">
                ·
              </span>
              <span>{t.landing.footer.systemsDesignLabel}</span>
              <span aria-hidden className="text-border">
                ·
              </span>
              <span>Atelier 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
