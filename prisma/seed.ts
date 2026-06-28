import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import { cultures } from "../data/questions";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  for (const c of cultures) {
    const culture = await prisma.culture.upsert({
      where: { slug: c.slug },
      update: { name: c.name },
      create: { name: c.name, slug: c.slug },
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
