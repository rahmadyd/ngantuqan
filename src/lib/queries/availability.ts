import "server-only";

import { createPublicClient } from "@/lib/supabase/public";
import { cached } from "@/lib/cache";
import {
  DEFAULT_AVAILABILITY,
  normaliseAvailability,
  type PageKey,
  type SiteAvailability,
} from "@/lib/availability-catalog";

/**
 * Reads the site's availability switches.
 *
 * The row lives in `site_settings` under the key `availability` and is flagged
 * public so an anonymous visitor can read it. When the row is missing (a new
 * project, a demo dataset, a failed read) every page stays enabled and the
 * site is not thrown into maintenance by accident.
 */
export async function getSiteAvailability(): Promise<SiteAvailability> {
  return cached("site-availability", async () => {
    const supabase = createPublicClient();
    if (!supabase) return DEFAULT_AVAILABILITY;

    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("setting_value")
        .eq("setting_key", "availability")
        .maybeSingle();

      if (error || !data) return DEFAULT_AVAILABILITY;

      return normaliseAvailability(data.setting_value);
    } catch (error) {
      console.warn(
        "[availability] read failed, treating every page as enabled:",
        error,
      );
      return DEFAULT_AVAILABILITY;
    }
  });
}

/** True unless an administrator has switched this page off. */
export async function isPageEnabled(key: PageKey): Promise<boolean> {
  const availability = await getSiteAvailability();
  return availability.pages[key] !== false;
}
