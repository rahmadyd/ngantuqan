import { cn, formatCurrency } from "@/lib/utils";

export function Price({
  amount,
  discountAmount,
  className,
  size = "md",
}: {
  amount: number;
  discountAmount?: number | null;
  className?: string;
  size?: "md" | "lg";
}) {
  const formatted = formatCurrency(amount);
  const value = size === "lg" ? "text-3xl" : "text-2xl";

  if (discountAmount == null || discountAmount >= amount) {
    return (
      <span className={cn("font-display font-medium tabular-nums", value, className)}>
        {formatted}
      </span>
    );
  }

  const discounted = formatCurrency(discountAmount);

  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("font-display font-medium tabular-nums", value)}>
        {discounted}
      </span>
      <span className="font-label text-sm text-muted-foreground line-through tabular-nums">
        {formatted}
      </span>
    </span>
  );
}

export function PrintMarks() {
  return (
    <span aria-hidden="true" className="print-marks">
      <span className="print-corner print-corner-tl" />
      <span className="print-corner print-corner-tr" />
      <span className="print-corner print-corner-bl" />
      <span className="print-corner print-corner-br" />
    </span>
  );
}

export function CategoryChip({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-1 font-label text-xs font-medium text-muted",
        className,
      )}
    >
      {name}
    </span>
  );
}

/**
 * The affordance at the bottom of every card.
 *
 * A drawn rule rather than an arrow, and the same gesture as the section label,
 * so the identity motif is one thing repeated rather than four things collected.
 * The rule grows on hover: colour and width only, no transform (MOTION 1).
 */
export function CardAffordance({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("card-affordance", className)}>
      {children}
    </span>
  );
}

/**
 * The honest stand-in for a missing cover image.
 *
 * The first letter of the title on the plate tone. A record without artwork
 * still looks deliberate, and it never imitates a photograph.
 */
export function MediaFallback({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex size-full items-center justify-center bg-surface"
    >
      <span className="font-display text-5xl font-medium text-muted-foreground/40">
        {label.charAt(0)}
      </span>
    </div>
  );
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-warning/25 bg-warning-surface px-2 py-0.5 font-label text-[11px] font-medium text-warning",
        className,
      )}
    >
      Demo content
    </span>
  );
}
