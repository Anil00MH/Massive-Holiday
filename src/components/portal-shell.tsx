import type { ReactNode } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Compass,
  Menu,
  ShieldCheck,
} from "lucide-react";
import { signOut } from "@/lib/auth/actions";
import type { AuthenticatedUser } from "@/lib/auth/session";
import { getNavigationItems } from "@/lib/navigation";

export function PortalShell({
  children,
  user,
}: {
  children: ReactNode;
  user: AuthenticatedUser;
}) {
  const isEmployee = user.role === "EMPLOYEE";
  const workspaceName = isEmployee ? "Employee workspace" : "Admin portal";
  const initials = user.fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <aside className="desktop-sidebar fixed inset-y-0 left-0 z-30 flex w-[260px] flex-col border-r border-slate-200/80 bg-white">
        <Brand />
        <SidebarNavigation role={user.role} />
        <div className="mx-5 mb-5 mt-auto rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <ShieldCheck aria-hidden="true" className="size-4 text-emerald-600" />
            Private workspace
          </div>
          <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
            Access is based on your assigned account role.
          </p>
        </div>
      </aside>

      <div className="md:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="mobile-navigation">
              <details className="relative">
                <summary
                  aria-label="Open navigation menu"
                  className="grid size-10 cursor-pointer list-none place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 [&::-webkit-details-marker]:hidden"
                >
                  <Menu aria-hidden="true" className="size-5" />
                </summary>
                <div className="absolute left-0 top-[calc(100%+12px)] z-50 w-[min(84vw,300px)] rounded-2xl border border-slate-200 bg-white py-3 shadow-xl shadow-slate-900/10">
                  <SidebarNavigation role={user.role} compact />
                </div>
              </details>
            </div>
            <div className="hidden text-sm font-medium text-slate-500 sm:block">
              {workspaceName}
            </div>
            <span className="hidden size-1 rounded-full bg-slate-300 sm:block" />
            <div className="truncate text-sm font-semibold text-slate-800">
              Massive Holiday
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user.fullName}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {formatRole(user.role)}
              </p>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white ring-2 ring-blue-100">
              {initials}
            </div>
            <details className="relative">
              <summary
                aria-label="Open account menu"
                className="grid size-9 cursor-pointer list-none place-items-center rounded-lg text-slate-500 hover:bg-slate-100 [&::-webkit-details-marker]:hidden"
              >
                <ChevronDown aria-hidden="true" className="size-4" />
              </summary>
              <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                <div className="border-b border-slate-100 px-3 py-2.5">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {user.fullName}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>
                <form action={signOut}>
                  <button
                    className="mt-1 w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
                    type="submit"
                  >
                    Sign out
                  </button>
                </form>
              </div>
            </details>
          </div>
        </header>

        <main className="min-h-[calc(100vh-72px)] px-5 py-7 sm:px-8 sm:py-9">
          {children}
          <footer className="mx-auto mt-10 max-w-[1360px] border-t border-slate-200/80 py-5 text-xs text-slate-400">
            Massive Holiday · Private team workspace
          </footer>
        </main>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link
      className="flex h-[72px] items-center gap-3 border-b border-slate-100 px-6"
      href="/dashboard"
    >
      <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
        <Compass aria-hidden="true" className="size-[21px]" />
      </span>
      <span className="text-[13px] font-extrabold tracking-[0.055em] text-slate-900">
        MASSIVE <span className="text-blue-600">HOLIDAY</span>
      </span>
    </Link>
  );
}

function SidebarNavigation({
  compact = false,
  role,
}: {
  compact?: boolean;
  role: AuthenticatedUser["role"];
}) {
  const items = getNavigationItems(role);

  return (
    <nav
      aria-label="Main navigation"
      className={compact ? "px-3" : "flex-1 overflow-y-auto px-4 py-6"}
    >
      {!compact ? (
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>
      ) : null}
      <ul className="space-y-1">
        {items.map(({ href, icon: Icon, label }) => (
          <li key={label}>
            {href ? (
              <Link
                aria-current="page"
                className="flex h-10 items-center gap-3 rounded-xl bg-blue-50 px-3 text-sm font-semibold text-blue-700"
                href={href}
              >
                <Icon aria-hidden="true" className="size-[17px]" />
                {label}
              </Link>
            ) : (
              <div
                aria-disabled="true"
                className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-400"
                title="This module is not available in Phase 1."
              >
                <Icon aria-hidden="true" className="size-[17px]" />
                <span className="flex-1">{label}</span>
                <span className="rounded bg-slate-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">
                  Soon
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
      {compact ? (
        <p className="mx-3 mt-4 border-t border-slate-100 pt-4 text-[11px] leading-5 text-slate-400">
          {role === "EMPLOYEE"
            ? "Employee access"
            : role === "MASTER_ADMIN"
              ? "Master Admin access"
              : "Operations Admin access"}
        </p>
      ) : null}
    </nav>
  );
}

function formatRole(role: AuthenticatedUser["role"]): string {
  switch (role) {
    case "MASTER_ADMIN":
      return "Master Admin";
    case "OPERATIONS_ADMIN":
      return "Operations Admin";
    case "EMPLOYEE":
      return "Employee";
  }
}
