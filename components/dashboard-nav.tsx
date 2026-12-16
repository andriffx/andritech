"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimateIcon } from "@animate-ui/react/icons";
import { useSidebar } from "@animate-ui/react/primitives/sidebar";
import { ArrowLeft } from "@/components/animate-ui/icons/arrow-left";
import { FolderOpen } from "@/components/animate-ui/icons/folder-open";
import { Globe } from "@/components/animate-ui/icons/globe";
import { KeyRound } from "@/components/animate-ui/icons/key-round";
import { Plus } from "@/components/animate-ui/icons/plus";

const links = [
  { href: "/dashboard", label: "Projects", icon: FolderOpen, section: "/dashboard/projects/" },
  { href: "/dashboard/services", label: "Services", icon: Globe, section: "/dashboard/services/" },
  { href: "/dashboard/account", label: "Account", icon: KeyRound, section: "/dashboard/account/" },
];

export function DashboardAddLink({ href, label }: { href: string; label: string }) {
  return (
    <AnimateIcon asChild animateOnHover>
      <Link className="button primary-button" href={href}><Plus size={16} aria-hidden="true" /> {label}</Link>
    </AnimateIcon>
  );
}

export function DashboardBackLink({ href, label }: { href: string; label: string }) {
  return (
    <AnimateIcon asChild animateOnHover>
      <Link className="button secondary-button" href={href}><ArrowLeft size={16} aria-hidden="true" /> {label}</Link>
    </AnimateIcon>
  );
}

export function DashboardNav() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <nav className="dashboard-nav" aria-label="Dashboard navigation">
      {links.map(({ href, label, icon: Icon, section }) => (
        <div key={href} className="dashboard-nav-item">
          <AnimateIcon asChild animateOnHover>
            <Link href={href} aria-label={label} title={label} data-sidebar="menu-button"
              aria-current={pathname === href ? "page" : pathname.startsWith(section) ? "location" : undefined}
              onClick={() => { if (isMobile) setOpenMobile(false); }}>
              <Icon size={18} aria-hidden="true" /><span className="dashboard-nav-label">{label}</span>
            </Link>
          </AnimateIcon>
        </div>
      ))}
    </nav>
  );
}
