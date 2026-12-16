import type { Metadata } from "next";
import { CurrentFocus, AboutIntro, Skills } from "@/components/profile";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { listProjects } from "@/lib/project-store";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const projects = await listProjects();
  return (
    <div className="shell inner-page section-stack">
      <AboutIntro full />
      <CurrentFocus />
      <Skills />
      <section aria-labelledby="experience-heading">
        <SectionHeading path="projects" title="Selected work" id="experience-heading" />
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}
