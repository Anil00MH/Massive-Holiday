import type { Metadata } from "next";
import {
  BadgeCheck,
  ClipboardList,
  Compass,
  FilePlus2,
  Map,
  Sparkles,
} from "lucide-react";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Employee dashboard",
};

export const dynamic = "force-dynamic";

export default async function EmployeeDashboardPage() {
  const user = await requireRole(["EMPLOYEE"]);

  return (
    <div className="mx-auto max-w-[1360px]">
      <div className="mb-8">
        <p className="text-sm font-medium text-slate-500">Workspace / Overview</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Welcome, {user.fullName.split(" ")[0]}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Your space for creating memorable customer journeys.
        </p>
      </div>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#244ed0] via-[#385fe6] to-[#7455dd] px-6 py-8 text-white shadow-lg shadow-blue-900/10 sm:px-9 sm:py-10">
        <div className="absolute -right-8 -top-20 size-72 rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-14 size-56 rounded-full border border-white/10" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/15">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Employee workspace
          </span>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
            The details make the journey.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-50/90 sm:text-base">
            Your account is ready. Quotation, itinerary, and customer tools are
            not active yet and will be introduced in a future approved phase.
          </p>
        </div>
        <Compass
          aria-hidden="true"
          className="absolute bottom-5 right-7 hidden size-24 text-white/15 sm:block"
          strokeWidth={1}
        />
      </section>

      <section className="mt-7 grid gap-4 md:grid-cols-3">
        <EmployeeCard
          description="Your sign-in is connected to your assigned team account."
          icon={BadgeCheck}
          label="Account access"
          value="Ready"
        />
        <EmployeeCard
          description="Quotation creation and sharing are not enabled in Phase 1."
          icon={FilePlus2}
          label="Create quotation"
          value="Coming soon"
        />
        <EmployeeCard
          description="No customer or itinerary information is stored in this phase."
          icon={ClipboardList}
          label="My work"
          value="Not started"
        />
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            What&apos;s next
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your employee tools will be added after Phase 1 is reviewed.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <ComingSoonItem
            description="Create and organize travel proposals for your customers."
            icon={FilePlus2}
            label="Quotation builder"
          />
          <ComingSoonItem
            description="Plan customer journeys with destination-by-day details."
            icon={Map}
            label="Itinerary builder"
          />
        </div>
      </section>
    </div>
  );
}

function EmployeeCard({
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

function ComingSoonItem({
  description,
  icon: Icon,
  label,
}: {
  description: string;
  icon: typeof FilePlus2;
  label: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-600">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
      <span className="ml-auto shrink-0 rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-slate-400 ring-1 ring-slate-200">
        SOON
      </span>
    </div>
  );
}
