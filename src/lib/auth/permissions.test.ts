import assert from "node:assert/strict";
import test from "node:test";
import {
  canAccessAdminPortal,
  canAccessEmployeePortal,
  canViewInternalPricing,
  getDashboardPath,
  isUserRole,
} from "./permissions.ts";

test("only configured roles are accepted", () => {
  assert.equal(isUserRole("MASTER_ADMIN"), true);
  assert.equal(isUserRole("OPERATIONS_ADMIN"), true);
  assert.equal(isUserRole("EMPLOYEE"), true);
  assert.equal(isUserRole("admin"), false);
  assert.equal(isUserRole(""), false);
});

test("admin and employee portal access is role-specific", () => {
  assert.equal(canAccessAdminPortal("MASTER_ADMIN"), true);
  assert.equal(canAccessAdminPortal("OPERATIONS_ADMIN"), true);
  assert.equal(canAccessAdminPortal("EMPLOYEE"), false);

  assert.equal(canAccessEmployeePortal("EMPLOYEE"), true);
  assert.equal(canAccessEmployeePortal("MASTER_ADMIN"), false);
  assert.equal(canAccessEmployeePortal("OPERATIONS_ADMIN"), false);
});

test("only the master admin can view internal pricing", () => {
  assert.equal(canViewInternalPricing("MASTER_ADMIN"), true);
  assert.equal(canViewInternalPricing("OPERATIONS_ADMIN"), false);
  assert.equal(canViewInternalPricing("EMPLOYEE"), false);
});

test("dashboard routing follows the assigned role", () => {
  assert.equal(getDashboardPath("MASTER_ADMIN"), "/admin");
  assert.equal(getDashboardPath("OPERATIONS_ADMIN"), "/admin");
  assert.equal(getDashboardPath("EMPLOYEE"), "/employee");
});
