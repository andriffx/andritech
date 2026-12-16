export type GitHubOverview = {
  repositories: { name: string; description: string | null; language: string | null; stars: number }[] | null;
  activity: { id: string; repository: string; action: string; date: string }[] | null;
};
