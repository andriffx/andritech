"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTheme } from "next-themes";
import { Toaster, toast } from "sonner";

const notices = new Map<string, [type: "success" | "error", message: string]>([
  ["project-created", ["success", "Project draft created."]],
  ["project-saved", ["success", "Project details saved."]],
  ["project-published", ["success", "Project published to the public site."]],
  ["project-unpublished", ["success", "Project hidden from the public site."]],
  ["project-deleted", ["success", "Project and its uploaded images deleted."]],
  ["visibility-failed", ["error", "Could not update project visibility."]],
  ["project-delete-failed", ["error", "Could not delete the project."]],
  ["image-uploaded", ["success", "Image uploaded."]],
  ["image-deleted", ["success", "Image removed from the project."]],
  ["image-delete-failed", ["error", "Could not remove the image."]],
  ["service-created", ["success", "Service created."]],
  ["service-saved", ["success", "Service updated."]],
  ["password-changed", ["success", "Password changed. Other sessions were signed out."]],
  ["signed-out", ["success", "You have been signed out."]],
  ["sign-out-failed", ["error", "Could not sign out. Try again."]],
]);

function RedirectNotice() {
  const notice = useSearchParams().get("notice");

  useEffect(() => {
    if (!notice) return;
    const url = new URL(window.location.href);
    const notification = notices.get(notice);
    if (!notification || url.searchParams.get("notice") !== notice) return;
    const dashboard = url.pathname === "/dashboard" || url.pathname.startsWith("/dashboard/");
    if (!dashboard && !(url.pathname === "/login" && notice === "signed-out")) return;

    url.searchParams.delete("notice");
    window.history.replaceState(null, "", url);
    const [type, message] = notification;
    toast[type](message);
  }, [notice]);

  return null;
}

export function Notifications() {
  const { resolvedTheme } = useTheme();

  return (
    <>
      <Toaster theme={resolvedTheme === "light" ? "light" : "dark"} richColors closeButton />
      <Suspense fallback={null}><RedirectNotice /></Suspense>
    </>
  );
}
