import type { PublicClub } from "../lib/types";
import { initials } from "../lib/format";

export function ClubCrest({
  club,
  size = "md",
}: {
  club: Pick<PublicClub, "name" | "primary" | "secondary" | "sport">;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "sm" ? "h-10 w-10 text-sm" : size === "lg" ? "h-24 w-24 text-3xl" : "h-14 w-14 text-lg";
  return (
    <div
      className={`relative grid place-items-center rounded-[28%] border-2 shadow-glow ${dim}`}
      style={{
        background: `linear-gradient(160deg, ${club.primary}, ${club.secondary})`,
        borderColor: club.secondary,
        color: club.secondary,
      }}
    >
      <span className="display font-semibold text-paper drop-shadow-[0_1px_0_rgba(0,0,0,0.45)]">
        {initials(club.name)}
      </span>
      <span className="absolute -bottom-1 rounded-full bg-ink/80 px-1.5 text-[9px] uppercase tracking-[0.18em] text-amber">
        {club.sport}
      </span>
    </div>
  );
}
