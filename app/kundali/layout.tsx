import DashboardShell from "@/components/layout/dashboard-shell";

export default function KundaliLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
