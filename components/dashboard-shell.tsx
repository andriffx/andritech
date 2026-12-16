"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimateIcon } from "@animate-ui/react/icons";
import { Dialog } from "@animate-ui/react/primitives/radix-ui/dialog";
import * as Sidebar from "@animate-ui/react/primitives/sidebar";
import { ArrowUpRight } from "lucide-react";
import { logout } from "@/app/dashboard/actions";
import { LogOut } from "./animate-ui/icons/log-out";
import { PanelLeft } from "./animate-ui/icons/panel-left";
import { PanelLeftClose } from "./animate-ui/icons/panel-left-close";
import { X } from "./animate-ui/icons/x";
import { Brand, ThemeToggle } from "./header";
import { DashboardNav } from "./dashboard-nav";

function SidebarContent({ mobile = false }: { mobile?: boolean }) {
  return (
    <Sidebar.Highlight className="dashboard-sidebar-inner">
      <div className="dashboard-sidebar-brand">
        <Brand href="/dashboard" />
        {mobile && <Dialog.Close className="icon-button" aria-label="Close sidebar"><X size={18} aria-hidden="true" animateOnHover /></Dialog.Close>}
      </div>
      <DashboardNav />
      <div className="dashboard-sidebar-actions">
        <form action={logout}>
          <AnimateIcon asChild animateOnHover>
            <button type="submit" className="dashboard-signout" aria-label="Sign out" title="Sign out">
              <LogOut size={17} aria-hidden="true" /><span className="dashboard-nav-label">Sign out</span>
            </button>
          </AnimateIcon>
        </form>
        <ThemeToggle />
      </div>
    </Sidebar.Highlight>
  );
}

function DashboardFrame({ children }: { children: ReactNode }) {
  const { state, open, isMobile, openMobile, setOpenMobile, toggleSidebar } = Sidebar.useSidebar();
  const pathname = usePathname();
  const section = pathname === "/dashboard/account" ? "Account" : pathname.startsWith("/dashboard/services") ? "Services" : "Projects";

  return (
    <Dialog.Root open={isMobile && openMobile} onOpenChange={setOpenMobile}>
      {!isMobile && (
        <aside id="dashboard-sidebar" className="dashboard-sidebar" data-state={state} aria-label="Portfolio admin">
          <Sidebar.Gap className="dashboard-sidebar-gap" />
          <Sidebar.Container className="dashboard-sidebar-container"><SidebarContent /></Sidebar.Container>
        </aside>
      )}
      <div className="dashboard-workspace">
        <header className="dashboard-topbar">
          {isMobile ? (
            <Dialog.Trigger className="icon-button" aria-label="Open sidebar"><PanelLeft size={18} aria-hidden="true" animateOnHover /></Dialog.Trigger>
          ) : (
            <AnimateIcon asChild animateOnHover>
              <button className="icon-button" type="button" aria-controls="dashboard-sidebar" aria-expanded={open}
                aria-label={open ? "Collapse sidebar" : "Expand sidebar"} onClick={toggleSidebar}>
                <Sidebar.TriggerIcon aria-hidden="true" open={<PanelLeftClose size={18} />} closed={<PanelLeft size={18} />} />
              </button>
            </AnimateIcon>
          )}
          <div className="dashboard-crumb"><span>AndriTech Admin</span><span aria-hidden="true">/</span><strong>{section}</strong></div>
          <Link className="dashboard-site-link" href="/" target="_blank" rel="noopener">View site <ArrowUpRight size={14} /></Link>
        </header>
        <div id="dashboard-content" className="admin-page" tabIndex={-1}>{children}</div>
      </div>
      {isMobile && (
        <Dialog.Portal>
          <Dialog.Overlay className="dashboard-overlay" />
          <Dialog.Content data-side="left" className="dashboard-drawer">
            <Dialog.Title className="sr-only">Dashboard sidebar</Dialog.Title>
            <Dialog.Description className="sr-only">Portfolio navigation and account controls.</Dialog.Description>
            <SidebarContent mobile />
          </Dialog.Content>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}

export function DashboardShell({ children, defaultOpen }: { children: ReactNode; defaultOpen: boolean }) {
  return (
    <Sidebar.Provider className="dashboard-layout" defaultOpen={defaultOpen}>
      <DashboardFrame>{children}</DashboardFrame>
    </Sidebar.Provider>
  );
}
