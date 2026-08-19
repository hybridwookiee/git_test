import { Headphones, Mic, RadioTower, Smartphone } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { StationCard } from "../components/StationCard";
import { listClubs } from "../lib/api";
import type { PublicClub } from "../lib/types";

export function HomePage() {
  const [clubs, setClubs] = useState<PublicClub[]>([]);

  useEffect(() => {
    void listClubs().then((result) => setClubs(result.clubs.slice(0, 4)));
  }, []);

  return (
    <div>
      <section className="mx-auto grid max-w-5xl gap-10 px-4 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-amber">Live from the boundary</p>
          <h1 className="display mt-3 text-6xl leading-[0.9] sm:text-7xl">
            Your club.
            <br />
            Your call.
            <br />
            <span className="text-amber">On the air.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-mist/85">
            Clubcast is a pocket radio station for sporting clubs. Presenters go live from a phone on
            the hill. Members tune in from the car, the couch, or the other side of the country.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/clubs" className="rounded-full bg-amber px-5 py-3 font-semibold text-ink">
              Tune in
            </Link>
            <Link
              to="/create"
              className="rounded-full border border-line px-5 py-3 font-semibold text-paper"
            >
              Start a station
            </Link>
          </div>
        </div>
        <PhonePreview />
      </section>

      <section className="border-y border-line bg-navy/50">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:grid-cols-3">
          <Step
            icon={<Smartphone className="h-5 w-5" />}
            title="Open the studio"
            copy="A host PIN unlocks the mic. No mixer, no encoder, no van in the car park."
          />
          <Step
            icon={<Mic className="h-5 w-5" />}
            title="Call the game"
            copy="Go live in one tap. Notes, scoreline, and sideline chat sit next to the fader."
          />
          <Step
            icon={<Headphones className="h-5 w-5" />}
            title="Members lock on"
            copy="Anyone in the club can tune the station, listen, and talk back from their phone."
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-amber">On the dial</p>
            <h2 className="display text-5xl">Featured stations</h2>
          </div>
          <Link to="/clubs" className="text-sm text-amber">
            All stations
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clubs.map((club) => (
            <Link key={club.id} to={`/clubs/${club.slug}`}>
              <StationCard club={club} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Step({ icon, title, copy }: { icon: ReactNode; title: string; copy: string }) {
  return (
    <div className="rounded-2xl border border-line bg-ink/40 p-5">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-panel text-amber">{icon}</div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-mist/75">{copy}</p>
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="scanlines relative overflow-hidden rounded-[2.2rem] border border-line bg-panel p-4 shadow-glow">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-mist/60">
          <span>Magpie Radio</span>
          <span className="text-live">On air</span>
        </div>
        <div className="mt-6 text-center">
          <RadioTower className="mx-auto h-8 w-8 text-amber" />
          <p className="mt-3 font-mono text-amber">96.3 FM</p>
          <p className="display text-5xl">Q3 LIVE</p>
          <p className="text-sm text-mist/70">Danny Crowe · Magpies by 11</p>
        </div>
        <div className="mt-8 flex h-14 items-end justify-center gap-1">
          {Array.from({ length: 16 }, (_, index) => (
            <span
              key={index}
              className="w-1.5 rounded-full bg-amber"
              style={{ height: `${20 + ((index * 37) % 80)}%` }}
            />
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-ink px-4 py-3">
          <p className="text-[11px] uppercase tracking-[0.16em] text-mist/50">Sideline</p>
          <p className="text-sm">Wind to the scoreboard end. Don't kick it long.</p>
        </div>
      </div>
    </div>
  );
}
