"use client";

import { useTranslation } from "@/lib/i18n/LanguageProvider";

export interface CultureOption {
  id: number;
  name: string;
  slug: string;
  questionCount: number;
}

const ICONS: Record<string, string> = {
  greek: "🏛️",
  norse: "⚡",
  egyptian: "🐍",
  hindu: "🕉️",
  celtic: "🍀",
  japanese: "⛩️",
};

export function CultureGrid({
  cultures,
  value,
  onChange,
}: {
  cultures: CultureOption[];
  value: string | null;
  onChange: (slug: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cultures.map((c) => {
        const selected = value === c.slug;
        return (
          <button
            key={c.slug}
            type="button"
            onClick={() => onChange(c.slug)}
            className={`flex flex-col items-center gap-1 rounded-xl border p-4 transition ${
              selected
                ? "border-accent bg-accent/10"
                : "border-card-border bg-card hover:border-accent/60"
            }`}
          >
            <span className="text-3xl">{ICONS[c.slug] ?? "✨"}</span>
            <span className="font-semibold">{c.name}</span>
            <span className="text-xs text-muted">
              {t("common.questionsCount", { count: c.questionCount })}
            </span>
          </button>
        );
      })}
    </div>
  );
}
