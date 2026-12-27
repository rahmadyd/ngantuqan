import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const vars = parseEnv(readFileSync(".dev.vars", "utf8"));
const base = "http://127.0.0.1:8787";
if (vars.NEXT_PUBLIC_SITE_URL !== base ||
    vars.NEXT_PUBLIC_SUPABASE_URL !== "http://127.0.0.1:54321" ||
    !vars.SUPABASE_SECRET_KEY || !vars.STRIPE_WEBHOOK_SECRET) {
  throw new Error("Configure local Supabase and a test webhook secret in .dev.vars");
}
const response = await fetch(base + "/robots.txt", { redirect: "error" });
if (!response.ok || !(await response.text()).includes("Sitemap: " + base + "/sitemap.xml")) {
  throw new Error("Start the local preview build with npm run preview first");
}

const env = {
  ...process.env,
  ...vars,
  BASE_URL: base,
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? vars.ADMIN_EMAIL,
  RATE_LIMIT_SECRET: vars.RATE_LIMIT_SECRET || vars.ORDER_ACCESS_SECRET,
};
for (const name of ["external-storefront", "payments", "stripe", "order-flow"]) {
  const child = spawnSync(process.execPath, ["scripts/check-" + name + ".mjs"], {
    env, stdio: "inherit",
  });
  if (child.error) throw child.error;
  if (child.status !== 0) process.exit(child.status ?? 1);
}
