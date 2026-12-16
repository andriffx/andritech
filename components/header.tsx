"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeProvider, useTheme } from "next-themes";
import { AnimateIcon } from "@animate-ui/react/icons";
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight";
import { ArrowUpRight, Github, Terminal } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { Menu } from "@/components/animate-ui/icons/menu";
import { Moon } from "@/components/animate-ui/icons/moon";
import { Sun } from "@/components/animate-ui/icons/sun";
import { X } from "@/components/animate-ui/icons/x";
import { navigation, site } from "@/lib/site";

export function Themes({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>{children}</ThemeProvider>;
}

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="brand" aria-label="AndriTech">
      <span className="brand-icon"><Terminal size={19} strokeWidth={2.2} /></span>
      <span>Andri<span className="brand-accent">Tech</span></span>
    </Link>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <AnimateIcon asChild animateOnHover>
      <button className="icon-button" type="button" aria-label="Toggle color theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
        <Sun className="sun-icon" size={17} aria-hidden="true" />
        <Moon className="moon-icon" size={17} aria-hidden="true" />
      </button>
    </AnimateIcon>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const open = openOn === pathname;
  const activeHref = navigation.find(({ href }) => href === pathname || (href !== "/" && pathname.startsWith(`${href}/`)))?.href ?? null;

  function links(mobile = false) {
    return navigation.map(({ href, label }) => {
      const link = <Link key={href} href={href} aria-current={href === activeHref ? "page" : undefined} onClick={mobile ? () => setOpenOn(null) : undefined}>{label}</Link>;
      return mobile ? link : <HighlightItem key={href} value={href} asChild>{link}</HighlightItem>;
    });
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpenOn(null);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-row">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Highlight mode="parent" value={activeHref} click={false} controlledItems
            containerClassName="desktop-nav-track" className="nav-indicator">{links()}</Highlight>
        </nav>
        <div className="header-actions">
          <a className="header-github" href={site.github}><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <ThemeToggle />
          <AnimateIcon asChild animateOnHover>
            <button ref={menuButton} className="icon-button menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpenOn(open ? null : pathname)}>
              {open ? <X size={19} aria-hidden="true" animate /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </AnimateIcon>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav shell" aria-label="Mobile navigation" hidden={!open}>
        {links(true)}
        <a href={site.github}><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
      </nav>
    </header>
  );
}
