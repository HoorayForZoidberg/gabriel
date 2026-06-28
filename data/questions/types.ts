export interface SeedQuestion {
  text: string;
  /** Exactly four answer choices. */
  options: [string, string, string, string];
  /** Index (0-3) of the correct choice in `options`. */
  correctIndex: 0 | 1 | 2 | 3;
  difficulty?: "easy" | "medium" | "hard";
}

export interface CultureSeed {
  name: string;
  slug: string;
  questions: SeedQuestion[];
}
