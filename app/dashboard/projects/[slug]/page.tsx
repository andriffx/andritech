import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin-form";
import { DashboardBackLink } from "@/components/dashboard-nav";
import { ProjectEditor } from "@/components/project-editor";
import { SectionHeading } from "@/components/section-heading";
import { requireAdmin } from "@/lib/admin-auth";
import { getProject, maxProjectImages } from "@/lib/project-store";
import { changeVisibility, deleteImage, uploadProjectImage } from "../../actions";
import { DeleteProjectButton } from "./delete-project-button";

export default async function EditProjectPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const { slug } = await params;
  const project = await getProject(slug, true);
  if (!project) notFound();
  const { saved } = await searchParams;

  return (
    <>
      <SectionHeading page path={`dashboard/projects/${slug}`} title={project.name}
        action={<DashboardBackLink href="/dashboard" label="Back to projects" />} />
      <div className="admin-toolbar admin-panel">
        <div>
          <span className="admin-visibility" data-published={project.published}>{project.published ? "Published" : "Draft"}</span>
          {project.published && <Link className="text-link" href={`/projects/${slug}`}>View public page</Link>}
        </div>
        <div>
          <form action={changeVisibility.bind(null, slug, !project.published)}>
            <button className={`button ${project.published ? "secondary-button" : "primary-button"}`} type="submit">
              {project.published ? "Unpublish project" : "Publish project"}
            </button>
          </form>
          <DeleteProjectButton slug={slug} name={project.name} />
        </div>
      </div>
      {saved === "details" && <p className="admin-success" role="status">Project details saved.</p>}
      <div className="admin-editor-layout">
        <section className="admin-panel" aria-labelledby="project-details">
          <h2 id="project-details">Project details</h2>
          <ProjectEditor project={project} />
        </section>
        <section className="admin-panel" aria-labelledby="project-images">
          <h2 id="project-images">Project images ({project.images.length}/{maxProjectImages})</h2>
          <p className="muted">The first image is the cover. JPEG, PNG, or WebP, up to 5 MB each.</p>
          {saved === "image" && <p className="admin-success" role="status">Image uploaded.</p>}
          {project.images.length > 0 && (
            <ul className="admin-images">
              {project.images.map(({ id, src, alt, width, height }, index) => (
                <li key={id}>
                  <Image src={src} alt={alt} width={width} height={height} unoptimized />
                  <div>
                    <p>{index === 0 ? "Cover · " : ""}{alt}</p>
                    <form action={deleteImage.bind(null, slug, id)}>
                      <button className="text-link" type="submit" aria-label={`Remove image: ${alt}`}>Remove</button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {project.images.length < maxProjectImages && (
            <AdminForm key={project.images.length} action={uploadProjectImage.bind(null, slug)} label="Add image">
              <label>Image file<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
              <label>Image description<input name="alt" required maxLength={180} /></label>
            </AdminForm>
          )}
        </section>
      </div>
    </>
  );
}
