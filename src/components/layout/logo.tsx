import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  logoUrl,
  className,
  size = "md",
  inverted = false,
}: {
  logoUrl?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}) {
  const sizes = {
    sm: "w-[7.5rem]",
    md: "w-[8.875rem]",
    lg: "w-[10rem]",
  } as const;

  if (logoUrl) {
    return (
      <Image
        src={logoUrl}
        alt="ngantuqan"
        width={160}
        height={40}
        loading="eager"
        fetchPriority="high"
        className={cn("h-auto w-auto", className)}
      />
    );
  }

  return (
    <Image
      src={inverted ? "/images/brand/ngantuqan-light.svg" : "/images/brand/ngantuqan-dark.svg"}
      alt="ngantuqan"
      width={397}
      height={64}
      unoptimized
      loading="eager"
      className={cn("h-auto max-w-full", sizes[size], className)}
    />
  );
}
