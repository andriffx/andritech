import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminEmail, authOptions } from "./auth-options";

function buildAuth() {
  const options = authOptions();
  return options ? betterAuth({ ...options, plugins: [nextCookies()] }) : null;
}

let auth: ReturnType<typeof buildAuth> | undefined;

export function getAuth() {
  if (auth === undefined) auth = buildAuth();
  return auth;
}

export async function isAdmin() {
  const requestHeaders = await headers();
  const session = await getAuth()?.api.getSession({ headers: requestHeaders });
  return Boolean(session && session.user.email.toLowerCase() === adminEmail());
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/login");
}

export async function signOut() {
  await getAuth()?.api.signOut({ headers: await headers() });
}
