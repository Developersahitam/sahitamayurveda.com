import DashboardApp from "@/components/dashboard/DashboardApp";

// Internal tool for Sahitam doctors and staff — never indexed. Access control
// is the password session checked by every /api/dashboard/* and lookup route.
export const metadata = {
  title: "Clinic dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardApp />;
}
