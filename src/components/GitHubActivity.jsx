import { useEffect, useState } from "react";
import { myProjects } from "../constants";

const PROJECT_REPOS = new Set(
  myProjects.map((p) => p.github?.toLowerCase().replace(/\/$/, "").split("/").pop()).filter(Boolean)
);

// Live "recently pushed" strip from the public GitHub API (no token; 60 req/h per visitor IP).
// Cached in sessionStorage so navigating around doesn't refetch; hides itself on any error.
const USER = "moksh008";
const CACHE_KEY = "gh-recent-v2";

const timeAgo = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
};

const GitHubActivity = () => {
  const [repos, setRepos] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(CACHE_KEY)) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (repos) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=30`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        const list = data
          // skip forks, the profile README repo, and undocumented scratch repos
          .filter((r) => !r.fork && r.name.toLowerCase() !== USER && (r.description || PROJECT_REPOS.has(r.name.toLowerCase())))
          .slice(0, 6)
          .map((r) => ({ name: r.name, url: r.html_url, description: r.description, language: r.language, stars: r.stargazers_count, pushed: r.pushed_at }));
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(list));
        setRepos(list);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [repos]);

  if (!repos || repos.length < 2) return null;

  return (
    <section className="mt-16" aria-labelledby="gh-activity">
      <div className="flex items-center gap-2 mb-4">
        <span className="relative flex size-2">
          <span className="absolute inline-flex w-full h-full rounded-full opacity-60 bg-mint animate-ping" />
          <span className="relative inline-flex rounded-full size-2 bg-mint" />
        </span>
        <h2 id="gh-activity" className="text-sm font-semibold tracking-widest uppercase text-white/60">
          Recently on GitHub
        </h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="p-4 border rounded-xl border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04] transition-colors"
          >
            <p className="text-sm font-semibold truncate">{r.name}</p>
            <p className="mt-1 text-xs text-neutral-400 line-clamp-2 min-h-8">{r.description || myProjects.find((p) => p.github?.toLowerCase().endsWith(`/${r.name.toLowerCase()}`))?.title.split(" — ")[1] || ""}</p>
            <p className="flex items-center gap-3 mt-3 text-[11px] text-white/40">
              {r.language && <span>{r.language}</span>}
              {r.stars > 0 && <span>★ {r.stars}</span>}
              <span>pushed {timeAgo(r.pushed)}</span>
            </p>
          </a>
        ))}
      </div>
    </section>
  );
};

export default GitHubActivity;
