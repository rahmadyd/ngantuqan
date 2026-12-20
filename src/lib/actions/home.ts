"use server";

import { adminDb, adminSession, logActivity, notAuthorised, revalidateAdmin, revalidatePublic } from "./admin-helpers";
import { adminError, type AdminActionState } from "./admin-state";
import { homeDefaults } from "@/lib/queries/home";
import { homeKeys, homeSchema, homeSetting, type HomeKey } from "@/lib/validations/home";

export async function saveHome(key: HomeKey, _: AdminActionState, form: FormData): Promise<AdminActionState> {
  if (!(await adminSession())) return notAuthorised();
  if (!homeKeys.includes(key)) return adminError("Unknown section.");
  const defaults = homeDefaults(key);
  const collect = (names: string[], prefix: string) => Object.fromEntries(
    names.map(name => [name, form.get(prefix + name)])
  );
  const fields = Object.keys(defaults.text);
  const parsed = homeSchema.safeParse({
    visible: form.has("visible"),
    text: collect(fields, key + "_"),
    translations: { id: collect(fields, "tr_id_" + key + "_") },
    links: collect(Object.keys(defaults.links), key + "_href_"),
  });
  if (!parsed.success) return adminError("Check the link destinations and limit each field to 3,000 characters.");
  if (fields.some(name => !parsed.data.text[name])) return adminError("Complete all English fields.");
  const db = await adminDb();
  const { data, error } = await db.from("site_settings").upsert({
    setting_key: homeSetting(key), setting_value: parsed.data, is_public: true,
  }, { onConflict: "setting_key" }).select("id").single();
  if (error) return adminError("Could not save this section. Please try again.");
  await logActivity(db, "update", "site_settings", data.id, { section: homeSetting(key) });
  revalidateAdmin("/admin/pages/home", "/admin/content");
  revalidatePublic();
  return {
    status: "success", fieldErrors: {},
    message: parsed.data.visible ? "Saved and enabled on Home." : "Saved and hidden on Home.",
  };
}
