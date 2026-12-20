import { cn } from "@/lib/utils";

export function ContourMark({ cropped = false }: { cropped?: boolean }) {
  return (
    <div className={cropped ? "intro-contours" : "hero-contours"} aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} style={{ transform: `rotate(${i * 11 - 44}deg)` }} />
      ))}
    </div>
  );
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1320px] px-5 md:px-10 lg:px-12 xl:px-16",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A page band.
 *
 * Three tones only: paper, plate, ink. The vertical padding is generous on
 * purpose, because whitespace is the cheapest way to make a Swiss grid read as
 * deliberate rather than as a template.
 */
export function Section({
  className,
  children,
  tone = "default",
}: {
  className?: string;
  children: React.ReactNode;
  tone?: "default" | "sunken" | "dark";
}) {
  const tones = {
    default: "",
    sunken: "bg-surface",
    dark: "bg-surface text-text",
  } as const;

  return (
    <section className={cn("py-20 md:py-28", tones[tone], className)}>
      {children}
    </section>
  );
}

/**
 * The numbered section label: `01 / Selected Work`.
 *
 * This is the identity motif. It repeats in every section, it replaces the old
 * 11px uppercase eyebrow, and it gives the uniform grid a rhythm without
 * adding decoration.
 */
export function NumberedLabel({
  index,
  label,
  className,
  inverted = false,
}: {
  index: string;
  label: string;
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={cn("label", inverted && "text-on-accent/70", className)}>
      <span className={cn("label-number", inverted && "text-on-accent")}>
        {index}
      </span>
      <span aria-hidden="true" className="text-accent">
        /
      </span>
      <span
        aria-hidden="true"
        className={cn("label-rule", inverted && "bg-on-accent")}
      />
      <span className={cn(inverted && "text-on-accent/70")}>{label}</span>
    </span>
  );
}

/** The label without a number, for the hero and the closing band. */
export function Eyebrow({
  children,
  className,
  rule = true,
}: {
  children: React.ReactNode;
  className?: string;
  rule?: boolean;
}) {
  return (
    <p className={cn("eyebrow", rule && "eyebrow-rule", className)}>{children}</p>
  );
}

/**
 * A section head.
 *
 * A rail, not a centered title: the number and the label hold columns 1 to 3,
 * the title and the lede hold 4 to 12. Any action lives under the lede inside
 * the body column, so it stops floating at the far right edge of the page.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  align = "left",
  action,
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6 lg:grid-cols-12 lg:gap-8",
        align === "center" && "text-center lg:block",
        className,
      )}
    >
      {eyebrow ? (
        <div className={cn("lg:col-span-3", align === "center" && "mb-4")}>
          {index ? (
            <NumberedLabel index={index} label={eyebrow} />
          ) : (
            <Eyebrow>{eyebrow}</Eyebrow>
          )}
        </div>
      ) : null}

      <div className={cn("lg:col-span-9", align === "center" && "mx-auto max-w-3xl")}>
        <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance">
          {title}
        </h2>
        {lede ? <p className="prose-body mt-4 text-sm md:text-base">{lede}</p> : null}
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </div>
  );
}
