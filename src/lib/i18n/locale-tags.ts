import type { Locale } from "./types";

const intlLocales = { es: "es-AR", en: "en-GB" } as const;
const openGraphLocales = { es: "es_AR", en: "en_US" } as const;

export function getIntlLocale(locale: Locale) {
  return intlLocales[locale];
}

export function getOpenGraphLocale(locale: Locale) {
  return openGraphLocales[locale];
}
