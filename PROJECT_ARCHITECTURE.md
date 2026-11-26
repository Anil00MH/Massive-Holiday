# Project Architecture

## Application structure

```text
src/
  app/
    (portal)/layout.tsx       Authenticated dashboard shell
    admin/page.tsx            Admin dashboard; admin roles only
    dashboard/page.tsx        Server-side role-based redirect
    employee/page.tsx         Employee dashboard; employee role only
    login/page.tsx            Private password sign-in
    unauthorized/page.tsx     Access-denied screen
  components/
    login-form.tsx            Validated sign-in form
    portal-shell.tsx          Responsive sidebar, header, and account menu
  lib/
    auth/
      actions.ts              Server-only sign-in and sign-out actions
      permissions.ts          Role and permission rules
      session.ts              Server-side session and role verification
    supabase/
      env.ts                  Public Supabase configuration lookup
      client.ts               Browser Supabase client factory
      server.ts               Cookie-aware server Supabase client
    navigation.ts             Role-aware, disabled module navigation
  proxy.ts                    Supabase session cookie refresh
prisma/
  schema.prisma               Application-owned profile model
  migrations/                 PostgreSQL profile and RLS migration
  migrations/migration_lock.toml
prisma.config.ts              Prisma 7 CLI and environment configuration
```

The project is initialized at the `Massive Holiday` folder root. It has no
external website integration, assumed domain, or production connection.

## Technology

- Next.js App Router and React Server Components
- TypeScript and Tailwind CSS
- Supabase Auth and PostgreSQL with row-level security (RLS)
- Prisma for the application-owned profile model and schema management
- Zod for server-side sign-in validation
- pnpm as the project package manager
- Vercel as a future deployment target

## Authentication and authorization flow

1. The login form calls a server action which validates the submitted email and
   password with Zod, then authenticates with Supabase Auth.
2. The server fetches the caller's `profiles` row through the authenticated
   Supabase client. The role and account status come from this protected row;
   user metadata and browser-supplied roles are not trusted.
3. The server rejects profiles that are missing, have an unknown role, or are
   not `ACTIVE`.
4. The protected portal layout verifies the session again. `/admin` allows
   `MASTER_ADMIN` and `OPERATIONS_ADMIN`; `/employee` allows only `EMPLOYEE`.
5. The Supabase proxy refreshes auth cookies. It is not the authorization
   boundary; server page and action checks remain required.
6. PostgreSQL RLS limits profile reads to the signed-in user and master admins.
   Authenticated clients have no profile insert, update, or delete grants.

`OPERATIONS_ADMIN` may use the admin portal but does not see the employee,
settings, or pricing-and-margins navigation. Internal pricing visibility is
restricted to `MASTER_ADMIN`. Employees cannot reach admin routes or
master-admin data policies.

## Data model

`public.profiles` stores the Supabase Auth user ID, email, full name, role,
account status, and timestamps. Its primary key references `auth.users(id)`.
The first migration enables RLS, restricts profile reads, and provides a
timestamp trigger. No travel, supplier, cost, destination, or quotation tables
are included in Phase 1.

Prisma models and validates the application-owned profile schema. Supabase
Auth and RLS reads use the caller's Supabase session. A privileged Prisma
database client is intentionally not exposed to the user-facing application in
Phase 1; future data access must retain server-side authorization and RLS.

## Deployment preparation

For a future Vercel deployment, configure environment variables in the
deployment project's server/runtime settings and separately configure the
Supabase Auth redirect and site URLs for the actual approved domain. No domain
or external login URL is currently hardcoded. Do not publish or push the
application without explicit approval.
