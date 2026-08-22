import { getCurrentUser, requireAuth } from "@/modules/auth/actions";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();
  const user = await getCurrentUser();

  return <DashboardShell user={user!}>{children}</DashboardShell>;
}
