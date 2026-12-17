import { boolean, customType, index, integer, jsonb, pgTable, serial, text, uuid } from "drizzle-orm/pg-core";
import type { Project } from "../projects";

const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => "bytea" });

export const portfolioProjects = pgTable("portfolio_project", {
  slug: text().primaryKey(),
  order: serial().notNull(),
  content: jsonb().$type<Project>().notNull(),
  published: boolean().notNull().default(false),
});

export const portfolioSeeds = pgTable("portfolio_seed", {
  name: text().primaryKey(),
});

export const portfolioImages = pgTable("portfolio_image", {
  id: uuid().defaultRandom().primaryKey(),
  slug: text().notNull().references(() => portfolioProjects.slug, { onDelete: "cascade" }),
  order: serial().notNull(),
  alt: text().notNull(),
  width: integer().notNull(),
  height: integer().notNull(),
  image: bytea().notNull(),
}, (table) => [index("portfolio_image_slug_order_idx").on(table.slug, table.order)]);
