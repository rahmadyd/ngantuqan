import Image from "next/image";
import Link from "next/link";
import { Clock, RefreshCw } from "lucide-react";
import { CardAffordance, MediaFallback } from "@/components/common/primitives";
import { getDictionary } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";
import { cn, formatCurrency } from "@/lib/utils";
import type { Service } from "@/types/models";

/**
 * A bookable service.
 *
 * The practical detail carries the card: turnaround, revision rounds, starting
 * price. The cover is a plate, not a decoration, so it gets no badge, no dot
 * and no ornament on top of it.
 *
 * The two icons stay because they name real things: the clock is the turnaround
 * and the refresh arrow is the revision rounds (R-04).
 */
export async function ServiceCard({
  service,
  className,
  headingAs: Heading = "h3",
  index,
}: {
  service: Service;
  className?: string;
  headingAs?: "h2" | "h3";
  index?: number;
}) {
  const t = await getDictionary();
  const startingPrice = service.packages?.length
    ? Math.min(...service.packages.map((p) => p.price))
    : null;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-border-strong bg-surface transition-colors duration-150 hover:border-text",
        className,
      )}
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-surface">
        {service.cover_image ? (
          <Image
            src={service.cover_image}
            alt={fill(t.common.coverArtwork, { title: service.title })}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <MediaFallback label={service.title} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {index != null ? (
          <span className="font-display text-xs tabular-nums text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}

        <Heading className="mt-2 font-display text-lg leading-snug font-medium tracking-[-0.02em]">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-11 items-center after:absolute after:inset-0"
          >
            {service.title}
          </Link>
        </Heading>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3 font-label text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-3.5" />
            <dt className="sr-only">{t.common.typicalTurnaround}</dt>
            <dd>{fill(t.common.dayTurnaround, { count: service.turnaround_days })}</dd>
          </div>
          {service.revision_policy ? (
            <div className="flex items-center gap-1.5">
              <RefreshCw aria-hidden="true" className="size-3.5" />
              <dt className="sr-only">{t.common.revisionPolicy}</dt>
              <dd>{service.revision_policy}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          {startingPrice != null ? (
            <p className="font-label text-xs text-muted-foreground">
              {t.common.from}{" "}
              <span className="font-display text-base font-medium text-text tabular-nums">
                {formatCurrency(startingPrice)}
              </span>
            </p>
          ) : (
            <span />
          )}
          <CardAffordance>{t.common.details}</CardAffordance>
        </div>
      </div>
    </article>
  );
}
