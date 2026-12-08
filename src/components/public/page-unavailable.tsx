import Link from "next/link";
import {
  AVAILABILITY_PAGES,
  type PageKey,
} from "@/lib/availability-catalog";
import { Container, Eyebrow } from "@/components/layout/primitives";
import { getDictionary } from "@/lib/i18n/server";

/**
 * The notice a visitor sees when an administrator has switched a page off.
 *
 * It renders inside the public layout, so the header and footer stay in place
 * and the rest of the site is still one click away.
 */
export async function PageUnavailable({ pageKey }: { pageKey: PageKey }) {
  const t = await getDictionary();
  const page = AVAILABILITY_PAGES.find((item) => item.key === pageKey);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>{page?.label ?? t.nav.home}</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
            {t.availability.unavailableTitle}
          </h1>
          <p className="prose-body mt-5 max-w-xl">
            {t.availability.unavailableBody}
          </p>

          {pageKey !== "home" ? (
            <div className="mt-8">
              <Link
                href="/"
                className="font-label text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
              >
                {t.availability.backHome}
              </Link>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
