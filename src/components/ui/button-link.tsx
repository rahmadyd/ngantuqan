import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { shouldPrefetch } from "@/lib/prefetch";

type ButtonVariant =
  | "primary"
  | "accent"
  | "cream"
  | "outline"
  | "ghost"
  | "danger"
  | "link";

type ButtonSize = "sm" | "md" | "lg" | "icon";

/**
 * Link styled as a button, sharing one visual language with <Button>.
 *
 * Dark theme roles:
 * - primary: orange fill, black label. One per page.
 * - outline: transparent, white border, white label. Hover: white fill, black label.
 * - accent: orange fill, black label.
 * - ghost: white label, hover: surface bg.
 * - cream: for gradient bands. White border, transparent bg, white label.
 * - danger: red fill, black label.
 * - link: orange text, underline on hover.
 */
const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent/90 active:bg-accent/80",
  accent: "bg-accent text-on-accent hover:bg-accent/90 active:bg-accent/80",
  cream: "border border-text bg-transparent text-text hover:bg-text/10 active:bg-text/20",
  outline: "border border-text bg-transparent text-text hover:bg-text hover:text-bg active:bg-text/80",
  ghost: "text-text hover:bg-surface active:bg-surface/80",
  danger: "bg-danger text-black hover:bg-danger/90 active:bg-danger/80",
  link: "h-auto px-0 text-accent underline-offset-4 hover:underline",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-xs",
  md: "h-11 px-5",
  lg: "h-12 px-6",
  icon: "size-11",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link
      href={href}
      prefetch={shouldPrefetch(href)}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-label font-medium transition-colors duration-150 ease-out",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
