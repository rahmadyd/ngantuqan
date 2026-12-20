import "server-only";
import { cache } from "react";
import { en, type Dictionary } from "@/lib/i18n/dictionaries/en";
import { id } from "@/lib/i18n/dictionaries/id";
import { getLocale } from "@/lib/i18n/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { homeKeys, homeSchema, homeSetting, type HomeKey, type HomeRecord } from "@/lib/validations/home";

function fields(t: Dictionary) {
  const intro = (item: typeof t.works | typeof t.products | typeof t.servicesOverview) => ({
    eyebrow: item.eyebrow, title: item.title, lede: item.lede,
    emptyTitle: item.emptyTitle, emptyDescription: item.emptyDescription,
  });
  return {
    hero: {
      eyebrow: t.hero.eyebrow, title: t.hero.title, lede: t.hero.lede,
      ctaContact: t.hero.ctaContact, ctaDiscover: t.hero.ctaDiscover,
    },
    works: { ...intro(t.works), button: t.works.button },
    servicesOverview: {
      ...intro(t.servicesOverview), button: t.services.allServices, emptyButton: t.nav.services,
    },
    studio: {
      ...t.studio,
      marquee1: "Original artwork", marquee2: "Project-ready files",
      marquee3: "Clear communication", marquee4: "Transparent pricing",
    },
    products: { ...intro(t.products), button: t.products.button },
    why: {
      eyebrow: t.why.eyebrow, title: t.why.title,
      ...Object.fromEntries(t.why.reasons.flatMap((item, i) => [
        ["title" + (i + 1), item.title], ["body" + (i + 1), item.body],
      ])),
    },
    testimonials: { eyebrow: t.testimonials.eyebrow, title: t.testimonials.title },
    cta: { ...t.cta },
  } satisfies Record<HomeKey, Record<string, string>>;
}

const english = fields(en);
const indonesian = fields(id);
const links: Record<HomeKey, HomeRecord["links"]> = {
  hero: { ctaContact: "/contact", ctaDiscover: "/work" },
  works: { button: "/work" },
  servicesOverview: { button: "/services" },
  studio: { button: "/about", link: "/contact" },
  products: { button: "/shop" },
  why: {},
  testimonials: {},
  cta: { button: "/contact", secondary: "/services" },
};

export function homeDefaults(key: HomeKey): HomeRecord {
  return { visible: true, text: english[key], translations: { id: indonesian[key] }, links: links[key] };
}

export const readHome = cache(async () => {
  const db = isSupabaseConfigured ? await createClient() : null;
  const { data, error } = db
    ? await db.from("site_settings").select("setting_key,setting_value")
        .in("setting_key", homeKeys.map(homeSetting)).eq("is_public", true)
    : { data: null, error: null };
  if (error) console.error("[home]", error.message);
  const sections = {} as Record<HomeKey, HomeRecord>;
  for (const key of homeKeys) {
    const row = data?.find(item => item.setting_key === homeSetting(key));
    const parsed = homeSchema.safeParse(row?.setting_value);
    const defaults = homeDefaults(key);
    const stored = parsed.success ? parsed.data : defaults;
    sections[key] = {
      visible: stored.visible,
      text: { ...defaults.text, ...stored.text },
      translations: { id: { ...defaults.translations.id, ...stored.translations.id } },
      links: { ...defaults.links, ...stored.links },
    };
  }
  return { sections, error };
});

export async function homeCopy(key: HomeKey) {
  const [{ sections }, locale] = await Promise.all([readHome(), getLocale()]);
  const section = sections[key];
  const text = { ...section.text };
  if (locale === "id") {
    for (const name of Object.keys(text)) {
      text[name] = section.translations.id[name] || text[name];
    }
  }
  return { text, links: section.links };
}
