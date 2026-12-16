import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin-form";
import { AdminSelect } from "@/components/admin-select";
import { DashboardBackLink } from "@/components/dashboard-nav";
import { SectionHeading } from "@/components/section-heading";
import { requireAdmin } from "@/lib/admin-auth";
import { getServiceForAdmin } from "@/lib/service-store";
import { serviceAccess, serviceCategories } from "@/lib/services";
import { saveService } from "../actions";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const creating = id === "new";
  const service = creating ? null : await getServiceForAdmin(id);
  if (!creating && !service) notFound();

  return (
    <div className="service-editor">
      <SectionHeading page path={`dashboard/services/${id}`} title={service?.name ?? "Add service"}
        action={<DashboardBackLink href="/dashboard/services" label="Back to services" />} />
      <div className="admin-panel">
        <AdminForm action={saveService.bind(null, service?.id ?? null)} label="Save service">
          <div className="admin-field-grid">
            <label>Service name<input name="name" required maxLength={80} defaultValue={service?.name} /></label>
            <label>HTTPS address<input name="url" type="url" required maxLength={500} defaultValue={service?.url} /></label>
          </div>
          <label>Short description<textarea name="description" required rows={3} maxLength={240} defaultValue={service?.description} /></label>
          <div className="admin-field-grid">
            <AdminSelect name="category" label="Category" options={serviceCategories} defaultValue={service?.category ?? serviceCategories[0]} />
            <AdminSelect name="access" label="Access" options={serviceAccess} defaultValue={service?.access ?? serviceAccess[0]} />
          </div>
          <label className="admin-checkbox"><input type="checkbox" name="published" defaultChecked={service?.published} /> Show on public site</label>
          <label className="admin-checkbox"><input type="checkbox" name="featured" defaultChecked={service?.featured} /> Feature in the directory</label>
        </AdminForm>
      </div>
    </div>
  );
}
