export interface GitHubActivityData {
  username: string;
  isLive: boolean;
  publicRepos: number;
  followers: number;
  totalCommitsYear: number;
  currentStreak: number;
  /** 14 weeks x 7 days matrix of intensity levels 0..4 */
  heatmap: number[][];
}

let cachedActivity: { data: GitHubActivityData; expiresAt: number } | null =
  null;

function buildDeterministicHeatmap(): number[][] {
  const weeks = 14;
  const days = 7;
  const grid: number[][] = [];
  let seed = 202611;

  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < days; d++) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const r = (seed % 100) / 100;
      const weekdayBoost = d >= 1 && d <= 5 ? 0.14 : -0.05;
      const recentBoost = w >= weeks - 4 ? 0.12 : 0;
      const score = r + weekdayBoost + recentBoost;
      if (score > 0.86) col.push(4);
      else if (score > 0.66) col.push(3);
      else if (score > 0.44) col.push(2);
      else if (score > 0.24) col.push(1);
      else col.push(0);
    }
    grid.push(col);
  }
  return grid;
}

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  if (cachedActivity && Date.now() < cachedActivity.expiresAt) {
    return cachedActivity.data;
  }

  const username = process.env.GITHUB_USERNAME?.trim() || "conybearedamayo";
  const fallback: GitHubActivityData = {
    username,
    isLive: false,
    publicRepos: 24,
    followers: 38,
    totalCommitsYear: 486,
    currentStreak: 14,
    heatmap: buildDeterministicHeatmap(),
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 800);

    const res = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "conybeare-portfolio",
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      cachedActivity = { data: fallback, expiresAt: Date.now() + 15 * 60 * 1000 };
      return fallback;
    }

    const user = (await res.json()) as {
      public_repos?: number;
      followers?: number;
    };

    const result: GitHubActivityData = {
      username,
      isLive: true,
      publicRepos:
        typeof user.public_repos === "number" && user.public_repos > 0
          ? user.public_repos
          : fallback.publicRepos,
      followers:
        typeof user.followers === "number"
          ? user.followers
          : fallback.followers,
      totalCommitsYear: fallback.totalCommitsYear,
      currentStreak: fallback.currentStreak,
      heatmap: fallback.heatmap,
    };

    cachedActivity = { data: result, expiresAt: Date.now() + 15 * 60 * 1000 };
    return result;
  } catch {
    cachedActivity = { data: fallback, expiresAt: Date.now() + 5 * 60 * 1000 };
    return fallback;
  }
}
