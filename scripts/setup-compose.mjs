import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const config = [
  ["POSTGRES_PASSWORD", randomBytes(32).toString("hex")],
  ["DATABASE_APP_PASSWORD", randomBytes(32).toString("hex")],
  ["BETTER_AUTH_SECRET", randomBytes(32).toString("hex")],
  ["ADMIN_EMAIL", "admin@andritech.my.id"],
  ["APP_PORT", "8080"],
  ["BETTER_AUTH_URL", "http://localhost:8080"],
];

try {
  writeFileSync(".env", config.map(([key, value]) => `${key}=${value}\n`).join(""), { flag: "wx", mode: 0o600 });
  console.log("Created .env with generated database passwords and an authentication secret.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.log(".env already exists. Existing settings were preserved.");
}
