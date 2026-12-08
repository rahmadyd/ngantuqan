import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Form controls.
 *
 * One family, one height (44px), one border (ink hairline), one radius. The
 * placeholder colour is the full muted-foreground step rather than a 70%
 * version, because a washed-out placeholder is still text and still has to
 * clear 4.5:1.
 */
export function Input({
  className,
  type = "text",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-md border border-border-strong bg-surface px-3.5 text-sm text-text transition-colors duration-150",
        "placeholder:text-muted-foreground",
        "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "aria-invalid:border-danger aria-invalid:outline-danger",
        "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-border-strong bg-surface px-3.5 py-3 text-sm leading-relaxed text-text transition-colors duration-150",
        "placeholder:text-muted-foreground",
        "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "aria-invalid:border-danger aria-invalid:outline-danger",
        "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("font-label text-sm font-medium text-text", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full appearance-none rounded-md border border-border-strong bg-surface bg-[length:16px] bg-[right_0.85rem_center] bg-no-repeat px-3.5 pr-10 text-sm text-text transition-colors duration-150",
        "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "aria-invalid:border-danger",
        "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:opacity-60",
        className,
      )}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23F9F9F9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
      }}
      {...props}
    >
      {children}
    </select>
  );
}

export function TextareaCounter({
  value,
  max,
}: {
  value: string;
  max: number;
}) {
  const length = value.length;
  const near = length >= max * 0.9;
  return (
    <span
      className={cn(
        "font-label text-xs tabular-nums",
        near ? "text-warning" : "text-muted-foreground",
      )}
    >
      {length} / {max}
    </span>
  );
}
