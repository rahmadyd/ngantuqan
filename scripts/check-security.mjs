import { chromium } from "playwright";
import { createClient } from "@supabase/supabase-js";
import { loadEnv, serviceDb } from "./lib/helpers.mjs";
import assert from "node:assert/strict";
import { randomUUID, createHmac } from "node:crypto";

const env = loadEnv();
const db = serviceDb();
const base = env.BASE_URL;
const browser = await chromium.launch();
const email = randomUUID() + "@example.com";
const password = randomUUID() + "A1!";
const user = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {auth:{persistSession:false}});
let id;

function code(secret) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = Array.from(secret, c => alphabet.indexOf(c).toString(2).padStart(5,"0")).join("");
  const key = Buffer.from(bits.match(/.{8}/g).map(b=>parseInt(b,2)));
  const time = Buffer.alloc(8);
  time.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)));
  const digest = createHmac("sha1",key).update(time).digest();
  return String((digest.readUInt32BE(digest[19]&15)&0x7fffffff)%1000000).padStart(6,"0");
}

try {
  await db.from("rate_limits").delete().eq("bucket","admin-login");
  const created = await db.auth.admin.createUser({email,password,email_confirm:true});
  id = created.data.user?.id;
  assert.ok(id,created.error?.message);
  assert.ok(!(await user.auth.signInWithPassword({email,password})).error);
  assert.equal((await user.from("profiles").update({role:"ADMIN"}).eq("id",id)).error?.code,"42501");
  assert.equal((await user.rpc("is_admin")).data,false);
  console.log("PASS profile role protected");

  const first = await fetch(base+"/admin-login");
  const csp = first.headers.get("Content-Security-Policy");
  assert.match(csp, /nonce-/);
  assert.notEqual(csp,(await fetch(base+"/admin-login")).headers.get("Content-Security-Policy"));
  for (const h of ["x-frame-options","x-content-type-options","referrer-policy","permissions-policy","strict-transport-security"]) assert.ok(first.headers.get(h),h);
  console.log("PASS headers and unique CSP nonce");
  const errors = [];
  for (const width of [390,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.on("pageerror",e=>errors.push(e.name));
    page.on("console",m=>{if(m.type()==="error") errors.push(m.text().slice(0,90))});
    for(const path of ["/","/shop","/checkout","/contact","/admin-login"]) {
      const res = await page.goto(base+path,{waitUntil:"networkidle"});
      assert.equal(res.status(),200,path);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path);
    }
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(()=>document.activeElement.matches(":focus-visible")));
    console.log("PASS layout and focus",width);
    await page.close();
  }
  assert.deepEqual(errors,[]);
  await db.from("profiles").update({role:"ADMIN"}).eq("id",id);
  const enrollment = await user.auth.mfa.enroll({factorType:"totp"});
  assert.ok(enrollment.data,enrollment.error?.message);
  const factor = enrollment.data;
  let otp = code(factor.totp.secret);
  const verify = await user.auth.mfa.challengeAndVerify({factorId:factor.id,code:otp});
  assert.ok(!verify.error,verify.error?.message);
  assert.equal((await user.rpc("is_admin")).data,true);
  for(const width of [390,768,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    await page.goto(base+"/admin-login",{waitUntil:"networkidle"});
    await page.fill("#email",email);
    await page.fill("#password",password);
    await page.click('button[type="submit"]');
    await page.waitForSelector("#code",{timeout:10000});
    const blocked = await page.request.get(base+"/admin",{maxRedirects:0});
    assert.ok([302,303,307,308].includes(blocked.status()));
    while(code(factor.totp.secret)===otp) await page.waitForTimeout(500);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.fill("#code",code(factor.totp.secret));
    await page.click('button[type="submit"]');
    await page.waitForURL("**/admin",{timeout:10000});
    otp = code(factor.totp.secret);
    console.log("PASS MFA challenge, denied before verification, admin after verification",width);
    await page.close();
  }
} finally {
  await browser.close();
  if(id) await db.auth.admin.deleteUser(id);
}
