import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { LocaleToggle } from "@/components/layout/locale-toggle";
import { Container } from "@/components/layout/primitives";
import { MobileNav, ProductSearch, SiteNav } from "@/components/layout/site-nav";
import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary } from "@/lib/i18n/server";
import type { SiteSettings } from "@/types/models";

/**
 * The header.
 *
 * White paper, one hairline underneath, no blur and no shadow. Every control in
 * the row is the same 44px square with the same hover wash; the only thing that
 * looks different is the primary action, and that is the point.
 *
 * Below 640px the labelled action does not fit next to the four controls, so it
 * lives in the drawer at full width and in the accent colour. That is a
 * deliberate breakpoint decision, not an omission.
 */
export async function SiteHeader({
  settings,
  showShopShortcut,
}: {
  settings: SiteSettings;
  showShopShortcut: boolean;
}) {
  const t = await getDictionary();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container>
        <div className="flex h-16 items-center justify-between gap-2 md:h-[4.5rem] md:gap-6 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Link
            href="/"
            aria-label={t.nav.home}
            className="inline-flex min-h-11 items-center transition-opacity hover:opacity-70 xl:justify-self-start"
          >
            <Logo logoUrl={settings.logoUrl} size="md" />
          </Link>

          <SiteNav />

          <div className="relative flex items-center gap-1 xl:justify-self-end">
            <LocaleToggle className="hidden sm:flex" />
            <ProductSearch />
            {showShopShortcut && (
              <Link href="/shop" aria-label={t.nav.shop} className="inline-flex size-11 items-center justify-center rounded-md text-text transition-colors hover:bg-surface-sunken focus-visible:outline-2">
                <ShoppingBag aria-hidden="true" className="size-5" />
              </Link>
            )}
            <ButtonLink
              href="/contact"
              size="sm"
              variant="primary"
              className="hidden sm:inline-flex"
            >
              {t.nav.startProject}
            </ButtonLink>
            <MobileNav logoUrl={settings.logoUrl} email={settings.email} />
          </div>
        </div>
      </Container>
    </header>
  );
}
