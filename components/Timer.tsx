"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

export function Timer({ endsAt, durationMs }: { endsAt: number; durationMs: number }) {
  const { t } = useTranslation();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, endsAt - now);
  const frac = durationMs > 0 ? Math.max(0, Math.min(1, remaining / durationMs)) : 0;
  const seconds = Math.ceil(remaining / 1000);

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-sm text-muted">
        <span>{t("timer.timeLeft")}</span>
        <span className="tabular-nums">{seconds}s</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-card-border">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-100 ease-linear"
          style={{ width: `${frac * 100}%` }}
        />
      </div>
    </div>
  );
}
