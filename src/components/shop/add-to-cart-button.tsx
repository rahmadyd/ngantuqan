"use client";

import { ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useLocale } from "@/lib/i18n/client";

export function AddToCartButton({
  productId,
  title,
  price,
  discountPrice,
  compact = false,
}: {
  productId: string;
  title: string;
  price: number;
  discountPrice: number | null;
  compact?: boolean;
}) {
  const { addItem } = useCart();
  const router = useRouter();
  const { t } = useLocale();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const effectivePrice = discountPrice ?? price;

  const addButton = (
    <Button
      size={compact ? "sm" : "lg"}
      variant={compact ? "outline" : "primary"}
      className={compact ? "relative z-10 mt-4 w-full px-2" : "w-full"}
      onClick={() => {
        addItem({ productId, title, price: effectivePrice });
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 2000);
      }}
    >
      <ShoppingBag aria-hidden="true" />
      <span aria-live="polite" aria-atomic="true">
        {added ? t.shop.addedToCart : t.shop.addToCart}
        {compact && <span className="sr-only">, {title}</span>}
      </span>
    </Button>
  );

  if (compact) return addButton;

  return (
    <div className="flex flex-col gap-3">
      {addButton}

      <Button
        size="lg"
        variant="outline"
        className="w-full"
        onClick={() => {
          addItem({ productId, title, price: effectivePrice });
          router.push("/checkout");
        }}
      >
        {t.shop.buyNow}
      </Button>

      <p className="text-center font-label text-xs text-muted-foreground">
        {t.shop.downloadNote}
      </p>
    </div>
  );
}
