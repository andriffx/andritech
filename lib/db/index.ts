import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as authSchema from "./auth-schema";

function connect(connectionString: string) {
  const pool = new Pool({ connectionString, connectionTimeoutMillis: 5000 });
  pool.on("error", (error) => console.error("Idle PostgreSQL connection failed", { code: "code" in error ? error.code : undefined }));
  return drizzle(pool, { schema: authSchema });
}

const runtime = globalThis as typeof globalThis & { andritechDb?: ReturnType<typeof connect> };

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return runtime.andritechDb ??= connect(url);
}

export function requireDb() {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is required for portfolio administration.");
  return db;
}
