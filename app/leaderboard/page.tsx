"use client";

import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import type { CultureOption } from "@/components/CultureGrid";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

interface ResultRow {
  id: number;
  displayName: string;
  score: number;
  mode: string;
  createdAt: string;
  culture: { name: string; slug: string };
}

export default function LeaderboardPage() {
  const { t, locale } = useTranslation();
  const [cultures, setCultures] = useState<CultureOption[]>([]);
  const [filter, setFilter] = useState<string>(""); // "" = all
  const [rows, setRows] = useState<ResultRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/cultures?lang=${locale}`)
      .then((r) => r.json())
      .then(setCultures)
      .catch(() => {});
  }, [locale]);

  useEffect(() => {
    setLoading(true);
    const qs = filter
      ? `?culture=${filter}&limit=25&lang=${locale}`
      : `?limit=25&lang=${locale}`;
    fetch(`/api/results${qs}`)
      .then((r) => r.json())
      .then((data: ResultRow[]) => setRows(data))
      .catch(() => setRows([]))
      .finally(() => setLoading(false));
  }, [filter, locale]);

  const tabClass = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition ${
      active ? "bg-accent text-[#1a1205]" : "bg-card border border-card-border text-muted hover:text-foreground"
    }`;

  return (
    <>
      <Nav />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10">
        <h1 className="mb-6 text-3xl font-bold">{t("leaderboard.title")}</h1>

        <div className="mb-6 flex flex-wrap gap-2">
          <button type="button" className={tabClass(filter === "")} onClick={() => setFilter("")}>
            {t("leaderboard.all")}
          </button>
          {cultures.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={tabClass(filter === c.slug)}
              onClick={() => setFilter(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-muted">{t("leaderboard.loading")}</p>
        ) : rows.length === 0 ? (
          <p className="text-muted">{t("leaderboard.noScores")}</p>
        ) : (
          <ol className="flex flex-col gap-2">
            {rows.map((r, i) => (
              <li
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-card-border bg-card px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 text-center text-lg">
                    {["🥇", "🥈", "🥉"][i] ?? `${i + 1}.`}
                  </span>
                  <div>
                    <p className="font-medium">{r.displayName}</p>
                    <p className="text-xs text-muted">
                      {r.culture.name} ·{" "}
                      {r.mode === "multi" ? t("leaderboard.multiplayer") : t("leaderboard.solo")}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums font-semibold text-accent">{r.score}</span>
              </li>
            ))}
          </ol>
        )}
      </main>
    </>
  );
}
