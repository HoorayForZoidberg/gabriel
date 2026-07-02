import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";
import { localizeCultureName } from "@/lib/i18n/localize";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const langParam = req.nextUrl.searchParams.get("lang");
  const locale = isLocale(langParam) ? langParam : DEFAULT_LOCALE;

  const cultures = await prisma.culture.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      translations: true,
      _count: { select: { questions: true } },
    },
  });
  return NextResponse.json(
    cultures.map((c) => ({
      id: c.id,
      name: localizeCultureName(c.name, c.translations, locale),
      slug: c.slug,
      questionCount: c._count.questions,
    })),
  );
}
