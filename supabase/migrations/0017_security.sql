REVOKE UPDATE ON public.profiles FROM PUBLIC, anon, authenticated;
GRANT UPDATE(full_name) ON public.profiles TO authenticated;

CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT FROM public.profiles WHERE id = auth.uid() AND role = 'ADMIN')
    AND (auth.jwt()->>'aal' = 'aal2' OR NOT EXISTS (
      SELECT FROM auth.mfa_factors WHERE user_id = auth.uid() AND status = 'verified'
    ));
$$;

DROP POLICY private_attachments_insert ON storage.objects;
DROP POLICY service_orders_insert ON public.service_orders;
DROP POLICY order_attachments_insert ON public.order_attachments;
DROP POLICY digital_orders_insert ON public.digital_orders;
DROP POLICY digital_order_items_insert ON public.digital_order_items;
DROP POLICY inquiries_insert ON public.inquiries;

CREATE OR REPLACE FUNCTION public.generate_digital_order_number()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.order_number := 'DO-' || to_char(now(), 'YYMM') || '-' ||
    upper(left(replace(gen_random_uuid()::text, '-', ''), 20));
  RETURN NEW;
END;
$$;

DROP FUNCTION public.record_purchase(text,text,jsonb,text);
CREATE OR REPLACE FUNCTION public.record_purchase(
  p_customer_name text,
  p_customer_email text,
  p_items jsonb,
  p_payment_provider text DEFAULT 'manual',
  p_customer_id uuid DEFAULT NULL
)
RETURNS TABLE (order_number text, total numeric)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_order_number text;
  v_total numeric := 0;
  v_item jsonb;
  v_product record;
  v_qty integer;
  v_price numeric;
BEGIN
  IF p_items IS NULL OR jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'Cart is empty';
  END IF;

  INSERT INTO public.digital_orders (
    customer_id,
    customer_name,
    customer_email,
    subtotal,
    total_amount,
    payment_status,
    payment_provider
  )
  VALUES (
    p_customer_id,
    p_customer_name,
    p_customer_email,
    0,
    0,
    'PENDING',
    coalesce(nullif(btrim(p_payment_provider), ''), 'manual')
  )
  RETURNING id, public.digital_orders.order_number INTO v_order_id, v_order_number;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    -- The alias matters: without it the record field is named "coalesce"
    -- (migration 0009).
    SELECT p.id, p.title, coalesce(p.discount_price, p.price) AS price
      INTO v_product
      FROM public.products p
     WHERE p.id = (v_item ->> 'product_id')::uuid
       AND p.is_published;

    IF NOT FOUND THEN
      RAISE EXCEPTION 'Product not available: %', v_item ->> 'product_id';
    END IF;

    v_qty := greatest(1, coalesce((v_item ->> 'quantity')::integer, 1));
    v_price := v_product.price;

    INSERT INTO public.digital_order_items (
      digital_order_id, product_id, product_title, unit_price, quantity
    )
    VALUES (v_order_id, v_product.id, v_product.title, v_price, v_qty);

    v_total := v_total + (v_price * v_qty);
  END LOOP;

  UPDATE public.digital_orders
     SET subtotal = v_total, total_amount = v_total
   WHERE id = v_order_id;

  RETURN QUERY SELECT v_order_number, v_total;
END;
$$;

DROP FUNCTION public.record_download(uuid);
CREATE OR REPLACE FUNCTION public.record_download(p_order_item_id uuid, p_actor uuid, p_admin boolean)
RETURNS TABLE (storage_path text, file_name text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_status public.payment_status;
  v_customer uuid;
BEGIN
  SELECT doi.digital_order_id, o.payment_status, o.customer_id
    INTO v_order_id, v_status, v_customer
    FROM public.digital_order_items doi
    JOIN public.digital_orders o ON o.id = doi.digital_order_id
   WHERE doi.id = p_order_item_id FOR SHARE OF o;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order item not found';
  END IF;

  IF p_actor IS NULL OR (v_customer IS DISTINCT FROM p_actor AND NOT EXISTS (SELECT FROM public.profiles WHERE id = p_actor AND role = 'ADMIN' AND p_admin)) THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  IF v_status <> 'PAID' THEN
    RAISE EXCEPTION 'Payment not confirmed';
  END IF;


  INSERT INTO public.downloads (digital_order_item_id, download_count, last_downloaded_at)
  VALUES (p_order_item_id, 1, now())
  ON CONFLICT (digital_order_item_id) DO UPDATE
    SET download_count = public.downloads.download_count + 1,
        last_downloaded_at = now();

  RETURN QUERY
    SELECT pf.storage_path, pf.file_name
    FROM public.product_files pf
    WHERE pf.product_id = (
      SELECT doi.product_id FROM public.digital_order_items doi
      WHERE doi.id = p_order_item_id
    );
END;
$$;

CREATE OR REPLACE FUNCTION public.record_order_download(
  p_order_number text,
  p_email text
)
RETURNS TABLE (storage_path text, file_name text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order uuid;
  v_status public.payment_status;
  v_item record;
BEGIN
  SELECT o.id, o.payment_status
    INTO v_order, v_status
    FROM public.digital_orders o
   WHERE o.order_number = p_order_number
     AND lower(o.customer_email) = lower(p_email) FOR SHARE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found';
  END IF;

  IF v_status <> 'PAID' THEN
    RAISE EXCEPTION 'Payment not confirmed';
  END IF;

  FOR v_item IN
    SELECT doi.id FROM public.digital_order_items doi
     WHERE doi.digital_order_id = v_order
  LOOP
    INSERT INTO public.downloads (digital_order_item_id, download_count, last_downloaded_at)
    VALUES (v_item.id, 1, now())
    ON CONFLICT (digital_order_item_id) DO UPDATE
      SET download_count = public.downloads.download_count + 1,
          last_downloaded_at = now();
  END LOOP;

  RETURN QUERY
    SELECT pf.storage_path, pf.file_name
      FROM public.product_files pf
      JOIN public.digital_order_items doi ON doi.product_id = pf.product_id
     WHERE doi.digital_order_id = v_order;
END;
$$;

CREATE OR REPLACE FUNCTION public.confirm_digital_order_payment(
  p_order_number text,
  p_transaction_reference text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  UPDATE public.digital_orders
     SET payment_status = 'PAID',
         transaction_reference = coalesce(p_transaction_reference, transaction_reference)
   WHERE order_number = p_order_number AND payment_status IN ('PENDING','FAILED');

  RETURN FOUND;
END;
$$;

CREATE OR REPLACE FUNCTION public.confirm_digital_order_payment_from_provider(
  p_order_number text,
  p_transaction_reference text DEFAULT NULL,
  p_provider text DEFAULT 'manual'
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_id uuid;
  v_status public.payment_status;
BEGIN
  SELECT id, payment_status
    INTO v_order_id, v_status
    FROM public.digital_orders
   WHERE order_number = p_order_number AND payment_provider = p_provider AND payment_status <> 'REFUNDED'
   FOR UPDATE;

  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;

  -- Already confirmed — the callback may be retried, and the audit row is
  -- written once.
  IF v_status = 'PAID' THEN
    RETURN TRUE;
  END IF;

  UPDATE public.digital_orders
     SET payment_status = 'PAID',
         transaction_reference = coalesce(p_transaction_reference, transaction_reference)
   WHERE id = v_order_id;

  INSERT INTO public.activity_logs (admin_id, action, entity_type, entity_id, metadata)
  VALUES (
    NULL,
    'payment_confirmed',
    'digital_order',
    v_order_id,
    jsonb_build_object(
      'provider', coalesce(nullif(btrim(p_provider), ''), 'manual'),
      'reference', p_transaction_reference,
      'source', 'provider_callback'
    )
  );

  RETURN TRUE;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.claim_guest_orders(text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.record_download(uuid,uuid,boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_download(uuid,uuid,boolean) TO service_role;
REVOKE EXECUTE ON FUNCTION public.record_purchase(text,text,jsonb,text,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_purchase(text,text,jsonb,text,uuid) TO service_role;
REVOKE EXECUTE ON FUNCTION public.record_order_download(text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_order_download(text,text) TO service_role;
REVOKE EXECUTE ON FUNCTION public.record_service_order(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_service_order(jsonb) TO service_role;
