"use client";

import Link from "next/link";
import { Nav } from "@/components/Nav";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <Nav />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-16 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {t("home.kicker")}
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">
          {t("home.titlePre")} <span className="text-accent">{t("home.titleHighlight")}</span>
          {t("home.titlePost")}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{t("home.subtitle")}</p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
          <Link
            href="/solo"
            className="group rounded-2xl border border-card-border bg-card p-6 text-left transition hover:border-accent"
          >
            <div className="mb-2 text-3xl">🧠</div>
            <h2 className="text-xl font-bold">{t("home.soloTitle")}</h2>
            <p className="mt-1 text-sm text-muted">{t("home.soloDesc")}</p>
            <span className="mt-3 inline-block text-sm font-semibold text-accent">
              {t("home.soloCta")}
            </span>
          </Link>

          <Link
            href="/play"
            className="group rounded-2xl border border-card-border bg-card p-6 text-left transition hover:border-accent"
          >
            <div className="mb-2 text-3xl">⚔️</div>
            <h2 className="text-xl font-bold">{t("home.playTitle")}</h2>
            <p className="mt-1 text-sm text-muted">{t("home.playDesc")}</p>
            <span className="mt-3 inline-block text-sm font-semibold text-accent">
              {t("home.playCta")}
            </span>
          </Link>
        </div>

        <Link
          href="/leaderboard"
          className="mt-6 text-sm text-muted underline-offset-4 transition hover:text-foreground hover:underline"
        >
          {t("home.leaderboardCta")}
        </Link>
      </main>
    </>
  );
}
