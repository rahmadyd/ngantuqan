export function purchaseUrl(value: unknown, platform: "lynk" | "gumroad") {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port ||
        url.pathname === "/" || url.hostname.endsWith(".")) return null;
    const validHost = platform === "lynk"
      ? url.hostname === "lynk.id" || url.hostname === "www.lynk.id"
      : url.hostname === "gumroad.com" || url.hostname.endsWith(".gumroad.com");
    return validHost ? url.href : null;
  } catch {
    return null;
  }
}
