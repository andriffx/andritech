export const serviceCategories = [
  "Web Applications", "Developer Tools", "Network & Infrastructure", "Automation",
  "Cloud & Storage", "Media & Entertainment", "Utilities", "Experiments",
] as const;

export type ServiceCategory = (typeof serviceCategories)[number];

export const serviceAccess = ["Public Access", "Login Required"] as const;

export type Service = {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  access: (typeof serviceAccess)[number];
  url: `https://${string}`;
  featured?: boolean;
};

export function filterServices(items: readonly Service[], query: string, category: ServiceCategory | "All") {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    const searchable = `${item.name} ${item.description} ${item.category} ${item.url}`.toLowerCase();
    return (category === "All" || item.category === category)
      && terms.every((term) => searchable.includes(term));
  }).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export const statusLabels = {
  operational: "Operational",
  degraded: "Degraded",
  maintenance: "Maintenance",
  unavailable: "Unavailable",
  unknown: "Unknown",
} as const;

export type ServiceStatus = keyof typeof statusLabels;

export function readPublicStatuses(feed: unknown, listed: readonly Service[]) {
  const statuses: Partial<Record<string, ServiceStatus>> = Object.create(null);
  const values = feed && typeof feed === "object" && !Array.isArray(feed)
    ? feed as Record<string, unknown>
    : {};

  for (const { id } of listed) {
    const value = Object.hasOwn(values, id) ? values[id] : undefined;
    statuses[id] = typeof value === "string" && Object.hasOwn(statusLabels, value)
      ? value as ServiceStatus
      : "unknown";
  }

  return statuses;
}
