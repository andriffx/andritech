"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { site } from "@/lib/site";
import { type GitHubOverview } from "@/lib/github-types";

export function GitHubPanel() {
  const [data, setData] = useState<GitHubOverview | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const unavailable = { repositories: null, activity: null };
    fetch("/api/github", { signal: controller.signal })
      .then(async (response) => setData(response.ok ? await response.json() : unavailable))
      .catch(() => {
        if (!controller.signal.aborted) setData(unavailable);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="github-panel">
      <div>
        <h3>Selected repositories</h3>
        {data?.repositories?.length ? (
          <ul className="repo-list">
            {data.repositories.map((repo) => (
              <li key={repo.name}>
                <a href={`${site.github}/${encodeURIComponent(repo.name)}`}>{repo.name} <ArrowUpRight size={14} /></a>
                {repo.description && <p>{repo.description}</p>}
                <div className="repo-meta">
                  {repo.language && <span><i className="signal-dot" /> {repo.language}</span>}
                  <span><Star size={13} /> {repo.stars.toLocaleString("en")}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="muted">{!data ? "Loading repositories…" : data.repositories ? "No public GitHub repositories are linked to published projects." : "Repository details are currently unavailable."}</p>}
      </div>
      <div>
        <h3>Recent public activity</h3>
        {data?.activity?.length ? (
          <ul className="activity-list">
            {data.activity.map((event) => (
              <li key={event.id}>
                <GitFork size={16} />
                <div>
                  <p>{event.action} <a href={`https://github.com/${event.repository}`}>{event.repository}</a></p>
                  <time dateTime={event.date}>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(event.date))}</time>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className="muted">{!data ? "Loading public activity…" : data.activity ? "No recent public activity." : "Activity is currently unavailable."}</p>}
      </div>
    </div>
  );
}
