import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { PageSectionForm } from "@/components/admin/page-section-form";
import { saveAbout } from "@/lib/actions/about";
import type { FieldConfig } from "@/components/admin/field-config";
import { requireAdmin } from "@/lib/supabase/guards";
import { createClient } from "@/lib/supabase/server";
import { listMediaAssets } from "@/lib/queries/media";
import { readAbout, sectionFields } from "@/lib/queries/about";
import { aboutSections, sectionKeys } from "@/lib/validations/about";

export default async function EditAbout() {
  await requireAdmin();
  const [{ sections, error }, assets] = await Promise.all([
    readAbout(), listMediaAssets(await createClient()),
  ]);
  if (error) throw new Error("Unable to load About settings.");
  return (
    <AdminPage
      title="Edit About"
      description="Save each section separately. Visibility applies to both languages. Leave an Indonesian field empty to use the English text."
      actions={<a href="/about" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">View saved page</a>}
    >
      <Link href="/admin/pages" className="inline-block text-sm underline underline-offset-4">Back to Pages</Link>
      <div className="max-w-4xl divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
        {sectionKeys.map(key => {
          const section = sections[key];
          const fields: FieldConfig[] = sectionFields(key).map(({ name, label }) => ({
            name, label,
            type: /lede|body|^vision$|^mission$/i.test(name) ? "textarea" : "text",
            rows: 3,
            required: key !== "image",
            value: section.text[name],
            translatable: true,
            translations: section.translations,
          }));
          if (key === "closing") fields.push({
            name: "href", label: "Button destination", type: "select", value: section.href,
            options: [
              { label: "Contact", value: "/contact" }, { label: "Services", value: "/services" },
              { label: "Work", value: "/work" }, { label: "Shop", value: "/shop" },
              { label: "Home", value: "/" },
            ],
          });
          return (
            <details key={key} id={key} className="scroll-mt-24">
              <summary className="cursor-pointer px-4 py-5 marker:text-primary hover:bg-surface-raised sm:px-6">
                <span className="ml-1 font-display text-lg font-semibold">{aboutSections[key]}</span>
                <span className="ml-3 text-sm text-muted-foreground">{section.visible ? "Visible" : "Hidden"}</span>
              </summary>
              <PageSectionForm action={saveAbout.bind(null, key)} page="About" label={aboutSections[key]} fields={fields} visible={section.visible}
                image={key === "image" ? section.image : undefined} assets={key === "image" ? assets : []} />
            </details>
          );
        })}
      </div>
    </AdminPage>
  );
}
