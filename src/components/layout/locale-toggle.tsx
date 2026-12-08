"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  LOCALE_COOKIE,
  LOCALE_LABELS,
  LOCALES,
  type Locale,
} from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";

/**
 * The language toggle.
 *
 * Language codes, not flags: a flag is a country, and a US flag for English
 * excludes every other English-speaking reader. Two letters, one border, and
 * the active one inverted to an ink fill.
 *
 * Choosing a language writes a cookie and asks the server to render again, so
 * the whole page, including the content from the database, arrives in that
 * language.
 */
export function LocaleToggle({ className }: { className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const { locale, t } = useLocale();
  const [requested, setRequested] = useState<Locale | null>(null);

  // The cookie is written in an effect rather than in the click handler: the
  // handler records the choice, and the effect is what puts it on the page.
  useEffect(() => {
    if (!requested || requested === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${requested}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    startTransition(() => router.refresh());
  }, [requested, locale, router]);

  function choose(next: Locale) {
    if (next === locale) return;
    setRequested(next);
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border-strong bg-surface p-0.5",
        pending && "opacity-60",
        className,
      )}
    >
      {LOCALES.map((code) => {
        const active = code === locale;

        return (
          <button
            key={code}
            type="button"
            onClick={() => choose(code)}
            aria-pressed={active}
            aria-label={fill(t.nav.switchTo, { language: LOCALE_LABELS[code] })}
            lang={code}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-sm font-label text-xs font-medium tracking-[0.04em] transition-colors duration-150",
              active
                ? "bg-text text-on-primary"
                : "text-muted hover:text-text",
            )}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
