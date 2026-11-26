import "server-only";

import { redirect } from "next/navigation";
import { isUserRole, type UserRole } from "@/lib/auth/permissions";
import { getSupabasePublicConfig } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AuthenticatedUser = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
};

export type AuthContextResult =
  | { status: "authenticated"; user: AuthenticatedUser }
  | { status: "unauthenticated" }
  | { status: "unconfigured" }
  | { status: "profile-missing" }
  | { status: "inactive" }
  | { status: "error" };

export async function getAuthContext(): Promise<AuthContextResult> {
  if (!getSupabasePublicConfig()) {
    return { status: "unconfigured" };
  }

  const supabase = await createSupabaseServerClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError) {
    console.error("Unable to verify the Supabase session.", authError);
    return { status: "error" };
  }

  if (!authData.user) {
    return { status: "unauthenticated" };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, status")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Unable to verify the account profile.", profileError);
    return { status: "error" };
  }

  if (!profile || !isUserRole(profile.role)) {
    return { status: "profile-missing" };
  }

  if (profile.status !== "ACTIVE") {
    return { status: "inactive" };
  }

  return {
    status: "authenticated",
    user: {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role,
    },
  };
}

export async function requireUser(): Promise<AuthenticatedUser> {
  const context = await getAuthContext();

  if (
    context.status === "unauthenticated" ||
    context.status === "unconfigured"
  ) {
    redirect("/login");
  }

  if (context.status === "profile-missing" || context.status === "inactive") {
    redirect("/unauthorized");
  }

  if (context.status === "error") {
    throw new Error("Unable to verify your account. Please try again later.");
  }

  return context.user;
}

export async function requireRole(
  allowedRoles: readonly UserRole[],
): Promise<AuthenticatedUser> {
  const user = await requireUser();

  if (!allowedRoles.includes(user.role)) {
    redirect("/unauthorized");
  }

  return user;
}
