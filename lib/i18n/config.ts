export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

/** Cookie + localStorage key that stores a manual language choice. */
export const LOCALE_KEY = "lang";

/** Localized value. Every piece of user-facing content is written in both languages. */
export type L<T = string> = Record<Locale, T>;

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/** Public path of each locale's home page. PT lives at the root, EN at /en. */
export const localePath = (locale: Locale) => (locale === "pt" ? "/" : "/en");

export const htmlLang: L = { pt: "pt-BR", en: "en" };
export const ogLocale: L = { pt: "pt_BR", en: "en_US" };

/**
 * Detects the language from the browser's primary language (Accept-Language or
 * navigator.languages[0]). Only the primary tag counts: pt* → PT, en* → EN,
 * anything else falls back to PT-BR.
 */
export function detectLocale(primaryTag: string | null | undefined): Locale {
  const tag = (primaryTag ?? "").trim().toLowerCase();
  if (tag.startsWith("en")) return "en";
  return defaultLocale;
}

/** First language tag of an Accept-Language header ("en-US,en;q=0.9" → "en-US"). */
export function primaryFromAcceptLanguage(header: string | null): string | null {
  if (!header) return null;
  const first = header.split(",")[0]?.split(";")[0]?.trim();
  return first || null;
}
