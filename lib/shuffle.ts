/** Fisher-Yates shuffle returning a new array (does not mutate the input). */
export function shuffle<T>(input: readonly T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffle a question's options while keeping track of where the correct answer
 * lands. Used so the authored answer position never leaks a pattern.
 */
export function shuffleOptions(
  options: string[],
  correctIndex: number,
): { options: string[]; correctIndex: number } {
  const correctValue = options[correctIndex];
  const shuffled = shuffle(options);
  return { options: shuffled, correctIndex: shuffled.indexOf(correctValue) };
}
