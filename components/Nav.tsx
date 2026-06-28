import Link from "next/link";

export function Nav() {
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
            Solo
          </Link>
          <Link href="/play" className="transition hover:text-foreground">
            Play with friends
          </Link>
          <Link href="/leaderboard" className="transition hover:text-foreground">
            Leaderboard
          </Link>
        </div>
      </nav>
    </header>
  );
}
