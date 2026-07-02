"use client";

import type { ScoreEntry } from "@/lib/types";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

const MEDALS = ["🥇", "🥈", "🥉"];

export function Scoreboard({
  entries,
  highlightId,
  showDelta,
}: {
  entries: ScoreEntry[];
  highlightId?: string;
  showDelta?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <ol className="flex flex-col gap-2">
      {entries.map((e, i) => {
        const mine = highlightId && e.id === highlightId;
        return (
          <li
            key={e.id}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
              mine
                ? "border-accent bg-accent/10"
                : "border-card-border bg-card"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-7 text-center text-lg">{MEDALS[i] ?? `${i + 1}.`}</span>
              <span className="font-medium">
                {e.name}
                {mine ? ` (${t("common.you")})` : ""}
              </span>
              {showDelta && e.lastPoints > 0 && (
                <span className="text-sm font-semibold text-emerald-400">
                  +{e.lastPoints}
                </span>
              )}
            </div>
            <span className="tabular-nums font-semibold text-accent">{e.score}</span>
          </li>
        );
      })}
    </ol>
  );
}
