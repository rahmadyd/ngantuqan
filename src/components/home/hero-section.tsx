import { Container, ContourMark, NumberedLabel } from "@/components/layout/primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { homeCopy } from "@/lib/queries/home";

export async function HeroSection() {
  const { text, links } = await homeCopy("hero");

  return (
    <section className="border-b border-border bg-background">
      <Container className="relative py-12 md:py-16 lg:py-20">
        <ContourMark />
        <div className="max-w-2xl">
          <NumberedLabel index="01" label={text.eyebrow} />

          <h1 className="mt-6 max-w-[28ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-balance text-text">
            {text.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {text.lede}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <ButtonLink href={links.ctaContact} variant="primary" size="lg">
              {text.ctaContact}
            </ButtonLink>
            <ButtonLink href={links.ctaDiscover} variant="outline" size="lg">
              {text.ctaDiscover}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
