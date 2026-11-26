import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Compass, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/login-form";
import { getAuthContext } from "@/lib/auth/session";
import { getSupabasePublicConfig } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Sign in",
};

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const context = await getAuthContext();

  if (context.status === "authenticated") {
    redirect("/dashboard");
  }

  const isConfigured = Boolean(getSupabasePublicConfig());

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#101b36] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 top-28 size-[30rem] rounded-full border border-white/10" />
        <div className="absolute -right-12 top-48 size-[22rem] rounded-full border border-white/10" />
        <div className="absolute -right-[-5rem] top-[19rem] size-[9rem] rounded-full bg-blue-500/20 blur-3xl" />

        <Link
          className="relative z-10 inline-flex w-fit items-center gap-3"
          href="/"
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <Compass aria-hidden="true" className="size-6 text-blue-200" />
          </span>
          <span className="text-[17px] font-bold tracking-tight">
            MASSIVE <span className="text-blue-300">HOLIDAY</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl pb-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-blue-200">
            Your work, in good company
          </p>
          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight xl:text-6xl">
            Make every journey
            <br />
            <span className="text-blue-300">worth remembering.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            A private workspace for the people who make great travel happen.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-sm text-slate-400">
          <ShieldCheck aria-hidden="true" className="size-4 text-emerald-300" />
          Private team workspace
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-[430px]">
          <Link
            className="mb-12 inline-flex items-center gap-2.5 text-sm font-bold tracking-tight text-slate-900 lg:hidden"
            href="/"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
              <Compass aria-hidden="true" className="size-5" />
            </span>
            MASSIVE HOLIDAY
          </Link>

          <p className="text-sm font-semibold text-blue-600">Welcome back</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            Sign in to your account
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Use the work account created for you by your administrator.
          </p>

          {!isConfigured ? (
            <div
              className="mt-7 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
              role="status"
            >
              Authentication is not connected yet. Add the Supabase settings
              from <code className="font-semibold">.env.example</code> to enable
              sign-in.
            </div>
          ) : null}

          <LoginForm />

          <p className="mt-8 border-t border-slate-100 pt-6 text-center text-xs leading-5 text-slate-400">
            Access is managed by your Massive Holiday administrator. There is no
            public registration.
          </p>
        </div>
      </section>
    </main>
  );
}
