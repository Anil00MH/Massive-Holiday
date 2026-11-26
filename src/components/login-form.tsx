"use client";

import { useActionState } from "react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { signIn, type LoginActionState } from "@/lib/auth/actions";

const initialState: LoginActionState = { message: "" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">
          Work email
        </span>
        <span className="relative block">
          <Mail
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
          />
          <input
            autoComplete="username"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400"
            name="email"
            placeholder="you@company.com"
            required
            type="email"
          />
        </span>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-slate-700">
          Password
        </span>
        <span className="relative block">
          <LockKeyhole
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
          />
          <input
            autoComplete="current-password"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400"
            name="password"
            placeholder="Enter your password"
            required
            type="password"
          />
        </span>
      </label>

      {state.message ? (
        <p
          aria-live="polite"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}

      <button
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Signing in..." : "Sign in to your workspace"}
        {!pending ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
      </button>
    </form>
  );
}
