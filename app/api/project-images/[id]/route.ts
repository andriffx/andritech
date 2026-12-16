import { isAdmin } from "@/lib/admin-auth";
import { readProjectImage } from "@/lib/project-store";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cache = { "Cache-Control": "private, no-store" };
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id)) return new Response(null, { status: 404, headers: cache });

  const image = await readProjectImage(id) ?? (await isAdmin() ? await readProjectImage(id, true) : undefined);
  if (!image) return new Response(null, { status: 404, headers: cache });

  return new Response(new Uint8Array(image), {
    headers: { ...cache, "Content-Type": "image/webp", "X-Content-Type-Options": "nosniff" },
  });
}
