import Link from "next/link";
import { requireAuth } from "@/modules/auth/actions";
import { getRepositories } from "@/modules/repositories/actions";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function OverviewPage() {
  const user = await requireAuth();
  const repos = await getRepositories();
  const indexedCount = repos.filter((repo) => repo.indexStatus === "indexed").length;

  return (
    <main className="flex flex-col gap-6 p-6">
      <PageHeader
        title={`Welcome, ${user.name}`}
        description="Chat with your GitHub codebases using AI."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Repositories</CardTitle>
            <CardDescription>Saved from GitHub</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{repos.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Indexed</CardTitle>
            <CardDescription>Ready for chat</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{indexedCount}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
            <CardDescription>Dev environment</CardDescription>
          </CardHeader>
          <CardContent>
            <Badge>Phase 1 complete</Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick start</CardTitle>
          <CardDescription>Get ready for AI chat in a few steps</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p>1. Sync your GitHub repositories</p>
          <p>2. Index a repo (coming in phase 2)</p>
          <p>3. Open Chat and ask questions about the code</p>
          <Button
            className="w-fit"
            render={<Link href="/repositories" />}
            nativeButton={false}
          >
            Go to repositories
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
