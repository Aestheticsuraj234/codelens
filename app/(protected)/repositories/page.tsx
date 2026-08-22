import { getRepositoriesPage } from "@/modules/repositories/actions";
import { RepositoriesView } from "@/modules/repositories/components/repositories-view";

export default async function RepositoriesPage() {
  const { repos, hasMore } = await getRepositoriesPage(1);

  return <RepositoriesView initialRepos={repos} initialHasMore={hasMore} />;
}
