import { z } from "zod";

export const aboutSections = {
  hero: "Hero",
  purpose: "Vision & mission",
  philosophy: "Philosophy",
  workflow: "Workflow",
  image: "Featured image",
  closing: "Closing CTA",
};

export type SectionKey = keyof typeof aboutSections;
export const sectionKeys = Object.keys(aboutSections) as SectionKey[];
export const settingKey = (key: SectionKey) => "about." + key;

export const aboutSchema = z.object({
  visible: z.boolean(),
  text: z.record(z.string(), z.string().trim().max(3000)),
  translations: z.object({ id: z.record(z.string(), z.string().trim().max(3000)) }),
  image: z.string().max(512).refine(path =>
    !path || (!path.startsWith("/") && !path.includes("..") && !/[\\:?#]/.test(path))
  ),
  href: z.enum(["/contact", "/services", "/work", "/shop", "/"]),
});

export type AboutSection = z.infer<typeof aboutSchema>;
