import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DashboardShell } from "@/components/dashboard-shell";
import { requireAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const defaultOpen = (await cookies()).get("sidebar_state")?.value !== "false";
  return (
    <DashboardShell defaultOpen={defaultOpen}>{children}</DashboardShell>
  );
}
