import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const cultures = await prisma.culture.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, slug: true, _count: { select: { questions: true } } },
  });
  return NextResponse.json(
    cultures.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      questionCount: c._count.questions,
    })),
  );
}
