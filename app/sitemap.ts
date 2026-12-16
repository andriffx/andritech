import type { MetadataRoute } from "next";
import { navigation, site } from "@/lib/site";
import { listProjects } from "@/lib/project-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listProjects();
  return [...navigation.map(({ href }) => href), "/status", ...projects.map(({ slug }) => `/projects/${slug}`)]
    .map((path) => ({ url: new URL(path, site.url).href }));
}
