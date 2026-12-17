import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { DashboardBackLink } from "@/components/dashboard-nav";
import { Brand } from "@/components/header";
import { getAuth, isAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/dashboard");
  const configured = Boolean(getAuth());
  return (
    <section className="login-page" aria-labelledby="login-heading">
      <div className="login-content">
        <Brand />
        <div className="admin-panel">
          <h1 id="login-heading">Admin sign in</h1>
          <AdminLoginForm configured={configured} />
        </div>
        <DashboardBackLink href="/" label="Back to site" />
      </div>
    </section>
  );
}
