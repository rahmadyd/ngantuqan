import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/layout/primitives";
import { resolveMaintenanceCopy } from "@/lib/availability-catalog";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { getSiteAvailability } from "@/lib/queries/availability";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();

  return {
    title: t.availability.maintenanceLabel,
    robots: { index: false, follow: false },
  };
}

export default async function MaintenancePage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const availability = await getSiteAvailability();
  const copy = resolveMaintenanceCopy(availability, locale);

  return (
    <main id="main" className="flex min-h-screen items-center bg-background">
      <Container>
        <div className="mx-auto max-w-2xl py-24">
          <Eyebrow>{t.availability.maintenanceLabel}</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-balance">
            {copy.title}
          </h1>
          <p className="prose-body mt-6 max-w-xl">{copy.message}</p>
          <p className="mt-8 font-label text-sm text-muted-foreground">
            {t.availability.maintenanceNote}
          </p>
        </div>
      </Container>
    </main>
  );
}
