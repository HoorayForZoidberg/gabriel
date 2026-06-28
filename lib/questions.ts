import { prisma } from "./prisma";
import { shuffle, shuffleOptions } from "./shuffle";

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
): Promise<QuizSet | null> {
  const culture = await prisma.culture.findUnique({
    where: { slug: cultureSlug },
    include: { questions: true },
  });
  if (!culture) return null;

  const picked = shuffle(culture.questions).slice(0, count);
  const questions: QuizQuestion[] = picked.map((q) => {
    const { options, correctIndex } = shuffleOptions(q.options, q.correctIndex);
    return { id: q.id, text: q.text, options, correctIndex };
  });

  return {
    culture: { id: culture.id, name: culture.name, slug: culture.slug },
    questions,
  };
}
