import { Container, NumberedLabel } from "@/components/layout/primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary } from "@/lib/i18n/server";

/**
 * The hero.
 *
 * Single column layout with numbered rail. No editorial plate.
 */
export async function HeroSection() {
  const t = await getDictionary();

  return (
    <section className="border-b border-border bg-background">
      <Container className="py-12 md:py-16 lg:py-20">
        <div className="max-w-2xl">
          <NumberedLabel index="01" label={t.hero.eyebrow} />

          <h1 className="mt-6 max-w-[28ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-balance text-text">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {t.hero.lede}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <ButtonLink href="/contact" variant="primary" size="lg">
              {t.hero.ctaContact}
            </ButtonLink>
            <ButtonLink href="/work" variant="outline" size="lg">
              {t.hero.ctaDiscover}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
