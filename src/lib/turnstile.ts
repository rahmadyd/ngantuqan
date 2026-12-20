import "server-only";

export async function verifyChallenge(form: FormData, action: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!key && !secret) return true;
  const response = form.get("cf-turnstile-response");
  if (!key || !secret || typeof response !== "string" || !response || response.length > 2048) return false;
  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const data = await result.json() as { success: boolean; hostname: string; action: string };
    return result.ok && data.success === true && data.action === action &&
      data.hostname === new URL(process.env.NEXT_PUBLIC_SITE_URL!).hostname;
  } catch {
    return false;
  }
}
