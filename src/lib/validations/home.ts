import { z } from "zod";

export const homeSections = {
  hero: "Hero",
  works: "Selected work",
  servicesOverview: "Services",
  studio: "Studio",
  products: "Shop",
  why: "Why work with us",
  testimonials: "Testimonials",
  cta: "Closing CTA",
} as const;

export type HomeKey = keyof typeof homeSections;
export const homeKeys = Object.keys(homeSections) as HomeKey[];

// The older home.hero row contains different copy and is not a page editor record.
export const homeSetting = (key: HomeKey) => "pages.home." + key;

export const destinations = {
  "/work": "Work",
  "/services": "Services",
  "/shop": "Shop",
  "/about": "About",
  "/contact": "Contact",
};

const destination = z.enum(["/work", "/services", "/shop", "/about", "/contact"]);
const wording = z.record(z.string(), z.string().trim().max(3000));
export const homeSchema = z.object({
  visible: z.boolean(),
  text: wording,
  translations: z.object({ id: wording }),
  links: z.record(z.string(), destination),
});
export type HomeRecord = z.infer<typeof homeSchema>;
