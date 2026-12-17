"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Header } from "./header";
import { StartupSplash } from "./startup-splash";

export function SiteFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const inDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const authArea = inDashboard ? "dashboard" : pathname === "/login" ? "login" : null;
  const showNavigation = authArea === null;
  const [splash, setSplash] = useState({ authArea, cycle: 0 });
  if (splash.authArea !== authArea) {
    setSplash({ authArea, cycle: splash.cycle + (splash.authArea && authArea ? 1 : 0) });
  }

  return (
    <>
      <StartupSplash key={splash.cycle} />
      <a className="skip-link" href={inDashboard ? "#dashboard-content" : "#main-content"}>Skip to content</a>
      {showNavigation && <Header />}
      <main id="main-content" tabIndex={-1}>{children}</main>
      {showNavigation && footer}
    </>
  );
}
