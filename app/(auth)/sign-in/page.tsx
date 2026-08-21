import { SignInGithubButton } from "@/modules/auth/components/sign-in-github-button";

export default function SignInPage() {
  return (
    <div className="space-y-6 rounded-xl border bg-white p-8 dark:bg-zinc-950">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Sign in to continue to CodeLens
        </p>
      </div>

      <SignInGithubButton />
    </div>
  );
}
