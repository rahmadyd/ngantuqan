import Link from "next/link";
import { Container, Section, SectionHeading } from "@/components/layout/primitives";
import { ProductCard } from "@/components/shop/product-card";
import { ButtonLink } from "@/components/ui/button-link";
import { EmptyState } from "@/components/ui/feedback";
import { getDictionary } from "@/lib/i18n/server";
import type { Product } from "@/types/models";

export async function ProductsPreview({ products }: { products: Product[] }) {
  const t = await getDictionary();

  return (
    <Section tone="sunken">
      <Container>
        <SectionHeading
          index="05"
          eyebrow={t.products.eyebrow}
          title={t.products.title}
          lede={t.products.lede}
          action={
            <Link
              href="/shop"
              className="group inline-flex min-h-11 items-center gap-2 font-label text-sm font-medium text-text transition-colors hover:text-text"
            >
              {t.products.button}
              <span
                aria-hidden="true"
                className="h-0.5 w-6 bg-text transition-[width] duration-150 ease-out group-hover:w-10"
              />
            </Link>
          }
        />

        {products.length > 0 ? (
          <div className="mt-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                priority={index < 3}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-10"
            title={t.products.emptyTitle}
            description={t.products.emptyDescription}
            action={
              <ButtonLink href="/shop" variant="outline">
                {t.products.button}
              </ButtonLink>
            }
          />
        )}
      </Container>
    </Section>
  );
}
