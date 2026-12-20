import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { unstable_readConfig } from "wrangler";

const target = process.argv[2];
if (!["preview", "production"].includes(target)) throw new Error("Choose preview or production");
const preview = target === "preview";
const file = preview ? ".dev.vars" : ".env.production.local";
const vars = existsSync(file) ? parseEnv(readFileSync(file, "utf8")) : {};
const config = await unstable_readConfig({ config: "wrangler.jsonc" });
const keys = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET",
];
const publicVars = { NEXT_PUBLIC_TURNSTILE_SITE_KEY: vars.NEXT_PUBLIC_TURNSTILE_SITE_KEY || (preview ? "" : config.vars.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "") };
for (const key of keys) {
  const value = vars[key] ?? (preview ? undefined : config.vars[key]);
  if (!value) throw new Error("Missing " + key + " for " + target);
  if (!preview && value !== config.vars[key]) {
    throw new Error(key + " differs between " + file + " and wrangler.jsonc");
  }
  publicVars[key] = value;
}

if (preview) {
  if (publicVars.NEXT_PUBLIC_SITE_URL !== "http://127.0.0.1:8787" ||
      publicVars.NEXT_PUBLIC_SUPABASE_URL !== "http://127.0.0.1:54321" ||
      !vars.SUPABASE_SECRET_KEY || !vars.ORDER_ACCESS_SECRET || !vars.RATE_LIMIT_SECRET ||
      vars.ORDER_ACCESS_SECRET === vars.RATE_LIMIT_SECRET ||
      vars.ORDER_ACCESS_SECRET.length < 32 || vars.RATE_LIMIT_SECRET.length < 32 ||
      vars.RESEND_API_KEY || vars.STRIPE_SECRET_KEY || vars.PAYMENT_PROVIDER !== "manual") {
    throw new Error("Check .dev.vars against .dev.vars.example before local preview");
  }
} else {
  const db = new URL(publicVars.NEXT_PUBLIC_SUPABASE_URL);
  if (db.protocol !== "https:" || !db.hostname.endsWith(".supabase.co") ||
      !publicVars.NEXT_PUBLIC_SITE_URL.startsWith("https://")) {
    throw new Error("Production requires a hosted Supabase project and HTTPS site URL");
  }
}

console.log(target, publicVars.NEXT_PUBLIC_SITE_URL, publicVars.NEXT_PUBLIC_SUPABASE_URL);
const result = spawnSync(process.execPath, [
  "node_modules/@opennextjs/cloudflare/dist/cli/index.js", "build",
], {
  stdio: "inherit",
  env: {
    ...process.env,
    ...(preview ? { ...vars, RESEND_API_KEY: "", STRIPE_SECRET_KEY: "" } : {}),
    ...publicVars,
  },
});

// OpenNext copies all .env modes, including server secrets, into this module.
// Keep runtime secrets exclusively in Wrangler bindings.
const modulePath = ".open-next/cloudflare/next-env.mjs";
if (existsSync(modulePath)) {
  writeFileSync(modulePath, ["production", "development", "test"]
    .map((mode) => "export const " + mode + " = " + JSON.stringify(publicVars) + ";\n")
    .join(""));
} else if (result.status === 0) {
  throw new Error("OpenNext environment module missing. Inspect the adapter output.");
}
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
