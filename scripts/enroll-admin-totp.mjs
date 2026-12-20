import { createClient } from "@supabase/supabase-js";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";

const { NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = process.env;
if (!url || !key || !process.stdin.isTTY || !process.stdout.isTTY) throw Error("Use a private interactive terminal with the project URL and publishable key.");
const target = new URL(url);
if (!(target.protocol === "https:" && target.hostname.endsWith(".supabase.co")) &&
    target.origin !== "http://127.0.0.1:54321") throw Error("Unexpected Supabase host.");
const db = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const output = new Writable({write(_data,_encoding,done){done();}});
const terminal = createInterface({input:process.stdin,output,terminal:true});
async function prompt(label) {
  process.stdout.write(label);
  const answer = await terminal.question("");
  process.stdout.write("\n");
  return answer;
}
let pending;
try {
  console.log("Enroll an authenticator for",target.origin,"(input hidden)");
  const email = await prompt("Admin email > ");
  const password = await prompt("Password > ");
  const {error} = await db.auth.signInWithPassword({email,password});
  if(error || !(await db.rpc("is_admin")).data) throw Error("Admin verification failed.");
  const factors = await db.auth.mfa.listFactors();
  if (factors.error || factors.data.totp.length) throw Error("Cannot start a new enrollment. Check existing factors.");
  const {data,error:failed} = await db.auth.mfa.enroll({factorType:"totp",issuer:"ngantuqan"});
  if(failed) throw Error("Enrollment failed. Check TOTP settings.");
  pending=data.id;
  console.log("Save this setup key in your authenticator and keep a secure recovery copy. Never share it.");
  console.log(data.totp.secret);
  const code = await prompt("Six-digit code > ");
  const result = await db.auth.mfa.challengeAndVerify({factorId:pending,code});
  if(result.error) throw Error("Verification failed.");
  pending=undefined;
  console.log("Authenticator verified. Close this terminal and sign in again.");
} finally {
  terminal.close();
  if(pending) await db.auth.mfa.unenroll({factorId:pending});
  await db.auth.signOut({scope:"local"});
}
