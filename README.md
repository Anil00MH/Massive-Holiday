# Massive Holiday

Massive Holiday is an independent, private travel-operations portal built with
Next.js, React, TypeScript, Tailwind CSS, Supabase Auth, PostgreSQL, Prisma, and
Zod. It is not connected to another business website or application.

## Phase 1 status

Phase 1 establishes the application foundation:

- Private password sign-in; there is no public registration.
- Server-verified Supabase sessions and database-backed account roles.
- Protected admin and employee dashboard routes.
- Separate role-aware navigation; unfinished features are clearly marked and
  disabled.
- A Prisma profile model and Supabase SQL migration with row-level security.

Quotation creation, travel inventory, pricing, employee management, and PDF
generation are not implemented. Do not begin those modules until Phase 1 has
been reviewed and approved.

## Getting started

1. Install Node.js 24 LTS and pnpm 10.34.9 or a compatible later pnpm 10
   release.
2. Install dependencies with `pnpm install`.
3. Copy `.env.example` to `.env.local` and complete `NEXT_PUBLIC_SUPABASE_URL`
   and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` plus approved database settings as
   described in [ENV_SETUP.md](./ENV_SETUP.md).
4. Apply the profile migration to the Supabase project and create the first
   administrator account.
5. Run `pnpm dev` and open `http://localhost:3000`.

The login screen remains available before Supabase is configured, but
authentication is not available until valid project settings and the profile
table are in place.

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run the TypeScript check |
| `pnpm test` | Run focused role and authorization tests |
| `pnpm prisma:generate` | Generate the Prisma client |
| `pnpm db:validate` | Validate the Prisma schema |
| `pnpm build` | Create the production build |

See [PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md) for the application
structure and [PROJECT_RULES.md](./PROJECT_RULES.md) for security and
development requirements.
