import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { betterAuth } from "better-auth";
import { eq } from "drizzle-orm";
import { adminEmail, authOptions } from "../lib/auth-options";
import { requireDb } from "../lib/db";
import { user } from "../lib/db/auth-schema";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const options = authOptions();
if (!options) throw new Error("Set DATABASE_URL, BETTER_AUTH_URL, BETTER_AUTH_SECRET, and ADMIN_EMAIL first.");

const db = requireDb();
const bootstrapPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD;

try {
  if (await db.$count(user, eq(user.email, adminEmail()))) {
    if (!bootstrapPassword) throw new Error("The admin account already exists.");
    console.log("Admin account already exists. Bootstrap skipped.");
  } else {
    if (bootstrapPassword && (bootstrapPassword.length < 16 || bootstrapPassword.length > 128)) {
      throw new Error("ADMIN_BOOTSTRAP_PASSWORD must have between 16 and 128 characters.");
    }

    const password = bootstrapPassword || randomBytes(24).toString("base64url");
    const auth = betterAuth({ ...options, emailAndPassword: { ...options.emailAndPassword, disableSignUp: false } });
    await auth.api.signUpEmail({ body: { email: adminEmail(), name: "AndriTech Admin", password } });
    if (bootstrapPassword) {
      console.log("Admin account created. Sign in at /login.");
    } else {
      console.log(`Admin email: ${adminEmail()}\nAdmin password (shown once): ${password}\nStore it securely and visit /login.`);
    }
  }
} finally {
  await db.$client.end();
}
