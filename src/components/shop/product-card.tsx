import { ButtonLink } from "@/components/ui/button-link";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CardAffordance, MediaFallback, Price, PrintMarks } from "@/components/common/primitives";
import { getDictionary } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/models";

/**
 * A downloadable product.
 *
 * Same plate as the portfolio card: one hairline, 4px radius, no shadow, the
 * artwork flush to the edge. The discount badge is the only place a small
 * orange fill appears, and it carries ink because white on orange is 3.76:1.
 */
export async function ProductCard({
  product,
  className,
  headingAs: Heading = "h3",
  priority = false,
  showDetailsButton = false,
  index,
}: {
  product: Product;
  className?: string;
  headingAs?: "h2" | "h3";
  priority?: boolean;
  showDetailsButton?: boolean;
  nature?: boolean;
  index?: number;
}) {
  const t = await getDictionary();

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-border-strong bg-surface transition-colors duration-150 hover:border-text",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-surface">
        <PrintMarks />
        {product.cover_image ? (
          <Image
            src={product.cover_image}
            alt={fill(t.common.previewArtwork, { title: product.title })}
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <MediaFallback label={product.title} />
        )}

        {product.discount_price != null &&
        product.discount_price < product.price ? (
          <Badge variant="pink" className="absolute top-3 left-3">
            {fill(t.common.save, {
              percent: Math.round(
                ((product.price - product.discount_price) / product.price) * 100,
              ),
            })}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          {index != null ? (
            <span className="font-display text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          {product.category ? (
            <span className="font-label text-xs text-muted-foreground">
              {product.category.name}
            </span>
          ) : null}
        </div>

        <Heading className="mt-2.5 font-display text-lg leading-snug font-medium tracking-[-0.02em]">
          <Link
            href={`/shop/${product.slug}`}
            className="inline-flex min-h-11 items-center after:absolute after:inset-0"
          >
            {product.title}
          </Link>
        </Heading>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 pt-5">
          <Price
            amount={product.price}
            discountAmount={product.discount_price}
            size="lg"
          />
          <CardAffordance>{t.common.view}</CardAffordance>
        </div>

        {product.file_format ? (
          <p className="mt-3 border-t border-border pt-3 font-label text-xs text-muted-foreground">
            {product.file_format}
          </p>
        ) : null}
        {showDetailsButton && (
          <ButtonLink href={"/shop/" + product.slug} size="sm" variant="outline"
            className="relative z-10 mt-4 w-full px-2">
            {t.common.view}<span className="sr-only">, {product.title}</span>
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
