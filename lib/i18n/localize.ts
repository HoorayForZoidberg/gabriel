// Server-safe helpers for overlaying locale translations stored as JSON on the
// Culture/Question rows. No React here — usable from API routes and socket code.
import type { Locale } from "./types";

interface CultureTranslation {
  name?: string;
}
interface QuestionTranslation {
  text?: string;
  options?: string[];
}

/** Pick the localized culture name, falling back to the English `name`. */
export function localizeCultureName(
  name: string,
  translations: unknown,
  locale: Locale,
): string {
  if (locale === "en") return name;
  const t = (translations as Record<string, CultureTranslation> | null)?.[locale];
  return t?.name?.trim() ? t.name : name;
}

/** Pick localized question text/options, falling back to the English values. */
export function localizeQuestion(
  text: string,
  options: string[],
  translations: unknown,
  locale: Locale,
): { text: string; options: string[] } {
  if (locale === "en") return { text, options };
  const t = (translations as Record<string, QuestionTranslation> | null)?.[locale];
  return {
    text: t?.text?.trim() ? t.text : text,
    options:
      Array.isArray(t?.options) && t.options.length === options.length
        ? t.options
        : options,
  };
}
