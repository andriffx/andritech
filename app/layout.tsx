import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Themes } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteFrame } from "@/components/site-frame";
import { Notifications } from "@/components/notifications";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Projects & Services`, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.owner, url: site.github }],
  openGraph: { siteName: site.name, type: "website", locale: "en_US", description: site.description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Themes>
          <SiteFrame footer={<Footer />}>{children}</SiteFrame>
          <Notifications />
        </Themes>
      </body>
    </html>
  );
}
