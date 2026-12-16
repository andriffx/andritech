import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/admin-auth";

function handle(method: "GET" | "POST", request: Request) {
  const auth = getAuth();
  if (!auth) return Response.json({ error: "Admin access is not configured." }, { status: 503 });
  return toNextJsHandler(auth)[method](request);
}

export function GET(request: Request) {
  return handle("GET", request);
}

export function POST(request: Request) {
  return handle("POST", request);
}
