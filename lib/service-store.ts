import "server-only";
import { desc, eq } from "drizzle-orm";
import { connection } from "next/server";
import { getDb, requireDb } from "./db";
import { directoryServices } from "./db/services-schema";
import type { Service } from "./services";

export type ManagedService = Service & { published: boolean };

export async function listServices(includeDrafts = false): Promise<ManagedService[]> {
  await connection();
  const db = getDb();
  if (!db) return [];

  const rows = await db.select().from(directoryServices)
    .where(includeDrafts ? undefined : eq(directoryServices.published, true))
    .orderBy(desc(directoryServices.order));
  return rows.map(({ content, published }) => ({ ...content, published }));
}

export async function getServiceForAdmin(id: string): Promise<ManagedService | null> {
  const [row] = await requireDb().select().from(directoryServices).where(eq(directoryServices.id, id));
  return row ? { ...row.content, published: row.published } : null;
}

export async function saveServiceRecord(content: Service, published: boolean, creating: boolean) {
  const db = requireDb();
  const rows = creating
    ? await db.insert(directoryServices).values({ id: content.id, content, published }).onConflictDoNothing().returning({ id: directoryServices.id })
    : await db.update(directoryServices).set({ content, published }).where(eq(directoryServices.id, content.id)).returning({ id: directoryServices.id });
  return rows.length === 1;
}
