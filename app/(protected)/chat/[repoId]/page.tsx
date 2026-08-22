import Link from "next/link";
import { notFound } from "next/navigation";
import { getRepository } from "@/modules/repositories/actions";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { HugeiconsIcon } from "@hugeicons/react";
import { Message01Icon } from "@hugeicons/core-free-icons";

export default async function ChatRepoPage({
  params,
}: {
  params: Promise<{ repoId: string }>;
}) {
  const { repoId } = await params;
  const repo = await getRepository(repoId);

  if (!repo) {
    notFound();
  }

  return (
    <main className="flex flex-col gap-6 p-6">
      <PageHeader
        title={repo.fullName}
        description="Chat with this repository"
        action={
          <Button
            variant="outline"
            render={<Link href="/chat" />}
            nativeButton={false}
          >
            Back
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Chat coming soon</CardTitle>
          <CardDescription>Phase 3 will add streaming AI chat here</CardDescription>
        </CardHeader>
        <CardContent>
          <Empty className="border-none p-0">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <HugeiconsIcon icon={Message01Icon} />
              </EmptyMedia>
              <EmptyTitle>Not built yet</EmptyTitle>
              <EmptyDescription>
                Index status: {repo.indexStatus}. Streaming chat with Streamdown
                arrives in the next phase.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </main>
  );
}
