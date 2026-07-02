"use client";

import { useTranslation } from "@/lib/i18n/LanguageProvider";

// Kahoot-style option colors.
const OPTION_STYLES = [
  "bg-rose-600/90 hover:bg-rose-500",
  "bg-sky-600/90 hover:bg-sky-500",
  "bg-amber-600/90 hover:bg-amber-500",
  "bg-emerald-600/90 hover:bg-emerald-500",
];
const OPTION_SHAPES = ["▲", "◆", "●", "■"];

export function QuestionCard({
  text,
  options,
  index,
  total,
  onSelect,
  selectedIndex,
  correctIndex,
  disabled,
}: {
  text: string;
  options: string[];
  index: number; // 0-based
  total: number;
  onSelect?: (i: number) => void;
  selectedIndex?: number | null;
  correctIndex?: number | null; // when provided, the answer is revealed
  disabled?: boolean;
}) {
  const { t } = useTranslation();
  const revealed = correctIndex !== null && correctIndex !== undefined;

  return (
    <div className="w-full">
      <p className="mb-2 text-center text-sm font-medium uppercase tracking-wide text-muted">
        {t("question.progress", { index: index + 1, total })}
      </p>
      <h2 className="mb-6 text-center text-2xl font-semibold leading-snug sm:text-3xl">
        {text}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt, i) => {
          const isSelected = selectedIndex === i;
          const isCorrect = revealed && correctIndex === i;
          const isWrongPick = revealed && isSelected && correctIndex !== i;

          let stateClass = OPTION_STYLES[i % 4];
          if (revealed) {
            if (isCorrect) stateClass = "bg-emerald-500 ring-2 ring-emerald-300";
            else if (isWrongPick) stateClass = "bg-rose-700 ring-2 ring-rose-400";
            else stateClass = "bg-card-border opacity-50";
          } else if (isSelected) {
            stateClass = `${OPTION_STYLES[i % 4]} ring-2 ring-white`;
          }

          return (
            <button
              key={i}
              type="button"
              disabled={disabled || revealed}
              onClick={() => onSelect?.(i)}
              className={`flex items-center gap-3 rounded-xl px-5 py-4 text-left text-lg font-medium text-white shadow-md transition disabled:cursor-not-allowed ${stateClass}`}
            >
              <span className="text-xl opacity-90">{OPTION_SHAPES[i % 4]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
