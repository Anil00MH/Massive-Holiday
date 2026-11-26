export const USER_ROLES = [
  "MASTER_ADMIN",
  "OPERATIONS_ADMIN",
  "EMPLOYEE",
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export function isUserRole(value: string): value is UserRole {
  return USER_ROLES.some((role) => role === value);
}

export function canAccessAdminPortal(role: UserRole): boolean {
  return role === "MASTER_ADMIN" || role === "OPERATIONS_ADMIN";
}

export function canAccessEmployeePortal(role: UserRole): boolean {
  return role === "EMPLOYEE";
}

export function canViewInternalPricing(role: UserRole): boolean {
  return role === "MASTER_ADMIN";
}

export function getDashboardPath(role: UserRole): "/admin" | "/employee" {
  return canAccessAdminPortal(role) ? "/admin" : "/employee";
}
