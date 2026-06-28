import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-16 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          World Mythology Quiz
        </p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-6xl">
          How well do you know the <span className="text-accent">gods</span>?
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Test your knowledge of Greek, Norse, Egyptian, Hindu, Celtic and Japanese
          mythology. Play on your own, or start a live room and battle your friends.
        </p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
          <Link
            href="/solo"
            className="group rounded-2xl border border-card-border bg-card p-6 text-left transition hover:border-accent"
          >
            <div className="mb-2 text-3xl">🧠</div>
            <h2 className="text-xl font-bold">Solo practice</h2>
            <p className="mt-1 text-sm text-muted">
              Pick a mythology and quiz yourself at your own pace.
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-accent">
              Start solo →
            </span>
          </Link>

          <Link
            href="/play"
            className="group rounded-2xl border border-card-border bg-card p-6 text-left transition hover:border-accent"
          >
            <div className="mb-2 text-3xl">⚔️</div>
            <h2 className="text-xl font-bold">Play with friends</h2>
            <p className="mt-1 text-sm text-muted">
              Host a live room, share the code, and race to answer first.
            </p>
            <span className="mt-3 inline-block text-sm font-semibold text-accent">
              Create or join a room →
            </span>
          </Link>
        </div>

        <Link
          href="/leaderboard"
          className="mt-6 text-sm text-muted underline-offset-4 transition hover:text-foreground hover:underline"
        >
          View the all-time leaderboard →
        </Link>
      </main>
    </>
  );
}
