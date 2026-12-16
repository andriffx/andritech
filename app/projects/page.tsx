import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { OpenSource } from "@/components/profile";
import { SectionHeading } from "@/components/section-heading";
import { listProjects } from "@/lib/project-store";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected web development, infrastructure, and automation projects by Andrianzah.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await listProjects();
  return (
    <div className="shell inner-page section-stack">
      <section>
        <SectionHeading page path="projects" title="Selected Projects" description="Tools I’ve built for the browser, the server, and the work in between." />
        <ProjectGrid projects={projects} />
      </section>
      <OpenSource />
    </div>
  );
}
