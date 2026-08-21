"use client";


import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function SignInGithubButton() {
  async function handleSignIn() {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
    });
  }

  return (
    <Button className="w-full" onClick={handleSignIn}>
      Continue with GitHub
    </Button>
  );
}
