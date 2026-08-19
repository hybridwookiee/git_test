import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { StationCard } from "../components/StationCard";
import { listClubs } from "../lib/api";
import type { PublicClub, Sport } from "../lib/types";

const FILTERS: Array<Sport | "All"> = [
  "All",
  "AFL",
  "Cricket",
  "Rugby",
  "Netball",
  "Football",
  "Basketball",
  "Hockey",
  "Other",
];

export function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [sport, setSport] = useState<Sport | "All">("All");
  const [clubs, setClubs] = useState<PublicClub[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void listClubs(query, sport)
      .then((result) => {
        if (!cancelled) {
          setClubs(result.clubs);
          setError(null);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [query, sport]);

  const countLabel = useMemo(() => {
    if (clubs.length === 1) return "1 station on the dial";
    return `${clubs.length} stations on the dial`;
  }, [clubs.length]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <p className="text-[11px] uppercase tracking-[0.22em] text-amber">Find a club frequency</p>
      <h1 className="display text-6xl">Stations</h1>
      <p className="mt-2 max-w-2xl text-mist/80">
        Every club gets a station name, a host PIN, and a place on the dial. Tune in as a member or
        open the studio if you're calling the game.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search club, town, or station"
          className="h-12 flex-1 rounded-2xl border border-line bg-panel px-4 outline-none ring-amber/40 focus:ring-2"
        />
        <Link
          to="/create"
          className="grid h-12 place-items-center rounded-2xl bg-amber px-4 font-semibold text-ink"
        >
          Start a station
        </Link>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSport(item)}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm ${
              sport === item ? "bg-amber text-ink" : "border border-line text-mist"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-mist/60">{countLabel}</p>
      {error ? <p className="mt-3 text-sm text-live">{error}</p> : null}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((club) => (
          <Link key={club.id} to={`/clubs/${club.slug}`}>
            <StationCard club={club} />
          </Link>
        ))}
      </div>
    </div>
  );
}
