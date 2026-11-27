# Massive Holiday — Master Project Roadmap

**Document role:** permanent project roadmap and development source of truth  
**Project:** Massive Holiday  
**Current phase:** Phase 1 — Project Foundation & Infrastructure  
**Current status:** IN PROGRESS  
**Last roadmap review:** 2026-11-27  
**Latest known commit:** `1cd0a72` (`feat: implement Prisma 7 runtime and database verification`)

This roadmap records the approved product scope, architecture, phase sequence,
security boundaries, acceptance criteria, and current progress. Update it when
work is completed, decisions are approved, tests change, or the next task is
selected. A roadmap entry does not itself authorize a migration, production
change, account creation, or deployment.

## 1. Project objectives

Massive Holiday is a private travel-agency management portal for maintaining
travel master data, supplier costs, tour calculations, quotations, and customer
itineraries. It has three role-specific workspaces:

1. **Master Admin Portal** — owns business configuration, master data, supplier
   costs, pricing rules, permissions, and organization-wide settings.
2. **Operations Admin Portal** — performs only the modules and actions assigned
   by a Master Admin.
3. **Employee Portal** — creates customer-facing quotations and itineraries and
   sees approved selling prices without confidential supplier economics.

The portal may later connect to a separate published business website through
an approved custom subdomain or employee login link. The website, domain, and
URL are not finalized. Do not assume a domain or couple this portal to another
business application.

### Product outcomes

- Maintain reusable destinations, sightseeing, hotels, rooms, meal plans,
  vendors, and transport data.
- Calculate package selling prices consistently using server-side,
  auditable business rules.
- Let employees create and revise quotations and day-wise itineraries without
  revealing supplier base prices, internal margins, or profit.
- Produce customer-ready quotation documents whose prices and terms remain
  consistent with the approved quotation version.
- Enforce role authorization at the server and database boundaries, not only in
  navigation or presentation components.

## 2. Scope and non-goals

- This is the independent **Massive Holiday** project. It is not connected to
  GoYatrio; do not add that product's branding, code, schema, database, or
  infrastructure.
- Phase 1 is infrastructure and access control. Travel catalogue, costing,
  quotation, itinerary, and PDF functions are future work and must not be
  described as implemented until their acceptance criteria pass.
- The external public website and domain are out of scope until selected and
  approved.
- Cloudinary is a future image-storage choice; no production bucket, account,
  or integration is assumed to exist.
- Do not apply a database migration, create users, or make production changes
  solely because this roadmap lists them. Follow the project's approval and
  change-control rules.

## 3. Technology and architecture

### Installed application stack

Versions below are from the installed root dependency tree observed on
2026-11-27. Recheck the lockfile and installed packages before recording a
version upgrade.

| Technology | Installed version / role |
| --- | --- |
| Next.js | 16.4.6 — App Router and server-rendered application |
| React / React DOM | 19.3.0 |
| TypeScript | 5.9.3 |
| Tailwind CSS | 4.3.3; PostCSS integration 4.3.5 |
| Supabase Auth | `@supabase/ssr` 0.12.7; `@supabase/supabase-js` 2.119.2 |
| PostgreSQL | Supabase-hosted PostgreSQL; application pooler and direct/session pooler URLs are configured separately |
| Prisma ORM | Prisma CLI and generated client 7.10.1 |
| PostgreSQL Prisma adapter | `@prisma/adapter-pg` 7.10.1 with `pg` 8.23.1 |
| Zod | 4.6.7 — input validation |
| pnpm | 10.34.9 — package manager; workspace override pins `effect` to 3.22.1 |
| GitHub | Private repository connected; latest known commit is `1cd0a72` |
| Vercel | Planned hosting target; production deployment not confirmed by this roadmap |
| Cloudinary | Planned image storage; integration not started |

Other installed root packages include `lucide-react` 1.80.0, ESLint 9.39.5,
`eslint-config-next` 16.4.6, and Prisma's required development tooling. The
dependency lockfile is authoritative if package declarations and installed
versions differ.

### Current architecture

- `src/app/` contains the App Router pages and authenticated portal layouts.
- `src/lib/auth/` contains server actions, role rules, and session verification.
- `src/lib/supabase/` contains browser and cookie-aware server Supabase clients.
- `src/proxy.ts` refreshes Supabase auth cookies. Proxy execution is not the
  authorization boundary; protected server pages and actions must authorize
  each operation.
- `prisma/schema.prisma` describes the application-owned profile model.
- The Prisma 7 generated client is under `src/generated/prisma`; the reusable
  adapter-backed Prisma client is in `src/lib/prisma.ts`, marked `server-only`,
  and reads `DATABASE_URL`. It is reused across development reloads.
- `scripts/db-connection-check.ts` performs a minimal `SELECT 1` connectivity
  check. It does not create or change database objects.
- Current profile/session lookup uses the authenticated Supabase server client.
  The Prisma runtime is server-only and must not be imported by browser code.
  Future Prisma access must preserve authorization and must not accidentally
  bypass the caller's intended RLS boundary.
- `.env.local` is local/private configuration; `.env.example` contains
  placeholders. Database URLs and service-role secrets must never be committed
  or exposed to the browser.

### External services and deployment

- Supabase provides Auth and PostgreSQL. `DATABASE_URL` is the application
  transaction-pooler connection; `DIRECT_URL` is reserved for migrations and
  direct read-only administration as appropriate.
- GitHub is the source-control host. Do not push without explicit permission.
- Vercel is a future deployment target. No production deployment, DNS, or
  domain is confirmed here.
- Configure production secrets only in approved server-side secret settings.
  Add Auth redirect/site URLs only after the production domain is approved.

## 4. Business requirements and invariants

### Roles and authority

**MASTER_ADMIN**

- Controls destinations, sightseeing, hotels, room types, occupancy, meal
  plans, vendors, supplier prices, margins, seasonal rates, cab rates, GST
  settings, employees, permissions, and terms and conditions.
- Assigns Operations Admin modules and permissions.
- Can inspect internal costing and price breakdowns where authorized.
- Any emergency or first-admin bootstrap process must be reviewed, audited,
  and performed only after explicit project-owner authorization.

**OPERATIONS_ADMIN**

- Works only in modules and operations assigned by a Master Admin.
- Must not gain broader access merely by reaching a route or calling an API
  directly.
- Internal cost visibility is denied unless a future explicitly approved
  permission model grants a narrowly defined need.

**EMPLOYEE**

- Creates customized customer quotations and itineraries.
- Sees customer-facing selling prices and approved customer-facing details.
- Never sees vendor base prices, supplier confidential details, internal
  margins, or internal profit in the UI, API responses, logs, exports, PDFs, or
  browser payloads.

### Pricing and customer documents

- All cost and selling-price calculations execute on the server.
- The server validates that every required rate and rule exists; do not silently
  invent supplier prices or substitute demonstration prices for real rates.
- Customer-facing PDFs contain approved selling prices only, never vendor base
  costs, margin values, or internal profit.
- Issued quotations preserve snapshots of prices, terms, policies, and content
  so later catalogue or pricing changes do not rewrite previously issued
  offers.
- Any discount outside an employee's approved limit requires the defined
  administrative approval path.

### Demonstration data

Seed/demo content must be visibly distinguished from actual supplier
information. Never represent fictional supplier prices or availability as real
business data.

## 5. Database and security requirements

### Database change requirements

- PostgreSQL is the source of truth for persistent business data.
- Prisma schema changes and migration SQL must be reviewed together. Preserve
  the repository's Prisma 7 configuration and generated-client import pattern.
- Use UUID identity references for Supabase Auth users where appropriate; the
  Phase 1 `profiles.id` primary key references `auth.users(id)` with cascading
  deletion and update behavior as defined in the initial migration.
- Use explicit foreign keys, uniqueness, required fields, enum/check
  constraints, and indexes that match access patterns. Define deletion behavior
  intentionally for each relationship.
- Apply migrations only after review of the complete SQL, target schema state,
  grants, RLS, backups/recovery implications, and explicit authorization.
- Do not use production data for tests that can run against isolated fixtures.
- Keep migration history and checked-in migration files synchronized. Never
  “fix” drift by editing an already-applied migration; add a forward migration
  after review.

### Security requirements

- Verify Supabase identity server-side. Never trust browser-provided user IDs,
  role values, metadata, prices, permissions, or account status.
- Enforce authorization in server actions, route handlers, and server data
  access. UI visibility is convenience only.
- Enable and test RLS on user-accessible tables. Grant only the minimum SQL
  privileges needed by each database role.
- Test anonymous, authenticated, employee, operations-admin, master-admin, and
  trusted service-role behavior explicitly. Trusted service credentials are
  server-only and tightly controlled.
- Protect all supplier cost and margin fields from employee access, including
  nested queries, search endpoints, error messages, telemetry, CSV/PDF exports,
  caches, and logs.
- Validate and normalize input with Zod or equivalent server-side schemas.
  Prevent privilege escalation, mass assignment, IDOR, SQL injection, and
  cross-tenant/cross-role data access.
- Keep secrets out of `NEXT_PUBLIC_*`, source code, committed fixtures, logs,
  stack traces, and client bundles.
- Audit sensitive changes to roles, permissions, supplier prices, margins,
  GST, terms, and quotations with actor, timestamp, and before/after context
  where appropriate.
- Use secure session cookies, appropriate redirect allowlists, HTTPS in
  production, rate limits for authentication and sensitive endpoints, and
  reviewed backup and recovery procedures.

## 6. Testing and quality requirements

For meaningful changes, run the applicable lint, typecheck, focused tests, and
database validation. Before phase acceptance, run the production build and
record its result. Do not report a check as passed unless it completed with a
successful exit status.

- **Unit tests:** role rules, validation, pricing precedence, rounding, room
  occupancy, GST, cab costing, and snapshot behavior.
- **Integration tests:** database constraints, transactional writes, RLS,
  service boundaries, permission enforcement, and error handling.
- **Security tests:** anonymous access, each role's allowed/denied operations,
  cost-field non-disclosure, privilege escalation, IDOR, and sensitive output
  inspection.
- **UI/accessibility tests:** role-specific navigation, forms, error states,
  keyboard use, and customer document readability.
- **Document tests:** PDF contents and layout; assert that internal costing
  fields are absent from customer-facing documents.
- **Operational tests:** migration validation, backup and recovery exercises,
  production configuration checks, monitoring, and performance under expected
  quotation/catalogue workloads.

Current root commands include `pnpm lint`, `pnpm typecheck`, `pnpm test`,
`pnpm prisma:generate`, `pnpm db:validate`, `pnpm db:check`, and `pnpm build`.
Use only non-mutating checks when reviewing production databases.

## 7. Nine-phase development roadmap

Phases are sequential. Work on a later phase remains **NOT STARTED** until all
prior phase acceptance criteria have passed and the project owner has approved
progression. Phase descriptions are scope, not authorization to perform live
or irreversible operations.

### Phase 1 — Project Foundation & Infrastructure

**Status: IN PROGRESS**  
**Objective:** establish a secure application, identity, roles, database
foundation, source control, and deployment-ready configuration.

**Scope and tasks**

- Project initialization, folder structure, Next.js, TypeScript, Tailwind, and
  UI foundation.
- Login interface and private sign-in; Supabase SSR/browser integration and
  session cookie refresh.
- PostgreSQL connectivity, Prisma 7 schema/configuration, generated client,
  server-only PostgreSQL adapter runtime, hot-reload client reuse, and minimal
  `SELECT 1` connection verification.
- Server-verified authentication, `MASTER_ADMIN`, `OPERATIONS_ADMIN`, and
  `EMPLOYEE` role handling, active/suspended account handling, protected
  layouts/routes, and server-side authorization.
- Initial `profiles` migration with Auth foreign key, enum types, RLS, grants,
  master-admin read predicate, and timestamp trigger.
- Migration safety review, environment configuration, GitHub integration,
  lint/typecheck/Prisma validation, and production build verification.
- First Master Admin profile creation and real administrator login/permission
  verification after the migration has been approved and applied.

**Database requirements**

- `public.profiles`: Auth UUID primary/foreign key, email, full name, role,
  account status, and timestamps.
- Roles: `MASTER_ADMIN`, `OPERATIONS_ADMIN`, `EMPLOYEE`.
- Statuses: `ACTIVE`, `SUSPENDED`.
- RLS must prevent anonymous profile access; authenticated users may read only
  their own profile, with active Master Admin read access as designed.
- Authenticated clients cannot insert, update, or delete profiles. Trusted
  service-role use remains server-only.

**Acceptance criteria**

- Login, session verification, protected routes, and role checks work on the
  server; unauthorized routes are rejected.
- Database and generated Prisma client configuration validate; the runtime
  uses `DATABASE_URL` and remains unavailable to browser code.
- Migration SQL is reviewed against the live schema, grants, RLS, and migration
  history before application.
- First Master Admin account/profile and actual permissions are verified only
  after owner-authorized setup.
- Lint, typecheck, relevant tests, Prisma validation, connectivity check, and
  production build pass and are recorded.
- Owner reviews and approves Phase 1 completion.

**Progress record (2026-11-27)**

- Verified: Next.js foundation, login/dashboard foundations, Supabase Auth
  connectivity, PostgreSQL `DATABASE_URL` and `DIRECT_URL` connectivity,
  Prisma 7 runtime, `SELECT 1`, ESLint, TypeScript, Prisma validation, and
  production build (verified by project status supplied for this roadmap).
- Verified: private GitHub repository connected; latest known commit
  `1cd0a72`.
- Completed read-only live database inspection through `DIRECT_URL`:
  `auth.users` exists. `public.profiles`, `public.user_role`,
  `public.account_status`, and `public._prisma_migrations` do not exist. No
  migration or data change was made.
- Structurally reviewed the complete initial migration SQL. The migration is
  ready for controlled first application. Its RLS policies and table/function
  grants were reviewed; effective function grants must still be verified
  against the live database after application.
- The SQL defines the `auth.users(id)` foreign key, both application enums,
  RLS, authenticated SELECT-only access, service-role table privileges, and
  self-or-active-Master-Admin profile SELECT. No destructive SQL was found.
- Pending: controlled first migration application after authorization;
  post-migration verification of created objects, RLS, grants, and effective
  function privileges; first Master Admin creation; actual administrator
  login and permission testing; Phase 1 acceptance review and owner approval.
- Current next task: obtain explicit authorization for the controlled first
  migration application. Afterward, verify live RLS, table grants, and
  effective function grants before proceeding to authorized Master Admin
  setup and administrator login testing.

### Phase 2 — Admin Master Data Management

**Status: NOT STARTED**  
**Dependency:** Phase 1 completion and project-owner approval.

**Modules**

- **State management:** country, state, state code, status, and description.
- **Destination management:** state association, description, images, nearby
  destinations, recommended stay, and active/inactive status.
- **Sightseeing:** destination association, description/images, visit duration,
  opening/closing time, weekly closing day, standard/optional inclusion, and
  entry-fee configuration.
- **Vendor management:** category, contacts, address, GST information, internal
  notes, and status; confidential fields restricted by role.
- **Hotels:** multiple hotels per destination, category, address, images,
  facilities, contacts, check-in/out, policies, and vendor association.
- **Rooms and occupancy:** room types, single/double/triple/quad sharing, extra
  bed, child with/without bed, and configurable occupancy.
- **Meal plans:** EP, CP, MAP, AP, with explicit service definitions.
- **Master Admin settings:** module assignments for Operations Admins, audit
  fields, active state, and controlled change history.

**Demonstration catalogue locations**

- Gujarat: Dwarka, Somnath, Sasan Gir, Diu, Bhuj, Kutch, Ahmedabad, Vadodara,
  Statue of Unity.
- Karnataka: Bengaluru, Mysuru, Coorg, Chikmagalur, Hampi, Gokarna, Kabini,
  Udupi.
- Kerala: Kochi, Munnar, Thekkady, Alleppey, Wayanad, Kovalam, Kumarakom,
  Varkala.
- Jammu & Kashmir: Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri,
  Yusmarg.

Seed demonstration content separately from real vendor/supplier information.

**Database and security gates:** normalized catalogue relationships, stable
IDs, uniqueness and status constraints, reviewed image metadata/storage
references, RLS per role, Operations Admin assignment enforcement, audit trail
for sensitive catalogue changes, and tests for unauthorized reads/writes.

**Completion criteria:** Master Admin CRUD and approved delegated Operations
Admin workflows pass validation and security tests; catalogue and demo data are
clearly separated; migration, tests, build, known issues, and owner approval
are recorded.

### Phase 3 — Automated Pricing & Margin Engine

**Status: NOT STARTED**  
**Dependency:** Phase 2 catalogue and supplier structures approved.

**Tasks and submodules**

- Vendor base rates per room/night, person/night, service, and occupancy.
- Room-sharing, extra-bed, child, and EP/CP/MAP/AP cost configurations.
- Fixed margin, percentage markup, gross-margin rules, and destination-,
  hotel-, and service-specific overrides.
- Low/normal/peak seasons; festival/event and weekend pricing; specific-date
  overrides; blackout dates; rate validity and missing-rate behavior.
- GST-inclusive/exclusive calculations and approved tax display rules.
- Admin-only cost/margin breakdown and secure price-calculation API.
- Persist historical quotation price snapshots and calculation rule/version
  metadata.

**Date priority:** (1) specific date override, (2) festival/event, (3) seasonal,
(4) weekend/weekday, (5) default. Resolve overlapping matches explicitly and
make every chosen rate traceable.

**Security and testing gates:** calculations run only server-side; employee
payloads and PDFs contain no vendor rates, margins, or internal profit. Test
date boundaries, overlapping rules, validity/blackouts, rounding, GST,
occupancy, missing rates, historical reproducibility, authorization, and
non-disclosure.

**Completion criteria:** approved test vectors and calculation explanations
match expected business results; Admin-only breakdowns are role protected;
employee data exposure tests pass; owner approves the engine before quotation
builder integration.

### Phase 4 — Cab & Transportation Management

**Status: NOT STARTED**  
**Dependency:** Phase 2 vendor/catalogue foundations and Phase 3 pricing
interfaces.

**Tasks:** cab vendor management; sedan, SUV, Innova, Tempo Traveller, and bus
categories; passenger/luggage capacity; per-kilometre and minimum daily
kilometres; per-day rates; driver allowance; night charges; toll, parking, and
interstate permits; pickup/drop; route and multi-destination distance; cab
margin and GST; final selling-price calculation.

**Security and testing gates:** keep supplier rates, allowances, and margins
server-side. Test route legs, minimum-distance billing, partial days, overnight
charges, toll/permit configuration, vehicle capacity, GST, margins, missing
rates, and employee-visible output.

**Completion criteria:** cab calculations are reproducible, validated, and
integrated with Phase 3 rules without exposing internal costs; owner approves
the module before Phase 5.

### Phase 5 — Employee Quotation Builder

**Status: NOT STARTED**  
**Dependency:** Phases 2–4 approved pricing/catalogue/transport APIs.

**Tasks:** employee dashboard; customer details; dates; adults/children; room
requirements; multiple destinations and nights; hotel/room/sharing/meal plan;
cab and sightseeing selection; automatic hotel, cab, package, and GST
calculations; final selling price; save, duplicate, edit, validity, and
versioning; discount permissions and required Admin approval.

**Security and testing gates:** server-authorized ownership and assignment;
validate every submitted catalogue/rate ID; do not accept client price totals;
employees see final approved selling values only. Test totals against server
calculation vectors, role/ownership boundaries, discounts, concurrency, and
snapshot immutability.

**Completion criteria:** end-to-end quotation creation and revision pass role,
pricing, snapshot, and data-integrity tests; owner approves before itinerary
and customer document workflows.

### Phase 6 — Dynamic Itinerary Builder

**Status: NOT STARTED**  
**Dependency:** Phase 5 quotation/customer/destination structures.

**Tasks:** day-wise and multi-destination plans; arrival/departure and
check-in/check-out timing; sightseeing defaults, optional and employee-added
items; visit/travel duration; sequence/drag-and-drop ordering; route planning
and travel-time warnings; notes and customer requirements; preview.

Employee-added custom sightseeing must remain quotation-specific and must not
automatically modify the Master Admin catalogue. Test date/order validity,
travel-time feasibility warnings, permissions, persistence, and preview/PDF
consistency.

**Completion criteria:** users can build and revise a coherent itinerary tied
to a quotation without changing shared catalogue data; owner approves.

### Phase 7 — PDF Generation & Quotation Sharing

**Status: NOT STARTED**  
**Dependency:** approved quotation snapshots (Phase 5) and itinerary data
(Phase 6).

**Tasks:** branded PDF; company/customer and package summaries; destinations,
day-wise itinerary, hotel/room/meal/cab details; inclusions/exclusions;
selling-price and applicable GST summary; payment/cancellation terms; terms and
conditions; quotation number, issue/validity dates; preview/download; WhatsApp
and email sharing; customer-facing link; history and PDF version control.

Admin controls branding and approved terms. Previously issued quotations
retain their original price, policy, and content snapshots. Customer links must
be unguessable, scoped, revocable/expiring as approved, and must not grant
portal access or expose internal data.

**Completion criteria:** visual and content QA passes across representative
quotes; automated checks confirm vendor costs/margins are absent; sharing and
access controls pass; owner approves.

### Phase 8 — Security, Testing & Quality Assurance

**Status: NOT STARTED**  
**Dependency:** feature-complete implementation across Phases 1–7; remediation
may be performed earlier when issues are found.

**Tasks:** authentication and authorization matrix; RLS and database grants;
vendor-cost confidentiality; employee data restrictions; API security and
input validation; pricing, seasonal, GST, occupancy, cab, multi-destination,
PDF, and snapshot tests; database integrity; errors; performance; production
build; audit logging; backup and recovery planning; dependency and secret
review; accessibility and operational readiness.

**Completion criteria:** documented threat model and role matrix pass; no
unresolved high-severity security defects; regression suite and performance
targets pass; backup/restore is exercised; owner accepts residual risks.

### Phase 9 — Deployment & Production Launch

**Status: NOT STARTED**  
**Dependency:** Phases 1–8 accepted and explicit production release approval.

**Tasks:** production Supabase and server-only environment variables; GitHub
main-branch verification; Vercel deployment; approved domain/subdomain and DNS;
HTTPS; reviewed production migration; initial Master Admin setup; demo
catalogue; employee accounts; production authentication, quotation, PDF, and
sharing checks; backup verification; monitoring and rollback plan; final launch
checklist.

The employee URL depends on the external published website and approved
domain. Do not configure an invented or provisional production URL as final.

**Completion criteria:** production migration, security, connectivity, role
flows, backup/restore, monitoring, and customer outputs are verified; rollback
is ready; project owner explicitly approves launch.

## 8. Phase dependencies

```text
Phase 1 Foundation
  └─ Phase 2 Master Data
       └─ Phase 3 Pricing Engine
            ├─ Phase 4 Transport Costing
            └─ Phase 5 Quotation Builder (requires Phase 4)
                 └─ Phase 6 Itinerary Builder
                      └─ Phase 7 PDF & Sharing
                           └─ Phase 8 QA & Security Acceptance
                                └─ Phase 9 Production Launch
```

Security review is continuous and can block any phase. A dependency arrow
indicates required foundations; it does not waive approval between phases.

## 9. Development rules and change control

1. Work sequentially and only on the currently approved phase. Do not start
   Phase 2 before Phase 1 is complete and approved.
2. Inspect existing code/configuration before changing it; preserve completed
   functionality and avoid duplicate clients, models, or components.
3. Keep supplier costs, margins, and privileged credentials server-side.
4. Validate database changes and review complete migration SQL before applying
   anything. Never modify the database without explicit authorization.
5. Do not create Auth users or profiles unless the project owner explicitly
   authorizes the specific operation.
6. Do not push to GitHub, deploy, or publish without explicit permission.
7. Do not invent supplier prices or treat demonstration data as real.
8. Run lint, typecheck, relevant tests, schema validation, and production build
   as appropriate; report exact results and failures.
9. Record accepted architecture, pricing, security, and data-retention
   decisions here. An implementation preference is not an approved business
   rule until confirmed.
10. Do not mark a feature or phase complete because code was generated. Require
    acceptance evidence and project-owner approval.

### Decision and approved-change log

| Date | Decision / evidence | Status |
| --- | --- | --- |
| 2026-11-27 | Massive Holiday is a separate private travel portal; no connection to another product is in scope. | Approved project boundary |
| 2026-11-27 | Use Supabase Auth with PostgreSQL and Prisma ORM 7; keep the Prisma adapter runtime server-only and database URLs private. | Implemented foundation |
| 2026-11-27 | Keep the `effect` version override in root `pnpm-workspace.yaml`; remove the obsolete duplicate `pnpm.overrides` entry from `package.json`. | Configuration verified |
| 2026-11-27 | Read-only Phase 1 migration audit found Auth schema present but profile/enums and Prisma migration history absent. No migration was applied. | Audit complete; application pending authorization |
| 2026-11-27 | Date-rate priority is specific date → festival/event → season → weekend/weekday → default. | Approved business rule |
| 2026-11-27 | Employee-created sightseeing is quotation-specific and does not mutate the shared Master Admin catalogue. | Approved business rule |
| Pending | Select external website/domain, production URL, and exact Cloudinary setup. | Not decided |

Update this log rather than silently changing an accepted rule. Include the
owner's approval context for material scope or security changes.

## 10. Phase completion record

Every phase closeout must record:

- Objectives and modules delivered.
- Database objects/migrations and whether any were applied.
- Files created or modified.
- Security and authorization checks.
- Tests, lint, typecheck, Prisma validation, and build results.
- Known issues, risks, and deferred work.
- Acceptance criteria evidence and project-owner approval.
- Git commit or release reference when relevant.
- Exact next task and its phase.

Use these labels consistently: **NOT STARTED**, **IN PROGRESS**, **BLOCKED**,
**READY FOR REVIEW**, **COMPLETED**, **APPROVED**. `COMPLETED` describes delivery;
`APPROVED` records project-owner acceptance. Do not collapse the two states.

## 11. Current project status and next action

- **Current phase:** Phase 1 — Project Foundation & Infrastructure.
- **Phase 1 status:** IN PROGRESS; acceptance and owner approval remain open.
- **Latest migration audit:** read-only live database inspection is complete.
  `auth.users` exists; `public.profiles` and the application role enums do not.
  The initial migration is structurally reviewed and ready for controlled
  first application. RLS and grants were reviewed from the migration SQL;
  effective function grants remain to be verified after application.
- **Remaining Phase 1 work:** obtain authorization and apply the migration in a
  controlled first application; verify live objects, RLS, table grants, and
  effective function grants; create the first Master Admin only after
  authorization; test actual administrator login and permissions; capture
  acceptance evidence and obtain owner approval.
- **Phase 2:** NOT STARTED. Do not begin before Phase 1 approval.
- **Latest known commit:** `1cd0a72`.
- **Current verified foundation:** Supabase Auth and PostgreSQL connectivity,
  Prisma 7 runtime and `SELECT 1`, ESLint, TypeScript, Prisma validation, and
  production build, as recorded for the current project state.
- **Immediate next task:** obtain explicit project-owner authorization for the
  controlled first application of the reviewed Phase 1 migration. Do not
  modify the database before authorization. After application, verify live
  RLS, grants, and effective function privileges before Master Admin setup.

