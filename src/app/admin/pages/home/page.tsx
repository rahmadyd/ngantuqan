import Link from "next/link";
import { AdminPage } from "@/components/admin/admin-page";
import { PageSectionForm } from "@/components/admin/page-section-form";
import type { FieldConfig } from "@/components/admin/field-config";
import { saveHome } from "@/lib/actions/home";
import { requireAdmin } from "@/lib/supabase/guards";
import { homeDefaults, readHome } from "@/lib/queries/home";
import { destinations, homeKeys, homeSections, type HomeKey, type HomeRecord } from "@/lib/validations/home";

const labels: Record<string, string> = {
  eyebrow: "Label", title: "Heading", lede: "Introduction",
  ctaContact: "Primary button", ctaDiscover: "Secondary button",
  button: "Button text", secondary: "Secondary button", link: "Contact link",
  emptyTitle: "Empty state heading", emptyDescription: "Empty state description",
  emptyButton: "Empty state button", body1: "First paragraph", body2: "Second paragraph",
  quote: "Quote", quoteAttribution: "Attribution", title1: "First line", title2: "Second line",
};

const catalogues: Partial<Record<HomeKey, [string, string]>> = {
  works: ["/admin/portfolio", "Edit featured projects"],
  servicesOverview: ["/admin/services", "Edit services"],
  products: ["/admin/products", "Edit featured products"],
  testimonials: ["/admin/testimonials", "Edit testimonials"],
};

function labelFor(key: HomeKey, name: string) {
  if (key === "why" && /\d$/.test(name)) {
    return "Reason " + name.slice(-1) + (name.startsWith("title") ? " heading" : " description");
  }
  if (name.startsWith("marquee")) return "Scrolling text " + name.slice(-1);
  return labels[name] ?? name;
}

function fieldsFor(key: HomeKey, section: HomeRecord) {
  const defaults = homeDefaults(key);
  const fields: FieldConfig[] = [];
  for (const name of Object.keys(defaults.text)) {
    const field = key + "_" + name;
    const label = labelFor(key, name);
    fields.push({
      name: field, label, required: true, rows: 3,
      type: /^(lede|body\d|quote|emptyDescription)$/.test(name) ? "textarea" : "text",
      value: section.text[name], translatable: true,
      translations: { id: { [field]: section.translations.id[name] } },
    });
    if (defaults.links[name]) {
      fields.push({
        name: key + "_href_" + name, label: label + " destination",
        type: "select", value: section.links[name],
        options: Object.entries(destinations).map(([value, label]) => ({ value, label })),
      });
    }
  }
  return fields;
}

export default async function EditHome() {
  await requireAdmin();
  const { sections, error } = await readHome();
  if (error) throw new Error("Unable to load Home settings.");
  return (
    <AdminPage
      title="Edit Home"
      description="Save each section separately. Visibility applies to both languages. Leave an Indonesian field empty to use the English text."
      actions={<a href="/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">View saved page</a>}
    >
      <Link href="/admin/pages" className="inline-block text-sm underline underline-offset-4">Back to Pages</Link>
      <div className="max-w-4xl divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
        {homeKeys.map(key => {
          const section = sections[key];
          const catalogue = catalogues[key];
          return (
            <details key={key} id={key} className="scroll-mt-24">
              <summary className="cursor-pointer px-4 py-5 marker:text-primary hover:bg-surface-raised sm:px-6">
                <span className="ml-1 font-display text-lg font-semibold">{homeSections[key]}</span>
                <span className="ml-3 text-sm text-muted-foreground">{section.visible ? "Enabled" : "Hidden"}</span>
              </summary>
              {catalogue && (
                <div className="px-4 text-sm sm:px-6">
                  <Link className="text-primary underline underline-offset-4" href={catalogue[0]}>{catalogue[1]}</Link>
                  {key === "testimonials" && (
                    <p className="mt-2 text-muted-foreground">This section appears only when a published client testimonial is available. Demo entries stay hidden.</p>
                  )}
                </div>
              )}
              <PageSectionForm
                action={saveHome.bind(null, key)} page="Home" label={homeSections[key]}
                fields={fieldsFor(key, section)} visible={section.visible}
              />
            </details>
          );
        })}
      </div>
    </AdminPage>
  );
}
