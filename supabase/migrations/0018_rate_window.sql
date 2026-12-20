CREATE OR REPLACE FUNCTION public.check_rate_limit(
  p_bucket text,
  p_identifier text,
  p_max_requests integer DEFAULT 5,
  p_window_seconds integer DEFAULT 600
)
RETURNS TABLE (allowed boolean, remaining integer, retry_after_seconds integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_window_start timestamptz;
  v_expires_at timestamptz;
  v_count integer;
BEGIN
  IF p_bucket IS NULL OR btrim(p_bucket) = ''
     OR p_identifier IS NULL OR btrim(p_identifier) = '' THEN
    RETURN QUERY SELECT false, 0, 0;
    RETURN;
  END IF;

  p_max_requests := greatest(1, coalesce(p_max_requests, 5));
  p_window_seconds := greatest(1, coalesce(p_window_seconds, 600));

  -- Start the window on the first request. Serialize only requests for this bucket and client.
  PERFORM pg_advisory_xact_lock(hashtext(p_bucket), hashtext(p_identifier));
  SELECT window_start, expires_at INTO v_window_start, v_expires_at
    FROM public.rate_limits
   WHERE bucket = p_bucket AND identifier = p_identifier AND expires_at > clock_timestamp()
   ORDER BY window_start DESC LIMIT 1;
  IF NOT FOUND THEN
    v_window_start := clock_timestamp();
    v_expires_at := v_window_start + make_interval(secs => p_window_seconds);
  END IF;

  INSERT INTO public.rate_limits AS rl (
    bucket, identifier, window_start, request_count, expires_at
  )
  VALUES (p_bucket, p_identifier, v_window_start, 1, v_expires_at)
  ON CONFLICT (bucket, identifier, window_start)
  DO UPDATE SET request_count = rl.request_count + 1
  RETURNING rl.request_count INTO v_count;

  -- Expired rows are swept as traffic arrives, so the table stays small
  -- without a scheduled job.
  DELETE FROM public.rate_limits
   WHERE id IN (
     SELECT id FROM public.rate_limits
      WHERE expires_at < now()
      ORDER BY expires_at
      LIMIT 200
   );

  RETURN QUERY SELECT
    v_count <= p_max_requests,
    greatest(p_max_requests - v_count, 0),
    greatest(ceil(extract(epoch FROM (v_expires_at - clock_timestamp()))), 0)::integer;
END;
$$;
