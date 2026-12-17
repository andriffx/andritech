import { existsSync } from "node:fs";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { requireDb } from "../lib/db";
import { portfolioProjects, portfolioSeeds } from "../lib/db/projects-schema";
import { initialProjects } from "../lib/projects";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const db = requireDb();

try {
  await migrate(db, { migrationsFolder: "./drizzle" });
  await db.transaction(async (tx) => {
    const [seed] = await tx.insert(portfolioSeeds).values({ name: "initial-projects" })
      .onConflictDoNothing().returning({ name: portfolioSeeds.name });
    if (!seed) return;

    await tx.insert(portfolioProjects).values([...initialProjects].reverse().map((content) => ({
      slug: content.slug, content, published: true,
    }))).onConflictDoNothing();
  });
  console.log("PostgreSQL migrations and initial portfolio are ready.");
} finally {
  await db.$client.end();
}
