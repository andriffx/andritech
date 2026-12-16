import { listProjects } from "@/lib/project-store";
import { site } from "@/lib/site";
import type { GitHubOverview } from "@/lib/github-types";

const actions: Record<string, string> = {
  PushEvent: "Pushed changes to",
  CreateEvent: "Created a branch, tag, or repository in",
  PullRequestEvent: "Worked on a pull request in",
  IssuesEvent: "Worked on an issue in",
  IssueCommentEvent: "Commented in",
  ReleaseEvent: "Published a release in",
  ForkEvent: "Forked",
  WatchEvent: "Starred",
};

function isRecord(item: unknown): item is Record<string, unknown> {
  return !!item && typeof item === "object" && !Array.isArray(item);
}

async function githubList(path: string): Promise<Record<string, unknown>[] | null> {
  try {
    const response = await fetch(`https://api.github.com/users/${site.handle}/${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return null;

    const body: unknown = await response.json();
    return Array.isArray(body) ? body.filter(isRecord) : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const [repositories, events, projects] = await Promise.all([
    githubList("repos?type=owner&per_page=100&sort=updated"),
    githubList("events/public?per_page=20"),
    listProjects(),
  ]);

  const links = [...new Set(projects.map(({ repository }) => repository).filter(Boolean))];
  const published: GitHubOverview["repositories"] = repositories && links.flatMap((repository) => {
    const repo = repositories.find((item) => item.private === false && item.html_url === repository);
    if (!repo || typeof repo.name !== "string" || typeof repo.stargazers_count !== "number"
      || !Number.isInteger(repo.stargazers_count) || repo.stargazers_count < 0) return [];

    return [{
      name: repo.name,
      description: typeof repo.description === "string" ? repo.description : null,
      language: typeof repo.language === "string" ? repo.language : null,
      stars: repo.stargazers_count,
    }];
  });

  const activity: GitHubOverview["activity"] = events && events.flatMap((item) => {
    if (item.public !== true || typeof item.id !== "string"
      || typeof item.type !== "string" || !Object.hasOwn(actions, item.type)
      || !isRecord(item.repo) || typeof item.repo.name !== "string" || !/^[\w.-]+\/[\w.-]+$/.test(item.repo.name)
      || typeof item.created_at !== "string" || !Number.isFinite(Date.parse(item.created_at))) return [];

    return [{ id: item.id, repository: item.repo.name, action: actions[item.type], date: item.created_at }];
  }).slice(0, 3);

  return Response.json({ repositories: published, activity } satisfies GitHubOverview);
}
