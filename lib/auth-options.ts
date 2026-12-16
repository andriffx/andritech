import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { getDb } from "./db";
import * as schema from "./db/auth-schema";
import { site } from "./site";

export function adminEmail() {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";
}

export function authOptions() {
  const db = getDb();
  const secret = process.env.BETTER_AUTH_SECRET;
  const baseURL = process.env.BETTER_AUTH_URL;
  if (!db || !secret || secret.length < 32 || !baseURL || !adminEmail()) return null;

  return {
    appName: site.name,
    baseURL,
    secret,
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: { enabled: true, disableSignUp: true, autoSignIn: false },
    session: { expiresIn: 8 * 60 * 60 },
    advanced: {
      cookiePrefix: "andritech",
      useSecureCookies: process.env.NODE_ENV === "production",
      defaultCookieAttributes: { sameSite: "strict" },
    },
    rateLimit: { enabled: true, customRules: { "/sign-in/email": { window: 60, max: 8 } } },
  } as const;
}
