import assert from "node:assert/strict";
import { registerHooks } from "node:module";

process.env.NODE_ENV = "production";
process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "fixture";

registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "server-only") return { shortCircuit: true, url: "data:text/javascript," };
    if (specifier.startsWith("@/")) {
      return next(new URL("../src/" + specifier.slice(2) + ".ts", import.meta.url).href);
    }
    if (specifier === "./config" && context.parentURL.endsWith("/i18n/overlay.ts")) {
      return next("./config.ts");
    }
    return next(specifier);
  },
});

const { cached, clearContentCache } = await import("../src/lib/cache.ts");
const { getPublishedProducts } = await import("../src/lib/queries/content.ts");

let finish;
const stale = cached("test", () => new Promise((resolve) => { finish = resolve; }));
clearContentCache();
await cached("test", async () => "updated");
finish("stale");
await stale;
assert.equal(await cached("test", async () => "unexpected"), "updated");
for (let i = 0; i < 256; ++i) await cached(String(i), async () => i);
assert.equal(await cached("test", async () => "evicted"), "evicted");

const requests = [];
globalThis.fetch = async (url) => {
  const params = new URL(url).searchParams;
  requests.push(params);
  const discount = params.get("discount_price");
  const item = discount === "not.is.null"
    ? { id: "a", price: 100, discount_price: 30 }
    : { id: "b", price: 50, discount_price: null };
  return Response.json([{ ...item, title: "Test", translations: { id: { title: "Uji" } } }]);
};

const options = { search: "Uji", locale: "id", sort: "price-asc", limit: 1 };
const first = await getPublishedProducts(options);
assert.equal(first[0].id, "a");
assert.equal(first[0].title, "Uji");
assert.ok(requests.every((q) => q.get("or").includes("translations->id->>title.ilike.")));
assert.deepEqual(requests.map((q) => q.get("order")).sort(), ["discount_price.asc,id.asc", "price.asc,id.asc"]);
assert.equal((await getPublishedProducts({ ...options, offset: 1 }))[0].id, "b");
assert.equal((await getPublishedProducts({ ...options, sort: "price-desc" }))[0].id, "b");

globalThis.fetch = async () => Response.json({ message: "offline" }, { status: 400 });
await assert.rejects(getPublishedProducts(), /offline/);
delete process.env.NEXT_PUBLIC_SUPABASE_URL;
await assert.rejects(getPublishedProducts(), /not configured/);
console.log("PASS catalogue sorting, translation filter, production failures and cache invalidation");
