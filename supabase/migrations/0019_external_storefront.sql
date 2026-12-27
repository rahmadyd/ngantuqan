ALTER TABLE public.products
  ADD COLUMN lynk_url text,
  ADD COLUMN gumroad_url text,
  ADD COLUMN price_usd numeric(10, 2) CHECK (price_usd >= 0);

REVOKE EXECUTE ON FUNCTION public.record_purchase(text, text, jsonb, text)
  FROM PUBLIC, anon, authenticated;

DROP POLICY digital_orders_insert ON public.digital_orders;
DROP POLICY digital_order_items_insert ON public.digital_order_items;
