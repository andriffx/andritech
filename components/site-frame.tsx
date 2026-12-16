"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./header";

export function SiteFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const inDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const showNavigation = pathname !== "/login" && !inDashboard;

  return (
    <>
      <a className="skip-link" href={inDashboard ? "#dashboard-content" : "#main-content"}>Skip to content</a>
      {showNavigation && <Header />}
      <main id="main-content" tabIndex={-1}>{children}</main>
      {showNavigation && footer}
    </>
  );
}
