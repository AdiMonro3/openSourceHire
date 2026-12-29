import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { ProfileCard } from "@/components/ProfileCard";
import { StatCard } from "@/components/StatCard";
import { ContributionHeatmap } from "@/components/ContributionHeatmap";
import { PortfolioNarrative } from "@/components/PortfolioNarrative";
import { TestimonialsList } from "@/components/TestimonialsList";
import { HireMeButton } from "@/components/HireMeButton";
import { LogoMark } from "@/components/Icons";
import NotFound from "./NotFound";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function loadProfile(username) {
  const res = await fetch(
    `${API_URL}/users/${encodeURIComponent(username)}/public`,
    { cache: "no-store" },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to load profile: ${res.status}`);
  return res.json();
}

export default function PublicProfilePage() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProfile(username)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [username]);

  // Show the person's name in the browser tab.
  useEffect(() => {
    if (!data) return;
    const oldTitle = document.title;
    document.title = `${data.user.name ?? username} · OpenSourceHire`;
    return () => {
      document.title = oldTitle;
    };
  }, [data, username]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-sm text-ink-subtle">
        Loading profile…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-sm text-red-300">
        {error}
      </div>
    );
  }

  if (!data) return <NotFound />;

  const weeks = data.portfolio.contributions?.weeks ?? [];
  const total = data.portfolio.contributions?.total ?? 0;
  const stats = data.portfolio.stats;
  const prs = data.portfolio.merged_prs ?? [];

  return (
    <div className="relative min-h-screen bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-hero-glow"
      />
      <header className="relative z-10 border-b border-surface-border bg-surface/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-ink transition hover:opacity-90"
          >
            <LogoMark className="h-7 w-7" />
            <span className="text-sm font-semibold tracking-tight">
              OpenSourceHire
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <HireMeButton username={data.user.github_login} />
            <Link
              to="/login?intent=publish"
              className="text-xs text-ink-muted transition hover:text-ink"
            >
              Get your own profile →
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-6xl gap-8 px-6 py-8 sm:py-10 lg:grid-cols-[320px,1fr]">
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <ProfileCard
            user={data.user}
            profile={data.skill_profile ?? undefined}
          />
          {weeks.length > 0 && (
            <div className="rounded-2xl border border-surface-border bg-surface-raised p-6 shadow-card">
              <ContributionHeatmap weeks={weeks} total={total} />
            </div>
          )}
        </aside>

        <div className="space-y-8 min-w-0">
          {stats && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Merged PRs" value={stats.merged_prs} />
              <StatCard
                label="Lines added"
                value={`+${stats.lines_added.toLocaleString()}`}
                tone="green"
              />
              <StatCard
                label="Lines removed"
                value={`−${stats.lines_removed.toLocaleString()}`}
                tone="red"
              />
              <StatCard label="Active repos" value={stats.active_repos} />
            </div>
          )}

          <PortfolioNarrative narrative={data.narrative} merged_prs={prs} />

          <TestimonialsList items={data.testimonials} />

          {data.generated_at && (
            <p className="text-right text-[10px] text-ink-subtle">
              Last updated{" "}
              {new Date(data.generated_at).toLocaleDateString("en", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
