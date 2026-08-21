import { requireAuth } from "@/modules/auth/actions";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();

  return <div className="flex min-h-full flex-1 flex-col">{children}</div>;
}
