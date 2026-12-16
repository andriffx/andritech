import { listServices } from "@/lib/service-store";
import { readPublicStatuses } from "@/lib/services";

export async function GET() {
  const services = await listServices();
  const endpoint = process.env.MONITORING_FEED_URL;
  let feed: unknown;

  if (endpoint && services.length) {
    try {
      const response = await fetch(endpoint, {
        headers: process.env.MONITORING_FEED_TOKEN
          ? { Authorization: `Bearer ${process.env.MONITORING_FEED_TOKEN}` }
          : undefined,
        redirect: "error",
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      });
      if (response.ok) feed = await response.json();
    } catch {
      // A monitoring outage leaves the configured services in the Unknown state.
    }
  }

  return Response.json({ statuses: readPublicStatuses(feed, services) });
}
