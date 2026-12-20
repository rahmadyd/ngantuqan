import Link from "next/link";
import { Container, Eyebrow } from "@/components/layout/primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { homeCopy } from "@/lib/queries/home";

/**
 * The closing band.
 *
 * The only ink-coloured band on the page, and the only place the accent button
 * appears above the fold of its own section. One action, one quiet link beside
 * it; the second filled button that used to sit here competed with the first.
 */
export async function HomeCta() {
  const { text, links } = await homeCopy("cta");

  return (
    <section className="bg-surface text-text py-20 md:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Eyebrow>{text.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance">
              {text.title1}
              <br />
              {text.title2}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-text/70">
              {text.lede}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-4 lg:justify-end">
            <ButtonLink href={links.button} variant="accent" size="lg">
              {text.button}
            </ButtonLink>
            <Link
              href={links.secondary}
              className="inline-flex min-h-11 items-center font-label text-sm font-medium text-text underline decoration-text/40 decoration-1 underline-offset-4 transition-colors hover:decoration-text"
            >
              {text.secondary}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
