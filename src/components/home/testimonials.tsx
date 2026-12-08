import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { getDictionary } from "@/lib/i18n/server";
import type { Testimonial } from "@/types/models";

/**
 * Client words.
 *
 * Quotes on paper with a hairline between them, no cards. The display face
 * carries the quote and DM Sans carries the attribution, which is the only
 * hierarchy a pull quote needs.
 *
 * Returns nothing when there is nothing real to show. A section built from
 * sample quotes is worse than no section (R-18, R-38), so the page decides what
 * reaches this component and an empty list means the section does not exist.
 */
export async function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const t = await getDictionary();

  if (testimonials.length === 0) return null;

  return (
    <Section>
      <Container>
        <SectionHeading index="07" eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col border-t border-border-strong pt-5"
            >
              <blockquote className="flex-1 font-display text-lg leading-[1.35] font-medium tracking-[-0.02em] text-balance text-text">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-label text-sm font-medium text-text">
                  {testimonial.customer_name}
                </p>
                {testimonial.customer_role ? (
                  <p className="mt-0.5 font-label text-xs text-muted-foreground">
                    {testimonial.customer_role}
                  </p>
                ) : null}
                {testimonial.project ? (
                  <p className="mt-2 font-label text-xs text-muted-foreground">
                    {testimonial.project.title}
                  </p>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
