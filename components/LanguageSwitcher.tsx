"use client";

import { LOCALES, isLocale } from "@/lib/i18n";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <label className="flex items-center gap-1.5">
      <span className="text-base" aria-hidden>
        🌐
      </span>
      <span className="sr-only">Language</span>
      <select
        value={locale}
        onChange={(e) => {
          if (isLocale(e.target.value)) setLocale(e.target.value);
        }}
        className="cursor-pointer rounded-md border border-card-border bg-card px-2 py-1 text-sm text-foreground outline-none transition hover:border-accent focus:border-accent"
      >
        {LOCALES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.flag} {l.code.toUpperCase()}
          </option>
        ))}
      </select>
    </label>
  );
}
