"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { saveServiceRecord } from "@/lib/service-store";
import { serviceAccess, serviceCategories } from "@/lib/services";

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function saveService(existingId: string | null, _previous: string, data: FormData) {
  await requireAdmin();

  const name = field(data, "name");
  const description = field(data, "description");
  const category = serviceCategories.find((value) => value === field(data, "category"));
  const access = serviceAccess.find((value) => value === field(data, "access"));
  const address = field(data, "url");
  const url = URL.parse(address);
  if (!name || name.length > 80 || !description || description.length > 240 || !category || !access) {
    return "Enter a name, a short description, a category, and an access type.";
  }
  if (!url || url.protocol !== "https:" || url.username || url.password || address.length > 500) {
    return "Enter an HTTPS URL without credentials.";
  }

  const id = existingId ?? name.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!id || id === "new" || id.length > 90) return "Choose a different service name.";

  let saved;
  try {
    saved = await saveServiceRecord({
      id, name, description, category, access, url: url.href as `https://${string}`,
      featured: data.get("featured") === "on",
    }, data.get("published") === "on", !existingId);
  } catch (error) {
    console.error("Could not save service", error);
    return "Could not save the service. Try again.";
  }
  if (!saved) {
    if (existingId) notFound();
    return "A service already uses this name. Choose a different name.";
  }

  for (const path of ["/", "/services", "/status", "/api/status", "/dashboard/services"]) revalidatePath(path);
  redirect(`/dashboard/services?notice=${existingId ? "service-saved" : "service-created"}`);
}
