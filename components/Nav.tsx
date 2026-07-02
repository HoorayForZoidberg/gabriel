"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

export function Nav() {
  const { t } = useTranslation();

  return (
    <header className="border-b border-card-border/60">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="text-2xl">🏛️</span>
          <span>
            Gabriel<span className="text-accent">.</span>
          </span>
        </Link>
        <div className="flex items-center gap-4 text-sm text-muted">
          <Link href="/solo" className="transition hover:text-foreground">
            {t("nav.solo")}
          </Link>
          <Link href="/play" className="transition hover:text-foreground">
            {t("nav.play")}
          </Link>
          <Link href="/leaderboard" className="transition hover:text-foreground">
            {t("nav.leaderboard")}
          </Link>
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
