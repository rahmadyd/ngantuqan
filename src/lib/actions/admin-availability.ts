"use server";

import { revalidatePath } from "next/cache";
import {
  adminDb,
  adminSession,
  fieldErrors,
  invalid,
  logActivity,
  notAuthorised,
  revalidateAdmin,
  revalidatePublic,
} from "@/lib/actions/admin-helpers";
import { type AdminActionState } from "@/lib/actions/admin-state";
import {
  AVAILABILITY_PAGES,
  type PageKey,
} from "@/lib/availability-catalog";
import { availabilitySchema } from "@/lib/validations/admin";
import type { Json } from "@/types/database.types";

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Saves the maintenance switch and the per-page switches.
 *
 * The row is keyed by `setting_key: "availability"` and flagged public, so the
 * anonymous read layer can see it. The whole object is rewritten on each save:
 * it is small and keeping it atomic stops a half-applied toggle.
 */
export async function saveAvailability(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const session = await adminSession();
  if (!session) return notAuthorised();

  const pageFlags = Object.fromEntries(
    AVAILABILITY_PAGES.map((page) => [
      page.key,
      formData.get(`page_${page.key}`) !== null,
    ]),
  );

  const parsed = availabilitySchema.safeParse({
    maintenance_enabled: formData.get("maintenance_enabled") !== null,
    show_shop_shortcut: formData.has("show_shop_shortcut"),
    maintenance_title: text(formData, "maintenance_title"),
    maintenance_message: text(formData, "maintenance_message"),
    tr_id_maintenance_title: text(formData, "tr_id_maintenance_title"),
    tr_id_maintenance_message: text(formData, "tr_id_maintenance_message"),
    pages: pageFlags,
  });

  if (!parsed.success) {
    return invalid("Please check the highlighted fields.", fieldErrors(parsed.error));
  }

  const input = parsed.data;

  const pages = Object.fromEntries(
    AVAILABILITY_PAGES.map((page) => [page.key, input.pages[page.key] !== false]),
  ) as Record<PageKey, boolean>;

  const settingValue = {
    maintenance: {
      enabled: input.maintenance_enabled,
      title: input.maintenance_title,
      message: input.maintenance_message,
      translations: {
        id: {
          title: input.tr_id_maintenance_title || input.maintenance_title,
          message: input.tr_id_maintenance_message || input.maintenance_message,
        },
      },
    },
    pages,
    showShopShortcut: input.show_shop_shortcut,
  } as unknown as NonNullable<Json>;

  const supabase = await adminDb();
  const { data, error } = await supabase
    .from("site_settings")
    .upsert(
      {
        setting_key: "availability",
        setting_value: settingValue,
        is_public: true,
      },
      { onConflict: "setting_key" },
    )
    .select("id")
    .maybeSingle();

  if (error) {
    return { status: "error", message: error.message, fieldErrors: {} };
  }

  await logActivity(supabase, "update", "site_setting", data?.id ?? null, {
    key: "availability",
    maintenance: input.maintenance_enabled,
    showShopShortcut: input.show_shop_shortcut,
  });

  revalidateAdmin("/admin/availability");
  revalidatePublic();
  revalidatePath("/maintenance");

  return {
    status: "success",
    message: "Availability saved.",
    fieldErrors: {},
  };
}
