import {
  BedDouble,
  Binoculars,
  CalendarDays,
  CarFront,
  ContactRound,
  FilePlus2,
  Files,
  Hotel,
  LayoutDashboard,
  MapPinned,
  Settings2,
  Store,
  TrendingUp,
  UtensilsCrossed,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { UserRole } from "@/lib/auth/permissions";

export type NavigationItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
  masterAdminOnly?: boolean;
};

const adminItems: NavigationItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { label: "Destinations", icon: MapPinned },
  { label: "Sightseeing", icon: Binoculars },
  { label: "Hotels", icon: Hotel },
  { label: "Room Management", icon: BedDouble },
  { label: "Meal Plans", icon: UtensilsCrossed },
  { label: "Vendors", icon: Store },
  { label: "Pricing & Margins", icon: TrendingUp, masterAdminOnly: true },
  { label: "Seasonal Calendar", icon: CalendarDays },
  { label: "Cab Management", icon: CarFront },
  { label: "Employees", icon: Users, masterAdminOnly: true },
  { label: "Quotations", icon: Files },
  { label: "Settings", icon: Settings2, masterAdminOnly: true },
];

const employeeItems: NavigationItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/employee" },
  { label: "Create Quotation", icon: FilePlus2 },
  { label: "My Quotations", icon: Files },
  { label: "Itinerary Builder", icon: MapPinned },
  { label: "Customer Details", icon: ContactRound },
  { label: "My Profile", icon: Users },
];

export function getNavigationItems(role: UserRole): NavigationItem[] {
  if (role === "EMPLOYEE") {
    return employeeItems;
  }

  return adminItems.filter(
    (item) => !item.masterAdminOnly || role === "MASTER_ADMIN",
  );
}
