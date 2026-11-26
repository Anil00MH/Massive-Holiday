import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Compass,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const user = await requireRole(["MASTER_ADMIN", "OPERATIONS_ADMIN"]);

  return (
    <div className="mx-auto max-w-[1360px]">
      <div className="mb-8">
        <p className="text-sm font-medium text-slate-500">Workspace / Overview</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Good to have you here, {user.fullName.split(" ")[0]}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Your travel operations workspace is ready for its next chapter.
        </p>
      </div>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#244ed0] via-[#385fe6] to-[#7455dd] px-6 py-8 text-white shadow-lg shadow-blue-900/10 sm:px-9 sm:py-10">
        <div className="absolute -right-8 -top-20 size-72 rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-14 size-56 rounded-full border border-white/10" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/15">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Phase 1 foundation
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
            A thoughtful foundation for every great trip.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-50/90 sm:text-base">
            Your private portal is set up with secure sign-in and role-based
            access. Operations modules will appear here as they are built and
            approved.
          </p>
        </div>
        <Compass
          aria-hidden="true"
          className="absolute bottom-5 right-7 hidden size-24 text-white/15 sm:block"
          strokeWidth={1}
        />
      </section>

      <section className="mt-7 grid gap-4 md:grid-cols-3">
        <FoundationCard
          description="Supabase sign-in is connected to your private team account."
          icon={BadgeCheck}
          label="Account access"
          value="Protected"
        />
        <FoundationCard
          description="Your account is currently assigned the following workspace role."
          icon={BriefcaseBusiness}
          label="Your role"
          value={user.role === "MASTER_ADMIN" ? "Master Admin" : "Operations"}
        />
        <FoundationCard
          description="Travel planning and quotation tools are intentionally not active yet."
          icon={LockKeyhole}
          label="Operations modules"
          value="Coming soon"
        />
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Your workspace, at a glance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Tools will become available here in upcoming approved phases.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500">
            <span className="size-1.5 rounded-full bg-violet-500" />
            In preparation
          </span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
              <Compass aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Destination & travel setup
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Planning tools are not available in Phase 1.
              </p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="ml-auto size-4 shrink-0 text-slate-300"
            />
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-600">
              <BriefcaseBusiness aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Team & quotation tools
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                No team or quotation data is being managed yet.
              </p>
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="ml-auto size-4 shrink-0 text-slate-300"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FoundationCard({
  description,
  icon: Icon,
  label,
  value,
}: {
  description: string;
  icon: typeof BadgeCheck;
  label: string;
  value: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <Icon aria-hidden="true" className="size-[18px]" />
        </span>
      </div>
      <p className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1.5 text-xs leading-5 text-slate-500">{description}</p>
    </article>
  );
}
