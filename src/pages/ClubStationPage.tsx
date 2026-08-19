import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ClubCrest } from "../components/ClubCrest";
import { FrequencyDial } from "../components/FrequencyDial";
import { LiveBadge } from "../components/LiveBadge";
import { getClub } from "../lib/api";
import { formatTime, plural } from "../lib/format";
import type { ClubDetail } from "../lib/types";

export function ClubStationPage() {
  const { slug = "" } = useParams();
  const [detail, setDetail] = useState<ClubDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getClub(slug)
      .then((result) => {
        if (!cancelled) setDetail(result);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="display text-5xl">Off the air</h1>
        <p className="mt-3 text-mist/80">{error}</p>
        <Link to="/clubs" className="mt-6 inline-block text-amber">
          Back to stations
        </Link>
      </div>
    );
  }

  if (!detail) {
    return <div className="px-4 py-16 text-center text-mist/60">Locking onto frequency…</div>;
  }

  const { club, shows, live, frequency } = detail;
  const upcoming = shows.filter((show) => show.status !== "ended").slice(0, 4);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div>
          <div className="flex items-start gap-4">
            <ClubCrest club={club} size="lg" />
            <div>
              <LiveBadge live={live.live} />
              <h1 className="display mt-2 text-6xl leading-none">{club.stationName}</h1>
              <p className="mt-1 text-mist/80">{club.name}</p>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-lg text-mist/85">{club.description}</p>
          <p className="mt-4 text-sm uppercase tracking-[0.16em] text-mist/50">
            {club.hometown} · {club.sport} · {plural(club.memberCount, "member")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/clubs/${club.slug}/listen`}
              className="rounded-full bg-amber px-5 py-3 font-semibold text-ink"
            >
              Tune in
            </Link>
            <Link
              to={`/clubs/${club.slug}/studio`}
              className="rounded-full border border-line px-5 py-3 font-semibold"
            >
              Open studio
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] border border-line bg-panel/80 p-6">
          <FrequencyDial frequency={frequency} live={live.live} />
          <div className="mt-4 text-center">
            {live.live && live.show ? (
              <>
                <p className="text-[11px] uppercase tracking-[0.2em] text-live">Now calling</p>
                <p className="display text-4xl">{live.show.title}</p>
                <p className="text-sm text-mist/70">
                  {live.show.hostName} · {plural(live.listenerCount, "listener")}
                </p>
                {live.show.notes ? <p className="mt-2 text-sm text-paper">{live.show.notes}</p> : null}
              </>
            ) : (
              <>
                <p className="text-[11px] uppercase tracking-[0.2em] text-mist/50">Currently</p>
                <p className="display text-4xl">Sign-off</p>
                <p className="text-sm text-mist/70">Studio dark. The next show is below.</p>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="display text-4xl">Upcoming calls</h2>
        <div className="mt-4 grid gap-3">
          {upcoming.length === 0 ? (
            <p className="text-sm text-mist/60">No shows on the sheet yet.</p>
          ) : (
            upcoming.map((show) => (
              <article
                key={show.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-navy/60 px-4 py-3"
              >
                <div>
                  <p className="font-semibold">{show.title}</p>
                  <p className="text-sm text-mist/70">
                    {show.hostName}
                    {show.notes ? ` · ${show.notes}` : ""}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs text-amber">{formatTime(show.scheduledAt)}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
