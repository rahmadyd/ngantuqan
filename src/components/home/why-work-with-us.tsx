import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { getDictionary } from "@/lib/i18n/server";

/**
 * Four commitments.
 *
 * Text columns divided by one hairline, not four identical boxes. The boxes
 * were the template; a numbered column with a rule is the same information
 * without four borders competing for attention (R-14).
 */
export async function WhyWorkWithUs() {
  const t = await getDictionary();

  return (
    <Section tone="sunken">
      <Container>
        <SectionHeading index="06" eyebrow={t.why.eyebrow} title={t.why.title} />

        <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="border-t border-border-strong pt-4"
            >
              <span className="font-display text-xs tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg leading-snug font-medium tracking-[-0.02em]">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {reason.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
