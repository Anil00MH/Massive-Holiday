import { redirect } from "next/navigation";
import { getDashboardPath } from "@/lib/auth/permissions";
import { getAuthContext } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardRouterPage() {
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

  redirect(getDashboardPath(context.user.role));
}
