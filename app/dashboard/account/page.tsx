import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminForm } from "@/components/admin-form";
import { SectionHeading } from "@/components/section-heading";
import { getAuth, requireAdmin } from "@/lib/admin-auth";

async function changePassword(_previous: string, form: FormData) {
  "use server";

  await requireAdmin();
  const auth = getAuth();
  if (!auth) redirect("/login");

  const currentPassword = form.get("currentPassword");
  const newPassword = form.get("newPassword");
  if (typeof currentPassword !== "string" || !currentPassword || currentPassword.length > 128) {
    return "Enter your current password.";
  }
  if (typeof newPassword !== "string" || newPassword.length < 16 || newPassword.length > 128) {
    return "Use 16–128 characters for the new password.";
  }
  if (newPassword !== form.get("confirmPassword")) return "The new passwords do not match.";

  try {
    await auth.api.changePassword({
      headers: await headers(),
      body: { currentPassword, newPassword, revokeOtherSessions: true },
    });
  } catch (error) {
    if (isAPIError(error) && error.body?.code === "INVALID_PASSWORD") return "The current password is incorrect.";
    return "Could not update your password. Try again.";
  }

  redirect("/dashboard/account?saved=password");
}

export default async function AccountPage({ searchParams }: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const { saved } = await searchParams;

  return (
    <div className="service-editor">
      <SectionHeading page path="dashboard/account" title="Change password" />
      <div className="admin-panel">
        {saved === "password" && <p className="admin-success" role="status">Password changed. Other sessions were signed out.</p>}
        <AdminForm action={changePassword} label="Change password">
          <label>Current password<input type="password" name="currentPassword" autoComplete="current-password" maxLength={128} required /></label>
          <label>New password<input type="password" name="newPassword" autoComplete="new-password" minLength={16} maxLength={128} required /></label>
          <label>Confirm new password<input type="password" name="confirmPassword" autoComplete="new-password" minLength={16} maxLength={128} required /></label>
        </AdminForm>
      </div>
    </div>
  );
}
