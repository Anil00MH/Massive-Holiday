import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-600">
          <ShieldAlert aria-hidden="true" className="size-7" />
        </span>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          Access restricted
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          You can&apos;t access this page
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Your account may not have permission for this area, or it may need to
          be activated by an administrator.
        </p>
        <Link
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-700"
          href="/login"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Return to sign in
        </Link>
      </section>
    </main>
  );
}
