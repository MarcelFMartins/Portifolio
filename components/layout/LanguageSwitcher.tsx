"use client";

import Link from "next/link";
import { LOCALE_KEY, localePath, locales, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Props = { lang: Locale; dict: Dictionary["language"]; hash?: string };

/** Stores a manual choice (cookie for the middleware, localStorage as a mirror) so detection never overrides it. */
function persist(locale: Locale) {
  document.cookie = `${LOCALE_KEY}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch {
    /* private mode */
  }
}

export default function LanguageSwitcher({ lang, dict, hash }: Props) {
  return (
    <div role="group" aria-label={dict.label} className="flex h-10 items-center rounded-full font-mono text-xs">
      {locales.map((locale, i) => {
        const current = locale === lang;
        return (
          <span key={locale} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="text-line-strong">
                |
              </span>
            )}
            {current ? (
              <span aria-current="true" className="flex h-10 items-center px-2.5 text-fg" lang={locale === "pt" ? "pt-BR" : "en"}>
                <span aria-hidden="true">{locale.toUpperCase()}</span>
                <span className="sr-only">{dict[locale]}</span>
              </span>
            ) : (
              <Link
                href={`${localePath(locale)}${hash ? `#${hash}` : ""}`}
                prefetch={false}
                scroll={false}
                hrefLang={locale === "pt" ? "pt-BR" : "en"}
                onClick={() => persist(locale)}
                className="flex h-10 items-center rounded-full px-2.5 text-fg-2 transition-colors hover:text-fg"
              >
                <span aria-hidden="true">{locale.toUpperCase()}</span>
                <span className="sr-only">
                  {dict.switchTo} {dict[locale]}
                </span>
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
