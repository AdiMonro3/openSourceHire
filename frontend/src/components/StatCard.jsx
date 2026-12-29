import clsx from "clsx";

const toneClasses = {
  default: "text-ink",
  green: "text-emerald-300",
  red: "text-red-300",
  accent: "text-zinc-200",
};

export function StatCard({ label, value, icon, hint, tone = "default" }) {
  return (
    <div className="rounded-2xl border border-surface-border bg-surface-raised p-5 shadow-card">
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
        <span>{label}</span>
        {icon}
      </div>
      <div
        className={clsx(
          "mt-2 font-mono text-2xl font-semibold tabular-nums",
          toneClasses[tone],
        )}
      >
        {value}
      </div>
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
