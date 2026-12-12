export interface RepoLiveMeta {
  stars: number;
  updatedAt: string;
}

const cache = new Map<string, RepoLiveMeta | null>();

function formatYearMonth(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${year}.${month}`;
}

export async function fetchRepoMeta(
  repoPath: string,
  fallbackStars?: number
): Promise<RepoLiveMeta | null> {
  if (cache.has(repoPath)) {
    return cache.get(repoPath) ?? null;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${repoPath}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "tqsy-site-build",
      },
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      const fallback =
        fallbackStars !== undefined ? { stars: fallbackStars, updatedAt: "" } : null;
      cache.set(repoPath, fallback);
      return fallback;
    }

    const data = (await res.json()) as {
      stargazers_count?: number;
      pushed_at?: string;
    };

    const meta: RepoLiveMeta = {
      stars:
        typeof data.stargazers_count === "number"
          ? data.stargazers_count
          : (fallbackStars ?? 0),
      updatedAt: typeof data.pushed_at === "string" ? formatYearMonth(data.pushed_at) : "",
    };

    cache.set(repoPath, meta);
    return meta;
  } catch {
    const fallback =
      fallbackStars !== undefined ? { stars: fallbackStars, updatedAt: "" } : null;
    cache.set(repoPath, fallback);
    return fallback;
  }
}
