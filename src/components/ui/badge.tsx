import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * A label for metadata: a category, a discount, a status.
 *
 * A badge is a rectangle, not a pill. 4px radius, one hairline, no glow and no
 * uppercase. The orange variant carries black text because white on orange is
 * 3.76:1.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md font-label text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        neutral: "border border-border bg-surface-sunken text-muted",
        primary: "border border-border-strong bg-surface text-text",
        pink: "border border-accent bg-accent text-on-accent",
        outline: "border border-border-strong bg-transparent text-text",
        success: "border border-success/25 bg-success-surface text-success",
        warning: "border border-warning/25 bg-warning-surface text-warning",
        danger: "border border-danger/25 bg-danger-surface text-danger",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        md: "px-2.5 py-1 text-xs",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { badgeVariants };
