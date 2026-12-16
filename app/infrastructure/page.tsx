import type { Metadata } from "next";
import { InfrastructureContent, Skills } from "@/components/profile";

export const metadata: Metadata = {
  title: "Infrastructure",
  description: "AndriTech’s approach to networking, Linux systems, deployment, and service reliability.",
  alternates: { canonical: "/infrastructure" },
};

export default function InfrastructurePage() {
  return <div className="shell inner-page section-stack"><InfrastructureContent full /><Skills /></div>;
}
