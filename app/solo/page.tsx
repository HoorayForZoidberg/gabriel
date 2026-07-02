"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { QuestionCard } from "@/components/QuestionCard";
import { Timer } from "@/components/Timer";
import { CultureGrid, type CultureOption } from "@/components/CultureGrid";
import { useDisplayName } from "@/lib/useDisplayName";
import { useTranslation } from "@/lib/i18n/LanguageProvider";

const DURATION_MS = 15_000;
const REVEAL_MS = 2_200;
const BASE_POINTS = 1000;

interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

type Phase = "setup" | "playing" | "done";

export default function SoloPage() {
  const { t, locale } = useTranslation();
  const [cultures, setCultures] = useState<CultureOption[]>([]);
  const [slug, setSlug] = useState<string | null>(null);
  const [count, setCount] = useState(10);
  const [name, setName] = useDisplayName();

  const [phase, setPhase] = useState<Phase>("setup");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [endsAt, setEndsAt] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answeredRef = useRef(false);
  const autoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetch(`/api/cultures?lang=${locale}`)
      .then((r) => r.json())
      .then((data: CultureOption[]) => {
        setCultures(data);
        if (data.length) setSlug(data[0].slug);
      })
      .catch(() => setError(t("solo.couldNotLoad")));
  }, [locale, t]);

  const clearTimers = () => {
    if (autoRef.current) clearTimeout(autoRef.current);
    if (nextRef.current) clearTimeout(nextRef.current);
    autoRef.current = null;
    nextRef.current = null;
  };

  const finishQuiz = useCallback(
    (finalScore: number) => {
      setPhase("done");
      if (slug && name.trim()) {
        fetch("/api/results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            displayName: name.trim(),
            cultureSlug: slug,
            score: finalScore,
            mode: "solo",
          }),
        }).catch(() => {});
      }
    },
    [slug, name],
  );

  const goNext = useCallback(() => {
    setQIndex((i) => {
      const next = i + 1;
      if (next >= questions.length) {
        // finishQuiz reads the latest score via the functional update below.
        setScore((s) => {
          finishQuiz(s);
          return s;
        });
        return i;
      }
      return next;
    });
  }, [questions.length, finishQuiz]);

  const reveal = useCallback(
    (choice: number | null) => {
      if (answeredRef.current) return;
      answeredRef.current = true;
      if (autoRef.current) clearTimeout(autoRef.current);

      const q = questions[qIndex];
      const correct = choice !== null && choice === q.correctIndex;
      if (correct) {
        const elapsed = DURATION_MS - Math.max(0, endsAt - Date.now());
        const frac = Math.min(1, Math.max(0, elapsed / DURATION_MS));
        const points = Math.round(BASE_POINTS * (1 - 0.5 * frac));
        setScore((s) => s + points);
        setCorrectCount((c) => c + 1);
      }
      setSelected(choice);
      setRevealed(true);
      nextRef.current = setTimeout(goNext, REVEAL_MS);
    },
    [questions, qIndex, endsAt, goNext],
  );

  // Start each question: reset state + arm the auto-reveal timeout.
  useEffect(() => {
    if (phase !== "playing" || questions.length === 0) return;
    answeredRef.current = false;
    setSelected(null);
    setRevealed(false);
    const newEndsAt = Date.now() + DURATION_MS;
    setEndsAt(newEndsAt);
    autoRef.current = setTimeout(() => reveal(null), DURATION_MS);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, qIndex, questions]);

  async function startGame() {
    if (!slug) return;
    if (!name.trim()) {
      setError(t("solo.enterNameFirst"));
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/quiz?culture=${slug}&count=${count}&lang=${locale}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setQuestions(data.questions);
      setQIndex(0);
      setScore(0);
      setCorrectCount(0);
      setPhase("playing");
    } catch {
      setError(t("solo.couldNotStart"));
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    clearTimers();
    setPhase("setup");
  }

  const currentCulture = cultures.find((c) => c.slug === slug);

  return (
    <>
      <Nav />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10">
        {phase === "setup" && (
          <section>
            <h1 className="mb-6 text-3xl font-bold">{t("solo.title")}</h1>

            <label className="mb-2 block text-sm font-medium text-muted">
              {t("solo.yourName")}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("solo.namePlaceholder")}
              maxLength={24}
              className="mb-6 w-full rounded-xl border border-card-border bg-card px-4 py-3 outline-none focus:border-accent"
            />

            <label className="mb-2 block text-sm font-medium text-muted">
              {t("solo.chooseMythology")}
            </label>
            <CultureGrid cultures={cultures} value={slug} onChange={setSlug} />

            <label className="mb-2 mt-6 block text-sm font-medium text-muted">
              {t("solo.numberOfQuestions")} <span className="text-foreground">{count}</span>
            </label>
            <input
              type="range"
              min={5}
              max={Math.min(15, currentCulture?.questionCount ?? 15)}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />

            {error && <p className="mt-4 text-sm text-rose-400">{error}</p>}

            <button
              type="button"
              onClick={startGame}
              disabled={loading || !slug}
              className="mt-8 w-full rounded-xl bg-accent px-6 py-3 text-lg font-bold text-[#1a1205] transition hover:brightness-110 disabled:opacity-50"
            >
              {loading ? t("common.loading") : t("solo.startQuiz")}
            </button>
          </section>
        )}

        {phase === "playing" && questions[qIndex] && (
          <section>
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-muted">
                {t("common.cultureMythology", { name: currentCulture?.name ?? "" })}
              </span>
              <span className="font-semibold text-accent">
                {t("solo.score")} {score}
              </span>
            </div>
            <div className="mb-6">
              <Timer endsAt={endsAt} durationMs={DURATION_MS} />
            </div>
            <QuestionCard
              text={questions[qIndex].text}
              options={questions[qIndex].options}
              index={qIndex}
              total={questions.length}
              selectedIndex={selected}
              correctIndex={revealed ? questions[qIndex].correctIndex : null}
              disabled={revealed}
              onSelect={reveal}
            />
          </section>
        )}

        {phase === "done" && (
          <section className="text-center">
            <h1 className="mb-2 text-3xl font-bold">{t("solo.complete")}</h1>
            <p className="text-muted">
              {t("common.cultureMythology", { name: currentCulture?.name ?? "" })} —{" "}
              {t("solo.correctCount", { correct: correctCount, total: questions.length })}
            </p>
            <div className="my-8 text-6xl font-extrabold text-accent">{score}</div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={reset}
                className="rounded-xl bg-accent px-6 py-3 font-bold text-[#1a1205] transition hover:brightness-110"
              >
                {t("solo.playAgain")}
              </button>
              <Link
                href="/leaderboard"
                className="rounded-xl border border-card-border bg-card px-6 py-3 font-semibold transition hover:border-accent"
              >
                {t("solo.viewLeaderboard")}
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
