import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { StatusList } from "@/components/service-directory";
import { listServices } from "@/lib/service-store";

export const metadata: Metadata = {
  title: "System status",
  description: "Monitoring information for publicly listed AndriTech services.",
  alternates: { canonical: "/status" },
};

export default async function StatusPage() {
  const services = await listServices();
  return (
    <div className="shell inner-page">
      <SectionHeading page path="status" title="System status" description="Availability information for publicly listed AndriTech services." />
      <StatusList items={services} />
    </div>
  );
}
