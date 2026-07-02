import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import { Prisma } from "../app/generated/prisma/client";
import { cultures } from "../data/questions";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

/** Coerce our typed translation objects into Prisma's JSON input (or DB NULL). */
function toJson(value: unknown): Prisma.InputJsonValue | typeof Prisma.JsonNull {
  return value ? (value as Prisma.InputJsonValue) : Prisma.JsonNull;
}

async function main() {
  for (const c of cultures) {
    const culture = await prisma.culture.upsert({
      where: { slug: c.slug },
      update: { name: c.name, translations: toJson(c.translations) },
      create: { name: c.name, slug: c.slug, translations: toJson(c.translations) },
    });

    // Replace this culture's questions so re-seeding stays idempotent.
    await prisma.question.deleteMany({ where: { cultureId: culture.id } });
    await prisma.question.createMany({
      data: c.questions.map((q) => ({
        cultureId: culture.id,
        text: q.text,
        options: q.options,
        correctIndex: q.correctIndex,
        difficulty: q.difficulty ?? "medium",
        translations: toJson(q.translations),
      })),
    });

    console.log(`Seeded ${c.name}: ${c.questions.length} questions`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
