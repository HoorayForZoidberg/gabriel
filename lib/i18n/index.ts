import type { Locale } from "./types";
import en, { type Messages } from "./en";
import fr from "./fr";
import es from "./es";

export type { Locale, Messages };
export type { TranslationVars } from "./types";

export const DEFAULT_LOCALE: Locale = "en";

export const dictionaries: Record<Locale, Messages> = { en, fr, es };

/** Locales offered in the language switcher, in display order. */
export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "fr" || value === "es";
}
