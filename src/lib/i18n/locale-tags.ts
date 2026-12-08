import type { Locale } from "./types";

const intlLocales = { es: "es-AR", en: "en-GB" } as const;
const scheduleIntlLocales = { es: "es-AR", en: "en-US" } as const;
const openGraphLocales = { es: "es_AR", en: "en_US" } as const;

export function getIntlLocale(locale: Locale) {
  return intlLocales[locale];
}

// Kept to preserve the schedule board's current output, which formats English
// dates as en-US while the rest of the workspace uses en-GB.
export function getScheduleIntlLocale(locale: Locale) {
  return scheduleIntlLocales[locale];
}

export function getOpenGraphLocale(locale: Locale) {
  return openGraphLocales[locale];
}
