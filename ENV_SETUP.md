# Environment Setup

No live credentials are stored in this repository. Authentication and database
operations must remain unverified until project-owned Supabase settings are
provided by the project owner.

## Exact environment file location

For local development, use [`.env.local`](./.env.local) at the project root.
It is ignored by Git. Do not create credentials in source-controlled `.env`
files. [.env.example](./.env.example) contains placeholders only.

Next.js loads `.env.local` for local development and local builds. Vercel
provides deployment variables through `process.env`; configure server variables
for both Preview and Production environments as appropriate.

The root [prisma.config.ts](./prisma.config.ts) explicitly loads `.env.local`,
then `.env`, for local Prisma CLI commands. It does not replace or load
Vercel-deployed variables. Prisma migration variables must be available in the
shell or migration environment.

## Supabase variables

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

# Legacy compatibility only:
# NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: recommended publishable key name.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: optional temporary fallback for an existing
  deployment. The publishable-key variable takes precedence if both are set.

The publishable and legacy anon values are public client identifiers, not
service-role secrets. They still require RLS. Never use or expose
`SUPABASE_SERVICE_ROLE_KEY` in a browser, `NEXT_PUBLIC_*` variable, repository,
log, or client bundle.

## Prisma variables

```dotenv
DATABASE_URL=
DIRECT_URL=
```

### `DATABASE_URL`

Set this to the approved Supabase pooled PostgreSQL connection for
application/runtime use. For Vercel serverless deployment, use the Supabase
pooler connection appropriate for long-lived application traffic. Keep this
server-only.

No runtime Prisma client is initialized in Phase 1. When one is added later,
application queries must use `DATABASE_URL`; it must not be named with a
`NEXT_PUBLIC_*` prefix.

### `DIRECT_URL`

Set this to the approved direct PostgreSQL connection on port `5432`. Use it
for migrations, schema validation, introspection, and other migration tooling.
Do not use it in browser code or expose it to serverless runtime requests
unless migration execution specifically requires it.

### Prisma migration selection

The current [prisma.config.ts](./prisma.config.ts) selects `DIRECT_URL` first
and falls back to `DATABASE_URL`:

```text
DIRECT_URL ?? DATABASE_URL
```

This means migrations use `DIRECT_URL` when it is configured. `DATABASE_URL`
is the runtime variable for future application database access. The Supabase
publishable key is unrelated to both database connection strings.

Copy exact connection strings from the approved Supabase project dashboard.
Do not invent project IDs, hosts, passwords, users, or URLs.

## Supabase database setup

Database setup is intentionally deferred until project-owner approval.

1. Review [the Phase 1 migration](./prisma/migrations/20261126000000_initial_profile/migration.sql).
2. Apply the migration in the approved Supabase project using the SQL editor or
   an explicitly approved migration runner.
3. Create the first Auth user only in Supabase Auth.
4. Create its profile using an authenticated SQL-editor session or a
   migration/bootstrap process with appropriate administrator controls.
5. Verify the owner, role, status, RLS policy, and login behavior.
6. Do not add a database user with `BYPASSRLS`; Phase 1 does not require one.

The migration creates `public.profiles` as a foreign-key-backed profile for
`auth.users`, with `MASTER_ADMIN`, `OPERATIONS_ADMIN`, and `EMPLOYEE` roles,
plus `ACTIVE` and `SUSPENDED` statuses. It enables RLS and grants authenticated
users only profile access needed by the application. The SQL file is not
applied automatically.

## Master Admin bootstrap

The exact safe process is:

1. Sign in to the target Supabase project's SQL editor as a project owner or
   service account that is explicitly authorized to provision the first admin.
2. Create one account in Supabase Authentication; do not enable public signup
   in the application.
3. Confirm the auth user's UUID and email.
4. Insert that exact UUID and email into `public.profiles` with
   `MASTER_ADMIN` and `ACTIVE`:

   ```sql
   INSERT INTO public.profiles (
     id,
     email,
     full_name,
     role,
     status
   )
   SELECT
     u.id,
     u.email,
     'Approved Master Admin',
     'MASTER_ADMIN',
     'ACTIVE'
   FROM auth.users AS u
   WHERE u.email = 'approved-address@example.com'
   ON CONFLICT (id) DO UPDATE
   SET
     email = EXCLUDED.email,
     full_name = EXCLUDED.full_name,
     role = EXCLUDED.role,
     status = EXCLUDED.status;
   ```

5. Replace the placeholder email only after the actual address is approved.
   Do not paste the real address into committed files or logs.
6. Revoke or avoid broad SQL privileges where no longer required. Do not expose
   the bootstrap credentials or service-role key.

The profile table is not publicly insertable by browser-authenticated users.
This prevents an employee or unauthenticated caller from selecting their own
Master Admin role.
