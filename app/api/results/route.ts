import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// GET /api/results?culture=greek&limit=10  -> leaderboard (optionally by culture)
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("culture");
  const limitParam = Number(req.nextUrl.searchParams.get("limit") ?? "10");
  const limit = Number.isFinite(limitParam)
    ? Math.max(1, Math.min(50, Math.round(limitParam)))
    : 10;

  const results = await prisma.gameResult.findMany({
    where: slug ? { culture: { slug } } : undefined,
    orderBy: [{ score: "desc" }, { createdAt: "asc" }],
    take: limit,
    select: {
      id: true,
      displayName: true,
      score: true,
      mode: true,
      createdAt: true,
      culture: { select: { name: true, slug: true } },
    },
  });

  return NextResponse.json(results);
}

// POST /api/results  { displayName, cultureSlug, score, mode }
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { displayName, cultureSlug, score, mode } = (body ?? {}) as {
    displayName?: string;
    cultureSlug?: string;
    score?: number;
    mode?: string;
  };

  const name = (displayName ?? "").trim();
  if (!name) return NextResponse.json({ error: "displayName is required." }, { status: 400 });
  if (!cultureSlug) return NextResponse.json({ error: "cultureSlug is required." }, { status: 400 });
  if (typeof score !== "number" || !Number.isFinite(score)) {
    return NextResponse.json({ error: "score must be a number." }, { status: 400 });
  }

  const culture = await prisma.culture.findUnique({ where: { slug: cultureSlug } });
  if (!culture) return NextResponse.json({ error: "Unknown mythology." }, { status: 404 });

  const result = await prisma.gameResult.create({
    data: {
      displayName: name,
      cultureId: culture.id,
      score: Math.round(score),
      mode: mode === "multi" ? "multi" : "solo",
    },
  });

  return NextResponse.json({ ok: true, id: result.id }, { status: 201 });
}
