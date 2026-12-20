"use server";

import { adminDb, adminSession, logActivity, notAuthorised, revalidateAdmin, revalidatePublic } from "./admin-helpers";
import { adminError, type AdminActionState } from "./admin-state";
import { sectionFields } from "@/lib/queries/about";
import { aboutSchema, sectionKeys, settingKey, type SectionKey } from "@/lib/validations/about";

export async function saveAbout(key: SectionKey, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!(await adminSession())) return notAuthorised();
  if (!sectionKeys.includes(key)) return adminError("Unknown section.");
  const fields = sectionFields(key);
  const collect = (prefix: string) => Object.fromEntries(
    fields.map(({ name }) => [name, String(form.get(prefix + name) ?? "").trim()])
  );
  const parsed = aboutSchema.safeParse({
    visible: form.has("visible"),
    text: collect(""),
    translations: { id: collect("tr_id_") },
    image: key === "image" ? form.get("image") : "",
    href: key === "closing" ? form.get("href") : "/contact",
  });
  if (!parsed.success) return adminError("Check the selected options and limit each field to 3,000 characters.");
  const section = parsed.data;
  const db = await adminDb();
  if (key === "image") {
    if (!section.image) section.visible = false;
    else {
      const { data } = await db.from("media").select("id").eq("bucket", "public-media")
        .eq("path", section.image).like("mime_type", "image/%").maybeSingle();
      if (!data) return adminError("Select an image from the public Media Library.");
    }
  }
  for (const field of fields) {
    if (!section.text[field.name] && (key !== "image" || section.visible)) {
      return adminError("Enter the English text for " + field.label + ".");
    }
  }
  const { data, error } = await db.from("site_settings").upsert({
    setting_key: settingKey(key), setting_value: section, is_public: true,
  }, { onConflict: "setting_key" }).select("id").single();
  if (error) return adminError("Could not save the section. Please try again.");
  await logActivity(db, "update", "site_settings", data.id, { section: key });
  revalidateAdmin("/admin/pages/about", "/admin/content");
  revalidatePublic();
  return { status: "success", message: section.visible ? "Saved and visible on About." : "Saved and hidden on About.", fieldErrors: {} };
}
