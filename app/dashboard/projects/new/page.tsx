import { DashboardBackLink } from "@/components/dashboard-nav";
import { ProjectEditor } from "@/components/project-editor";
import { SectionHeading } from "@/components/section-heading";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <SectionHeading page path="dashboard/projects/new" title="New project"
        description="Create a draft, then add images before publishing."
        action={<DashboardBackLink href="/dashboard" label="Back to projects" />} />
      <div className="admin-panel"><ProjectEditor /></div>
    </>
  );
}
