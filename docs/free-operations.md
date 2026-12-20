# Keeping ngantuqan on free plans

Verify the plan and open invoices in each provider dashboard. No website setting can limit all charges on an account. Do not enable paid overages, upgrades, add-ons or custom log retention for this setup. Check the same account for other projects and services.

- Cloudflare Workers. Check request counts and CPU usage, plus Images transformations. The production Worker is ngantuqan. Worker analytics alone do not establish the billing plan.
- Supabase. Review organization usage, including database size, cached and uncached egress, and Storage. Admin → Media Library estimates the current project's three buckets only. It shows warnings at 80%, 95% and 100% of a decimal 1 GB target. Never remove product files that customers still need. Keep full-resolution masters offline.
- Resend. Check the team plan and invoices. Email is skipped when RESEND_API_KEY is absent. Do not add a key or enable overages automatically. Manual payment remains the default.

## Database backup

Run `npm run backup:public` with libpq environment variables PGHOST, PGPORT, PGUSER, PGDATABASE, a password file (PGPASSFILE), and an absolute BACKUP_DIR on an encrypted, access-controlled local drive outside this repository. Set PGBIN to the PostgreSQL bin directory if needed. For hosted databases use the direct or session pooler connection with PGSSLMODE=verify-full and PGSSLROOTCERT pointing to the provider CA. Use a compatible pg_dump and pg_restore.

The script archives only the public schema, checks the archive index and reads back the SQL stream without executing it. The archive contains private data and is not encrypted by pg_dump. Store it privately. It excludes Auth, Storage objects and provider settings. Keep separate secure copies of those files and test restores in an isolated project before relying on the backup. A scheduled job can call the same command from this project directory. No background task is installed. Hosted exports can use egress quota.
