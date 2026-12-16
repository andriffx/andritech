import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceDirectory } from "@/components/service-directory";
import { listServices } from "@/lib/service-store";

export const metadata: Metadata = {
  title: "Services",
  description: "Browse the AndriTech directory of applications, tools, and self-hosted services.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await listServices();
  return (
    <div className="shell inner-page">
      <SectionHeading page path="services" title="Explore the Ecosystem" description="Browse applications, developer tools, and self-hosted services from AndriTech." />
      <ServiceDirectory items={services} featuredFirst />
    </div>
  );
}
