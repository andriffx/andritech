import Link from "next/link";
import { ArrowRight, CircleCheck, FileText, FolderOpen } from "lucide-react";
import { DashboardAddLink } from "@/components/dashboard-nav";
import { SectionHeading } from "@/components/section-heading";
import { requireAdmin } from "@/lib/admin-auth";
import { listProjects } from "@/lib/project-store";

export default async function DashboardPage() {
  await requireAdmin();
  const projects = await listProjects(true);
  const published = projects.filter((project) => project.published).length;
  return (
    <>
      <SectionHeading page path="dashboard" title="Projects" description="Manage what appears in the public portfolio."
        action={<DashboardAddLink href="/dashboard/projects/new" label="New project" />} />
      <dl className="dashboard-summary">
        <div><dt><FolderOpen size={17} /> All projects</dt><dd>{projects.length}</dd></div>
        <div><dt><CircleCheck size={17} /> Published</dt><dd>{published}</dd></div>
        <div><dt><FileText size={17} /> Drafts</dt><dd>{projects.length - published}</dd></div>
      </dl>
      <ul className="admin-projects">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/dashboard/projects/${project.slug}`} className="admin-project-link">
              <div><strong>{project.name}</strong><span>{project.category} · {project.images.length} {project.images.length === 1 ? "image" : "images"}</span></div>
              <span className="admin-visibility" data-published={project.published}>{project.published ? "Published" : "Draft"}</span>
              <ArrowRight size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
