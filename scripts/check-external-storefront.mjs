import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { chromium } from "playwright";
import { loadEnv, serviceDb, resetLocalLimits } from "./lib/helpers.mjs";

const env = loadEnv();
const db = serviceDb();
const base = env.BASE_URL;
const slug = "storefront-test-" + randomUUID();
const title = "Storefront fixture " + slug.slice(-8);
const filePath = slug + "/fixture.txt";
const fixture = await db.from("products")
  .insert({ title, slug, price: 10000, description: "Local test fixture", is_published: true })
  .select("id").single();
assert.ok(fixture.data, fixture.error?.message);
const product = fixture.data.id;
const browser = await chromium.launch();
let legacyId;
try {
  await resetLocalLimits();
  const page = await browser.newPage({ viewport: { width: 768, height: 950 } });
  await page.goto(base + "/admin-login");
  await page.locator("#email").fill(env.ADMIN_EMAIL);
  await page.locator("#password").fill(env.ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL("**/admin", {timeout:30000});
  const editor = base + "/admin/products/" + product;
  await page.goto(editor);
  const lynk = page.getByLabel("Lynk.id product URL");
  const gumroad = page.getByLabel("Gumroad product URL");
  const save = page.locator("form[data-admin-form] button[type=submit]");
  await lynk.fill("https://lynk.id.example.com/product");
  await save.click();
  await page.getByText("Enter a product link from the selected platform using HTTPS.").waitFor();
  await lynk.fill("https://lynk.id/local-test/fixture");
  await gumroad.fill("https://local-test.gumroad.com/l/fixture");
  await page.getByLabel("Gumroad price (USD)").fill("5.50");
  await save.click();
  await page.waitForURL("**/admin/products");
  await page.goto(editor);
  assert.equal(await lynk.inputValue(), "https://lynk.id/local-test/fixture");
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({width, height:950});
    await gumroad.focus();
    assert.ok(await gumroad.evaluate(el => el.matches(":focus-visible")));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  console.log("PASS admin validates and persists product-specific links");

  for (const width of [390, 768, 1440]) {
    const visitor = await browser.newPage({viewport:{width,height:900}});
    const errors = [];
    visitor.on("pageerror", error => errors.push(error.message));
    visitor.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await visitor.goto(base + "/shop?q=" + encodeURIComponent(title));
    await visitor.locator('a[href="/shop/' + slug + '"]').last().click();
    await visitor.waitForURL("**/shop/" + slug);
    for (const url of ["https://lynk.id/local-test/fixture", "https://local-test.gumroad.com/l/fixture"]) {
      await visitor.route(url, route => route.fulfill({ body: "Local test of external navigation" }));
      const link = visitor.locator('a[href="' + url + '"]');
      await link.waitFor({state:"visible",timeout:15000});
      await visitor.keyboard.press("Tab");
      await link.focus();
      assert.ok(await link.evaluate(el => el.matches(":focus-visible")));
      await visitor.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth);
      await link.press("Enter");
      await visitor.waitForURL(url);
      await visitor.goBack();
    }
    await visitor.context().addCookies([{name:"ngantuqan_locale",value:"id",url:base}]);
    await visitor.reload();
    await visitor.getByRole("link",{name:"Beli di Lynk.id"}).waitFor();
    assert.deepEqual(errors, []);
    console.log("PASS product controls, focus, both languages and no overflow", width);
    await visitor.close();
  }
  await page.goto(base + "/checkout");
  await page.waitForURL("**/shop");
  const anon = (await import("@supabase/supabase-js")).createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  const purchase = await anon.rpc("record_purchase", {
    p_customer_name:"Fixture",p_customer_email:"test@example.com",p_items:[{product_id:product,quantity:1}]
  });
  assert.equal(purchase.error?.code, "42501");
  console.log("PASS internal checkout redirects and new purchase RPC is disabled");

  await page.goto(editor);
  await page.getByLabel("Gumroad product URL").fill("");
  await page.getByLabel("Lynk.id product URL").fill("");
  await save.click();
  await page.waitForURL("**/admin/products");
  await page.goto(base + "/shop/" + slug);
  await page.getByText("Purchase links are not available yet.").waitFor();
  console.log("PASS products without links show honest availability");

  const legacy = await db.from("digital_orders").insert({
    customer_name:"Legacy fixture",customer_email:"legacy@example.com",subtotal:10000,total_amount:10000,payment_status:"PAID"
  }).select("id,order_number").single();
  assert.ok(legacy.data, legacy.error?.message);
  legacyId = legacy.data.id;
  const item = await db.from("digital_order_items").insert({
    digital_order_id:legacyId,product_id:product,product_title:title,unit_price:10000,quantity:1
  });
  assert.ok(!item.error, item.error?.message);
  const upload = await db.storage.from("private-products").upload(filePath, Buffer.from("legacy file"), {contentType:"text/plain"});
  assert.ok(!upload.error, upload.error?.message);
  const file = await db.from("product_files").insert({product_id:product,storage_path:filePath,file_name:"fixture.txt"});
  assert.ok(!file.error, file.error?.message);
  await page.goto(base + "/order-confirmation/" + legacy.data.order_number);
  await page.locator("#email").fill("legacy@example.com");
  await page.locator("main form button[type=submit]").click();
  await page.waitForURL(url => url.searchParams.has("token"));
  await page.getByRole("button",{name:/Download fixture.txt/}).click();
  const download = page.locator("a[download]").first();
  await download.waitFor();
  assert.equal(await (await fetch(await download.getAttribute("href"))).text(), "legacy file");
  console.log("PASS paid legacy order can still download");
} finally {
  await browser.close();
  if (legacyId) await db.from("digital_orders").delete().eq("id",legacyId);
  await db.storage.from("private-products").remove([filePath]);
  await db.from("product_files").delete().eq("product_id",product);
  await db.from("products").update({is_published:false}).eq("id",product);
  await db.from("products").delete().eq("id",product);
}
