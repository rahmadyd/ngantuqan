import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CardAffordance, MediaFallback } from "@/components/common/primitives";
import { getDictionary } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/models";

/**
 * A portfolio piece.
 *
 * A hairline plate with the work flush to the edge, because the work is the
 * content and the frame is only a grid line. Hover moves the hairline to the
 * accent and leaves the image alone.
 */
export async function ProjectCard({
  project,
  className,
  headingAs: Heading = "h3",
  priority = false,
  featured = false,
  index,
}: {
  project: Project;
  className?: string;
  headingAs?: "h2" | "h3";
  priority?: boolean;
  featured?: boolean;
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
      <div
        className={cn(
          "relative overflow-hidden bg-surface",
          featured ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        {project.cover_image ? (
          <Image
            src={project.cover_image}
            alt={fill(t.common.coverArtwork, { title: project.title })}
            fill
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 60vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover"
          />
        ) : (
          <MediaFallback label={project.title} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          {index != null ? (
            <span className="font-display text-xs tabular-nums text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          {project.category ? (
            <Badge variant="primary">{project.category.name}</Badge>
          ) : null}
          {project.project_year ? (
            <span className="font-label text-xs tabular-nums text-muted-foreground">
              {project.project_year}
            </span>
          ) : null}
        </div>

        <Heading className="mt-3 font-display text-xl leading-snug font-medium tracking-[-0.02em]">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex min-h-11 items-center after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </Heading>

        {project.client_name ? (
          <p className="mt-1 font-label text-sm text-muted-foreground">
            {project.client_name}
          </p>
        ) : null}

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto pt-5">
          <CardAffordance>{t.common.viewProject}</CardAffordance>
        </div>
      </div>
    </article>
  );
}
