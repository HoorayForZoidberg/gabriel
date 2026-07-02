/** A question's text + answer choices in one language. */
export interface LocalizedQuestion {
  text: string;
  /** Same order/length as the English `options` so `correctIndex` stays valid. */
  options: [string, string, string, string];
}

export interface SeedQuestion {
  text: string;
  /** Exactly four answer choices. */
  options: [string, string, string, string];
  /** Index (0-3) of the correct choice in `options`. */
  correctIndex: 0 | 1 | 2 | 3;
  difficulty?: "easy" | "medium" | "hard";
  /** Non-English versions; option order must match `options`. */
  translations?: {
    fr: LocalizedQuestion;
    es: LocalizedQuestion;
  };
}

export interface CultureSeed {
  name: string;
  slug: string;
  /** Non-English display names for the culture. */
  translations?: {
    fr: { name: string };
    es: { name: string };
  };
  questions: SeedQuestion[];
}
