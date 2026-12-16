import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/lib/site";
import { Brand } from "./header";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand />
            <p>Network · Automation · Software</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
            <Link href="/status">System status</Link>
            <a href={site.github}>GitHub <ArrowUpRight size={13} /></a>
          </nav>
        </div>
        <div className="footer-end">
          <small>© {new Date().getUTCFullYear()} AndriTech</small>
          <span className="mono"><span className="muted">andriffx@network:~$</span> <span className="signal-dot" /> connection established</span>
        </div>
      </div>
    </footer>
  );
}
