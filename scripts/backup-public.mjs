import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, statSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

// Use libpq's password file or process environment. Never put a connection
// string on the command line or write database credentials into the archive name.
const { PGHOST, PGUSER, PGDATABASE, PGBIN, BACKUP_DIR } = process.env;
if (!PGHOST || !PGUSER || !PGDATABASE || !BACKUP_DIR || !isAbsolute(BACKUP_DIR)) {
  throw new Error("Set PGHOST, PGUSER, PGDATABASE and an absolute BACKUP_DIR.");
}
if (!["localhost", "127.0.0.1", "::1"].includes(PGHOST) && process.env.PGSSLMODE !== "verify-full") {
  throw new Error("Configure PGSSLMODE=verify-full and the provider's CA for hosted backups.");
}
if (PGDATABASE.includes("=") || PGDATABASE.includes("://")) throw new Error("Use a database name.");
const root = resolve(BACKUP_DIR);
mkdirSync(root, { recursive: true, mode: 0o700 });
const dir = mkdtempSync(join(root, "ngantuqan-" + new Date().toISOString().slice(0,10) + "-"));
const file = join(dir, "public.dump");
function run(name, args) {
  const bin = process.platform === "win32" ? name + ".exe" : name;
  const result = spawnSync(PGBIN ? join(PGBIN, bin) : bin, args, {
    windowsHide: true, stdio: ["ignore", "ignore", "inherit"],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(name + " failed. Treat this archive as incomplete.");
}
run("pg_dump", ["--no-password", "--schema=public", "--format=custom", "--file", file]);
run("pg_restore", ["--list", file]);
run("pg_restore", ["--file", "-", file]);
console.log("Public schema archive verified, bytes:", statSync(file).size);
console.log("Archive:", file);
