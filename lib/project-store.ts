import "server-only";
import { and, desc, eq, inArray } from "drizzle-orm";
import { connection } from "next/server";
import { getDb, requireDb } from "./db";
import { portfolioImages, portfolioProjects } from "./db/projects-schema";
import { initialProjects, type Project, type ProjectImage } from "./projects";

const imageInfo = {
  id: portfolioImages.id, slug: portfolioImages.slug, alt: portfolioImages.alt,
  width: portfolioImages.width, height: portfolioImages.height,
};

export type PortfolioProject = Project & { published: boolean; images: (ProjectImage & { id: string })[] };

function hydrate(project: Project, published: boolean, rows: (Omit<ProjectImage, "src"> & { id: string })[] = []): PortfolioProject {
  const images = rows.map(({ id, alt, width, height }) => ({ id, alt, width, height, src: `/api/project-images/${id}` }));
  return { ...project, published, images, preview: images[0] ?? project.preview };
}

export async function listProjects(includeDrafts = false) {
  await connection();
  const db = getDb();
  if (!db) return initialProjects.map((project) => hydrate(project, true));

  const projects = await db.select().from(portfolioProjects)
    .where(includeDrafts ? undefined : eq(portfolioProjects.published, true)).orderBy(desc(portfolioProjects.order));
  if (!projects.length) return [];

  const images = await db.select(imageInfo).from(portfolioImages)
    .where(inArray(portfolioImages.slug, projects.map(({ slug }) => slug))).orderBy(portfolioImages.order);
  return projects.map(({ slug, content, published }) => hydrate(content, published, images.filter((image) => image.slug === slug)));
}

export async function getProject(slug: string, includeDrafts = false) {
  await connection();
  const db = getDb();
  if (!db) {
    const project = initialProjects.find((item) => item.slug === slug);
    return project ? hydrate(project, true) : null;
  }

  const [row] = await db.select().from(portfolioProjects)
    .where(and(eq(portfolioProjects.slug, slug), includeDrafts ? undefined : eq(portfolioProjects.published, true)));
  if (!row) return null;

  const images = await db.select(imageInfo).from(portfolioImages)
    .where(eq(portfolioImages.slug, slug)).orderBy(portfolioImages.order);
  return hydrate(row.content, row.published, images);
}

export async function insertProject(project: Project) {
  const rows = await requireDb().insert(portfolioProjects).values({ slug: project.slug, content: project })
    .onConflictDoNothing().returning({ slug: portfolioProjects.slug });
  return rows.length === 1;
}

export async function updateProject(project: Project) {
  const { rowCount } = await requireDb().update(portfolioProjects).set({ content: project }).where(eq(portfolioProjects.slug, project.slug));
  return rowCount === 1;
}

export async function setPublished(slug: string, published: boolean) {
  const { rowCount } = await requireDb().update(portfolioProjects).set({ published }).where(eq(portfolioProjects.slug, slug));
  return rowCount === 1;
}

export async function removeProject(slug: string) {
  const { rowCount } = await requireDb().delete(portfolioProjects).where(eq(portfolioProjects.slug, slug));
  return rowCount === 1;
}

export const maxProjectImages = 6;

export async function addProjectImage(slug: string, info: Omit<ProjectImage, "src">, image: Buffer) {
  return requireDb().transaction(async (tx) => {
    const [project] = await tx.select({ slug: portfolioProjects.slug }).from(portfolioProjects)
      .where(eq(portfolioProjects.slug, slug)).for("update");
    if (!project) return false;

    const count = await tx.$count(portfolioImages, eq(portfolioImages.slug, slug));
    if (count >= maxProjectImages) return false;

    await tx.insert(portfolioImages).values({ slug, ...info, image });
    return true;
  });
}

export async function removeProjectImage(slug: string, id: string) {
  const { rowCount } = await requireDb().delete(portfolioImages).where(and(eq(portfolioImages.slug, slug), eq(portfolioImages.id, id)));
  return rowCount === 1;
}

export async function readProjectImage(id: string, includeDrafts = false) {
  const db = getDb();
  if (!db) return undefined;
  const [row] = await db.select({ image: portfolioImages.image }).from(portfolioImages)
    .innerJoin(portfolioProjects, eq(portfolioImages.slug, portfolioProjects.slug))
    .where(and(eq(portfolioImages.id, id), includeDrafts ? undefined : eq(portfolioProjects.published, true)));
  return row?.image;
}
