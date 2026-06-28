# Gabriel — World Mythology Quiz

A web app that quizzes you on world mythologies (Greek, Norse, Egyptian, Hindu,
Celtic, Japanese). Play **solo**, or host a **real-time room** (Kahoot-style) and
battle your friends.

## Tech stack
- **Next.js 16** (App Router, React 19, TypeScript, Tailwind v4)
- **Custom Node server** (`server.ts`, run with `tsx`) wrapping Next.js + **Socket.IO**
  for live multiplayer
- **PostgreSQL** via **Prisma 7** (with the `@prisma/adapter-pg` driver adapter)

Live game state (rooms, players, current question) is held in memory in the server;
the question bank, cultures, and finished scores live in Postgres.

## Local development

Requires Node 22+ and a local PostgreSQL.

```bash
# 1. Postgres (macOS / Homebrew)
brew install postgresql@16 && brew services start postgresql@16
createdb gabriel

# 2. Configure env
cp .env.example .env   # then edit DATABASE_URL if your user/host differ

# 3. Install, migrate, seed
npm install
npm run db:migrate     # applies migrations + generates the Prisma client
npm run db:seed        # loads the curated question bank

# 4. Run (custom server: Next.js + Socket.IO)
npm run dev            # http://localhost:3000
```

Test multiplayer by opening two browser windows: host a room in one, join with the
code in the other.

### Useful scripts
| Script              | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Dev server (Next.js + Socket.IO via tsx)     |
| `npm run build`     | Production build (`next build`)              |
| `npm start`         | Production server                            |
| `npm run db:seed`   | Seed/refresh the question bank (idempotent)  |
| `npm run db:studio` | Open Prisma Studio to inspect the database   |

## Deploying to Heroku

The app uses one **web dyno** — live game state is in memory, so do not scale the
web process beyond a single dyno (multi-dyno would need sticky sessions + a
Socket.IO Redis adapter).

```bash
heroku create your-app-name
heroku addons:create heroku-postgresql:essential-0   # provisions DATABASE_URL (paid)
git push heroku main                                 # build + release (runs migrations)
heroku run npm run db:seed                            # seed the question bank once
heroku open
```

- `postinstall` runs `prisma generate`, `build` runs `next build`, and the
  `release` phase in the `Procfile` runs `prisma migrate deploy`.
- WebSockets work on Heroku with no extra config.
