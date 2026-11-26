# Project Rules

## Product scope

- This is a new, independent Massive Holiday application.
- Do not connect it to another company's code, brand, data, database,
  infrastructure, or website.
- Do not assume or hardcode a domain, public website, or login URL.
- Phase 1 is limited to the project foundation, authentication, role-aware
  dashboard shells, and the initial profile database model.
- Dashboard modules marked “Soon” are placeholders, not working features.
- Do not start Phase 2 until the project owner reviews and approves Phase 1.

## Access control and privacy

- No public employee registration. Accounts must be provisioned by an
  authorized administrator outside this Phase 1 UI.
- Treat the database profile role and account status as the source of truth.
  Never grant access based on browser state, URL inputs, or user metadata.
- Verify authentication and role on the server for every protected route and
  future server action or API.
- Employees must not access the admin portal, vendor costs, internal margins,
  or other confidential business data.
- Restrict internal pricing and margins to `MASTER_ADMIN`.
- Keep privileged database and Supabase credentials server-side. Do not add a
  service-role key to client code or `NEXT_PUBLIC_` variables.
- Maintain RLS policies and least-privilege grants for every new table.

## Development conventions

- Use TypeScript, App Router server components by default, and Zod validation
  at server-side input boundaries.
- Keep authorization decisions in server-side data-access/auth helpers; UI
  visibility is not an access-control mechanism.
- Use reusable, accessible components and responsive layouts.
- Keep integrations, domain configuration, and environment values external to
  source code.
- Add focused tests for new authorization or business rules.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` before
  considering changes complete.
- Never push to GitHub without the project owner's explicit approval.
