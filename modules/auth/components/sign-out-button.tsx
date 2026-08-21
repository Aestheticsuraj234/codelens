"use client";

import { signOut } from "@/modules/auth/actions";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <Button variant="outline" type="submit">
        Sign out
      </Button>
    </form>
  );
}
