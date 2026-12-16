import { existsSync } from "node:fs";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { requireDb } from "../lib/db";
import { portfolioProjects } from "../lib/db/projects-schema";
import { initialProjects } from "../lib/projects";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const db = requireDb();

try {
  await migrate(db, { migrationsFolder: "./drizzle" });
  await db.insert(portfolioProjects).values([...initialProjects].reverse().map((content) => ({
    slug: content.slug, content, published: true,
  }))).onConflictDoNothing();
  console.log("PostgreSQL migrations and initial portfolio are ready.");
} finally {
  await db.$client.end();
}
