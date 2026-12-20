# Keeping ngantuqan on free plans

Verify the plan and open invoices in each provider dashboard. No website setting can limit all charges on an account. Do not enable paid overages, upgrades, add-ons or custom log retention for this setup. Check the same account for other projects and services.

- Cloudflare Workers. Check request counts and CPU usage, plus Images transformations. The production Worker is ngantuqan. Worker analytics alone do not establish the billing plan.
- Supabase. Review organization usage, including database size, cached and uncached egress, and Storage. Admin → Media Library estimates the current project's three buckets only. It shows warnings at 80%, 95% and 100% of a decimal 1 GB target. Never remove product files that customers still need. Keep full-resolution masters offline.
- Resend. Check the team plan and invoices. Email is skipped when both RESEND_API_KEY and RESEND_API_KEY_SECRET are absent. Do not add a key or enable overages automatically. Manual payment remains the default.

## Database backup

Run `npm run backup:public` with libpq environment variables PGHOST, PGPORT, PGUSER, PGDATABASE, a password file (PGPASSFILE), and an absolute BACKUP_DIR on an encrypted, access-controlled local drive outside this repository. Set PGBIN to the PostgreSQL bin directory if needed. For hosted databases use the direct or session pooler connection with PGSSLMODE=verify-full and PGSSLROOTCERT pointing to the provider CA. Use a compatible pg_dump and pg_restore.

The script archives only the public schema, checks the archive index and reads back the SQL stream without executing it. The archive contains private data and is not encrypted by pg_dump. Store it privately. It excludes Auth, Storage objects and provider settings. Keep separate secure copies of those files and test restores in an isolated project before relying on the backup. A scheduled job can call the same command from this project directory. No background task is installed. Hosted exports can use egress quota.

## Security release checklist

The preview uses a disposable local Supabase project. Do not run integration checks against hosted services. For local tests enable TOTP enrollment and verification under auth.mfa.totp in the local CLI config, set separate random values in .dev.vars and use the local-only URLs in .dev.vars.example. Supply ADMIN_EMAIL and ADMIN_PASSWORD for a disposable admin through the process environment. Run npm run check:preview, then node --env-file=.dev.vars scripts/check-security.mjs, scripts/check-rls.mjs and scripts/check-rate-limit.mjs individually with BASE_URL set to http://127.0.0.1:8787. Keep local email keys empty.

Before a future authorized release

1. Verify an encrypted backup and recovery access. Check hosted migration history. Schedule migrations 0017 and 0018 together with the Worker update in a maintenance window. The old Worker uses RPCs that 0017 restricts. Restore the matching database definitions if rolling the Worker back.
2. Set ORDER_ACCESS_SECRET and RATE_LIMIT_SECRET as separate Worker secrets. Generate each with 32 random bytes encoded as hex. Do not reuse the Supabase key. Missing secrets block transactions. Keep PAYMENT_PROVIDER set to manual. Keep Stripe keys empty. Check Resend plan, sender and the existing RESEND_API_KEY_SECRET binding before enabling outbound mail. This version accepts either key name.
3. Enable Supabase TOTP enrollment and verification. After the updated login and database policies are live, run node scripts/enroll-admin-totp.mjs in a private interactive terminal with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY set for the intended project. Save the setup key in an authenticator and store a recovery copy securely. Verify login in a separate browser. Existing accounts require a code only after enrollment. Dashboard account MFA is separate.
4. To enable abuse protection, create an invisible Turnstile widget restricted to the production hostname. Configure NEXT_PUBLIC_TURNSTILE_SITE_KEY before building and TURNSTILE_SECRET_KEY as a runtime secret in the same release. Both empty disables the widget. A partial setup blocks protected forms. Check the provider privacy disclosure requirements and test real submissions before rollout.
5. Schedule npm run backup:public using Windows Task Scheduler with the project as working directory and a restricted user account with a protected PGPASSFILE. Keep the destination on an encrypted volume outside the web root. Test recovery and review storage and egress usage regularly.

Guest recovery uses the order number and email. Protect both. A legacy link requires lookup again. New downloads require paid status and a valid session or order cookie. Signed URLs are bearer links that work for up to 120 seconds even if refunded during that interval. Files already saved by a customer cannot be revoked.
