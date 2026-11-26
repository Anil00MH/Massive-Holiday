"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { getAuthContext } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type LoginActionState = {
  message: string;
};

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export async function signIn(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { message: parsed.error.issues[0]?.message ?? "Check your details." };
  }

  const supabase = await createSupabaseServerClient();
  const { error: signInError } = await supabase.auth.signInWithPassword(
    parsed.data,
  );

  if (signInError) {
    return { message: "We couldn't sign you in with those details." };
  }

  const context = await getAuthContext();

  if (context.status === "authenticated") {
    redirect("/dashboard");
  }

  const { error: signOutError } = await supabase.auth.signOut();
  if (signOutError) {
    console.error("Unable to clear an unverified Supabase session.", signOutError);
  }

  if (context.status === "error") {
    return {
      message: "We couldn't verify your account. Please try again later.",
    };
  }

  return {
    message:
      "This account is not active in Massive Holiday. Contact your administrator.",
  };
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Unable to end the Supabase session.", error);
    throw new Error("Unable to sign out. Please try again.");
  }

  redirect("/login");
}
