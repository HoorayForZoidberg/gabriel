import { type NextRequest, NextResponse } from "next/server";
import { getRandomQuestions } from "@/lib/questions";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("culture");
  const countParam = Number(req.nextUrl.searchParams.get("count") ?? "10");
  const count = Number.isFinite(countParam)
    ? Math.max(5, Math.min(15, Math.round(countParam)))
    : 10;
  const langParam = req.nextUrl.searchParams.get("lang");
  const locale = isLocale(langParam) ? langParam : DEFAULT_LOCALE;

  if (!slug) {
    return NextResponse.json({ error: "Missing 'culture' parameter." }, { status: 400 });
  }

  const data = await getRandomQuestions(slug, count, locale);
  if (!data) {
    return NextResponse.json({ error: "Unknown mythology." }, { status: 404 });
  }
  return NextResponse.json(data);
}
