import type { Metadata } from "next";
import { AdminPage } from "@/components/admin/admin-page";
import { AvailabilityForm } from "@/components/admin/availability-form";
import { getSiteAvailability } from "@/lib/queries/availability";
import { requireAdmin } from "@/lib/supabase/guards";

export const metadata: Metadata = {
  title: "Availability | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminAvailabilityPage() {
  await requireAdmin();
  const availability = await getSiteAvailability();

  return (
    <AdminPage
      title="Site availability"
      description="Pause the whole site for maintenance, or switch off a single page while you work on it."
    >
      <AvailabilityForm initial={availability} />
    </AdminPage>
  );
}
