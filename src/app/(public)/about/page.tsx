import type { Metadata } from "next";
import Image from "next/image";
import { Container, ContourMark, Eyebrow, Section } from "@/components/layout/primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { aboutPage } from "@/lib/queries/about";
import { publicMediaUrl } from "@/lib/supabase/storage";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { PageUnavailable } from "@/components/public/page-unavailable";
import { isPageEnabled } from "@/lib/queries/availability";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();

  return {
    title: t.nav.about,
    description: "ngantuqan is an independent illustration and design studio. Learn how we work and what we stand for.",
  };
}

const WORKFLOW_STEPS = ["01", "02", "03", "04", "05"];

export default async function AboutPage() {
  if (!(await isPageEnabled("about"))) {
    return <PageUnavailable pageKey="about" />;
  }

  const { about, sections } = await aboutPage(await getLocale());
  const image = sections.image.visible && sections.image.image
    ? publicMediaUrl("public-media", sections.image.image)
    : null;
  const workflow = about.workflow.map((item, index) => ({
    step: WORKFLOW_STEPS[index],
    title: item.title,
    body: item.body,
  }));

  return (
    <>
      {!sections.hero.visible && <h1 className="sr-only">{about.title}</h1>}
      {sections.hero.visible && (
        <section className="relative border-b border-border bg-surface-sunken py-16 md:py-24">
          <ContourMark cropped />
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Eyebrow>{about.eyebrow}</Eyebrow>
                <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-balance">
                  {about.title}
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pt-14">
                <p className="prose-body-strong">{about.lede1}</p>
                <p className="prose-body mt-4">{about.lede2}</p>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Vision & mission */}
      {sections.purpose.visible && (
        <Section>
          <Container>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-surface-tint p-8">
                <Eyebrow>{about.visionEyebrow}</Eyebrow>
                <p className="mt-4 font-display text-2xl leading-snug font-medium text-balance">
                  {about.vision}
                </p>
              </div>
              <div className="rounded-xl bg-accent/15 p-8">
                <Eyebrow>{about.missionEyebrow}</Eyebrow>
                <p className="mt-4 font-display text-2xl leading-snug font-medium text-balance">
                  {about.mission}
                </p>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Philosophy */}
      {sections.philosophy.visible && (
        <Section tone="sunken">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Eyebrow>{about.philosophyEyebrow}</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
                  {about.philosophyTitle}
                </h2>
              </div>
              <div className="lg:col-span-7 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {about.philosophy.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-display text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Workflow */}
      {sections.workflow.visible && (
        <Section>
          <Container>
            <div className="max-w-2xl">
              <Eyebrow>{about.workflowEyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.02em]">
                {about.workflowTitle}
              </h2>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
              {workflow.map((item) => (
                <li
                  key={item.step}
                  className="relative rounded-lg border border-border bg-surface p-6 shadow-sm"
                >
                  <span className="font-display text-3xl font-semibold text-text">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      )}

      {/* Closing visual */}
      {image && (
        <section className="pb-16 md:pb-24">
          <Container>
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={image}
                alt={about.closingAlt}
                sizes="(max-width: 1320px) 100vw, 1320px"
                width={1320}
                height={750}
                className="h-auto w-full"
              />
            </div>
          </Container>
        </section>
      )}

      {sections.closing.visible && (
        <section className="bg-surface text-text py-16 md:py-20">
          <Container>
            <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
                  {about.closingTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-text/70">
                  {about.closingLede}
                </p>
              </div>
              <ButtonLink href={sections.closing.href} variant="cream" size="lg">
                {about.closingButton}
              </ButtonLink>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
