/**
 * Shared helpers for the verification scripts.
 */
import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export function loadEnv() {
  const env = process.env;
  for (const key of ["BASE_URL", "NEXT_PUBLIC_SUPABASE_URL"]) {
    const url = new URL(env[key] || "about:blank");
    if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
        !["http:", "https:"].includes(url.protocol)) {
      throw new Error(key + " must explicitly target a local test server");
    }
  }
  return {
    ...env,
    SUPABASE_SECRET_KEY: env.SUPABASE_SECRET_KEY ?? env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

export function serviceDb(env = loadEnv()) {
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false },
  });
}

/**
 * Clears the rate limit counters for this machine.
 *
 * Every local request comes from the same address, so the public forms share
 * one allowance during a verification run. The counters are cleared first, so
 * one check cannot starve the next.
 */
export async function resetLocalLimits(env = loadEnv()) {
  const db = serviceDb(env);

  const secret =
    env.RATE_LIMIT_SECRET ?? env.ORDER_ACCESS_SECRET ?? env.SUPABASE_SECRET_KEY;

  const addresses = ["127.0.0.1", "::1", "::ffff:127.0.0.1"];

  const identifiers = addresses.map((address) =>
    createHmac("sha256", secret).update(address).digest("hex"),
  );

  await db.from("rate_limits").delete().in("identifier", identifiers);
}
