interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "amber" | "emerald" | "rose" | "slate";
  showLabel?: boolean;
}

const colorMap = {
  amber: "bg-amber-500",
  emerald: "bg-emerald-500",
  rose: "bg-rose-500",
  slate: "bg-slate-600",
};

export function ProgressBar({
  value,
  max = 100,
  color = "slate",
  showLabel = false,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorMap[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-right text-xs text-slate-500">{pct}%</p>
      )}
    </div>
  );
}
