import Link from "next/link";
import { Container, NumberedLabel, Section } from "@/components/layout/primitives";
import { Marquee } from "@/components/ui/marquee";
import { homeCopy } from "@/lib/queries/home";

/**
 * The studio note.
 *
 * Seven columns of text against five columns of pull quote, staggered so the
 * quote starts lower. That stagger is one of the deliberate breaks in an
 * otherwise uniform rhythm (RHYTHM 2).
 *
 * The orange dot that used to sit on the quote plate is gone: it was the same
 * motif as the wordmark dot, scaled up, with no job of its own.
 */
export async function StudioIntro() {
  const { text, links } = await homeCopy("studio");

  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <NumberedLabel index="04" label={text.eyebrow} />
            <h2 className="mt-5 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance">
              {text.title}
            </h2>
            <div className="prose-body mt-6 space-y-4">
              <p>{text.body1}</p>
              <p>{text.body2}</p>
            </div>
            <Link
              href={links.button}
              className="group mt-8 inline-flex min-h-11 items-center gap-2 font-label text-sm font-medium text-text transition-colors hover:text-text"
            >
              {text.button}
              <span
                aria-hidden="true"
                className="h-0.5 w-6 bg-text transition-[width] duration-150 ease-out group-hover:w-10"
              />
            </Link>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pt-16">
            <Marquee
              items={[text.marquee1, text.marquee2, text.marquee3, text.marquee4]}
              className="mb-8 border-t border-border pt-6"
              speed={25}
              gap={64}
            />
            <figure className="rounded-md border border-border-strong p-6 md:p-8">
              <blockquote>
                <p className="font-display text-[1.375rem] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-text">
                  &ldquo;{text.quote}&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4 font-label text-sm text-muted-foreground">
                {text.quoteAttribution}
              </figcaption>
            </figure>
            <p className="mt-6">
              <Link
                href={links.link}
                className="inline-flex min-h-11 items-center font-label text-sm text-muted-foreground underline decoration-text decoration-2 underline-offset-4 transition-colors hover:text-text"
              >
                {text.link}
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
