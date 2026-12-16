import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { AboutIntro, CurrentFocus, InfrastructureContent, OpenSource, Skills } from "@/components/profile";
import { SectionHeading } from "@/components/section-heading";
import { ServiceDirectory } from "@/components/service-directory";
import { listServices } from "@/lib/service-store";
import { listProjects } from "@/lib/project-store";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [projects, services] = await Promise.all([listProjects(), listServices()]);
  return (
    <>
      <Hero />
      <div className="shell section-stack">
        <section id="services" aria-labelledby="services-heading">
          <SectionHeading path="services" id="services-heading" title="Explore the Ecosystem"
            description="Applications, developer tools, and self-hosted services from AndriTech."
            action={<Link className="text-link" href="/services">Service directory <ArrowRight size={16} /></Link>} />
          <ServiceDirectory items={services} featuredFirst />
        </section>
        <section aria-labelledby="projects-heading">
          <SectionHeading path="projects" id="projects-heading" title="Selected Projects"
            description="Tools I’ve built for the browser, the server, and the work in between."
            action={<Link className="text-link" href="/projects">All projects <ArrowRight size={16} /></Link>} />
          <ProjectGrid projects={projects} />
        </section>
        <Skills />
        <InfrastructureContent />
        <OpenSource />
        <div className="profile-grid"><AboutIntro /><CurrentFocus /></div>
      </div>
    </>
  );
}
