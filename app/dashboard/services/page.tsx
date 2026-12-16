import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DashboardAddLink } from "@/components/dashboard-nav";
import { SectionHeading } from "@/components/section-heading";
import { requireAdmin } from "@/lib/admin-auth";
import { listServices } from "@/lib/service-store";

export default async function ManageServicesPage() {
  await requireAdmin();
  const services = await listServices(true);
  return (
    <>
      <SectionHeading page path="dashboard/services" title="Services" description="Manage links in the public service directory."
        action={<DashboardAddLink href="/dashboard/services/new" label="Add service" />} />
      {services.length === 0 ? <p className="notice">No services added yet.</p> : (
        <ul className="admin-projects">
          {services.map((service) => (
            <li key={service.id}>
              <Link href={`/dashboard/services/${service.id}`} className="admin-project-link">
                <div><strong>{service.name}</strong><span>{service.category} · {service.access}</span></div>
                <span className="admin-visibility" data-published={service.published}>{service.published ? "Published" : "Draft"}</span>
                <ArrowRight size={16} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
