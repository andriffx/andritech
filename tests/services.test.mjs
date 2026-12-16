import assert from "node:assert/strict";
import { test } from "node:test";
import { filterServices, readPublicStatuses } from "../lib/services.ts";

const items = [
  { id: "qr", name: "QR Studio", description: "Design and export QR codes", category: "Developer Tools", access: "Public Access", url: "https://qr.example.com" },
  { id: "worker", name: "QR Worker", description: "Automate QR jobs", category: "Automation", access: "Login Required", url: "https://worker.example.com", featured: true },
];

test("combines case-insensitive search and category filters, with featured entries first", () => {
  assert.deepEqual(filterServices(items, " QR ", "All").map(({ id }) => id), ["worker", "qr"]);
  assert.deepEqual(filterServices(items, "QR export", "Developer Tools"), [items[0]]);
  assert.deepEqual(filterServices(items, "qr export", "Automation"), []);
  assert.deepEqual(filterServices(items, "worker.example", "All"), [items[1]]);
});

test("only returns recognized status values for explicitly listed services", () => {
  assert.deepEqual({ ...readPublicStatuses({ qr: "operational", worker: "toString", internal: "degraded" }, items) }, {
    qr: "operational",
    worker: "unknown",
  });
  assert.deepEqual({ ...readPublicStatuses(undefined, items) }, { qr: "unknown", worker: "unknown" });
  assert.deepEqual({ ...readPublicStatuses({ qr: "unavailable" }, []) }, {});
});
