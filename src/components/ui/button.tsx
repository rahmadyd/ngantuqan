import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button.
 *
 * Dark theme roles:
 * - primary: orange fill (--accent), black label (--on-accent). One per page.
 * - outline: transparent, white border (--text), white label. Hover: white fill, black label.
 * - accent: orange fill, black label. For secondary actions.
 * - ghost: white label, hover: --surface bg.
 * - danger: red fill, black label.
 * - link: orange text, underline on hover.
 *
 * The label is DM Sans, never Space Grotesk: a 14px grotesque is a liability,
 * and the display face is for titles at 28px and up.
 *
 * No shadow and no transform. Movement is colour only, 150ms.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-label text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /* Primary: orange fill, black label. Hover: slightly darker orange. */
        primary:
          "bg-accent text-on-accent hover:bg-accent/90 active:bg-accent/80",
        /* Accent: orange fill, black label. */
        accent:
          "bg-accent text-on-accent hover:bg-accent/90 active:bg-accent/80",
        /* Outline (secondary): transparent, white border, white label. Hover: white fill, black label. */
        outline:
          "border border-text bg-transparent text-text hover:bg-text hover:text-bg active:bg-text/80",
        /* Ghost: white label, hover: surface bg. */
        ghost: "text-text hover:bg-surface active:bg-surface/80",
        /* Cream: for use on gradient bands. White border, transparent bg, white label. */
        cream:
          "border border-text bg-transparent text-text hover:bg-text/10 active:bg-text/20",
        danger: "bg-danger text-black hover:bg-danger/90 active:bg-danger/80",
        link: "h-auto px-0 text-accent underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-11 px-4 text-xs",
        md: "h-11 px-5",
        lg: "h-12 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  type = "button",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled ? true : undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
