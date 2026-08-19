export function LiveBadge({ live, compact = false }: { live: boolean; compact?: boolean }) {
  if (!live) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-mist/70">
        Sign-off
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-live px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper shadow-live">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-paper" />
      {compact ? "Live" : "On air"}
    </span>
  );
}
