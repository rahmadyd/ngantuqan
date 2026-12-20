import "server-only";
import { cache } from "react";
import { en } from "@/lib/i18n/dictionaries/en";
import { id } from "@/lib/i18n/dictionaries/id";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { aboutSchema, sectionKeys, settingKey, type SectionKey, type AboutSection } from "@/lib/validations/about";

const labels = {
  hero: { eyebrow: "Label", title: "Heading", lede1: "First paragraph", lede2: "Second paragraph" },
  purpose: { visionEyebrow: "Vision heading", vision: "Vision", missionEyebrow: "Mission heading", mission: "Mission" },
  philosophy: { philosophyEyebrow: "Label", philosophyTitle: "Heading" },
  workflow: { workflowEyebrow: "Label", workflowTitle: "Heading" },
  image: { closingAlt: "Image description for screen readers" },
  closing: { closingTitle: "Heading", closingLede: "Description", closingButton: "Button text" },
} as const;

export function sectionFields(key: SectionKey) {
  const fields = Object.entries(labels[key]).map(([name, label]) => {
    const field = name as Exclude<keyof typeof en.about, "workflow" | "philosophy">;
    return { name, label: String(label), en: key === "image" ? "" : en.about[field], id: key === "image" ? "" : id.about[field] };
  });
  if (key === "workflow" || key === "philosophy") {
    en.about[key].forEach((item, index) => {
      for (const part of ["title", "body"] as const) {
        fields.push({
          name: key + "_" + index + "_" + part,
          label: (key === "workflow" ? "Step " : "Principle ") + (index + 1) + " " + part,
          en: item[part],
          id: id.about[key][index][part],
        });
      }
    });
  }
  return fields;
}

export function defaults(key: SectionKey): AboutSection {
  const fields = sectionFields(key);
  return {
    visible: key !== "image",
    text: Object.fromEntries(fields.map(f => [f.name, f.en])),
    translations: { id: Object.fromEntries(fields.map(f => [f.name, f.id])) },
    image: "",
    href: "/contact",
  };
}

export const readAbout = cache(async () => {
  const db = isSupabaseConfigured ? await createClient() : null;
  const { data, error } = db ? await db.from("site_settings")
    .select("setting_key,setting_value").in("setting_key", sectionKeys.map(settingKey))
    .eq("is_public", true) : { data: null, error: null };
  if (error) console.error("[about]", error.message);
  const sections = {} as Record<SectionKey, AboutSection>;
  for (const key of sectionKeys) {
    const row = data?.find(r => r.setting_key === settingKey(key));
    const parsed = aboutSchema.safeParse(row?.setting_value);
    sections[key] = parsed.success ? parsed.data : defaults(key);
  }
  return { sections, error };
});

export async function aboutPage(locale: "en" | "id") {
  const { sections } = await readAbout();
  const dictionary = locale === "id" ? id : en;
  const about = structuredClone(dictionary.about);
  for (const key of sectionKeys) {
    const section = sections[key];
    for (const { name } of sectionFields(key)) {
      const value = (locale === "id" && section.translations.id[name]) || section.text[name];
      if (!value) continue;
      const [, index, part] = name.split("_");
      if ((key === "workflow" || key === "philosophy") && (part === "title" || part === "body")) {
        about[key][Number(index)][part] = value;
      } else {
        Object.assign(about, { [name]: value });
      }
    }
  }
  return { about, sections };
}
