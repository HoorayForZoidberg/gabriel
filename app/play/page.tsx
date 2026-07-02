"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { QuestionCard } from "@/components/QuestionCard";
import { Timer } from "@/components/Timer";
import { Scoreboard } from "@/components/Scoreboard";
import { CultureGrid, type CultureOption } from "@/components/CultureGrid";
import { useDisplayName } from "@/lib/useDisplayName";
import { useTranslation } from "@/lib/i18n/LanguageProvider";
import { getSocket } from "@/lib/socketClient";
import type {
  GameOverPayload,
  LobbyState,
  PublicQuestion,
  RevealPayload,
} from "@/lib/types";

type Phase = "menu" | "lobby" | "playing" | "reveal" | "over";

export default function PlayPage() {
  const { t, locale } = useTranslation();
  const [name, setName] = useDisplayName();
  const [myId, setMyId] = useState("");
  const [tab, setTab] = useState<"host" | "join">("host");

  const [cultures, setCultures] = useState<CultureOption[]>([]);
  const [slug, setSlug] = useState<string | null>(null);
  const [count, setCount] = useState(10);
  const [joinCode, setJoinCode] = useState("");

  const [phase, setPhase] = useState<Phase>("menu");
  const [lobby, setLobby] = useState<LobbyState | null>(null);
  const [question, setQuestion] = useState<PublicQuestion | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [reveal, setReveal] = useState<RevealPayload | null>(null);
  const [finalBoard, setFinalBoard] = useState<GameOverPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  const roomCodeRef = useRef("");

  useEffect(() => {
    fetch(`/api/cultures?lang=${locale}`)
      .then((r) => r.json())
      .then((data: CultureOption[]) => {
        setCultures(data);
        if (data.length) setSlug(data[0].slug);
      })
      .catch(() => {});
  }, [locale]);

  useEffect(() => {
    const socket = getSocket();
    const onConnect = () => setMyId(socket.id ?? "");
    if (socket.connected) setMyId(socket.id ?? "");

    socket.on("connect", onConnect);
    socket.on("lobby:update", (state: LobbyState) => {
      setLobby(state);
      roomCodeRef.current = state.roomCode;
    });
    socket.on("game:question", (q: PublicQuestion) => {
      setQuestion(q);
      setSelected(null);
      setReveal(null);
      setPhase("playing");
    });
    socket.on("game:reveal", (payload: RevealPayload) => {
      setReveal(payload);
      setPhase("reveal");
    });
    socket.on("game:over", (payload: GameOverPayload) => {
      setFinalBoard(payload);
      setPhase("over");
    });
    socket.on("game:error", ({ message }) => setError(message));

    return () => {
      socket.off("connect", onConnect);
      socket.off("lobby:update");
      socket.off("game:question");
      socket.off("game:reveal");
      socket.off("game:over");
      socket.off("game:error");
    };
  }, []);

  function hostGame() {
    if (!name.trim()) return setError(t("play.enterName"));
    if (!slug) return;
    setError(null);
    getSocket().emit(
      "host:create",
      { name: name.trim(), cultureSlug: slug, questionCount: count, locale },
      (res) => {
        if (!res.ok) return setError(res.error);
        roomCodeRef.current = res.roomCode;
        setLobby(res.lobby);
        setPhase("lobby");
      },
    );
  }

  function joinGame() {
    if (!name.trim()) return setError(t("play.enterName"));
    if (!joinCode.trim()) return setError(t("play.enterRoomCode"));
    setError(null);
    getSocket().emit(
      "player:join",
      { roomCode: joinCode.trim().toUpperCase(), name: name.trim() },
      (res) => {
        if (!res.ok) return setError(res.error);
        roomCodeRef.current = res.lobby.roomCode;
        setLobby(res.lobby);
        setPhase("lobby");
      },
    );
  }

  function startGame() {
    getSocket().emit("host:start", { roomCode: roomCodeRef.current });
  }

  function answer(i: number) {
    if (selected !== null) return;
    setSelected(i);
    getSocket().emit("player:answer", { roomCode: roomCodeRef.current, optionIndex: i });
  }

  const isHost = !!lobby && lobby.hostId === myId;
  const currentCulture = cultures.find((c) => c.slug === slug);

  return (
    <>
      <Nav />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-10">
        {error && (
          <div className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-sm text-rose-300">
            {error}
          </div>
        )}

        {phase === "menu" && (
          <section>
            <h1 className="mb-6 text-3xl font-bold">{t("play.title")}</h1>

            <label className="mb-2 block text-sm font-medium text-muted">
              {t("play.yourName")}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("play.namePlaceholder")}
              maxLength={24}
              className="mb-6 w-full rounded-xl border border-card-border bg-card px-4 py-3 outline-none focus:border-accent"
            />

            <div className="mb-6 flex gap-2">
              <button
                type="button"
                onClick={() => setTab("host")}
                className={`flex-1 rounded-xl px-4 py-2 font-semibold transition ${
                  tab === "host" ? "bg-accent text-[#1a1205]" : "bg-card border border-card-border text-muted"
                }`}
              >
                {t("play.hostTab")}
              </button>
              <button
                type="button"
                onClick={() => setTab("join")}
                className={`flex-1 rounded-xl px-4 py-2 font-semibold transition ${
                  tab === "join" ? "bg-accent text-[#1a1205]" : "bg-card border border-card-border text-muted"
                }`}
              >
                {t("play.joinTab")}
              </button>
            </div>

            {tab === "host" ? (
              <div>
                <label className="mb-2 block text-sm font-medium text-muted">
                  {t("play.chooseMythology")}
                </label>
                <CultureGrid cultures={cultures} value={slug} onChange={setSlug} />
                <label className="mb-2 mt-6 block text-sm font-medium text-muted">
                  {t("play.numberOfQuestions")} <span className="text-foreground">{count}</span>
                </label>
                <input
                  type="range"
                  min={5}
                  max={Math.min(15, currentCulture?.questionCount ?? 15)}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
                <button
                  type="button"
                  onClick={hostGame}
                  disabled={!slug}
                  className="mt-8 w-full rounded-xl bg-accent px-6 py-3 text-lg font-bold text-[#1a1205] transition hover:brightness-110 disabled:opacity-50"
                >
                  {t("play.createRoom")}
                </button>
              </div>
            ) : (
              <div>
                <label className="mb-2 block text-sm font-medium text-muted">
                  {t("play.roomCode")}
                </label>
                <input
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder={t("play.roomCodePlaceholder")}
                  maxLength={4}
                  className="mb-6 w-full rounded-xl border border-card-border bg-card px-4 py-3 text-center text-2xl font-bold tracking-[0.3em] uppercase outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={joinGame}
                  className="w-full rounded-xl bg-accent px-6 py-3 text-lg font-bold text-[#1a1205] transition hover:brightness-110"
                >
                  {t("play.joinRoom")}
                </button>
              </div>
            )}
          </section>
        )}

        {phase === "lobby" && lobby && (
          <section className="text-center">
            <h1 className="mb-2 text-2xl font-bold">
              {t("common.cultureMythology", { name: lobby.cultureName })}
            </h1>
            <p className="text-muted">{t("play.shareCode")}</p>
            <div className="my-4 text-6xl font-extrabold tracking-[0.3em] text-accent">
              {lobby.roomCode}
            </div>

            <p className="mb-3 text-sm font-medium text-muted">
              {t("play.players", { count: lobby.players.length })}
            </p>
            <ul className="mx-auto mb-8 flex max-w-xs flex-col gap-2">
              {lobby.players.map((p) => (
                <li
                  key={p.id}
                  className="rounded-lg border border-card-border bg-card px-4 py-2 font-medium"
                >
                  {p.name}
                  {p.id === lobby.hostId ? " 👑" : ""}
                  {p.id === myId ? ` (${t("common.you")})` : ""}
                </li>
              ))}
            </ul>

            {isHost ? (
              <button
                type="button"
                onClick={startGame}
                className="w-full rounded-xl bg-accent px-6 py-3 text-lg font-bold text-[#1a1205] transition hover:brightness-110"
              >
                {t("play.startGame", { count: lobby.questionCount })}
              </button>
            ) : (
              <p className="text-muted">{t("play.waitingHost")}</p>
            )}
          </section>
        )}

        {phase === "playing" && question && (
          <section>
            <div className="mb-6">
              <Timer endsAt={question.endsAt} durationMs={question.timeLimitMs} />
            </div>
            <QuestionCard
              text={question.text}
              options={question.options}
              index={question.index}
              total={question.total}
              selectedIndex={selected}
              correctIndex={null}
              disabled={selected !== null}
              onSelect={answer}
            />
            {selected !== null && (
              <p className="mt-6 text-center text-muted">{t("play.answerLocked")}</p>
            )}
          </section>
        )}

        {phase === "reveal" && question && reveal && (
          <section>
            <QuestionCard
              text={question.text}
              options={question.options}
              index={question.index}
              total={question.total}
              selectedIndex={selected}
              correctIndex={reveal.correctIndex}
              disabled
            />
            <div className="mt-8">
              <h3 className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-muted">
                {t("play.standings")}
              </h3>
              <Scoreboard entries={reveal.scoreboard} highlightId={myId} showDelta />
            </div>
          </section>
        )}

        {phase === "over" && finalBoard && (
          <section className="text-center">
            <h1 className="mb-2 text-3xl font-bold">{t("play.finalResults")}</h1>
            <p className="mb-6 text-muted">
              {t("common.cultureMythology", { name: lobby?.cultureName ?? "" })}
            </p>
            <div className="mb-8 text-left">
              <Scoreboard entries={finalBoard.scoreboard} highlightId={myId} />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/play"
                onClick={() => window.location.reload()}
                className="rounded-xl bg-accent px-6 py-3 font-bold text-[#1a1205] transition hover:brightness-110"
              >
                {t("play.playAgain")}
              </Link>
              <Link
                href="/leaderboard"
                className="rounded-xl border border-card-border bg-card px-6 py-3 font-semibold transition hover:border-accent"
              >
                {t("play.viewLeaderboard")}
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
