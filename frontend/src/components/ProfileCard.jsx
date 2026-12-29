import { Badge } from "./Badge";
import { GitHubIcon } from "./Icons";

function initials(user) {
  const src = user.name ?? user.github_login;
  const parts = src.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("") || "·";
}

export function ProfileCard({ user, profile, compact = false }) {
  const topSkills = (profile?.skills ?? [])
    .slice()
    .sort((a, b) => (b.level ?? 0) - (a.level ?? 0))
    .slice(0, compact ? 5 : 10);

  return (
    <div className="rounded-2xl border border-surface-border bg-surface-raised p-6 shadow-card">
      <div className="flex flex-col items-start gap-4">
        {user.avatar_url ? (
          <img
            src={user.avatar_url}
            alt={user.github_login}
            className="h-16 w-16 rounded-full ring-1 ring-white/10"
          />
        ) : (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-lg font-semibold text-zinc-100 ring-1 ring-white/25">
            {initials(user)}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold tracking-tight text-ink">
            {user.name ?? user.github_login}
          </h2>
          <a
            href={`https://github.com/${user.github_login}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition hover:text-zinc-200"
          >
            <GitHubIcon className="h-3.5 w-3.5" />@{user.github_login}
          </a>
        </div>
      </div>

      {profile?.summary && (
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          {profile.summary}
        </p>
      )}

      {topSkills.length > 0 && (
        <div className="mt-5 border-t border-surface-border pt-5">
          <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
            Top skills
          </h3>
          <div className="space-y-3">
            {topSkills.map((s) => (
              <SkillRow key={s.name} skill={s} />
            ))}
          </div>
        </div>
      )}

      {profile?.interests && profile.interests.length > 0 && (
        <div className="mt-5 border-t border-surface-border pt-5">
          <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
            Interests
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {profile.interests.slice(0, 12).map((i) => (
              <Badge key={i} tone="accent">
                {i}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SkillRow({ skill }) {
  const level = Math.max(1, Math.min(5, skill.level ?? 1));
  return (
    <div className="group">
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-sm font-medium text-ink">
          {skill.name}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
          L{level}/5
        </span>
      </div>
      <div className="mt-1.5 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={
              n <= level
                ? "h-1.5 flex-1 rounded-full bg-zinc-300"
                : "h-1.5 flex-1 rounded-full bg-white/10"
            }
          />
        ))}
      </div>
      {skill.evidence && (
        <p className="mt-1 text-[11px] text-ink-subtle opacity-0 transition group-hover:opacity-100">
          {skill.evidence}
        </p>
      )}
    </div>
  );
}
