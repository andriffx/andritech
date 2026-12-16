"use client";

import { saveProject } from "@/app/dashboard/actions";
import { projectCategories, type Project } from "@/lib/projects";
import { AdminForm } from "./admin-form";
import { AdminSelect } from "./admin-select";

export function ProjectEditor({ project }: { project?: Project }) {
  const section = (title: string) => project?.caseStudy.find((item) => item.title === title)?.text;

  return (
    <AdminForm action={saveProject.bind(null, project?.slug ?? null)} label={project ? "Save details" : "Create draft"}>
      <div className="admin-field-grid">
        <label>Project name<input name="name" required maxLength={80} defaultValue={project?.name} /></label>
        <AdminSelect name="category" label="Category" options={projectCategories} defaultValue={project?.category ?? "Web Development"} />
      </div>
      <label>Description<textarea name="description" required maxLength={360} rows={3} defaultValue={project?.description} /></label>
      <div className="admin-field-grid">
        <label>Role<input name="role" maxLength={240} defaultValue={project?.role} /></label>
        <label>Project status<input name="status" maxLength={80} defaultValue={project?.status} /></label>
        <label>GitHub repository<input name="repository" type="url" maxLength={500} defaultValue={project?.repository} /></label>
        <label>Live website<input name="website" type="url" maxLength={500} defaultValue={project?.website} /></label>
      </div>
      <label>Technologies<input name="technologies" maxLength={460} placeholder="TypeScript, Docker" defaultValue={project?.technologies.join(", ")} /></label>
      <fieldset className="admin-form">
        <legend>Case study</legend>
        <label>The problem<textarea name="problem" rows={3} maxLength={2500} defaultValue={section("The problem")} /></label>
        <label>Implementation<textarea name="implementation" rows={3} maxLength={2500} defaultValue={section("Implementation")} /></label>
        <label>Outcome<textarea name="outcome" rows={3} maxLength={2500} defaultValue={section("Outcome")} /></label>
      </fieldset>
    </AdminForm>
  );
}
