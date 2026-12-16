import { boolean, jsonb, pgTable, serial, text } from "drizzle-orm/pg-core";
import type { Service } from "../services";

export const directoryServices = pgTable("directory_service", {
  id: text().primaryKey(),
  order: serial().notNull(),
  content: jsonb().$type<Service>().notNull(),
  published: boolean().notNull().default(false),
});
