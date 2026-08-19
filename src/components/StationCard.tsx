import type { PublicClub } from "../lib/types";
import { LiveBadge } from "./LiveBadge";
import { ClubCrest } from "./ClubCrest";

export function StationCard({
  club,
  live = false,
}: {
  club: PublicClub;
  live?: boolean;
}) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-panel/80 p-4 transition hover:border-amber/50 hover:shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <ClubCrest club={club} />
        <LiveBadge live={live} compact />
      </div>
      <p className="mt-4 font-mono text-xs text-amber">{club.frequency} FM</p>
      <h3 className="display text-3xl leading-none">{club.stationName}</h3>
      <p className="mt-1 text-sm text-mist/80">{club.name}</p>
      <p className="mt-3 flex-1 text-sm text-mist/70">{club.tagline}</p>
      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-mist/50">
        {club.hometown} · {club.memberCount} members
      </p>
    </article>
  );
}
