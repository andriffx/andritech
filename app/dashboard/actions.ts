"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import sharp from "sharp";
import { requireAdmin, signOut } from "@/lib/admin-auth";
import { projectCategories, type Project } from "@/lib/projects";
import { addProjectImage, getProject, insertProject, removeProject, removeProjectImage, setPublished, updateProject } from "@/lib/project-store";

function text(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function secureUrl(value: string, githubOnly = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || value.length > 500) return null;
    if (githubOnly && (url.origin !== "https://github.com" || !/^\/[\w.-]+\/[\w.-]+\/?$/.test(url.pathname) || url.search || url.hash)) return null;
    return url.href.replace(/\/$/, "") as `https://${string}`;
  } catch {
    return null;
  }
}

function refreshProject(slug: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/about");
  revalidatePath("/sitemap.xml");
  revalidatePath("/api/github");
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/projects/${slug}`);
}

export async function saveProject(existingSlug: string | null, _previous: string, form: FormData) {
  await requireAdmin();
  const existing = existingSlug ? await getProject(existingSlug, true) : null;
  if (existingSlug && !existing) notFound();

  const name = text(form, "name");
  const description = text(form, "description");
  const role = text(form, "role");
  const status = text(form, "status");
  const category = projectCategories.find((item) => item === text(form, "category"));
  const technologies = [...new Set(text(form, "technologies").split(",").map((item) => item.trim()).filter(Boolean))];
  const slug = existingSlug ?? name.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!name || name.length > 80 || !description || description.length > 360 || !category) {
    return "Enter a name, category, and description within the stated limits.";
  }
  if (!slug || slug === "new" || slug.length > 90) return "Choose a different project name for its URL.";
  if (role.length > 240 || status.length > 80 || technologies.length > 12 || technologies.some((item) => item.length > 35)) {
    return "Shorten the role, status, or technology list.";
  }

  const caseStudy = [
    { title: "The problem", text: text(form, "problem") },
    { title: "Implementation", text: text(form, "implementation") },
    { title: "Outcome", text: text(form, "outcome") },
  ].filter((section) => section.text);
  if (caseStudy.some((section) => section.text.length > 2500)) return "Each case study section can contain up to 2,500 characters.";

  const repository = text(form, "repository");
  const website = text(form, "website");
  const repositoryUrl = repository ? secureUrl(repository, true) as Project["repository"] | null : undefined;
  const websiteUrl = website ? secureUrl(website) : undefined;
  if (repositoryUrl === null) return "Enter a full GitHub repository URL.";
  if (websiteUrl === null) return "Enter a valid HTTPS website URL.";

  const project: Project = {
    slug, name, description, role, status, category, technologies, caseStudy,
    mark: existing?.mark ?? "code", repository: repositoryUrl, website: websiteUrl,
    preview: existing?.images.length === 0 ? existing.preview : undefined,
  };
  try {
    const saved = existing ? await updateProject(project) : await insertProject(project);
    if (!saved) return existing
      ? "This project no longer exists."
      : "A project already uses this name in its URL. Choose a different name.";
  } catch (error) {
    console.error("Could not save project", error);
    return "Could not save the project. Try again.";
  }

  refreshProject(slug);
  redirect(`/dashboard/projects/${slug}?notice=${existing ? "project-saved" : "project-created"}`);
}

export async function changeVisibility(slug: string, published: boolean) {
  await requireAdmin();
  let notice = "visibility-failed";
  try {
    if (await setPublished(slug, published)) notice = published ? "project-published" : "project-unpublished";
  } catch (error) {
    console.error("Could not set project visibility", error);
  }
  refreshProject(slug);
  redirect(`/dashboard/projects/${slug}?notice=${notice}`);
}

export async function uploadProjectImage(slug: string, _previous: string, form: FormData) {
  await requireAdmin();
  const file = form.get("image");
  const alt = text(form, "alt");
  if (!(file instanceof File) || !file.size || file.size > 5 * 1024 * 1024) return "Choose an image up to 5 MB.";
  if (!alt || alt.length > 180) return "Enter a description for the image (up to 180 characters).";
  if (!await getProject(slug, true)) notFound();

  const source = Buffer.from(await file.arrayBuffer());
  const isPng = source.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
  const isJpeg = source.subarray(0, 3).toString("hex") === "ffd8ff";
  const isWebp = source.toString("ascii", 0, 4) === "RIFF" && source.toString("ascii", 8, 12) === "WEBP";
  if (!isPng && !isJpeg && !isWebp) return "Choose a JPEG, PNG, or WebP image.";

  let encoded;
  try {
    encoded = await sharp(source, { limitInputPixels: 25_000_000, autoOrient: true })
      .resize(1920, 1920, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 85 }).toBuffer({ resolveWithObject: true });
  } catch {
    return "This image could not be processed. Check that it is valid and under 25 megapixels.";
  }
  const { width, height } = encoded.info;
  try {
    if (!await addProjectImage(slug, { alt, width, height }, encoded.data)) return "This project can contain up to six images.";
  } catch (error) {
    console.error("Could not upload project image", error);
    return "Could not upload the image. Try again.";
  }
  refreshProject(slug);
  redirect(`/dashboard/projects/${slug}?notice=image-uploaded`);
}

export async function deleteImage(slug: string, id: string) {
  await requireAdmin();
  let notice = "image-delete-failed";
  try {
    if (await removeProjectImage(slug, id)) notice = "image-deleted";
  } catch (error) {
    console.error("Could not delete project image", error);
  }
  refreshProject(slug);
  redirect(`/dashboard/projects/${slug}?notice=${notice}`);
}

export async function deleteProject(slug: string) {
  await requireAdmin();
  let notice = "project-delete-failed";
  try {
    if (await removeProject(slug)) notice = "project-deleted";
  } catch (error) {
    console.error("Could not delete project", error);
  }
  refreshProject(slug);
  redirect(`/dashboard?notice=${notice}`);
}

export async function logout() {
  try {
    await signOut();
  } catch (error) {
    console.error("Could not sign out", error);
    redirect("/dashboard?notice=sign-out-failed");
  }
  redirect("/login?notice=signed-out");
}
