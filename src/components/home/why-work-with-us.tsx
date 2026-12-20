import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { homeCopy } from "@/lib/queries/home";

/**
 * Four commitments.
 *
 * Text columns divided by one hairline, not four identical boxes. The boxes
 * were the template; a numbered column with a rule is the same information
 * without four borders competing for attention (R-14).
 */
export async function WhyWorkWithUs() {
  const { text } = await homeCopy("why");

  return (
    <Section tone="sunken">
      <Container>
        <SectionHeading index="06" eyebrow={text.eyebrow} title={text.title} />

        <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((number, index) => (
            <div
              key={number}
              className="border-t border-border-strong pt-4"
            >
              <span className="font-display text-xs tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg leading-snug font-medium tracking-[-0.02em]">
                {text["title" + number]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {text["body" + number]}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
