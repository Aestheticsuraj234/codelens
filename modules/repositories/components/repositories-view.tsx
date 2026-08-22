"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { InfiniteData } from "@tanstack/react-query";
import {
  useGithubSync,
  useRepositories,
} from "@/modules/repositories/hooks/use-repositories";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { HugeiconsIcon } from "@hugeicons/react";
import { Github01Icon } from "@hugeicons/core-free-icons";
import { getRepositoriesPage } from "@/modules/repositories/actions";
import { IndexRepoButton } from "./index-repo-button";

type ReposPage = Awaited<ReturnType<typeof getRepositoriesPage>>;

export function RepositoriesView({
  initialRepos,
  initialHasMore,
}: {
  initialRepos: ReposPage["repos"];
  initialHasMore: boolean;
}) {
  const initialData: InfiniteData<ReposPage, number> = {
    pages: [{ repos: initialRepos, hasMore: initialHasMore }],
    pageParams: [1],
  };

  const reposQuery = useRepositories(initialData);
  const { syncing, githubSync, startSync } = useGithubSync();
  const sentinelRef = useRef<HTMLDivElement>(null);

  const repos = Array.from(
    new Map(
      (reposQuery.data?.pages.flatMap((page) => page.repos) ?? []).map(
        (repo) => [repo.githubId, repo]
      )
    ).values()
  );

  const loading =
    reposQuery.isFetchingNextPage ||
    githubSync.isFetching ||
    githubSync.isFetchingNextPage;

  const loadMore = () => {
    if (loading) return;

    if (syncing && githubSync.hasNextPage) {
      githubSync.fetchNextPage();
      return;
    }

    if (!syncing && reposQuery.hasNextPage) {
      reposQuery.fetchNextPage();
    }
  };

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  });

  return (
    <main className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Repositories"
        description="Sync from GitHub. Scroll down to fetch and save more repos."
        action={
          <Button onClick={startSync} disabled={loading || syncing}>
            {syncing ? "Syncing..." : "Sync from GitHub"}
          </Button>
        }
      />

      {repos.length === 0 && !loading ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon icon={Github01Icon} />
            </EmptyMedia>
            <EmptyTitle>No repositories yet</EmptyTitle>
            <EmptyDescription>
              Click sync to fetch your first page from GitHub.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={startSync}>Sync from GitHub</Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          {repos.map((repo) => (
            <Card key={repo.githubId} size="sm">
              <CardHeader>
                <CardTitle>{repo.fullName}</CardTitle>
                {repo.description && (
                  <CardDescription>{repo.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {repo.private && <Badge variant="secondary">Private</Badge>}
                  <Badge variant="outline">{repo.indexStatus}</Badge>
                </div>
                <IndexRepoButton repoId={repo.id} status={repo.indexStatus} />
                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href={`/repositories/${repo.id}`} />}
                  nativeButton={false}
                >
                  View
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div ref={sentinelRef} className="flex justify-center py-6">
        {loading && <Spinner />}
        {!loading && syncing && githubSync.hasNextPage && (
          <p className="text-sm text-muted-foreground">
            Scroll to fetch the next page from GitHub...
          </p>
        )}
        {!loading && !syncing && reposQuery.hasNextPage && repos.length > 0 && (
          <p className="text-sm text-muted-foreground">Scroll to load more...</p>
        )}
      </div>
    </main>
  );
}
