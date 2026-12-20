import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function Pages() {
  await requireAdmin();
  return (
    <AdminPage title="Pages" description="Edit the content visitors see in English and Indonesian.">
      <Link href="/admin/pages/home" className="flex items-center justify-between rounded-lg border border-border bg-surface p-5 hover:border-text">
        <span className="font-display text-xl">Home</span>
        <span className="text-primary underline underline-offset-4">Edit Home</span>
      </Link>
      <Link href="/admin/pages/about" className="flex items-center justify-between rounded-lg border border-border bg-surface p-5 hover:border-text">
        <span className="font-display text-xl">About</span>
        <span className="text-primary underline underline-offset-4">Edit About</span>
      </Link>
    </AdminPage>
  );
}
