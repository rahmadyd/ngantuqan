import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { ServiceCard } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/feedback";
import { getDictionary } from "@/lib/i18n/server";
import type { Service } from "@/types/models";

export async function ServicesOverview({ services }: { services: Service[] }) {
  const t = await getDictionary();

  return (
    <Section tone="sunken">
      <Container>
        <SectionHeading
          index="03"
          eyebrow={t.servicesOverview.eyebrow}
          title={t.servicesOverview.title}
          lede={t.servicesOverview.lede}
        />

        {services.length > 0 ? (
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 5).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}

            {/* The sixth cell is navigation, not a card. Five equal cards in a
                three column grid used to leave a hole the width of a service;
                an odd count is an invitation to put something useful there. */}
            <Link
              href="/services"
              className="group flex min-h-44 flex-col justify-between rounded-md border border-border-strong p-5 transition-colors hover:border-text"
            >
              <span className="label">
                <span className="label-number">03.1</span>
                <span aria-hidden="true" className="text-accent">
                  /
                </span>
                <span className="label-rule" />
                <span>{t.services.allServices}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-display text-xl font-medium tracking-[-0.02em] text-text transition-colors group-hover:text-text">
                {t.servicesOverview.title}
                <span
                  aria-hidden="true"
                  className="h-0.5 w-6 bg-text transition-[width] duration-150 ease-out group-hover:w-10"
                />
              </span>
            </Link>
          </div>
        ) : (
          <EmptyState
            className="mt-10"
            title={t.servicesOverview.emptyTitle}
            description={t.servicesOverview.emptyDescription}
            action={
              <ButtonLink href="/services" variant="outline">
                {t.nav.services}
              </ButtonLink>
            }
          />
        )}
      </Container>
    </Section>
  );
}
