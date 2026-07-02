import { prisma } from "./prisma";
import { shuffle, shuffleOptions } from "./shuffle";
import { localizeCultureName, localizeQuestion } from "./i18n/localize";
import type { Locale } from "./i18n";

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface QuizSet {
  culture: { id: number; name: string; slug: string };
  questions: QuizQuestion[];
}

/**
 * Pick `count` random questions for a culture, with each question's options
 * shuffled. Returns null if the culture slug is unknown.
 */
export async function getRandomQuestions(
  cultureSlug: string,
  count: number,
  locale: Locale = "en",
): Promise<QuizSet | null> {
  const culture = await prisma.culture.findUnique({
    where: { slug: cultureSlug },
    include: { questions: true },
  });
  if (!culture) return null;

  const picked = shuffle(culture.questions).slice(0, count);
  const questions: QuizQuestion[] = picked.map((q) => {
    // Swap in the localized text/options before shuffling so correctIndex
    // still tracks the right (translated) choice.
    const localized = localizeQuestion(q.text, q.options, q.translations, locale);
    const { options, correctIndex } = shuffleOptions(localized.options, q.correctIndex);
    return { id: q.id, text: localized.text, options, correctIndex };
  });

  return {
    culture: {
      id: culture.id,
      name: localizeCultureName(culture.name, culture.translations, locale),
      slug: culture.slug,
    },
    questions,
  };
}
