import { getCurrentUser } from "@/modules/auth/actions";
import { SignOutButton } from "@/modules/auth/components/sign-out-button";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">
            Signed in as {user?.email}
          </p>
        </div>

        <SignOutButton />
      </div>

      <div className="rounded-xl border p-6">
        <p className="text-sm text-muted-foreground">Your profile</p>
        <p className="mt-2 text-lg font-medium">{user?.name}</p>
      </div>
    </main>
  );
}
